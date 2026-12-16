from __future__ import annotations

import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
import sys

sys.path.insert(
    0,
    str(Path(__file__).resolve().parent),
)

from support import load_integration_module  # noqa: E402

planner_model = load_integration_module("planner_model")
PlannerConfigError = planner_model.PlannerConfigError
active_window = planner_model.active_window
matches_expected = planner_model.matches_expected
merged_blocks = planner_model.merged_blocks
next_event = planner_model.next_event
next_window_start = planner_model.next_window_start
normalize_windows = planner_model.normalize_windows
planner_transitions = planner_model.planner_transitions


WARSAW = timezone(timedelta(hours=2))


class PlannerModelTests(unittest.TestCase):
    def setUp(self) -> None:
        self.windows = normalize_windows(
            [
                {
                    "id": "night",
                    "days": [0, 1, 2, 3, 4],
                    "start": "22:15",
                    "end": "06:45",
                    "current_a": 16,
                },
                {
                    "id": "weekend",
                    "days": [5, 6],
                    "start": "10:05",
                    "end": "12:35",
                    "current_a": 10,
                },
            ]
        )

    def test_cross_midnight_window_uses_previous_weekday(self) -> None:
        tuesday_morning = datetime(2026, 7, 14, 6, 30, tzinfo=WARSAW)
        active = active_window(self.windows, tuesday_morning)
        self.assertEqual(active["id"], "night")
        self.assertEqual(active["active_end"].strftime("%H:%M"), "06:45")

    def test_minute_precision_and_next_event(self) -> None:
        monday = datetime(2026, 7, 13, 22, 14, tzinfo=WARSAW)
        event = next_event(self.windows, monday)
        self.assertEqual(event["action"], "start")
        self.assertEqual(event["at"].strftime("%H:%M"), "22:15")

    def test_rejects_equal_boundaries_and_invalid_current(self) -> None:
        with self.assertRaises(PlannerConfigError):
            normalize_windows(
                [{"days": [0], "start": "10:00", "end": "10:00", "current_a": 16}]
            )
        with self.assertRaises(PlannerConfigError):
            normalize_windows(
                [{"days": [0], "start": "10:00", "end": "11:00", "current_a": 2}]
            )

    def test_command_confirmation_uses_numeric_tolerance(self) -> None:
        data = {"switch_enabled": True, "current_limit_a": 15.95}
        self.assertTrue(
            matches_expected(data, {"switch_enabled": True, "current_limit_a": 16})
        )
        self.assertFalse(matches_expected(data, {"switch_enabled": False}))


def _window(id_, days, start, end, current=16, priority=0):
    return {
        "id": id_,
        "days": days,
        "start": start,
        "end": end,
        "current_a": current,
        "priority": priority,
    }


def _at(day, clock):
    hour, minute = map(int, clock.split(":"))
    # 2026-07-16 is a Thursday (weekday 3).
    return datetime(2026, 7, 16 + day, hour, minute, tzinfo=WARSAW)


THURSDAY = [3]
FRIDAY = [4]
EVERY_DAY = list(range(7))


