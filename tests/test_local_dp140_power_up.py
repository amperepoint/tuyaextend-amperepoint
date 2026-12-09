"""PRIME split firmware may report no DP140 after power-up.

(V11.22.20)F2.0.6, 2026-12-09: from power-up until charging started the
charger reported no DP140 and left a DP140 command unanswered, but confirmed
DP150 (Tuya MCU frames read over SWD). The current limit stays controllable;
start/pause waits for a reported DP140 and is never sent without it.
"""
from __future__ import annotations

import asyncio
from copy import deepcopy
from datetime import UTC, datetime, timedelta
import json
from pathlib import Path
import sys
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).parent))
from support import HomeAssistantError, _Store, load_integration_module
from test_local_flow import CREDENTIALS, Flow, flow_module
from test_prime_firmware_compatibility import charger

local = load_integration_module("local_source")
const = load_integration_module("const")
coordinator_module = load_integration_module("coordinator")
planner_module = load_integration_module("local_planner")
ROOT = Path(__file__).resolve().parents[1]


def observation(name):
    path = ROOT / "amperepoint/observations" / name
    return json.loads(path.read_text(encoding="utf-8"))["dps"]


POWER_UP = observation("prime-split-v11-22-20-power-up-20261209.json")
CHARGING = observation("prime-split-v11-22-20-charging-20261102.json")
PACKED = observation("prime-packed-tester-20260911.json")
V11_PID = "skkg3zksmiibll2r"
CONFIG = {**CREDENTIALS, "local_control_profile": local.CONTROL_PROFILE}


class DetectionTests(unittest.TestCase):
    def test_power_up_read_keeps_the_current_contract_but_not_start_pause(self):
        dps, family = local.validate_snapshot({"dps": POWER_UP})
        self.assertEqual(family, "prime_split")
        self.assertNotIn("140", dps)
        self.assertNotIn("102", dps)
        self.assertEqual(local.detected_control_profile(dps, family), local.CONTROL_PROFILE)
        self.assertTrue(local.control_supported(CONFIG, dps, family))
        self.assertFalse(local.switch_observed(dps, family))
        self.assertIsNone(local.charging_enabled(dps, family))

    def test_reported_dp140_keeps_start_pause(self):
        for value in (True, False):
            dps = {**CHARGING, "140": value}
            self.assertEqual(local.detected_control_profile(dps, "prime_split"), local.CONTROL_PROFILE)
            self.assertTrue(local.switch_observed(dps, "prime_split"))
            self.assertIs(local.charging_enabled(dps, "prime_split"), value)

    def test_dp140_of_another_type_is_no_contract(self):
        for value in (None, "true", "false", 1, 0, {}, [True]):
            with self.subTest(value=value):
                dps = {**POWER_UP, "140": value}
                self.assertIsNone(local.detected_control_profile(dps, "prime_split"))
                self.assertFalse(local.control_supported(CONFIG, dps, "prime_split"))
                self.assertFalse(local.switch_observed(dps, "prime_split"))

    def test_without_dp140_the_current_contract_is_still_required(self):
        for changes in ({"150": None}, {"150": 16.0}, {"152": None}, {"152": True},
                        {"152": 5}, {"152": 81}):
            with self.subTest(changes=changes):
                self.assertIsNone(local.detected_control_profile({**POWER_UP, **changes}, "prime_split"))

    def test_packed_telemetry_without_dp140_is_never_split(self):
        self.assertIsNone(local.detected_control_profile(PACKED, "prime_split"))
        self.assertEqual(local.detected_control_profile(PACKED, "prime_packed"), local.PACKED_CONTROL_PROFILE)
        # Packed firmware keeps DP140 write-only; DP101/109 confirm start/pause.
        self.assertTrue(local.switch_observed(PACKED, "prime_packed"))


