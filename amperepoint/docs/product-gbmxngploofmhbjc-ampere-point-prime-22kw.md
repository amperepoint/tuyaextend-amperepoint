# Product map: Wallbox Prime 22kW / gbmxngploofmhbjc

## Scope

This document records physical LAN observations made on 2026-07-16. They are
not derived from the Tuya cloud product schema.

- Product name: `Wallbox Prime 22kW`
- Product ID: `gbmxngploofmhbjc`
- Protocol: Tuya LAN `3.5`
- Transport: Wi-Fi

The initial cloud integration exposed only light-like capabilities, so it is
not a useful source of the charger DP map. Direct authenticated LAN status
queries were used instead.

> **Data availability:** the DP values documented here are available only
> when this product is connected through `tuya-local`. The standard Home
> Assistant Tuya cloud integration does not expose this local charger telemetry.

## Confirmed local DP set

Direct LAN discovery and forced status reads returned these DPS:

```text
101, 102, 103, 106, 107, 108, 109, 150, 151, 152, 153, 154, 155, 157
```

`188` was also observed once as `false` before later status reads stopped
returning it. Treat it as an intermittent/conditional DP until it is observed
again and its purpose is known.

| DP | Observed value / payload | Interpretation | Confidence |
| --- | --- | --- | --- |
| `101` | `101` while idle; `300` after a vehicle was connected | State-related numeric field; exact meaning not yet decoded. | Observed, undecoded |
| `102` | `{"L1":[2180,66,14],"L2":[0,0,0],"L3":[0,0,0],"t":360,"p":14,"d":1340,"e":1,"cp":60}` | Packed live telemetry. `L1` is voltage, current and power scaled by 10 (`218.0 V`, `6.6 A`, `1.4 kW`). `t` is temperature scaled by 10 (`36.0 C`); `p` is total power in tenths of kW; `d` is session duration in tenths of a second (firmware V9 and later; see below); `e` is session energy in tenths of kWh (`0.1 kWh`); `cp` is control-pilot voltage scaled by 10 (`6.0 V`). | Confirmed during charging |
| `103` | `{"t":"2026-07-16 17:46:39", "r":[1,1]}` | Event/session-related structured value; exact meaning unknown. | Observed, undecoded |
| `106` | `{"r":"Type B, AC 30mA + DC 6mA","fv":"(V9.1.0)F1.4.1"}` | RCD specification and firmware version. | Confirmed |
| `107` | `[6,8,10,13,16,20,25,32]` | Permitted current-limit settings, in amperes. | Confirmed |
| `108` | `0` | Unknown numeric setting/status. | Observed, undecoded |
| `109` | `SLEEP`, `IDLE`, `WORKING` | Charger operating state. `WORKING` was observed immediately after a vehicle was connected. | Confirmed |
| `150` | `17` | Configured charging-current limit, in amperes. | Confirmed |
| `151` | `{"m":0,"dt":0,"ss":"00:00","se":"08:00"}` | Schedule configuration. The fields `m` and `dt` changed from `1` to `0` when the schedule configuration was changed. | Partially decoded |
| `152` | `32` | Unknown numeric setting/status; may be related to the allowed current range, but this has not been proven. | Observed, undecoded |
| `153` | `en` | Device language. | Confirmed |
| `154` | `0` | Unknown numeric setting/status. | Observed, undecoded |
| `155` | `true`, then `false` | User-configurable boolean. It is a candidate for RFID-related configuration, but this must be verified with a controlled RFID setting change. | Candidate |
| `157` | `6` | Unknown numeric setting/status. It equals the lowest permitted current value in the current observation, but its meaning is not yet proven. | Observed, undecoded |

## Charging transition observation

The direct LAN status changed after plugging in a vehicle:

| Field | Before vehicle connection | During charging |
| --- | --- | --- |
| DP `101` | `101` | `300` |
| DP `109` | `IDLE` | `WORKING` |
| DP `102.cp` | `121` | `60` |
| DP `102.L1` | `226.0 V`, `0 A`, `0 kW` | `218.0 V`, `6.6 A`, `1.4 kW` |

This confirms that the charger entered its working state and delivered energy
on L1. The charging sample confirmed `1.4 kW` power and `0.1 kWh` session
energy.

### Session duration scale (2026-11-30)

Tuya device logs show DP102 `d` rising by about 600 per minute while charging
on `(V9.1.1)F1.4.2` (packed layout) and `(V11.22.0)F2.0.3` (split layout,
product `skkg3zksmiibll2r`): it counts tenths of a second. The session record
(`充电记录`) of the same chargers keeps whole seconds, for example 5035 s for
a session whose last DP102 `d` was 50220. Earlier releases read `d` as seconds,
so the session time was ten times too long. From 0.6.4 the integration divides
by 10 when DP106 reports V9 or later, or when the product is
`skkg3zksmiibll2r`; `(V8.0.7)F1.3.6` and `(V7.0.0)F2.0.0` are not confirmed
and keep the previous reading.

## tuya-local profile status