class PlannerOverlapTests(unittest.TestCase):
    def test_contained_interval_charges_without_interruption(self) -> None:
        windows = normalize_windows(
            [
                _window("outer", THURSDAY, "10:00", "12:00", 16),
                _window("inner", THURSDAY, "10:00", "11:00", 8),
            ]
        )
        for minute in range(0, 120):
            moment = _at(0, "10:00") + timedelta(minutes=minute)
            self.assertIsNotNone(active_window(windows, moment), moment)
        self.assertIsNone(active_window(windows, _at(0, "12:00")))
        events = [
            event
            for event in planner_transitions(windows, _at(0, "10:30"))
            if event["action"] == "stop"
        ]
        self.assertEqual(events[0]["at"], _at(0, "12:00"))

    def test_touching_intervals_merge_into_one_block(self) -> None:
        windows = normalize_windows(
            [
                _window("first", THURSDAY, "10:00", "11:00"),
                _window("second", THURSDAY, "11:00", "12:00"),
            ]
        )
        blocks = [
            block
            for block in merged_blocks(windows, _at(0, "09:00"), days_ahead=0)
            if block["start"].day == 16
        ]
        self.assertEqual(len(blocks), 1)
        self.assertEqual(blocks[0]["start"], _at(0, "10:00"))
        self.assertEqual(blocks[0]["end"], _at(0, "12:00"))

    def test_duplicate_intervals_merge_into_one_block(self) -> None:
        windows = normalize_windows(
            [
                _window("a", THURSDAY, "10:00", "12:00"),
                _window("b", THURSDAY, "10:00", "12:00"),
            ]
        )
        blocks = [
            block
            for block in merged_blocks(windows, _at(0, "09:00"), days_ahead=0)
            if block["start"].day == 16
        ]
        self.assertEqual(len(blocks), 1)

    def test_partial_overlap_chain_merges(self) -> None:
        windows = normalize_windows(
            [
                _window("a", THURSDAY, "10:00", "11:30"),
                _window("b", THURSDAY, "11:00", "13:00"),
                _window("c", THURSDAY, "12:45", "14:00"),
            ]
        )
        blocks = [
            block
            for block in merged_blocks(windows, _at(0, "09:00"), days_ahead=0)
            if block["start"].day == 16
        ]
        self.assertEqual(len(blocks), 1)
        self.assertEqual(blocks[0]["end"], _at(0, "14:00"))

    def test_chain_crossing_midnight_merges(self) -> None:
        windows = normalize_windows(
            [
                _window("night", THURSDAY, "22:00", "06:00"),
                _window("morning", FRIDAY, "05:00", "08:00"),
            ]
        )
        transitions = planner_transitions(windows, _at(0, "23:00"))
        self.assertEqual(transitions[0]["action"], "stop")
        self.assertEqual(transitions[0]["at"], _at(1, "08:00"))
        self.assertIsNotNone(active_window(windows, _at(1, "06:30")))

    def test_winner_is_deterministic_regardless_of_order(self) -> None:
        first = normalize_windows(
            [
                _window("low", THURSDAY, "10:00", "12:00", 8),
                _window("high", THURSDAY, "10:00", "11:00", 16),
            ]
        )
        second = normalize_windows(
            [
                _window("high", THURSDAY, "10:00", "11:00", 16),
                _window("low", THURSDAY, "10:00", "12:00", 8),
            ]
        )
        moment = _at(0, "10:30")
        self.assertEqual(active_window(first, moment)["id"], "high")
        self.assertEqual(active_window(second, moment)["id"], "high")
        self.assertEqual(active_window(first, _at(0, "11:30"))["id"], "low")

    def test_priority_beats_current_and_later_start_wins(self) -> None:
        priority = normalize_windows(
            [
                _window("prio", THURSDAY, "10:00", "12:00", 8, priority=1),
                _window("fast", THURSDAY, "10:00", "12:00", 16),
            ]
        )
        self.assertEqual(active_window(priority, _at(0, "10:30"))["id"], "prio")
        specific = normalize_windows(
            [
                _window("all-day", THURSDAY, "08:00", "20:00", 6),
                _window("peak", THURSDAY, "17:00", "19:00", 16),
            ]
        )
        self.assertEqual(active_window(specific, _at(0, "18:00"))["id"], "peak")

    def test_pause_target_skips_starts_inside_the_current_block(self) -> None:
        windows = normalize_windows(
            [
                _window("outer", EVERY_DAY, "10:00", "12:00"),
                _window("inner", EVERY_DAY, "10:30", "11:00"),
            ]
        )
        self.assertEqual(
            next_window_start(windows, _at(0, "10:15")), _at(1, "10:00")
        )


class PlannerTransitionTests(unittest.TestCase):
    def test_higher_priority_inner_interval_yields_current_transitions(self) -> None:
        windows = normalize_windows(
            [
                _window("outer", THURSDAY, "10:00", "12:00", 10),
                _window("inner", THURSDAY, "10:30", "11:00", 16, priority=1),
            ]
        )
        transitions = planner_transitions(windows, _at(0, "09:00"))
        expected = [
            ("start", _at(0, "10:00"), 10.0),
            ("set_current", _at(0, "10:30"), 16.0),
            ("set_current", _at(0, "11:00"), 10.0),
            ("stop", _at(0, "12:00"), None),
        ]
        actual = [
            (item["action"], item["at"], item.get("current_a"))
            for item in transitions[: len(expected)]
        ]
        self.assertEqual(actual, expected)

    def test_transitions_only_contain_future_actions(self) -> None:
        windows = normalize_windows(
            [
                _window("outer", THURSDAY, "10:00", "12:00", 10),
                _window("inner", THURSDAY, "10:30", "11:00", 16, priority=1),
            ]
        )
        transitions = planner_transitions(windows, _at(0, "10:45"))
        self.assertEqual(transitions[0]["action"], "set_current")
        self.assertEqual(transitions[0]["at"], _at(0, "11:00"))
        self.assertEqual(transitions[0]["current_a"], 10.0)

    def test_same_current_intervals_produce_no_set_current(self) -> None:
        windows = normalize_windows(
            [
                _window("first", THURSDAY, "10:00", "11:00", 16),
                _window("second", THURSDAY, "11:00", "12:00", 16),
            ]
        )
        transitions = planner_transitions(windows, _at(0, "09:00"))
        actions = [item["action"] for item in transitions[:2]]
        self.assertEqual(actions, ["start", "stop"])


