"""Integration-owned Tuya LAN transport for validated PRIME layouts.

No imports from Tuya Local or the cloud integration; TinyTuya handles the wire
protocol. Keys are used only for the local handshake and never in diagnostics.
"""
from __future__ import annotations

import asyncio
import ipaddress
import json
import re
import time
import math
from typing import Any

from homeassistant.exceptions import HomeAssistantError

LOCAL_SOURCE = "amperepoint_local"
LOCAL_FIELDS = ("local_device_id", "local_key", "local_host", "local_protocol")
CONTROL_PROFILE = "prime_split_v1"
PACKED_CONTROL_PROFILE = "prime_packed_v1"
V11_CONTROL_PROFILE = "prime_split_v11"
# Keep the stored V11 profile as an alias for existing entries. Both split
# generations use the same DP140/150 contract, irrespective of firmware text.
CONTROL_PROFILES = {CONTROL_PROFILE, PACKED_CONTROL_PROFILE, V11_CONTROL_PROFILE}
PRIVATE_DPS = {"112", "113"}  # Card/authentication data, not telemetry.
# Firmware V11.22 (app panel 2.0) uses the split layout under its own product ID.
V11_PRODUCT_IDS = {"skkg3zksmiibll2r"}
V11_FIRMWARE = re.compile(r"\(V11\.22\.\d+\)F2\.0\.\d+")
FIRMWARE_MAJOR = re.compile(r"\(V(\d+)\.")
SNAPSHOT_DPS = ("102", "106", "109")
SNAPSHOT_ATTEMPTS = 3
# Readable context for errors shown in Home Assistant; the code stays first.
ERROR_HINTS = {
    "local_switch_not_observed": (
        "the charger has not reported its start/pause state (DP140) yet, so start "
        "or pause cannot be confirmed. After power-up it reports it once charging "
        "starts. Nothing was sent."),
}


def public_dps(dps: dict) -> dict:
    """Keep every reported DP visible, but never publish card/auth payloads."""
    return {str(k): ("[redacted: card/auth data]" if str(k) in PRIVATE_DPS else v)
            for k, v in dps.items()}


class LocalConnectionError(Exception):
    """Safe error code, without device response or credentials."""

    diagnostics: dict | None = None


def as_mapping(value: Any) -> dict:
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except (ValueError, TypeError):
            return {}
    return value if isinstance(value, dict) else {}


def is_v11_firmware(dps: dict) -> bool:
    firmware = as_mapping(dps.get("106")).get("fv")
    return isinstance(firmware, str) and V11_FIRMWARE.match(firmware) is not None


def firmware_version(value: Any) -> str | None:
    """Firmware text from DP106 (mapping or JSON text) or a plain version string."""
    if isinstance(value, str) and value.lstrip().startswith("{"):
        value = as_mapping(value)
    if isinstance(value, dict):
        value = value.get("fv")
    return value if isinstance(value, str) and value else None


def session_duration_divisor(firmware: Any = None, product_id: Any = None) -> int:
    """Divisor that turns the DP102 ``d`` field into seconds.

    Tuya device logs (2026-11) of (V9.1.1)F1.4.2 and (V11.22.0)F2.0.3 show
    ``d`` rising by about 600 per minute while charging, so it counts tenths
    of a second; the session record of the same chargers keeps whole seconds.
    Builds before V9 are unconfirmed, so their reading is left unchanged.
    """
    match = FIRMWARE_MAJOR.search(firmware_version(firmware) or "")
    if match:
        return 10 if int(match.group(1)) >= 9 else 1
    return 10 if product_id in V11_PRODUCT_IDS else 1


def validate_snapshot(response: Any, product_id: str | None = None) -> tuple[dict, str]:
    if not isinstance(response, dict) or response.get("Error") or response.get("Err"):
        raise LocalConnectionError("local_cannot_connect")
    dps = response.get("dps")
    if not isinstance(dps, dict):
        raise LocalConnectionError("local_cannot_connect")
    payload = as_mapping(dps.get("102"))
    if all(k in payload for k in ("p", "e", "t")) and isinstance(dps.get("109"), str):
        if isinstance(payload.get("L"), list):
            return public_dps(dps), "prime_split"
        if isinstance(payload.get("L1"), list):
            return public_dps(dps), "prime_packed"
    # V11.22 is identified by its firmware or product ID: a read outside a
    # session or from an earlier build need not carry every telemetry field.
    if is_v11_firmware(dps) or product_id in V11_PRODUCT_IDS:
        return public_dps(dps), "prime_split"
    raise LocalConnectionError("local_unsupported")


