# 0.6.5 — PRIME LAN current limit right after power-up

## Polski

- Wallbox PRIME z oprogramowaniem V11.22 może po włączeniu zasilania nie podawać, czy ładowanie jest włączone, dopóki nie zacznie ładować. Tak było na naszym wallboxie z (V11.22.20)F2.0.6. Integracja uznawała wtedy połączenie lokalne za „tylko odczyt”: panel pokazywał „Sterowanie niezweryfikowane”, w opcjach nie dało się włączyć sterowania LAN, a zmiana limitu prądu była odrzucana. Jeśli Home Assistant uruchomił się w tym czasie, do następnego restartu brakowało też limitu prądu, przełącznika ładowania, trybów ładowania i planera. Teraz limit prądu działa od razu i tak jak dotąd każdą zmianę potwierdza odczyt z wallboxa.
- Start i pauza z Home Assistant działają od chwili, gdy wallbox poda stan ładowania, czyli po rozpoczęciu ładowania. Wcześniej integracja tych poleceń nie wysyła, bo nie mogłaby potwierdzić ich wykonania. Panel pokazuje wtedy „Stan ładowania nieznany” zamiast „Ładowanie wyłączone” i wyjaśnia, kiedy start i pauza zadziałają, a komunikat błędu mówi, co się stało.

Aktualizacja: pobierz **v0.6.5** w HACS i zrestartuj Home Assistant. Jeśli wcześniej nie udało się włączyć sterowania, w opcjach wpisu AmperePoint (Konfiguruj) wybierz „Połączenie z ładowarką”, zaznacz „Sterowanie LAN i planer HA” i zapisz.

## English

- After power-up, a Wallbox PRIME with firmware V11.22 may not report whether charging is enabled until it starts charging, as our (V11.22.20)F2.0.6 unit did. The integration then treated the LAN connection as read-only: the dashboard showed “Controls not verified”, the options form refused LAN controls and a current-limit change was refused. If Home Assistant started during that time, the current limit, charging switch, charging modes and planner were missing until the next restart. The current limit now works at once, and every change is still confirmed by reading the charger back.
- Start and pause from Home Assistant work once the charger reports its charging state, that is after charging starts. Before that the integration does not send them, because it could not confirm them. The dashboard then shows “Charging state unknown” instead of “Charging disabled” and explains when start and pause will work, and the error message says what happened.

Update to **v0.6.5** through HACS and restart Home Assistant. If LAN controls could not be enabled before, open the AmperePoint entry options (Configure), choose “Connection to the charger”, tick “LAN controls and HA planner” and save.

## Validation

418 Python and 29 frontend tests pass. A new fixture holds the LAN read of the office charger `(V11.22.20)F2.0.6` after power-up on 2026-12-09, with neither DP140 nor DP102. Tuya MCU frames read over SWD that day show that the MCU did not report DP140 after power-up (checked to 10:43) and did not answer a DP140 command sent then, while it confirmed DP150 at once; once charging started, it reported DP140. The same logic ran on that charger as a local patch of 0.6.4: current limit 16, 15, 16 A confirmed, start refused without a command, pause and resume during charging confirmed. Details: `amperepoint/docs/prime-v11-local-controls-20261103.md`.

Changes in [PR #53](https://github.com/amperepoint/tuyaextend-amperepoint/pull/53).