class WindowEnergyLimitTests(unittest.TestCase):
    BASE = _window("night", EVERY_DAY, "22:05", "05:55")

    def test_energy_limit_is_optional(self) -> None:
        for empty in ({}, {"energy_kwh": None}, {"energy_kwh": ""}, {"energy_kwh": "  "}):
            with self.subTest(empty=empty):
                window = normalize_windows([{**self.BASE, **empty}])[0]
                self.assertNotIn("energy_kwh", window)

    def test_energy_limit_is_normalized_and_survives_a_second_pass(self) -> None:
        windows = normalize_windows([{**self.BASE, "energy_kwh": "20"}])
        self.assertEqual(windows[0]["energy_kwh"], 20.0)
        self.assertEqual(normalize_windows(windows)[0]["energy_kwh"], 20.0)

    def test_invalid_energy_limits_are_rejected(self) -> None:
        for invalid in (0, 0.05, 200.5, -1, "abc", True, float("nan"), float("inf")):
            with self.subTest(invalid=invalid), self.assertRaises(PlannerConfigError):
                normalize_windows([{**self.BASE, "energy_kwh": invalid}])

    def test_active_windows_lists_every_covering_occurrence(self) -> None:
        windows = normalize_windows(
            [
                _window("outer", THURSDAY, "22:00", "06:00"),
                _window("inner", THURSDAY, "23:00", "01:00", priority=1),
            ]
        )
        now = _at(0, "23:30")
        keys = {
            planner_model.occurrence_key(window)
            for window in planner_model.active_windows(windows, now)
        }
        self.assertEqual(
            keys,
            {
                "window:outer:2026-07-16T22:00:00+02:00",
                "window:inner:2026-07-16T23:00:00+02:00",
            },
        )
        self.assertEqual(active_window(windows, now)["id"], "inner")

    def test_upcoming_boundaries_lie_after_now_in_order(self) -> None:
        windows = normalize_windows([_window("night", THURSDAY, "22:05", "05:55")])
        boundaries = planner_model.upcoming_boundaries(windows, _at(0, "23:00"))
        self.assertEqual(boundaries[:2], [_at(1, "05:55"), _at(7, "22:05")])
        self.assertEqual(boundaries, sorted(boundaries))


class EnergyAccumulationTests(unittest.TestCase):
    STEP = timedelta(minutes=10)
    MAX_POWER_KW = 22.08

    def _feed(self, readings, *, resets, meter="meter"):
        budget = {"delivered_kwh": 0.0}
        now = _at(0, "22:05")
        for reading in readings:
            planner_model.accumulate_energy(
                budget,
                meter,
                reading,
                now,
                resets=resets,
                max_power_kw=self.MAX_POWER_KW,
            )
            now += self.STEP
        return budget

    def test_first_reading_only_sets_the_reference(self) -> None:
        budget = self._feed([1200.0], resets=False)
        self.assertEqual(budget["delivered_kwh"], 0.0)
        self.assertEqual(budget["last_meter_kwh"], 1200.0)
        self.assertTrue(budget["meter_available"])

    def test_lifetime_counter_ignores_zero_after_power_on_and_drops(self) -> None:
        # +1.5, a zero after a power cut is skipped, +1.5, a drop only moves
        # the reference, +1.0.
        budget = self._feed(
            [1200.0, 1201.5, 0.0, 1201.5, 1203.0, 1190.0, 1191.0], resets=False
        )
        self.assertAlmostEqual(budget["delivered_kwh"], 4.0)

    def test_session_counter_restart_counts_the_new_session(self) -> None:
        self.assertAlmostEqual(
            self._feed([5.0, 6.0, 0.0, 2.0], resets=True)["delivered_kwh"], 3.0
        )
        # The restart was missed and the new session already metered 1.2 kWh.
        self.assertAlmostEqual(
            self._feed([5.0, 6.0, 1.2], resets=True)["delivered_kwh"], 2.2
        )

    def test_implausible_jump_is_not_counted(self) -> None:
        # 5399.5 kWh in ten minutes cannot come from one charger.
        budget = self._feed([0.5, 5400.0, 5401.0], resets=False)
        self.assertAlmostEqual(budget["delivered_kwh"], 1.0)

    def test_missing_reading_keeps_the_count_and_flags_the_meter(self) -> None:
        budget = self._feed([10.0, 11.0, None], resets=True)
        self.assertAlmostEqual(budget["delivered_kwh"], 1.0)
        self.assertFalse(budget["meter_available"])
        self.assertEqual(budget["last_meter_kwh"], 11.0)

    def test_another_meter_only_sets_a_new_reference(self) -> None:
        budget = {"delivered_kwh": 0.0}
        now = _at(0, "22:05")
        readings = [
            ("session_energy_kwh", 3.0, True),
            ("session_energy_kwh", 4.0, True),
            ("total_energy_kwh", 1500.0, False),
            ("total_energy_kwh", 1502.0, False),
        ]
        for meter, reading, resets in readings:
            planner_model.accumulate_energy(
                budget, meter, reading, now, resets=resets, max_power_kw=22.08
            )
            now += self.STEP
        self.assertAlmostEqual(budget["delivered_kwh"], 3.0)


if __name__ == "__main__":
    unittest.main()