def detected_control_profile(dps: dict, family: str) -> str | None:
    """Recognize the PRIME control contract, independently of firmware versions."""
    if (type(dps.get("150")) is not int
            or type(dps.get("152")) is not int
            or not 6 <= dps["152"] <= 80):
        return None
    telemetry = as_mapping(dps.get("102"))
    if family == "prime_split":
        # DP140 may be missing, but never of another type. After power-up,
        # (V11.22.20)F2.0.6 reported no DP140 and left a DP140 command
        # unanswered, while it confirmed DP150; it reported DP140 once charging
        # started (Tuya MCU frames read over SWD, 2026-12-09). Start/pause
        # still needs DP140, see switch_observed(). Without DP140, packed
        # telemetry (L1) is no split.
        if "140" in dps:
            return CONTROL_PROFILE if type(dps["140"]) is bool else None
        return None if isinstance(telemetry.get("L1"), list) else CONTROL_PROFILE
    if (family == "prime_packed"
            and isinstance(telemetry.get("L1"), list)
            and type(dps.get("101")) is int
            and isinstance(dps.get("109"), str)
            and dps["152"] <= 16):
        # Packed PRIME may have write-only DP140; confirm it through DP101/109.
        return PACKED_CONTROL_PROFILE
    return None


def control_supported(config: dict, dps: dict, family: str) -> bool:
    """Require both the configured profile and a fresh compatible snapshot."""
    profile = config.get("local_control_profile")
    if profile == V11_CONTROL_PROFILE:
        profile = CONTROL_PROFILE
    return (profile in CONTROL_PROFILES
            and detected_control_profile(dps, family) == profile)


def switch_observed(dps: dict, family: str) -> bool:
    """Whether fresh state can confirm a start/pause command.

    Split firmware confirms it by a reported DP140; packed firmware keeps DP140
    write-only and confirms it by DP101/109 instead.
    """
    profile = detected_control_profile(dps, family)
    return (profile == PACKED_CONTROL_PROFILE
            or (profile == CONTROL_PROFILE and type(dps.get("140")) is bool))


def charging_enabled(dps: dict, family: str) -> bool | None:
    """Observed state, never a cached command or a fabricated raw DP140."""
    if detected_control_profile(dps, family) == PACKED_CONTROL_PROFILE:
        pair = (dps.get("101"), dps.get("109"))
        if pair == (300, "WORKING"):
            return True
        if pair == (204, "PAUSE"):
            return False
        return None  # Other states need their own evidence; especially faults.
    value = dps.get("140")
    return value if type(value) is bool else None


def current_max(dps: dict) -> int:
    # The tested device is capped at 16 A. Never write its installation limit.
    limit = dps.get("152")
    return min(16, limit) if type(limit) is int and limit >= 6 else 6