class WriteTests(unittest.TestCase):
    def test_current_limit_is_written_and_confirmed_without_dp140(self):
        # Hardware, 2026-12-09: the HA slider 16 -> 15 -> 16 A, each confirmed.
        with charger(POWER_UP) as (state, commands):
            result = local.write_local(CONFIG, "charge_cur_set", 15)
            self.assertEqual(result["dps"]["150"], 15)
            self.assertNotIn("140", result["dps"])
            local.write_local(CONFIG, "charge_cur_set", 16)
        self.assertEqual(commands, [(150, 15), (150, 16)])
        self.assertEqual(state["152"], 16)

    def test_start_and_pause_are_refused_before_anything_is_sent(self):
        for mode in (0, 2):
            dps = {**POWER_UP, "151": json.dumps({"m": mode, "c": 16})}
            with charger(dps) as (state, commands):
                for value in (True, False):
                    with self.subTest(mode=mode, value=value), \
                            self.assertRaisesRegex(local.LocalConnectionError, "local_switch_not_observed"):
                        local.write_local(CONFIG, "switch", value)
            self.assertEqual(commands, [])
            self.assertNotIn("140", state)

    def test_start_pause_works_once_dp140_is_reported(self):
        # Hardware, 2026-12-09 11:00: charging reported DP140, HA paused and resumed it.
        reported = {**POWER_UP, "101": 300, "109": "STATE_C", "140": True}
        with charger(reported) as (_, commands):
            local.write_local(CONFIG, "switch", False)
            result = local.write_local(CONFIG, "switch", True)
        self.assertEqual(commands, [(140, False), (140, True)])
        self.assertIs(result["dps"]["140"], True)


class NativeSourceTests(unittest.IsolatedAsyncioTestCase):
    def source(self, dps):
        async def execute(fn, *args):
            return fn(*args)
        hass = SimpleNamespace(async_add_executor_job=execute,
                               config_entries=SimpleNamespace(async_update_entry=lambda *a, **kw: None))
        source = local.NativeLocalSource(hass, SimpleNamespace(data=dict(CONFIG), options={}))
        source.dps, source.family, source.available = deepcopy(dps), "prime_split", True
        return source

    async def test_controls_exist_while_the_switch_state_is_unknown(self):
        source = self.source(POWER_UP)
        self.assertTrue(source.controls_verified)
        self.assertTrue(source.writable("charge_cur_set"))
        # The switch entity is created now and shows its state once DP140 arrives.
        self.assertTrue(source.writable("switch"))
        self.assertFalse(source.switch_observed)
        self.assertIsNone(source.raw("switch"))
        self.assertEqual(source.definition("charge_cur_set")["max"], 16)

    async def test_refused_start_has_a_readable_error_and_sends_nothing(self):
        source = self.source(POWER_UP)
        with charger(POWER_UP) as (_, commands), self.assertRaises(HomeAssistantError) as err:
            await source.async_send("switch", True)
        self.assertEqual(commands, [])
        self.assertIn("local_switch_not_observed", str(err.exception))
        self.assertIn("Nothing was sent", str(err.exception))
        self.assertEqual((source.command_status, source.command_error), ("failed", "local_switch_not_observed"))

    async def test_current_limit_from_ha_is_confirmed(self):
        source = self.source(POWER_UP)
        with charger(POWER_UP) as (_, commands):
            await source.async_send("charge_cur_set", 15)
        self.assertEqual(commands, [(150, 15)])
        self.assertEqual((source.command_status, source.dps["150"]), ("confirmed", 15))
        self.assertFalse(source.switch_observed)


class CoordinatorDataTests(unittest.TestCase):
    def update(self, config, dps):
        async def execute(fn, *args):
            return fn(*args)
        entry = SimpleNamespace(data={const.CONF_SOURCE_INTEGRATION: local.LOCAL_SOURCE, **config},
                                options={}, entry_id="test-entry", title="Test")
        hass = SimpleNamespace(states=SimpleNamespace(get=lambda _: None), async_add_executor_job=execute,
                               config_entries=SimpleNamespace(async_update_entry=lambda *a, **kw: None))
        obj = coordinator_module.AmperePointCoordinator(hass, entry)
        obj._store = _Store()
        snapshot = {"host": config["local_host"], "dps": deepcopy(dps), "family": "prime_split"}
        with patch.object(local, "read_local", return_value=snapshot):
            return asyncio.run(obj._async_update_data())

    def test_dashboard_data_tells_limit_from_start_pause(self):
        data = self.update(CONFIG, POWER_UP)
        self.assertFalse(data["read_only"])
        self.assertIs(data["local_switch_observed"], False)
        self.assertIsNone(data["switch_enabled"])
        self.assertEqual(data["current_limit_a"], 16)
        reported = self.update(CONFIG, {**CHARGING, "140": True})
        self.assertIs(reported["local_switch_observed"], True)
        self.assertIs(reported["switch_enabled"], True)

    def test_read_only_entry_has_no_start_pause_flag(self):
        data = self.update({**CREDENTIALS, "local_control_profile": None}, POWER_UP)
        self.assertTrue(data["read_only"])
        self.assertIsNone(data["local_switch_observed"])


