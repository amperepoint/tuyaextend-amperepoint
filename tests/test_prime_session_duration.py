"""DP102 ``d`` counts tenths of a second from PRIME firmware V9 on.

Tuya device logs (2026-11) show it rising by about 600 per minute while
charging on (V9.1.1)F1.4.2 and (V11.22.0)F2.0.3; the session records of the
same chargers keep whole seconds. Earlier builds are unconfirmed and keep
the previous reading.
"""
from __future__ import annotations

import asyncio
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from support import load_integration_module  # noqa: E402
from test_prime_telemetry import CHARGING_PAYLOAD, _make_coordinator, _state  # noqa: E402

coordinator = load_integration_module("coordinator")
local_source = load_integration_module("local_source")
prime_diagnostics = load_integration_module("prime_diagnostics")

V11_DEVICE_INFORMATION = json.dumps(
    {"r": "Type B, AC 30mA + DC 6mA", "fv": "(V11.22.0)F2.0.3-1.6.84"}
)
# Customer report 2026-11-29: the card showed 3212.8 min for a session of
# about 321 minutes.
CUSTOMER_PAYLOAD = {"L": [2350, 0, 0], "t": 160, "p": 0, "d": 192768, "e": 83, "c": 330}


class DivisorTests(unittest.TestCase):
    def test_firmware_from_v9_counts_tenths_of_a_second(self) -> None:
        divisor = local_source.session_duration_divisor
        self.assertEqual(divisor("(V9.1.1)F1.4.2"), 10)
        self.assertEqual(divisor("(V11.22.20)F2.0.6"), 10)
        self.assertEqual(divisor(V11_DEVICE_INFORMATION), 10)
        self.assertEqual(divisor({"fv": "(V9.1.0)F1.4.1"}), 10)

    def test_older_and_unknown_firmware_keep_the_reading(self) -> None:
        divisor = local_source.session_duration_divisor
        self.assertEqual(divisor("(V8.0.7)F1.3.6"), 1)
        self.assertEqual(divisor("(V7.0.0)F2.0.0"), 1)
        self.assertEqual(divisor(None), 1)
        self.assertEqual(divisor("not a version"), 1)

    def test_v11_product_id_decides_without_firmware(self) -> None:
        self.assertEqual(local_source.session_duration_divisor(None, "skkg3zksmiibll2r"), 10)
        self.assertEqual(local_source.session_duration_divisor(None, "gbmxngploofmhbjc"), 1)


class DecodeTests(unittest.TestCase):
    def test_customer_session_is_about_321_minutes(self) -> None:
        decoded = coordinator._decode_prime_telemetry(CUSTOMER_PAYLOAD, duration_divisor=10)
        self.assertEqual(decoded["session_duration_s"], 19277)

    def test_divisor_travels_with_the_payload(self) -> None:
        payload = {**CUSTOMER_PAYLOAD, "_duration_divisor": 10}
        self.assertEqual(coordinator._decode_prime_telemetry(payload)["session_duration_s"], 19277)

    def test_v8_reading_is_unchanged(self) -> None:
        payload = {**CHARGING_PAYLOAD, "d": 17}
        divisor = local_source.session_duration_divisor("(V8.0.7)F1.3.6")
        decoded = coordinator._decode_prime_telemetry(payload, duration_divisor=divisor)
        self.assertEqual(decoded["session_duration_s"], 17)

    def test_full_update_uses_the_firmware_of_the_source_entity(self) -> None:
        instance = _make_coordinator()
        instance.hass.states._states["sensor.prime_charging_status"] = _state(
            "charging",
            state_code=300,
            telemetry={**CHARGING_PAYLOAD, "d": 192768},
            session_data={"r": [1, 1]},
            device_information=V11_DEVICE_INFORMATION,
        )
        data = asyncio.run(instance._async_update_data())
        self.assertEqual(data["session_duration_s"], 19277)
        self.assertEqual(data["session_duration_min"], 321.3)
        self.assertIn("321 min", data["dp_metadata"]["telemetry"]["meaning"])
        self.assertEqual(data["dp_metadata"]["session_duration_s"]["meaning"], "19276.8 s")
        # The raw view keeps the charger's own number.
        self.assertEqual(data["raw_dp"]["session_duration_s"], 192768)

    def test_last_seen_firmware_survives_a_read_without_dp106(self) -> None:
        instance = _make_coordinator()
        self.assertEqual(instance._prime_duration_divisor(V11_DEVICE_INFORMATION), 10)
        self.assertEqual(instance._prime_duration_divisor(None), 10)


class LanTableTests(unittest.TestCase):
    @staticmethod
    def _duration_row(dps):
        rows = prime_diagnostics.readable_rows(dps)
        return next(row for row in rows if row["dp"] == "102" and row["path"] == "d")

    def test_lan_table_shows_seconds_for_v11(self) -> None:
        row = self._duration_row({"102": json.dumps(CUSTOMER_PAYLOAD), "106": V11_DEVICE_INFORMATION})
        self.assertEqual(row["value"], 19276.8)
        self.assertEqual(row["unit"], "s")

    def test_lan_table_keeps_v8_reading(self) -> None:
        dps = {"102": json.dumps({**CHARGING_PAYLOAD, "d": 17}),
               "106": json.dumps({"fv": "(V8.0.7)F1.3.6"})}
        self.assertEqual(self._duration_row(dps)["value"], 17)

    def test_explicit_divisor_wins_over_a_missing_dp106(self) -> None:
        rows = prime_diagnostics.readable_rows({"102": json.dumps(CUSTOMER_PAYLOAD)}, duration_divisor=10)
        row = next(row for row in rows if row["dp"] == "102" and row["path"] == "d")
        self.assertEqual(row["value"], 19276.8)


if __name__ == "__main__":
    unittest.main()
