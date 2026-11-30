# 0.6.4 — PRIME session time and LAN tariff

## Polski

- „Czas sesji” wallboxa PRIME pokazuje właściwą wartość. Od oprogramowania V9 wallbox podaje czas w dziesiątych częściach sekundy, a integracja brała go za sekundy, więc czas był dziesięciokrotnie za długi, na przykład 3212,8 min zamiast 321,3 min. Poprawka obejmuje encję „Czas sesji”, opis w surowych danych i tabele połączenia lokalnego. Oprogramowanie V7 i V8 zostaje bez zmian, bo jego jednostki jeszcze nie potwierdziliśmy.
- Połączenie AmperePoint Local ma w opcjach nową pozycję „Stawka energii i waluta” ze stawką, walutą i encją dynamicznej stawki. Dotąd koszt sesji przy połączeniu lokalnym zawsze liczył się po domyślnych 1,20 PLN/kWh. Zapis stawki nie łączy się z ładowarką.
- Tabele „Wszystkie odczyty LAN” z numerami DP są w panelu domyślnie zwinięte, tak jak „Diagnostyka raw DP”. Rozwinięta sekcja zostaje rozwinięta przy odświeżaniu panelu.

Aktualizacja: pobierz **v0.6.4** w HACS i zrestartuj Home Assistant. Stawkę ustawisz w opcjach wpisu AmperePoint (Konfiguruj), w pozycji „Stawka energii i waluta”.

## English

- PRIME “Session duration” shows the right value. From firmware V9 the charger reports the time in tenths of a second, and the integration read it as seconds, so the time was ten times too long, for example 3212.8 min instead of 321.3 min. The fix covers the “Session duration” entity, the raw-data description and the LAN tables. Firmware V7 and V8 keeps the previous reading because its unit is not confirmed yet.
- AmperePoint Local entries have a new options item, “Energy tariff and currency”, with the tariff, the currency and a dynamic tariff entity. Until now the session cost of a LAN entry always used the default 1.20 PLN/kWh. Saving the tariff does not contact the charger.
- The “All LAN readings” tables with DP numbers are collapsed by default in the dashboard, like “Raw DP diagnostics”. An expanded section stays expanded when the dashboard refreshes.

Update to **v0.6.4** through HACS and restart Home Assistant. Set the tariff in the AmperePoint entry options (Configure), under “Energy tariff and currency”.

## Validation

400 Python and 26 frontend tests pass. The unit comes from Tuya device logs of November 2026: on `(V11.22.0)F2.0.3` DP102 `d` read 18000 after 30 minutes of charging, 36000 after 60 minutes and 50220 at the end of a session the charger recorded as 5035 s; on `(V9.1.1)F1.4.2` it rose by about 600 per minute. A test replays a customer value: `d` 192768 is now 321.3 min, not 3212.8 min. Setup checks passed on HA **2025.2.0 and 2026.9.4**, and both releases serialize the new tariff form.

Changes in [PR #52](https://github.com/amperepoint/tuyaextend-amperepoint/pull/52).