class OnboardingTests(unittest.IsolatedAsyncioTestCase):
    async def test_setup_after_power_up_offers_controls_without_commands(self):
        with charger(POWER_UP) as (_, commands):
            flow = Flow()
            form = await flow.async_step_local_manual({**CREDENTIALS, "local_product_id": V11_PID})
            self.assertEqual(form["step_id"], "local_confirm")
            entry = await flow.async_step_local_confirm({})
        self.assertEqual(entry["data"]["local_control_profile"], local.CONTROL_PROFILE)
        self.assertEqual(commands, [])

    async def test_options_can_enable_controls_after_power_up(self):
        # 0.6.3/0.6.4 refused this with local_unsupported on a read without DP140.
        updated = []
        options = flow_module.NativeLocalOptionsMixin()
        options._config_entry = SimpleNamespace(
            data={**CREDENTIALS, "local_control_profile": None}, options={}, entry_id="test-entry")

        async def execute(fn, *args):
            return fn(*args)

        async def reload(entry_id):
            pass

        options.hass = SimpleNamespace(async_add_executor_job=execute,
            config_entries=SimpleNamespace(async_update_entry=lambda entry, **kw: updated.append(kw),
                                            async_reload=reload))
        options.async_abort = lambda **kw: kw
        with charger(POWER_UP) as (_, commands):
            result = await options.async_step_local_connection({"enable_test_controls": True})
        self.assertEqual(result["reason"], "local_updated")
        self.assertEqual(updated[0]["data"]["local_control_profile"], local.CONTROL_PROFILE)
        self.assertEqual(commands, [])


class PowerUpCoordinator:
    """What the planner sees while the charger has not reported DP140."""

    def __init__(self):
        self.data = dict(source_online=True, work_mode="charge_now", current_limit_a=16,
                         switch_enabled=None, local_session_energy_kwh=0)
        self.model_limits = SimpleNamespace(min_current_a=6, max_current_a=16)
        self.requests = []

    def dp_definition(self, code):
        return {"max": 16}

    async def async_set_charging(self, enabled):
        # NativeLocalSource refuses before anything reaches the charger.
        self.requests.append(("switch", enabled))
        raise HomeAssistantError("AmperePoint Local: local_switch_not_observed")

    async def async_set_current_limit(self, value):
        self.requests.append(("current", value))
        self.data["current_limit_a"] = value

    async def async_set_work_mode(self, mode):
        raise AssertionError("the planner must not write the device mode")

    async def async_request_refresh(self):
        pass


class PlannerTests(unittest.IsolatedAsyncioTestCase):
    def make(self):
        return planner_module.AmperePointLocalPlanner(
            SimpleNamespace(), SimpleNamespace(entry_id="test"), PowerUpCoordinator())

    async def test_window_sets_the_current_and_retries_start_later(self):
        planner = self.make()
        now = datetime.now(UTC)  # The test stubs evaluate windows in UTC.
        window = dict(id="w1", days=[now.weekday()], start=(now - timedelta(minutes=1)).strftime("%H:%M"),
                      end=(now + timedelta(minutes=5)).strftime("%H:%M"), current_a=8)
        await planner.async_set_config(True, [window])
        await planner.async_evaluate("readback")
        await planner.async_evaluate("readback")
        self.assertEqual(planner.coordinator.requests, [("current", 8), ("switch", True)])
        self.assertEqual(planner.command_status, "failed")
        self.assertIsNotNone(planner.retry_after)
        self.assertIn("local_switch_not_observed", planner.last_confirmation["error"])

    async def test_pause_with_unknown_switch_sends_nothing(self):
        planner = self.make()
        await planner.async_user_charging(False)
        self.assertEqual(planner.coordinator.requests, [])

    async def test_manual_start_reports_the_refusal(self):
        planner = self.make()
        with self.assertRaises(HomeAssistantError):
            await planner.async_user_charging(True)
        self.assertEqual(planner.coordinator.requests, [("switch", True)])


if __name__ == "__main__":
    unittest.main()
