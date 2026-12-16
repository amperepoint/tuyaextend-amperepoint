from __future__ import annotations

import asyncio
import math
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .coordinator import AmperePointCoordinator
from .surplus import STATE_DISABLED as SURPLUS_DISABLED, STATE_NO_DATA as SURPLUS_NO_DATA
from .planner_model import (
    PlannerConfigError,
    accumulate_energy,
    active_window,
    active_windows,
    matches_expected,
    next_transition,
    next_window_start,
    normalize_windows,
    occurrence_key,
    upcoming_boundaries,
)


PLANNER_STORAGE_VERSION = 1
COMMAND_TIMEOUT = timedelta(seconds=45)
COMMAND_RETRY_DELAY = timedelta(minutes=5)
# Data refreshed at least this long after a command shows its result. Home
# Assistant spaces coordinator refreshes at least 10 s apart, so the refresh
# that follows a command right away can still carry the state from before it.
COMMAND_SETTLE = timedelta(seconds=6)
# Sends of one command against fresh data that still contradicts it, before
# the planner falls back to the timeout and retry delay.
MAX_COMMAND_RESENDS = 3
# Lifetime counters only grow; every other meter is a session counter that
# starts again from zero with a new charging session.
LIFETIME_ENERGY_METERS = frozenset({"total_energy_kwh"})
# Three phases at 230 V: the most energy per hour a current limit allows.
KW_PER_AMPERE_THREE_PHASE = 3 * 230 / 1000