def write_local(config: dict, code: str, value: Any) -> dict:
    """A fresh preflight and independent readback, never optimistic success."""
    before = read_local(config)
    if not control_supported(config, before["dps"], before["family"]):
        raise LocalConnectionError("local_control_not_verified")
    if code == "switch" and type(value) is bool:
        if not switch_observed(before["dps"], before["family"]):
            # Nothing is sent: the result could not be confirmed.
            raise LocalConnectionError("local_switch_not_observed")
        mode = as_mapping(before["dps"].get("151")).get("m")
        if value and not (type(mode) is int and mode == 0):
            raise LocalConnectionError("local_immediate_mode_required")
        dp, expected = 140, value
    elif code == "charge_cur_set" and type(value) in (int, float):
        if not math.isfinite(value) or value != int(value) or not 6 <= value <= current_max(before["dps"]):
            raise LocalConnectionError("local_current_out_of_range")
        dp, expected = 150, int(value)
    else:
        raise LocalConnectionError("local_control_not_verified")
    import tinytuya
    device = tinytuya.Device(config["local_device_id"], before["host"], config["local_key"],
                            version=float(config.get("local_protocol", "3.5")),
                            connection_timeout=4, connection_retry_limit=1,
                            connection_retry_delay=0, persist=False)
    try:
        response = device.set_value(dp, expected)
        if isinstance(response, dict) and (response.get("Error") or response.get("Err")):
            raise LocalConnectionError("local_command_rejected")
    except LocalConnectionError:
        raise
    except Exception:
        raise LocalConnectionError("local_command_failed") from None
    finally:
        device.close()
    # Acknowledgement alone is insufficient. Fresh state must match exactly.
    for attempt in range(3):
        time.sleep(0.5 if attempt == 0 else 1)
        after = read_local({**config, "local_host": before["host"]})
        if not control_supported(config, after["dps"], after["family"]):
            raise LocalConnectionError("local_control_not_verified")
        if dp == 140 and after["family"] == "prime_packed":
            if charging_enabled(after["dps"], after["family"]) is expected:
                return after
            continue
        if dp == 140:
            # DP140 is charging permission. Active state codes may gain new
            # values (370 is observed while charging); firmware is not a gate.
            state = after["dps"].get("101")
            status = str(after["dps"].get("109", "")).upper()
            if (after["dps"].get("140") is expected and type(state) is int
                    and ((expected and state not in (201, 204)
                          and status not in ("PAUSE", "FAULT"))
                         or (not expected and state in (201, 204)))):
                return after
            continue
        if after["dps"].get(str(dp)) == expected:
            return after
    raise LocalConnectionError("local_command_unconfirmed")


def validate_credentials(config: dict) -> None:
    if not str(config.get("local_device_id", "")).strip() or len(str(config.get("local_key", ""))) != 16:
        raise LocalConnectionError("local_invalid_credentials")
    host = str(config.get("local_host", "")).strip()
    if host:
        try:
            address = ipaddress.ip_address(host)
        except ValueError:
            raise LocalConnectionError("local_invalid_host") from None
        if address.version != 4 or not address.is_private or address.is_loopback or address.is_multicast or address.is_unspecified or address.is_link_local:
            raise LocalConnectionError("local_invalid_host")
    if str(config.get("local_protocol", "3.5")) not in {"3.3", "3.4", "3.5"}:
        raise LocalConnectionError("local_invalid_credentials")


def discover_device(device_id: str) -> dict:
    from tinytuya import scanner

    try:
        found = scanner.devices(verbose=False, scantime=5, color=False, poll=False,
                                forcescan=False, byID=True, wantids=[device_id])
    except Exception:
        raise LocalConnectionError("local_not_found") from None
    item = found.get(device_id, {})
    return {"host": str(item.get("ip") or ""),
            "product_id": str(item.get("productKey") or "") or None}


def discover_host(device_id: str) -> str:
    return discover_device(device_id)["host"]


def read_local(config: dict, rediscover: bool = False) -> dict:
    """Run only in an executor; at most three bounded reads, closed even on failure."""
    import tinytuya

    validate_credentials(config)
    host = str(config.get("local_host") or "").strip()
    if rediscover or not host:
        discovered = discover_host(config["local_device_id"])
        if discovered:
            host = discovered
        elif not host:
            raise LocalConnectionError("local_not_found")
    validate_credentials({**config, "local_host": host})
    device = tinytuya.Device(config["local_device_id"], host, config["local_key"],
                            version=float(config.get("local_protocol", "3.5")),
                            connection_timeout=4, connection_retry_limit=1,
                            connection_retry_delay=0, persist=False)
    response = None
    merged: dict = {}
    try:
        for _ in range(SNAPSHOT_ATTEMPTS):
            response = device.status()
            if not (isinstance(response, dict) and isinstance(response.get("dps"), dict)):
                break
            # TinyTuya returns the first message with data, which can be an
            # unsolicited update of a few DPs. Merge reads until the layout DPs arrive.
            merged.update(response["dps"])
            response = {**response, "dps": dict(merged)}
            if all(dp in merged for dp in SNAPSHOT_DPS):
                break
        dps, family = validate_snapshot(response, config.get("local_product_id"))
    except LocalConnectionError as err:
        from .setup_diagnostics import describe_response
        err.diagnostics = describe_response(response, config)
        raise
    except Exception:
        # Never put protocol responses, credentials or a device repr in logs.
        raise LocalConnectionError("local_cannot_connect") from None
    finally:
        device.close()
    return {"host": host, "dps": dps, "family": family}


