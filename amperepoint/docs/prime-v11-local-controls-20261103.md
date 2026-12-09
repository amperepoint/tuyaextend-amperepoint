# Wallbox PRIME firmware V11.22: LAN controls

Firmware `(V11.22.20)F2.0.6`, product ID `skkg3zksmiibll2r`, Tuya LAN 3.5. The
app shows it with the new panel ("SmartApp version 2.0.0"); after the update
the wallbox is paired again and registers under this product ID. A customer
unit reports `(V11.22.0)F2.0.3-1.6.83` in the app, so builds of the family
differ.

## Layout

The split layout of `(V7.0.0)F2.0.0`, extended: DP102 keeps `L`, `t`, `p`, `d`,
`e` and adds `c`, `s`, `p3`, `duty`, `tduty`; DP117 keeps two-item phase arrays
and `cp`, and adds `gd`, `duty`, `dpn`; DP154 is boolean. New DPs: 114, 115,
116, 118, 121, 160, 161. DP109 reports state letters (`STATE_C` observed)
and `PAUSE`.
Fixture: `amperepoint/observations/prime-split-v11-22-20-charging-20261102.json`.

## Verified on hardware on 2026-11-03

Vehicle connected (`STATE_C`), immediate mode (`DP151.m = 0`), DP152 = 16.

| Command | Device response | Readback |
| --- | --- | --- |
| DP150 = 10, 12, 16 | `{"150": value}` | DP150 = value; DP151 `c` unchanged |
| DP140 = false | `{"101": 204}` | DP140 false, DP101 204, DP109 `PAUSE` |
| DP140 = true | `{"101": 300}` | DP140 true, DP101 300, DP109 `STATE_C` |

DP101 read 370 while the vehicle drew 3.1 A on 2026-11-02, so start is
confirmed by DP140 together with DP101 not being a pause code (201/204),
not by a fixed DP101 value. A non-preset current (12 A) is accepted.

The same checks passed with the integration code itself (`read_local` and
`write_local` against the wallbox): current 10 A and 16 A, pause and resume,
each confirmed in about 2 s, and 20 A refused before anything was sent.

## Detection

`prime_split_v11` requires a V11.22 firmware string in DP106
(`(V11.22.x)F2.0.y`, any suffix), integer DP150 and DP152 in 6..80, and
DP140 boolean when it is reported (see "After power-up" below). A read
missing DP102/DP109 is still accepted as the split layout when DP106 or the
product ID identifies V11.22. Reads are repeated, at most three times, until
DP102, DP106 and DP109 are present, because TinyTuya returns the first
message with data, which can be an unsolicited update.

## After power-up: no DP140 until charging starts (2026-12-09)

Office wallbox, same firmware, after power-up with no charging yet. At 10:07
and 10:12 the LAN state held neither DP140 nor DP102: 18 DPs besides 112/113,
`STATE_A`, immediate mode
(`amperepoint/observations/prime-split-v11-22-20-power-up-20261209.json`).
Tuya MCU frames read over SWD showed the reason. From power-up to 10:43 the
MCU never reported DP140, and a DP140 command sent over LAN in `STATE_B`
reached the MCU without any answer. A DP150 command was confirmed by the MCU
at once and returned over LAN in about 2 s. Once charging started (about
11:00), the MCU reported DP140.

0.6.4 required a reported DP140 for the split profile. Such a read made the
entry read-only, the options form refused LAN controls with `local_unsupported`
and the current limit was refused before anything was sent. The current,
switch, mode and target-energy entities and the HA planner are created only
for verified controls, so when HA started in this state they were missing
until the next restart. Now:

- DP140 may be missing from a split read; when present it must be boolean,
  otherwise no profile is recognized. Without DP140, a packed-shaped DP102
  (`L1`) is never taken as split.
- The current limit (DP150) works without DP140 and is still confirmed by
  readback.
- Start/pause (DP140) needs DP140 in the fresh preflight read. Without it the
  command fails as `local_switch_not_observed` and nothing is sent. The switch
  entity stays unknown, so the dashboard has no Start button (as before); it
  now shows the charging state as unknown and says when start/pause will work.
- Setup and the options form offer LAN controls for such a read.

The same logic ran on 2026-12-09 as a local patch of 0.6.4, checked against the
MCU frames: the HA current slider 16, 15, 16 A, each value confirmed; start
from HA refused without a command; during charging, pause (DP101 204, DP140
false, `PAUSE`) and resume (DP140 true, `STATE_C`) from HA confirmed.

## Limits

The current ceiling stays at 16 A, further limited by DP152; the meaning of
DP152 is not proven. `STATE_A` (no vehicle) was observed after power-up on
2026-12-09.
`(V11.22.0)F2.0.3` was not tested directly; every command is still confirmed
by readback, so a build that behaves differently fails as unconfirmed rather
than silently.