class AmperePointPlanner:
    """Persistent minute-accurate planner above the charger command adapter."""

    # Class defaults keep instances built without __init__ (tests) consistent.
    # current_episode is the window occurrence or override whose current the
    # planner has already applied; later changes from outside are followed.
    current_episode: str | None = None
    _data_updated_at: datetime | None = None
    _command_resends = 0
    # Energy counted for each active window occurrence that has an energy
    # limit, keyed by occurrence. None until the first one is tracked.
    window_energy: dict[str, dict[str, Any]] | None = None

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        coordinator: AmperePointCoordinator,
    ) -> None:
        self.hass = hass
        self.entry = entry
        self.coordinator = coordinator
        self.config: dict[str, Any] = {"enabled": False, "windows": []}
        self.override: dict[str, Any] | None = None
        self.window_energy = {}
        self.pending: dict[str, Any] | None = None
        self.command_status = "idle"
        self.last_confirmation: dict[str, Any] | None = None
        self.retry_after: datetime | None = None
        self.managed_charging = False
        self._state = "disabled"
        self._listeners: set[Callable[[], None]] = set()
        self._unsub_minute: Callable[[], None] | None = None
        self._unsub_coordinator: Callable[[], None] | None = None
        self._lock = asyncio.Lock()
        self._store = Store[dict[str, Any]](
            hass,
            PLANNER_STORAGE_VERSION,
            f"{DOMAIN}.{entry.entry_id}.planner",
        )

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if not isinstance(stored, dict):
            return
        try:
            windows = normalize_windows(
                stored.get("config", {}).get("windows", []),
                min_current=self.coordinator.model_limits.min_current_a,
                max_current=self.coordinator.model_limits.max_current_a,
            )
        except PlannerConfigError:
            windows = []
        self.config = {
            "enabled": bool(stored.get("config", {}).get("enabled", False)),
            "windows": windows,
        }
        self.override = stored.get("override")
        self.managed_charging = bool(stored.get("managed_charging", False))
        episode = stored.get("current_episode")
        self.current_episode = episode if isinstance(episode, str) else None
        stored_energy = stored.get("window_energy")
        self.window_energy = (
            {
                str(key): dict(budget)
                for key, budget in stored_energy.items()
                if isinstance(budget, dict)
            }
            if isinstance(stored_energy, dict)
            else {}
        )
        stored_pending = stored.get("pending")
        self.last_confirmation = stored.get("last_confirmation")
        if isinstance(stored_pending, dict) and matches_expected(
            self.coordinator.data, stored_pending.get("expected", {})
        ):
            self.last_confirmation = {
                "action": stored_pending.get("action"),
                "confirmed_at": dt_util.now().isoformat(),
                "restored_after_restart": True,
            }
            self.command_status = "confirmed"
        else:
            # A command interrupted by restart is evaluated again from the restored
            # desired plan instead of blocking execution on an expired request.
            self.command_status = "idle"
        self.pending = None
        self.retry_after = None

    async def async_start(self) -> None:
        self._unsub_minute = async_track_time_change(
            self.hass,
            self._handle_minute,
            second=0,
        )
        self._unsub_coordinator = self.coordinator.async_add_listener(
            self._handle_coordinator_update
        )
        await self.async_evaluate("startup")

    async def async_stop(self) -> None:
        if self._unsub_minute:
            self._unsub_minute()
            self._unsub_minute = None
        if self._unsub_coordinator:
            self._unsub_coordinator()
            self._unsub_coordinator = None
        await self._async_save()

    @callback
    def _handle_minute(self, _now: datetime) -> None:
        self.hass.async_create_task(self.async_evaluate("minute"))

    @callback
    def _handle_coordinator_update(self) -> None:
        self._data_updated_at = dt_util.now()
        self.hass.async_create_task(self.async_evaluate("coordinator"))

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> Callable[[], None]:
        self._listeners.add(listener)

        @callback
        def remove_listener() -> None:
            self._listeners.discard(listener)

        return remove_listener

    @callback
    def _notify(self) -> None:
        for listener in tuple(self._listeners):
            listener()

    async def async_set_config(self, enabled: bool, windows: Any) -> None:
        normalized = normalize_windows(
            windows,
            min_current=self.coordinator.model_limits.min_current_a,
            max_current=self.coordinator.model_limits.max_current_a,
        )
        self.config = {"enabled": bool(enabled), "windows": normalized}
        self.pending = None
        self._command_resends = 0
        if self.command_status == "pending":
            self.command_status = "idle"
        self.retry_after = None
        await self._async_save()
        self._notify()
        await self.async_evaluate("config")

    async def async_set_override(
        self,
        mode: str,
        *,
        duration_minutes: int | None = None,
        energy_kwh: float | None = None,
        current_a: float | None = None,
    ) -> None:
        now = dt_util.now()
        if mode == "clear":
            self.override = None
        elif mode == "charge":
            duration = max(1, min(int(duration_minutes or 60), 24 * 60))
            self.override = {
                "mode": "charge",
                "started_at": now.isoformat(),
                "until": (now + timedelta(minutes=duration)).isoformat(),
                "duration_minutes": duration,
                "current_a": self._validated_override_current(current_a),
            }
        elif mode == "energy":
            target = float(energy_kwh or 0)
            if target <= 0 or target > 200:
                raise PlannerConfigError("Override energy must be 0..200 kWh")
            meter_key, baseline = self._energy_meter()
            if baseline is None:
                raise PlannerConfigError("No reliable energy meter is available")
            self.override = {
                "mode": "energy",
                "started_at": now.isoformat(),
                "target_kwh": target,
                "meter_key": meter_key,
                "baseline_kwh": baseline,
                "current_a": self._validated_override_current(current_a),
            }
        elif mode == "pause":
            next_start = next_window_start(self.config["windows"], now)
            self.override = {
                "mode": "pause",
                "until": next_start.isoformat() if next_start else None,
            }
        else:
            raise PlannerConfigError(f"Unsupported override: {mode}")

        self.pending = None
        self._command_resends = 0
        if self.command_status == "pending":
            self.command_status = "idle"
        self.retry_after = None
        await self._async_save()
        self._notify()
        await self.async_evaluate("override")

    def _validated_override_current(self, value: float | None) -> float:
        current = float(value or self.coordinator.data.get("current_limit_a") or 16)
        return max(
            float(self.coordinator.model_limits.min_current_a),
            min(float(self.coordinator.model_limits.max_current_a), current),
        )

    def _energy_meter(self) -> tuple[str, float | None]:
        for key in ("total_energy_kwh", "session_energy_kwh"):
            value = self.coordinator.data.get(key)
            if value is not None:
                return key, float(value)
        return "", None

    async def async_evaluate(self, reason: str) -> None:
        async with self._lock:
            now = dt_util.now()
            # Energy is counted on every evaluation, also while a command is
            # in flight or an override owns charging, so that a window's
            # limit covers everything delivered since the window started.
            await self._async_track_window_energy(now)
            if await self._async_confirm_pending(now):
                return

            desired = await self._async_desired(now)
            if desired is None:
                self._state = "disabled"
                self._notify()
                return

            if not self.coordinator.data.get("source_online", True):
                self._state = "source_unavailable"
                self.command_status = "failed"
                self._notify()
                return

            stop_is_settled = (
                not desired["charging"]
                and self._vehicle_is_confirmed_disconnected()
            )
            settled_failed_stop = False
            if self.retry_after and now < self.retry_after:
                if not stop_is_settled:
                    self._state = "failed"
                    self._notify()
                    return
                settled_failed_stop = True
            self.retry_after = None

            self._state = desired["state"]
            if desired["charging"]:
                if self.coordinator.data.get("work_mode") != "charge_now":
                    await self._async_send(
                        "set_mode",
                        {"work_mode": "charge_now"},
                        self.coordinator.async_set_work_mode,
                        "charge_now",
                    )
                    return
                current_a = float(desired["current_a"])
                actual_current = self.coordinator.data.get("current_limit_a")
                differs = (
                    actual_current is None
                    or abs(float(actual_current) - current_a) > 0.11
                )
                episode = self._control_episode(desired, now)
                if episode is None or episode != self.current_episode:
                    # A window occurrence or an override starts: apply its
                    # current once.
                    if differs:
                        await self._async_send(
                            "set_current",
                            {"current_limit_a": current_a},
                            self.coordinator.async_set_current_limit,
                            current_a,
                            episode=episode,
                            previous=actual_current,
                        )
                        return
                    if episode is not None:
                        self.current_episode = episode
                        await self._async_save()
                elif differs and actual_current is not None:
                    # The current was changed outside the planner during this
                    # episode - the Tuya app, Tuya Local, an automation. Follow
                    # it instead of reverting it.
                    await self._async_follow_current(float(actual_current))
                if self.coordinator.data.get("switch_enabled") is not True:
                    await self._async_send(
                        "start",
                        {"switch_enabled": True},
                        self.coordinator.async_set_charging,
                        True,
                    )
                    return
            elif (
                self.coordinator.data.get("switch_enabled") is True
                and not stop_is_settled
            ):
                await self._async_send(
                    "stop",
                    {"switch_enabled": False},
                    self.coordinator.async_set_charging,
                    False,
                )
                return

            should_save = settled_failed_stop
            if not desired["charging"] and self.managed_charging:
                self.managed_charging = False
                should_save = True

            if (
                stop_is_settled
                and self.command_status == "failed"
                and self.last_confirmation
                and self.last_confirmation.get("action") == "stop"
            ):
                self.last_confirmation = {
                    "action": "stop",
                    "settled_at": now.isoformat(),
                    "reason": "vehicle_disconnected",
                }
                should_save = True

            # The desired state is satisfied and nothing is in flight; the
            # command channel returns to idle instead of showing the last
            # confirmation forever. last_confirmation keeps the history for
            # the detail line.
            self.command_status = "idle"
            if should_save:
                await self._async_save()
            self._notify()

    async def _async_confirm_pending(self, now: datetime) -> bool:
        if not self.pending:
            return False
        if matches_expected(self.coordinator.data, self.pending.get("expected", {})):
            if self.pending.get("action") == "set_current" and self.pending.get("episode"):
                self.current_episode = self.pending["episode"]
            self.last_confirmation = {
                "action": self.pending.get("action"),
                "confirmed_at": now.isoformat(),
            }
            self.pending = None
            self._command_resends = 0
            self.command_status = "confirmed"
            await self._async_save()
            self._notify()
            return False

        if (
            self.pending.get("action") == "stop"
            and self._vehicle_is_confirmed_disconnected()
        ):
            self.last_confirmation = {
                "action": "stop",
                "settled_at": now.isoformat(),
                "reason": "vehicle_disconnected",
            }
            self.pending = None
            self.retry_after = None
            self.command_status = "idle"
            await self._async_save()
            self._notify()
            return False

        requested_at = _as_datetime(self.pending.get("requested_at")) or now
        if self._data_is_fresh(requested_at) and await self._async_settle_contradicted():
            return False

        if now - requested_at >= COMMAND_TIMEOUT:
            self.command_status = "failed"
            self.pending = None
            self._command_resends = 0
            self.retry_after = now + COMMAND_RETRY_DELAY
            self._state = "failed"
            await self._async_save()
            self._notify()
        return True

    def _vehicle_is_confirmed_disconnected(self) -> bool:
        """Return true only when the source explicitly reports no vehicle."""
        return (
            self.coordinator.data.get("vehicle_connection_known") is True
            and self.coordinator.data.get("vehicle_connected") is False
        )

    def _data_is_fresh(self, requested_at: datetime) -> bool:
        """Whether the charger data was refreshed after the command could land."""
        updated = self._data_updated_at
        return updated is not None and updated - requested_at >= COMMAND_SETTLE

    async def _async_settle_contradicted(self) -> bool:
        """Release a pending command that fresh data still contradicts.

        Returns True when the command was released, so the evaluation acts on
        the state the charger reports now instead of waiting for the timeout
        and then pausing for the retry delay.
        """
        pending = self.pending
        action = pending.get("action")
        if action == "set_current":
            previous = pending.get("previous")
            actual = self.coordinator.data.get("current_limit_a")
            if previous is not None and not _same_current(actual, previous):
                # Another current was set after the command. The episode's
                # current counts as applied and the newer value is followed.
                if pending.get("episode"):
                    self.current_episode = pending["episode"]
                self.pending = None
                self._command_resends = 0
                self.command_status = "idle"
                await self._async_save()
                return True
        elif action != "stop" or not self._blocks_charging():
            return False
        if self._command_resends >= MAX_COMMAND_RESENDS:
            return False
        # The charger kept, or returned to, the state the command was meant to
        # change - e.g. charging switched on again from the app right after a
        # stop. A brief state between two refreshes is never seen, so waiting
        # for it would leave the charger unsupervised. Send the command again.
        self._command_resends += 1
        self.pending = None
        self.command_status = "idle"
        await self._async_save()
        return True

    def _blocks_charging(self) -> bool:
        """Whether charging is meant to stay off: outside the plan or paused.

        A disabled planner only switches off a session it started itself; when
        the user switches charging on again after that, it is not repeated.
        """
        return bool(self.config.get("enabled")) or bool(
            self.override and self.override.get("mode") == "pause"
        )

    def _control_episode(self, desired: dict[str, Any], now: datetime) -> str | None:
        """Identify the window occurrence or override that sets the current."""
        if desired.get("state") == "override_charging" and self.override:
            override = self.override
            parts = (
                override.get("mode"),
                override.get("started_at"),
                override.get("until"),
                override.get("target_kwh"),
                override.get("baseline_kwh"),
            )
            return "override:" + "|".join("" if part is None else str(part) for part in parts)
        if desired.get("state") == "scheduled_charging":
            active = active_window(self.config["windows"], now)
            if active:
                return occurrence_key(active)
        return None

    async def _async_track_window_energy(self, now: datetime) -> None:
        """Count the energy of every active window occurrence with a limit.

        Each occurrence keeps its own count from the moment it starts, so the
        next day's window starts again from zero. Counts of occurrences that
        ended, lost their limit or belong to a disabled plan are dropped.
        """
        budgets = self.window_energy if self.window_energy is not None else {}
        self.window_energy = budgets
        limited: dict[str, dict[str, Any]] = {}
        if self.config.get("enabled"):
            limited = {
                occurrence_key(window): window
                for window in active_windows(self.config.get("windows", []), now)
                if window.get("energy_kwh")
            }
        changed = False
        for key in [key for key in budgets if key not in limited]:
            del budgets[key]
            changed = True
        if limited:
            meter_key, reading = self._energy_meter()
            resets = meter_key not in LIFETIME_ENERGY_METERS
            for key, window in limited.items():
                budget = budgets.get(key)
                if budget is None:
                    budget = budgets[key] = {
                        "window_id": window["id"],
                        "started_at": window["active_start"].isoformat(),
                        "ends_at": window["active_end"].isoformat(),
                        "delivered_kwh": 0.0,
                    }
                    changed = True
                target = float(window["energy_kwh"])
                if budget.get("target_kwh") != target:
                    budget["target_kwh"] = target
                    changed = True
                if accumulate_energy(
                    budget,
                    meter_key,
                    reading,
                    now,
                    resets=resets,
                    max_power_kw=self._max_power_kw(),
                ):
                    changed = True
        if changed:
            await self._async_save()

    def _max_power_kw(self) -> float:
        try:
            current = float(self.coordinator.model_limits.max_current_a)
        except (AttributeError, TypeError, ValueError):
            current = 32.0
        return max(1.0, current) * KW_PER_AMPERE_THREE_PHASE

    def _window_energy_budget(
        self, window: dict[str, Any] | None
    ) -> dict[str, Any] | None:
        if not window or not window.get("energy_kwh") or not self.window_energy:
            return None
        return self.window_energy.get(occurrence_key(window))

    def _window_energy_reached(self, window: dict[str, Any] | None) -> bool:
        budget = self._window_energy_budget(window)
        if budget is None:
            return False
        delivered = float(budget.get("delivered_kwh", 0))
        return delivered >= float(window["energy_kwh"]) - 1e-9

    def _resume_after_window_energy(
        self, now: datetime, reached_key: str
    ) -> datetime | None:
        """Return when charging can start again after a reached limit."""
        windows = self.config.get("windows", [])
        for boundary in upcoming_boundaries(windows, now):
            winner = active_window(windows, boundary)
            if winner is None or occurrence_key(winner) == reached_key:
                continue
            if self._window_energy_reached(winner):
                continue
            return boundary
        return None

    def _window_energy_snapshot(
        self, now: datetime, active: dict[str, Any] | None
    ) -> dict[str, Any] | None:
        budget = self._window_energy_budget(active)
        if budget is None:
            return None
        target = float(active["energy_kwh"])
        delivered = float(budget.get("delivered_kwh", 0))
        reached = delivered >= target - 1e-9
        snapshot = {
            "window_id": active["id"],
            "target_kwh": target,
            "delivered_kwh": round(delivered, 3),
            "reached": reached,
            "meter_available": budget.get("meter_available") is True,
            "started_at": budget.get("started_at"),
            "ends_at": budget.get("ends_at"),
        }
        if reached:
            resume = self._resume_after_window_energy(now, occurrence_key(active))
            snapshot["resume_at"] = resume.isoformat() if resume else None
        return snapshot

    async def _async_follow_current(self, current: float) -> None:
        """Keep a running override in line with a current set from outside."""
        if (
            self.override
            and self.override.get("mode") in {"charge", "energy"}
            and not _same_current(self.override.get("current_a"), current)
        ):
            self.override["current_a"] = current
            await self._async_save()
            self._notify()

    async def _async_desired(self, now: datetime) -> dict[str, Any] | None:
        if self.override:
            mode = self.override.get("mode")
            until = _as_datetime(self.override.get("until"))
            if mode == "charge" and until and now >= until:
                self.override = None
            elif mode == "pause" and until and now >= until:
                self.override = None
            elif mode == "energy":
                meter_key = str(self.override.get("meter_key", ""))
                current = self.coordinator.data.get(meter_key)
                baseline = float(self.override.get("baseline_kwh", 0))
                delivered = max(0.0, float(current or baseline) - baseline)
                self.override["delivered_kwh"] = round(delivered, 3)
                if delivered >= float(self.override.get("target_kwh", 0)):
                    next_start = next_window_start(self.config["windows"], now)
                    self.override = {
                        "mode": "pause",
                        "until": next_start.isoformat() if next_start else None,
                        "reason": "energy_target_reached",
                    }
            if self.override:
                mode = self.override.get("mode")
                if mode in {"charge", "energy"}:
                    return {
                        "charging": True,
                        "current_a": self.override.get("current_a", 16),
                        "state": "override_charging",
                    }
                if mode == "pause":
                    return {"charging": False, "state": "override_paused"}

        plan_enabled = bool(self.config.get("enabled"))
        active = active_window(self.config["windows"], now) if plan_enabled else None
        if self._window_energy_reached(active):
            # The occurrence delivered its energy limit: it no longer permits
            # charging, PV surplus included, until it ends.
            return {"charging": False, "state": "window_energy_reached"}
        surplus = self._surplus_desired(now, plan_enabled, active)
        if surplus is not None:
            return surplus

        if not plan_enabled:
            if self.managed_charging:
                return {"charging": False, "state": "override_paused"}
            return None
        if active:
            return {
                "charging": True,
                "current_a": active["current_a"],
                "state": "scheduled_charging",
            }
        return {"charging": False, "state": "waiting"}

    def _surplus_desired(
        self, now: datetime, plan_enabled: bool, active: dict[str, Any] | None
    ) -> dict[str, Any] | None:
        """Let PV surplus own the decision, below any manual override.

        A weekly plan that is enabled acts as a permission window rather than a
        second owner: surplus charging only runs while a window is active, and
        the window's current limit caps what the surplus may request.
        """
        decision = getattr(self.coordinator, "surplus_decision", None)
        if decision is None or decision.state in {SURPLUS_DISABLED, SURPLUS_NO_DATA}:
            if decision is not None and decision.state == SURPLUS_NO_DATA:
                # Measurements went missing: stop instead of guessing.
                if self.managed_charging:
                    return {"charging": False, "state": "surplus_no_data"}
            return None

        if plan_enabled and self.config.get("windows") and active is None:
            if self.managed_charging:
                return {"charging": False, "state": "waiting"}
            return None

        if not decision.charging:
            return {"charging": False, "state": decision.state}

        min_current = float(self.coordinator.model_limits.min_current_a)
        current_a = float(decision.current_a or min_current)
        if active:
            current_a = min(current_a, float(active["current_a"]))
        # The engine ramps in fractions; chargers take whole amperes (the cloud
        # rounds, LAN refuses). Round down so the request never exceeds the
        # surplus and a rounded readback is not taken for a change still pending.
        current_a = max(min_current, float(math.floor(current_a)))
        return {
            "charging": True,
            "current_a": current_a,
            "state": decision.state,
        }

    async def _async_send(
        self,
        action: str,
        expected: dict[str, Any],
        command: Callable[..., Any],
        value: Any,
        *,
        episode: str | None = None,
        previous: Any = None,
    ) -> None:
        now = dt_util.now()
        self.pending = {
            "action": action,
            "expected": expected,
            "requested_at": now.isoformat(),
        }
        if episode is not None:
            self.pending["episode"] = episode
        if previous is not None:
            self.pending["previous"] = previous
        if action == "start":
            self.managed_charging = True
        self.command_status = "pending"
        self._state = "pending"
        await self._async_save()
        self._notify()
        try:
            await command(value)
            await self.coordinator.async_request_refresh()
        except Exception as err:  # Home Assistant surfaces the original command error.
            self.pending = None
            self.command_status = "failed"
            self.retry_after = now + COMMAND_RETRY_DELAY
            self._state = "failed"
            self.last_confirmation = {
                "action": action,
                "failed_at": now.isoformat(),
                "error": str(err),
            }
            await self._async_save()
            self._notify()

    @property
    def state(self) -> str:
        return self._state

    def snapshot(self) -> dict[str, Any]:
        now = dt_util.now()
        active = active_window(self.config["windows"], now)
        upcoming = next_transition(self.config["windows"], now)
        window_energy = self._window_energy_snapshot(now, active)
        return {
            "config_entry_id": self.entry.entry_id,
            "enabled": self.config.get("enabled", False),
            "windows": self.config.get("windows", []),
            "active_window": _serialize_window(active),
            "window_energy": window_energy,
            "next_action": _serialize_event(upcoming),
            "effective_next_action": self._effective_next_action(
                upcoming, window_energy
            ),
            "override": self.override,
            "command_status": self.command_status,
            "pending": self.pending,
            "last_confirmation": self.last_confirmation,
            "retry_after": self.retry_after.isoformat() if self.retry_after else None,
            "managed_charging": self.managed_charging,
        }

    def _effective_next_action(
        self,
        upcoming: dict[str, Any] | None,
        window_energy: dict[str, Any] | None = None,
    ) -> dict[str, Any] | None:
        if self.override:
            mode = self.override.get("mode")
            if mode == "charge":
                return {
                    "source": "override",
                    "action": "stop",
                    "at": self.override.get("until"),
                }
            if mode == "energy":
                return {
                    "source": "override",
                    "action": "energy_target",
                    "target_kwh": self.override.get("target_kwh"),
                    "delivered_kwh": self.override.get("delivered_kwh", 0),
                }
            if mode == "pause":
                return {
                    "source": "override",
                    "action": "resume_plan",
                    "at": self.override.get("until"),
                }
        if window_energy and window_energy.get("reached"):
            resume_at = window_energy.get("resume_at")
            if not resume_at:
                return None
            return {
                "source": "weekly_plan",
                "action": "start",
                "at": resume_at,
                "after": "window_energy_reached",
            }
        if not upcoming:
            return None
        effective = {
            **_serialize_event(upcoming),
            "source": "weekly_plan",
        }
        if window_energy:
            effective["energy_target_kwh"] = window_energy.get("target_kwh")
            effective["energy_delivered_kwh"] = window_energy.get("delivered_kwh")
        return effective

    async def _async_save(self) -> None:
        await self._store.async_save(
            {
                "config": self.config,
                "override": self.override,
                "pending": self.pending,
                "command_status": self.command_status,
                "last_confirmation": self.last_confirmation,
                "retry_after": self.retry_after.isoformat()
                if self.retry_after
                else None,
                "managed_charging": self.managed_charging,
                "current_episode": self.current_episode,
                "window_energy": self.window_energy or {},
                **self._storage_extra(),
            }
        )

    def _storage_extra(self) -> dict[str, Any]:
        return {}


def _serialize_window(window: dict[str, Any] | None) -> dict[str, Any] | None:
    if not window:
        return None
    return {
        key: value.isoformat() if isinstance(value, datetime) else value
        for key, value in window.items()
    }


def _serialize_event(event: dict[str, Any] | None) -> dict[str, Any] | None:
    if not event:
        return None
    return {
        **event,
        "at": event["at"].isoformat(),
    }


def _same_current(first: Any, second: Any) -> bool:
    if first is None or second is None:
        return first is None and second is None
    try:
        return abs(float(first) - float(second)) <= 0.11
    except (TypeError, ValueError):
        return False


def _as_datetime(value: Any) -> datetime | None:
    if not value:
        return None
    try:
        parsed = datetime.fromisoformat(str(value))
    except ValueError:
        return None
    return parsed if parsed.tzinfo else parsed.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