class NativeLocalSource:
    source_type = LOCAL_SOURCE

    def __init__(self, hass, entry):
        self.hass = hass
        self.entry = entry
        self.config = {**entry.data, **entry.options}
        self.dps: dict = {}
        self.family = ""
        self.available = False
        self.command_status = "idle"
        self.command_error = None
        self._lock = asyncio.Lock()
        self._next_discovery = time.monotonic() + 60

    async def async_refresh(self):
        async with self._lock:
            try:
                result = await self.hass.async_add_executor_job(read_local, self.config)
            except LocalConnectionError as err:
                self.available = False
                if str(err) != "local_cannot_connect" or time.monotonic() < self._next_discovery:
                    raise
                self._next_discovery = time.monotonic() + 300
                result = await self.hass.async_add_executor_job(read_local, self.config, True)
            self.dps = result["dps"]
            self.family = result["family"]
            self.available = True
            self.config["local_host"] = result["host"]
            # Persist recovered DHCP address without reloading the entire entry.
            # HA options reconfiguration explicitly reloads after successful probe.
            if self.entry.data.get("local_host") != result["host"]:
                self.hass.config_entries.async_update_entry(
                    self.entry, data={**self.entry.data, "local_host": result["host"]}
                )

    def attributes(self):
        return {name: self.dps[dp] for dp, name in {
            "101": "state_code", "102": "telemetry", "106": "device_information",
            "117": "electrical_measurements",
        }.items() if dp in self.dps}

    @property
    def product_id(self):
        return self.config.get("local_product_id") or None

    def raw(self, code):
        if code == "switch":
            return charging_enabled(self.dps, self.family)
        if code == "charge_cur_set":
            return self.dps.get("150")
        if code == "work_state":
            return self.dps.get("109")
        if code == "work_mode":
            mode = as_mapping(self.dps.get("151")).get("m")
            return "charge_now" if type(mode) is int and mode == 0 else None
        if code == "system_version":
            return as_mapping(self.dps.get("106")).get("fv")
        return None

    def scaled(self, code):
        return self.raw(code)

    def has(self, code):
        return self.raw(code) is not None

    def writable(self, code):
        return self.controls_verified and code in {"switch", "charge_cur_set"}

    @property
    def controls_verified(self):
        return control_supported(self.config, self.dps, self.family)

    @property
    def switch_observed(self):
        """Start/pause is confirmable; the current limit does not need it."""
        return switch_observed(self.dps, self.family)

    def definition(self, code):
        if code == "charge_cur_set":
            return {"dp_id": 150, "min": 6, "max": current_max(self.dps),
                    "step": 1, "scale": 0, "unit": "A", "writable": self.writable(code)}
        return {"writable": self.writable(code)}

    def values(self):
        return {f"dp_{dp}": value for dp, value in self.dps.items()}

    def definitions(self):
        return {f"dp_{dp}": {"dp_id": int(dp), "writable": False} for dp in self.dps}

    def bitmap_labels(self, code):
        return []

    async def async_send(self, code, value):
        if not self.writable(code):
            raise HomeAssistantError("AmperePoint Local: this control is read-only / not verified")
        async with self._lock:
            self.command_status, self.command_error = "pending", None
            try:
                result = await self.hass.async_add_executor_job(write_local, self.config, code, value)
            except LocalConnectionError as err:
                self.command_status, self.command_error = "failed", str(err)
                hint = ERROR_HINTS.get(str(err))
                message = f"AmperePoint Local: {err}" + (f" - {hint}" if hint else "")
                raise HomeAssistantError(message) from None
            self.dps, self.family = result["dps"], result["family"]
            self.available = True
            self.command_status = "confirmed"
