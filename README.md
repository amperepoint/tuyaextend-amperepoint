# Ampere Point - Tuya dashboard

Home Assistant / HACS workspace for AmperePoint EV chargers using Tuya.

## Q Series and Wallbox PRIME

| Series | Recommended connection | Why |
| --- | --- | --- |
| **Q Series** | **Tuya Cloud**, using the official HA Tuya integration | Broader currently supported DP/feature coverage in AmperePoint than our local profiles; no local key needed |
| **Wallbox PRIME** | **AmperePoint Local (LAN)**, built into this integration | Local Tuya readings and verified controls without separate Tuya Local/LocalTuya |

For Q Series, cloud coverage depends on product generation and firmware. We
use available Tuya runtime DPS even when they have no official HA entities,
but do not claim every product DP is exposed by the cloud. Xtend is optional.
For PRIME, cloud alone does not supply the full telemetry used by this panel.

**PL:** Q Series — zalecamy Tuya Cloud ze względu na szerszy obsługiwany zakres
DP w naszym dodatku. PRIME — lokalna obsługa Tuya jest wbudowana, bez instalowania
osobnego Tuya Local. Zakres sterowania zależy od zweryfikowanego firmware i DP.

<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=amperepoint&repository=tuyaextend-amperepoint&category=integration">
    <img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open Repository on HACS">
  </a>
</p>

## Manuals

- [English installation manual](INSTALL.en.md)
- [Polska instrukcja instalacji](INSTALL.pl.md)

## Quick Start (Q Series / cloud)

1. Add the charger to the Tuya Smart / Smart Life app.
2. Configure the official Home Assistant Tuya integration first.
3. Install this repository through HACS as a custom integration.
4. Restart Home Assistant. This is required after every first HACS installation.
5. Add `AmperePoint` from Home Assistant integrations.
6. Choose automatic setup and select the detected charger. The integration
   creates one shared `Ampere Point - Tuya dashboard` sidebar panel and adopts the remaining
   detected chargers automatically; every charger is available from the
   device selector on the panel.

Full installation manuals: [`INSTALL.en.md`](INSTALL.en.md) / [`INSTALL.pl.md`](INSTALL.pl.md).

## Wallbox Prime setup through AmperePoint

Release `0.5.38` includes **AmperePoint Local (LAN)** directly in
this integration; a separate Tuya Local installation is not required. After
installing/restarting HA, choose **Add integration → AmperePoint → AmperePoint
Local (LAN)**. Import connection details from an already configured official
Tuya integration, or enter the device ID, local key and protocol manually.
An empty IP requests LAN discovery; Docker/VLAN networks may require a manual IP.

Controls are selected by the PRIME telemetry layout and available control DPs,
not a firmware allowlist. Firmware updates and additional DPs do not disable an
unchanged DP140/150 contract. Split uses the reported boolean DP140 and integer
DP150/152; packed uses DP101/109 to confirm its write-only DP140. Current remains
capped at the smaller of 16 A and the device's installation limit; the packed
adapter retains its validated installation-limit range of 6–16 A.
For an existing read-only entry, reopen its local connection options and enable
LAN controls; the connection is checked again before applying the profile.
Explicit read-only settings are preserved. New compatible entries offer controls
during onboarding, without sending any commands. Existing V11 control entries
remain compatible with the shared split adapter.

The panel provides charge-now, energy-target and weekly-schedule modes through
the **Home Assistant planner**, not by programming the charger's native timer.
HA must remain running and reachable; keep the device in immediate mode with
its own schedules disabled. Plan windows, current limits and energy budgets
are persisted. Only DP140/150 are written; installation limits and protections
are not changed. Every command requires independent device-state confirmation.

Both firmware profiles have been tested with an EVSE tester **without load**.
Energy-target cutoff accuracy and nonzero phase/energy measurements still need
a real charging session. Available telemetry is shown in readable LAN tables;
missing CP at zero load is unknown, not proof of disconnection. PID is displayed
in the footer, separately from private device identity and keys.
See the [packed PRIME test report](amperepoint/docs/prime-packed-local-controls-20260911.md)
for the mapping, evidence and remaining limits. Older Tuya Local profile files
remain available for existing separate installations, but are not needed for
the native AmperePoint LAN path.

## Home Assistant Energy (0.5.39)

Each charger now provides **Charging energy / Energia ładowania**, a persisted
`kWh` / `total_increasing` consumption sensor for HA Energy and Recorder.
Expand **Energy in Home Assistant** above the dashboard footer to find its exact
entity ID and setup link. Add it once under individual devices, not grid import.

**Upgrade note:** use this new sensor instead of the old session/source-energy
entities in Energy. Their values and IDs remain, but those snapshots no longer
generate long-term statistics. Old statistics are not deleted or merged.
The new meter starts at zero; gaps and source changes have explicit limitations.

**PL:** Nowa **Energia ładowania** współpracuje z panelem Energia HA. Nie dodawaj
obok niej energii sesji ani licznika źródłowego — powodowałoby to podwójne liczenie.
Stare identyfikatory i odczyty pozostają; nowa encja tworzy osobną historię.