The initial `tuya-local` setup selected
`avidsen_soriami400_solarinverter`, which created 30 mostly unavailable
entities. That inverter profile is not compatible with this charger and must
not be used as its production mapping.

A conservative read-only profile is available at:

```text
profiles/tuya_local/amperepoint_prime_22kw_evcharger.yaml
```

It exposes DP102 as decoded JSON attributes on the charging-status entity. It
does not expose writable controls until local writes have been tested. Capture
samples at multiple current limits and with RFID and schedule settings toggled
one at a time before promoting the remaining candidate fields to named
entities.

## AmperePoint normalization mapping

Starting with AmperePoint integration version `0.5.5`, the integration detects
the `telemetry` attribute produced by the profile and maps DP102 to its standard
dashboard entities:

| Local DP102 field | Scale | Normalized value / entity |
| --- | --- | --- |
| `p` | `/ 10` | `power_kw` / Power |
| `e` | `/ 10` | `session_energy_kwh` / Session energy |
| `t` | `/ 10` | `temperature_c` / Temperature |
| `L1[0..2]` | `/ 10` | Voltage, current and power L1 |
| `L2[0..2]` | `/ 10` | Voltage, current and power L2 |
| `L3[0..2]` | `/ 10` | Voltage, current and power L3 |
| `cp` | `/ 10` | Control-pilot voltage and Vehicle connected |
| `d` | `/ 10` from firmware V9 | Session duration, displayed in minutes |

The DP102 session counter is used directly when no cumulative total-energy
source is configured. These mappings depend on the local `tuya-local` entity;
the standard Tuya cloud integration still does not provide this payload.

## Installing the profile on an already-paired charger

Copying the YAML into `custom_components/tuya_local/devices/` and restarting is
not enough when the charger already has a tuya-local entry - for example the
`avidsen_soriami400_solarinverter` entry that tuya-local auto-selected during
the first setup. tuya-local runs its device-type step
(`config_flow.async_step_select_type`) only while *adding* a device; the
options flow of an existing entry exposes local key, host, protocol version and
poll-only, and re-adding the same device aborts on the duplicate unique id. The
existing entry must therefore be deleted and the charger added again, which is
the only path that offers
`Ampere Point Wallbox Prime 22kW (amperepoint_prime_22kw_evcharger)`.

If the credentials step keeps returning a connection error, the flow never
reaches profile selection at all: re-read the local key, confirm the charger's
current IP and select protocol version `3.5` explicitly instead of `auto`.

### Reading the ground truth from the Home Assistant log

When the device-type step renders, tuya-local logs at WARNING level:

```text
Device matches <config> with quality of <n>%. LOCAL DPS: {...}
```

That `LOCAL DPS` dump is the authoritative record of which datapoints the
charger returned and of their wire types - a JSON payload arriving as a quoted
string is a `json`/`string` datapoint, while one arriving as a nested object
cannot be declared in a tuya-local profile at all. Capture this line before
extending the profile with the datapoints it does not yet declare; a single
datapoint declared with the wrong type removes the whole profile from the
device-type list.

### Confirmed wire types (capture of 2026-07-25)

A `LOCAL DPS` capture taken while the charger was in `WORKING` state produced:

```json
{"101": 300, "102": "{\"L1\":[2300,0,0],\"L2\":[0,0,0],\"L3\":[0,0,0],\"t\":370,\"p\":0,\"d\":0,\"e\":0,\"cp\":60}",
 "103": "{...}", "106": "{...}", "107": "[6,8,10,13,16,20,25,32]", "109": "WORKING",
 "150": 7, "151": "{...}", "152": 13, "153": "en", "154": 0, "155": true,
 "157": 6, "188": false, "189": 9}
```

| Wire type | Datapoints |
| --- | --- |
| integer | `101`, `150`, `152`, `154`, `157`, `189` |
| string | `109`, `153` |
| string containing JSON (`json` in tuya-local) | `102`, `103`, `106`, `107`, `151` |
| boolean | `155`, `188` |

Two corrections to the earlier map follow from this capture:

- **every JSON payload is transported as a quoted string**, so `type: json`
  is correct for `102`, `103`, `106`, `107` and `151`, and the AmperePoint
  decoder receives a string;
- **`189` is a new, undocumented datapoint** (value `9`), and **`108` was
  absent** from this response although it was present in July. Datapoints
  that come and go must be declared optional.

### Why the shipped profile declares every datapoint as optional

`TuyaDeviceConfig.matches` drops a profile when a non-optional datapoint is
absent from the device response, and drops it for every user when any declared
datapoint that is present has a different type than declared. An earlier
revision declared `108` as required; because the charger stopped reporting that
datapoint, the profile was excluded from the device-type list entirely and the
charger could not be paired at all. Every datapoint is therefore optional, so
the profile stays selectable whichever subset the charger answers with.

Replaying tuya-local's own matcher over the capture above scores the current
profile at `matches=True, quality=100%`, which puts it first in the picker as
`Ampere Point Wallbox Prime 22kW (amperepoint_prime_22kw_evcharger)`.

The full step-by-step procedure is documented in `INSTALL.md` /
`INSTALL.pl.md` and in the profile's own header comment.
