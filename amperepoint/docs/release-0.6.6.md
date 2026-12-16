# 0.6.6 — Energy limit for planner intervals

## Polski

- Każdy przedział planera może mieć „Limit energii” w kWh. Przedział zaczyna ładowanie o swojej godzinie startu i kończy je, gdy od tego startu wallbox dostarczy zadaną energię albo gdy nadejdzie godzina końca, zależnie od tego, co nastąpi wcześniej. Przykład: przedział 22:05–05:55 z limitem 20 kWh ładuje 20 kWh i wyłącza ładowanie, a jeśli nie zdąży, kończy o 05:55. Każdej nocy liczenie zaczyna się od zera. Puste pole oznacza brak limitu, czyli działanie jak dotąd.
- Podsumowanie planera w panelu pokazuje, ile energii przedział już dostarczył, a po osiągnięciu limitu napis „Limit energii osiągnięty” i godzinę następnego startu. Czujnik planera ma nowy stan `window_energy_reached` i atrybut `window_energy` do automatyzacji.
- Energię liczy Home Assistant z licznika wallboxa, tego samego co przy „Doładuj energię”. Policzona energia przetrwa restart Home Assistant. Gdy wallbox nie podaje energii, przedział ładuje do godziny końca, a panel o tym informuje. Zero licznika po zaniku zasilania i nierealne skoki odczytu nie są liczone.
- Usługa `tuyaextend_amperepoint.set_planner` przyjmuje w przedziale pole `energy_kwh` (0,1–200 kWh).

Aktualizacja: pobierz **v0.6.6** w HACS i zrestartuj Home Assistant. Limit ustawisz w panelu AmperePoint: „Edytuj plan tygodniowy”, pole „Limit energii” w przedziale, potem „Zapisz plan”. Home Assistant musi działać przez cały przedział, bo to on wyłącza ładowanie.

## English

- Every planner interval can have an “Energy limit” in kWh. The interval starts charging at its start time and stops once the charger has delivered that energy since the start, or at the end time, whichever comes first. Example: 22:05–05:55 with 20 kWh charges 20 kWh and stops; if it cannot reach 20 kWh in time, charging stops at 05:55. The count starts from zero every night. An empty field means no limit, as before.
- The planner summary in the dashboard shows how much energy the interval has delivered and, after the limit, “Energy limit reached” with the next start time. The planner sensor has a new state `window_energy_reached` and a `window_energy` attribute for automations.
- Home Assistant counts the energy from the charger meter that “Add energy” uses. The count survives a Home Assistant restart. When the charger reports no energy, the interval charges until its end and the dashboard says so. A meter that reads zero after a power cut and implausible jumps are not counted.
- The `tuyaextend_amperepoint.set_planner` service accepts `energy_kwh` (0.1–200 kWh) in an interval.

Update to **v0.6.6** through HACS and restart Home Assistant. Set the limit in the AmperePoint dashboard: “Edit weekly plan”, the “Energy limit” field of an interval, then “Save plan”. Home Assistant must keep running during the interval, because it stops the charging.

## Validation

438 Python and 32 frontend tests pass. New tests replay a 22:05–05:55 interval with 20 kWh on synthetic meter readings: the stop after 20 kWh, the next night starting from zero, a Home Assistant restart in the middle, a missing meter (charging to the end), a raised limit, a manual override inside the interval, PV surplus, and the LAN session counter restarting with a new session. The real Home Assistant setup check (2025.2.0 and 2026.7.2) now also saves such an interval through the service, reads the count from the planner sensor, refuses a 0 kWh limit and keeps the count over a reload. The dashboard field, its validation and the summary were checked in a browser with stub data at desktop, tablet and phone widths. Not yet tried with a charging car.

Changes in [PR #54](https://github.com/amperepoint/tuyaextend-amperepoint/pull/54).