[Setup, migration and measurement limitations (EN/PL)](amperepoint/docs/home-assistant-energy.md).
This is the energy foundation for #36, not yet a session-history or tariff release.

## Solar surplus charging

From version `0.6.1` the integration can charge from photovoltaic surplus using
the energy entities that already exist in Home Assistant, without depending on a
particular inverter, meter or battery. It is available for chargers added
through the official Tuya integration or by entity mapping; an **AmperePoint
Local (LAN)** entry has no PV source settings yet and gets no PV entities.

Point it at your sensors in the integration options: PV production, either a
signed grid-power sensor or separate import and export sensors, and optionally
house consumption plus battery power and state of charge. Sign conventions are
configurable, and W/kW are normalized automatically.

Two things are worth getting right:

- **The grid meter should measure the whole house, charger included.** The
  charger's own draw counts as available surplus, otherwise raising the current
  would look like a deficit and the control would oscillate.
- **Configure the PV production entity.** It bounds the surplus at what is
  actually being produced, which keeps a meter that does not see the charger
  from feeding the accounting back on itself.

Modes:

- **PV surplus only** - charge strictly from what would otherwise be exported.
- **PV + grid** - use the surplus and top it up from the grid, within the
  configured import allowance.
- **Reach target** - PV has priority, but a pending energy target wins and the
  grid covers the rest.

Control is deliberately unhurried: readings are averaged so passing clouds do
not stop a session, a start delay debounces brief sunny spells, a stop delay
and a minimum run time carry a session through house-load spikes, and the
current ramps in steps instead of jumping, in whole amperes rounded down.
Missing or stale measurements stop the mode rather than guessing.

Session and daily solar energy are a share of **Charging energy**, so they
record no statistics and are not offered to HA Energy, where the same energy
would count twice.

A manual override always outranks the surplus. An enabled weekly plan acts as a
permission window - surplus charging runs only inside its windows and its
current limit caps the request - so the two never compete for the charger.

The dashboard card gains a solar section showing production, available surplus,
the decision in plain language and the share of the session actually covered by
sun, plus a mode picker.

## Dashboard previews

### Wallbox PRIME — native LAN controls and planner

Rendered from the **released card**, with clearly labelled demonstration data;
these images are UI previews, not evidence of a loaded charging test.

![PRIME LAN dashboard with charging controls and Home Assistant planner](amperepoint/screenshots/amperepoint-prime-lan.png)

### PRIME — readable LAN diagnostics and PID

![PRIME LAN diagnostic tables and product PID footer](amperepoint/screenshots/amperepoint-prime-diagnostics.png)

The Q Series values below are simulated, but the images are rendered from the bundled
Home Assistant card itself.

### Charge now

![AmperePoint dashboard in charge-now mode](amperepoint/screenshots/amperepoint-charge-now.png)

### Charge to an energy target

![AmperePoint dashboard in target-energy mode](amperepoint/screenshots/amperepoint-charge-energy.png)

### Scheduled charging

![AmperePoint dashboard in schedule mode](amperepoint/screenshots/amperepoint-charge-schedule.png)

### Basic planner (v0.5)

![AmperePoint planner on a phone](amperepoint/screenshots/amperepoint-planner-mobile.png)

The built-in planner is independent of the charger's single Tuya `local_timer`
window. It supports multiple weekly intervals with minute precision and a
separate current limit for every interval. Overlapping and back-to-back
intervals are merged into one continuous charging block, so charging is not
interrupted where intervals meet; while intervals overlap, the higher-priority
interval decides the current limit. An interval can also have an optional
energy limit in kWh: charging then stops once that much energy has been
delivered since the interval started, or at the interval end, whichever comes
first, and the next occurrence counts from zero again. Manual controls can
charge for 30 or 60 minutes, add a selected amount of energy, pause until the
next interval or return to the weekly plan.

Planner commands are applied in a safe sequence (charge-now mode, current
limit, start/stop) and remain pending until the reported Tuya state confirms
them. The plan, manual override and command state are stored by Home Assistant,
and an enabled plan is evaluated again after every restart. The planner is
disabled by default and starts controlling the charger only after the user
saves it as enabled.

This repository contains:

- the HACS integration in [`custom_components/tuyaextend_amperepoint`](custom_components/tuyaextend_amperepoint),
- the bundled Lovelace card in [`custom_components/tuyaextend_amperepoint/frontend`](custom_components/tuyaextend_amperepoint/frontend),
- the AmperePoint EVSE knowledge pack in [`amperepoint/`](amperepoint/).

The AmperePoint pack includes `tuya-local` profiles, Lovelace dashboards,
diagnostic scripts, sanitized API dumps and DP maps collected from real Q Series
chargers.

## AmperePoint Pack

Start here:

```text
amperepoint/README.md
```

Important files:

```text
TODO.md
amperepoint/profiles/tuya_local/
amperepoint/dashboards/
amperepoint/docs/
amperepoint/observations/
amperepoint/scripts/
custom_components/tuyaextend_amperepoint/
```

## HACS Integration Direction

