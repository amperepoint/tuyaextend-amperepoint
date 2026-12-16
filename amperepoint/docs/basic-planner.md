# Basic charging planner (v0.5)

The AmperePoint planner is a Home Assistant-side scheduler. It deliberately
does not encode the weekly plan into Tuya DP19 `local_timer`: the tested Q11
firmware exposes only one whole-hour start/end pair there, while this planner
supports multiple windows, weekdays and minute precision.

## Execution model

Every active window contains weekdays, start/end times and a current limit.
Windows that cross midnight belong to the weekday on which they start. If
windows overlap, the higher `priority` wins; equal priorities prefer the most
recent start.

The desired state is evaluated after startup, every minute, after coordinator
updates and after configuration or override changes. Starting a window uses
three separately confirmed Tuya operations:

1. select `charge_now`,
2. apply the window current limit,
3. enable charging.

Stopping a window disables charging. Each operation stays `pending` until the
coordinator reports the expected state. A missing confirmation fails after 45
seconds and is retried after five minutes. The last result remains visible on
the planner sensor and dashboard card.

## Energy limit per interval (0.6.6)

An interval can carry an optional energy limit (`energy_kwh`, 0.1-200 kWh).
It starts charging as usual and stops once that much energy has been delivered
since the interval started, or at its end, whichever comes first. Example:
22:05-05:55 with 20 kWh charges 20 kWh and stops; if 20 kWh cannot be reached
in time, charging stops at 05:55. Every occurrence counts from zero, so the
next night charges again. An empty limit keeps the interval unlimited.

- After the limit the planner sensor reports `window_energy_reached` until the
  occurrence ends. Its `window_energy` attribute holds the limit, the energy
  delivered so far, whether the meter is readable and, once reached, the next
  start.
- Energy comes from the meter of the manual energy override: the lifetime
  counter when the charger reports one, otherwise the session counter (native
  LAN: the device session counter). A session counter that restarts with a new
  session is followed piece by piece. A lifetime counter that drops or reads
  zero after a power-up, and any step larger than the charger could deliver in
  the elapsed time, is not counted.
- Without an energy reading the interval keeps charging until its end and the
  dashboard says so. Energy before the first valid reading is not counted.
- The count is stored and survives a Home Assistant restart. Energy delivered
  during a manual override inside the interval counts as well. Raising the
  limit resumes charging in the same occurrence; disabling the plan drops the
  count. Changing the start time of a running interval starts a new count.
- A reached limit also ends PV-surplus charging in that interval.

## Manual override

Manual actions take precedence over the weekly plan:

- `charge` runs for the selected number of minutes;
- `energy` records the total/session meter baseline and stops after the
  requested delta in kWh;
- `pause` stops charging until the next planned window;
- `clear` returns immediately to the weekly plan.

The main dashboard Start/Stop button also uses an override while the planner is
enabled, preventing direct commands from fighting the next minute evaluation.

## Persistence and safety

The normalized windows, enabled flag, override and command result are stored
with Home Assistant's `Store` helper under the integration config entry. After
a restart, interrupted commands are reconciled with current reported values and
the desired plan is evaluated again. The planner is disabled with no windows on
first installation, so installing or upgrading alone cannot start a charger.

## Dashboard state model

The card intentionally separates three concepts:

- **Actual HA state** is the last state confirmed by the planner sensor.
- **Draft state** is the enabled switch and intervals currently being edited;
  it takes effect only after saving.
- **Manual override** is shown as a separate active control source with its own
  target, end time or delivered-energy progress.

Unsaved changes expose Save and Discard actions. Invalid intervals are explained
inline and cannot be saved. On narrow cards the weekly editor is collapsed by
default, keeping actual state, the next effective action and manual controls
visible first.