`TuyaExtend AmperePoint` is a charger-specific extension layer. It can use either
the official Tuya integration directly or entities supplied by Xtend Tuya,
`tuya-local` or LocalTuya. Xtend Tuya is optional; it is not required for the
AmperePoint dashboard or the additional charger DPS.

The recommended flow is:

1. Install and configure the official Home Assistant Tuya integration.
2. Install this repository as a HACS custom integration.
3. Restart Home Assistant so the newly downloaded Python integration can load.
4. Add `AmperePoint` from Home Assistant integrations.
5. Use the welcome flow to select a detected charger or map entities manually.
6. Open the shared `AmperePoint` sidebar dashboard and choose a charger from
   the selector. Additional detected chargers are adopted automatically.

During an upgrade, only unchanged per-charger dashboards generated by older
versions are replaced by the shared panel. A legacy dashboard with user edits
is preserved.

The integration detects AmperePoint Q Series models from the Tuya device name,
model and product identifiers. The model key is encoded in the product/device
metadata, so current-limit ranges and phase assumptions are selected
automatically.

With the official Tuya source, the integration reads the charger's complete
runtime DP status and definitions instead of relying only on the small subset of
entities created by Home Assistant. It creates normalized HA entities for status,
charging state, power, energy, current limit, charging mode, target energy,
temperature, diagnostics and phase measurements when valid payloads are
available. The raw-DP view lists every DP received from the charger and marks
writable values. Start/stop, current limit, charging mode and target energy are
sent through the official Tuya runtime when their DPS are writable.

When an Xtend Tuya or local source is selected, existing entity mapping remains
available as a compatibility adapter. Missing datapoints do not break the
dashboard; the frontend card hides unavailable sections.

The bundled card is exposed from the integration directory and registered as a
Lovelace module resource automatically in storage-mode dashboards. If Lovelace is
configured in YAML mode, add the resource manually:

```yaml
url: /tuyaextend_amperepoint/frontend/amperepoint-q22-card.js
type: module
```

With more than one AmperePoint charger configured, the card header shows a
charger selector, so one panel can switch between devices. Alternatively pass
`entityPrefix` or explicit `entities` to pin a card to one charger.
For example:

```yaml
type: custom:amperepoint-q22-card
entityPrefix: amperepoint_q22_ota
```

## Current Findings

### Q22 OTA / `cu111poj2mtikvls`

Current test pairing:

```text
Device ID: <device_id_q22_ota_current>
Local IP: <local_ip_q22_ota_current>
Local protocol: 3.5
Product ID: cu111poj2mtikvls
```

An earlier 2026-06-11 Tuya Sharing API capture exposed:

```text
DP1  forward_energy_total
DP3  work_state
DP4  charge_cur_set
DP9  power_total
DP13 connection_state
DP14 work_mode
DP17 energy_charge
DP18 switch
DP24 temp_current
DP25 charge_energy_once
```

The following DPS were defined in the product but were absent from that earlier
capture:

```text
DP6  phase_a
DP7  phase_b
DP8  phase_c
DP10 fault
DP19 local_timer
DP23 system_version
DP33 mode_set
```

Switching the Tuya Developer project from Standard Instruction to DP Instruction
did not make those missing report-only DPS appear in the HA/Tuya Sharing API
response.

On 2026-07-14, Home Assistant 2026.7.2 held all 17 Q11 runtime DPS in the
official Tuya device manager, even though its device page exposed only the
charging switch. TuyaExtend AmperePoint 0.3 reads that supported runtime data
directly. The tested device provided DP1, 3, 4, 6, 7, 8, 9, 10, 13, 14, 17, 18,
19, 23, 24, 25 and 33. All-zero phase payloads remain hidden until physically
plausible phase data is reported.

### Q37 / EV Charger VE / `fdfjiphjxtc9qyhd`

For the tested Q37 generation:

- DP1 behaves as a resetting session counter, not a lifetime meter.
- DP25 latches the completed/last session value.
- DP6/DP7/DP8 produced invalid local phase values on the tested unit and are not
  mapped as production sensors.

### Older Q Series / `bktb3jskdic1ar2t`

The older test charger exposed local DP6/DP7/DP8 phase payloads. This confirms
that phase DPS exist in at least some Q Series generations, but behavior differs
by firmware/product generation.

## Security

This repository must not contain:

- Tuya local keys,
- Tuya access tokens,
- Home Assistant `.storage` files,
- account credentials.

API dumps under `amperepoint/observations/` are sanitized.

## Installation Notes

This repository does not replace Tuya account pairing. It adds an AmperePoint
normalization and DP-extension layer on top of an existing official Tuya, Xtend
Tuya, `tuya-local` or LocalTuya source.

Recommended direction:

1. Use the official Tuya integration for the simplest cloud setup; Xtend Tuya is
   optional and remains supported as an entity source.
2. Use `tuya-local` with profiles from `amperepoint/profiles/tuya_local/` for LAN
   testing.
3. Use the AmperePoint extension integration from:

```text
custom_components/tuyaextend_amperepoint/
```

That extension normalizes charger data into EVSE-oriented entities and, with the
official Tuya adapter, exposes additional runtime DPS that the core Tuya UI may
not create as entities.
