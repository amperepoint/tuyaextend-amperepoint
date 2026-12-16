const AP_Q22_DASHBOARD_VERSION = "0.6.6";
const AP_Q22_INTEGRATION_DOMAIN = "tuyaextend_amperepoint";
const AP_Q22_HACS_PATH = "/hacs/repository?owner=amperepoint&repository=tuyaextend-amperepoint&category=integration";

const AP_Q22_I18N = {
  en: {
    active: "active",
    activeDraw: "active draw",
    activePhases: "active phases",
    activeSession: "Active session",
    carCp: "Car / CP",
    charging: "Charging",
    code: "Code",
    control: "Control",
    current: "Current",
    currentLimit: "Current limit",
    chargingMode: "Charging mode",
    modeChargeNow: "Charge now",
    modeChargeEnergy: "Charge to energy target",
    modeChargeSchedule: "Scheduled charging",
    modePending: "Waiting for confirmation from Tuya…",
    daily: "Today",
    dataNote: "Control changes are sent through Home Assistant to the charger. Session energy is calculated from the total energy delta.",
    deviceState: "Device state",
    diagnostics: "Diagnostics",
    dp: "DP",
    energy: "Energy",
    fault: "Fault",
    lastSessionDelta: "Last session from delta",
    lastSessionDp25: "Last session from DP25",
    meter: "Meter",
    noData: "No supported datapoints are available yet.",
    noDraw: "no draw",
    noFault: "No faults",
    stateReady: "Ready",
    stateComplete: "Complete",
    stateSleeping: "Sleeping",
    stateVehicleConnected: "Vehicle connected",
    stateVehicleDetected: "Vehicle detected",
    statePaused: "Paused",
    stateOffline: "Offline",
    stateUnavailable: "Unavailable",
    stateUnknown: "Unknown",
    faultOverCurrent: "Overcurrent",
    faultOverVoltage: "Overvoltage",
    faultUnderVoltage: "Undervoltage",
    faultLeakage: "Leakage current detected",
    faultOverTemperature: "Overtemperature",
    faultEarth: "Earthing problem",
    faultRelay: "Relay fault",
    faultCp: "CP signal fault",
    faultDeviceOffline: "Device offline",
    faultNoData: "No data",
    phaseMeasurements: "Phase measurements",
    power: "Power",
    powerNow: "Power now",
    rawApi: "Raw API",
    rawDp: "Raw DP diagnostics",
    rawHint: "show code / raw API / scaled value",
    readableParameters: "readable parameters",
    ready: "Ready",
    readyPhase: "ready",
    readyToCharge: "Ready to charge",
    scaledMeaning: "Scaled / meaning",
    session: "Session",
    sessionEnergy: "Session energy",
    sessionStart: "Start",
    sessionTime: "Time",
    status: "Status",
    stop: "Stop",
    targetEnergy: "Target energy",
    scheduleStartTime: "From",
    scheduleEndTime: "Until",
    scheduleOvernight: "The window ends the following day.",
    scheduleWholeHours: "The charger supports full hours only.",
    scheduleTitle: "Charger schedule",
    scheduleFallback: "This charger reports a device-specific raw schedule. Configure it in Tuya Smart or Smart Life until its format is recognized.",
    plannerTitle: "Charging planner",
    plannerSubtitle: "Weekly plan with minute precision",
    plannerEnabled: "Planner enabled",
    plannerAddWindow: "Add interval",
    plannerSave: "Save plan",
    plannerNoWindows: "Add at least one charging interval.",
    plannerStart: "Start",
    plannerEnd: "End",
    plannerCurrent: "Current limit",
    plannerEnergyLimit: "Energy limit",
    plannerEnergyNoLimit: "no limit",
    plannerDays: "Weekdays",
    plannerRemove: "Remove",
    plannerNext: "Next action",
    plannerNoNext: "No scheduled action",
    plannerStartAction: "Start charging",
    plannerStopAction: "Stop charging",
    deviceSelect: "Charger",
    pvTitle: "Solar charging",
    pvSubtitle: "Photovoltaic surplus",
    pvMode: "Mode",
    pvShare: "Solar share of this session",
    pvProduction: "PV production",
    pvSurplusLabel: "Available surplus",
    pvDisabled: "Off",
    pvNoData: "No energy data",
    pvWaiting: "Waiting for surplus",
    pvCharging: "Charging from PV",
    pvChargingMixed: "PV + grid",
    pvTargetNeedsGrid: "Target needs grid",
    deviceSwitchBlocked: "Save or discard planner changes before switching charger",
    plannerCommand: "Tuya command",
    plannerManual: "Manual override",
    plannerCharge30: "Charge 30 min",
    plannerCharge60: "Charge 60 min",
    plannerAddEnergy: "Add energy",
    plannerPause: "Pause until next interval",
    plannerClear: "Return to plan",
    plannerEnergyPlaceholder: "kWh",
    plannerDirty: "Unsaved changes",
    plannerSaved: "Plan saved",
    plannerActual: "Actual HA state",
    plannerDraftOn: "Planner will be enabled",
    plannerDraftOff: "Planner will be disabled",
    plannerChangeAfterSave: "This change takes effect after saving.",
    plannerDiscard: "Discard changes",
    plannerEdit: "Edit weekly plan",
    plannerWeeklyActive: "Weekly plan is active",
    plannerControlSource: "Control source",
    plannerOverrideActive: "Manual override is active",
    plannerOverrideChargeUntil: "Charging manually until",
    plannerOverrideEnergy: "Adding {target} kWh",
    plannerOverridePauseUntil: "Paused until",
    plannerOverridePauseIndefinite: "Paused until manually resumed",
    plannerDelivered: "Delivered {value} kWh",
    plannerEffectiveNext: "Effective next action",
    plannerWeeklyNext: "Next weekly-plan action",
    plannerResumePlan: "Resume weekly plan",
    plannerStopEnergy: "Stop after delivering {value} kWh",
    plannerCommandSetMode: "Set charge-now mode",
    plannerCommandSetCurrent: "Set current limit",
    plannerCommandStart: "Start charging",
    plannerCommandStop: "Stop charging",
    plannerCommandTime: "at {time}",
    plannerNoWindowsError: "An enabled planner needs at least one interval.",
    plannerNoDaysError: "Select at least one weekday.",
    plannerSameTimeError: "Start and end time must be different.",
    plannerCurrentError: "Current must be between {min} and {max} A.",
    plannerEnergyLimitError: "Energy limit must be between 0.1 and 200 kWh, or empty for no limit.",
    plannerStopWindowEnergy: "Stop after {target} kWh, at the latest {time}",
    plannerWindowEnergyProgress: "{delivered} of {target} kWh delivered in this interval",
    plannerWindowEnergyNoMeter: "No energy reading: the interval charges until its end",
    plannerWindowEnergyResume: "Energy limit reached · next start {time}",
    plannerWindowEnergyDone: "Energy limit reached · no further start planned",
    plannerSaveFailed: "The plan could not be saved: {error}",
    plannerOverrideFailed: "The manual action failed: {error}",
    plannerDeleted: "Interval removed from the draft.",
    plannerUndo: "Undo",
    plannerSaving: "Saving…",
    plannerIdle: "no active command",
    plannerPending: "awaiting confirmation",
    plannerConfirmed: "confirmed",
    plannerFailed: "confirmation failed",
    plannerDisabled: "disabled",
    plannerWaiting: "waiting for interval",
    plannerScheduledCharging: "scheduled charging",
    plannerOverrideCharging: "manual charging",
    plannerOverridePaused: "manually paused",
    plannerSourceUnavailable: "Tuya unavailable",
    plannerWindowEnergyReached: "energy limit reached",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    daySun: "Sun",
    dashboardSettings: "Integration settings",
    dashboardVersion: "Dashboard version",
    dashboardUpToDate: "up to date",
    dashboardUpdateAvailable: "update to v{version} available",
    dashboardUpdateUnknown: "update status unavailable",
    temperature: "Temperature",
    voltage: "Voltage",
  },
  pl: {
    active: "aktywna",
    activeDraw: "pobór aktywny",
    activePhases: "aktywne fazy",
    activeSession: "Sesja aktywna",
    carCp: "Auto / CP",
    charging: "Ładowanie",
    code: "Kod",
    control: "Sterowanie",
    current: "Prąd",
    currentLimit: "Limit prądu",
    chargingMode: "Tryb ładowania",
    modeChargeNow: "Ładuj teraz",
    modeChargeEnergy: "Do zadanej energii",
    modeChargeSchedule: "Według harmonogramu",
    modePending: "Oczekiwanie na potwierdzenie z Tuya…",
    daily: "Dzisiaj",
    dataNote: "Zmiany sterowania są wysyłane przez HA do ładowarki. Energia sesji jest liczona z delty licznika całkowitego.",
    deviceState: "Stan urządzenia",
    diagnostics: "Diagnostyka",
    dp: "DP",
    energy: "Energia",
    fault: "Błąd",
    lastSessionDelta: "Ostatnia sesja z delty",
    lastSessionDp25: "Ostatnia sesja z DP25",
    meter: "Licznik",
    noData: "Brak dostępnych obsługiwanych datapointów.",
    noDraw: "bez poboru",
    noFault: "Brak błędów",
    stateReady: "Gotowy",
    stateComplete: "Zakończone",
    stateSleeping: "Uśpiony",
    stateVehicleConnected: "Auto podłączone",
    stateVehicleDetected: "Auto wykryte",
    statePaused: "Wstrzymane",
    stateOffline: "Offline",
    stateUnavailable: "Niedostępne",
    stateUnknown: "Nieznany",
    faultOverCurrent: "Przekroczony prąd",
    faultOverVoltage: "Zbyt wysokie napięcie",
    faultUnderVoltage: "Zbyt niskie napięcie",
    faultLeakage: "Wykryto upływ prądu",
    faultOverTemperature: "Zbyt wysoka temperatura",
    faultEarth: "Problem z uziemieniem",
    faultRelay: "Błąd przekaźnika",
    faultCp: "Błąd sygnału CP",
    faultDeviceOffline: "Urządzenie offline",
    faultNoData: "Brak danych",
    phaseMeasurements: "Pomiary faz",
    power: "Moc",
    powerNow: "Moc teraz",
    rawApi: "Raw API",
    rawDp: "Diagnostyka raw DP",
    rawHint: "pokaż kod / raw API / wartość po skali",
    readableParameters: "czytelne parametry",
    ready: "Gotowe",
    readyPhase: "gotowa",
    readyToCharge: "Gotowy do ładowania",
    scaledMeaning: "Po skali / znaczenie",
    session: "Sesja",
    sessionEnergy: "Energia sesji",
    sessionStart: "Start",
    sessionTime: "Czas",
    status: "Status",
    stop: "Stop",
    targetEnergy: "Energia docelowa",
    scheduleStartTime: "Od",
    scheduleEndTime: "Do",
    scheduleOvernight: "Okno kończy się następnego dnia.",
    scheduleWholeHours: "Ładowarka obsługuje tylko pełne godziny.",
    scheduleTitle: "Harmonogram ładowarki",
    scheduleFallback: "Ta ładowarka raportuje harmonogram w nierozpoznanym formacie. Ustaw go w Tuya Smart lub Smart Life.",
    plannerTitle: "Planer ładowania",
    plannerSubtitle: "Plan tygodniowy z dokładnością do minuty",
    plannerEnabled: "Planer włączony",
    plannerAddWindow: "Dodaj przedział",
    plannerSave: "Zapisz plan",
    plannerNoWindows: "Dodaj co najmniej jeden przedział ładowania.",
    plannerStart: "Start",
    plannerEnd: "Koniec",
    plannerCurrent: "Limit prądu",
    plannerEnergyLimit: "Limit energii",
    plannerEnergyNoLimit: "bez limitu",
    plannerDays: "Dni tygodnia",
    plannerRemove: "Usuń",
    plannerNext: "Następna akcja",
    plannerNoNext: "Brak zaplanowanej akcji",
    plannerStartAction: "Rozpocznij ładowanie",
    plannerStopAction: "Zatrzymaj ładowanie",
    deviceSelect: "Ładowarka",
    pvTitle: "Ładowanie ze słońca",
    pvSubtitle: "Nadwyżka fotowoltaiki",
    pvMode: "Tryb",
    pvShare: "Udział słońca w tej sesji",
    pvProduction: "Produkcja PV",
    pvSurplusLabel: "Dostępna nadwyżka",
    pvDisabled: "Wyłączone",
    pvNoData: "Brak danych energetycznych",
    pvWaiting: "Czekam na nadwyżkę",
    pvCharging: "Ładowanie z PV",
    pvChargingMixed: "PV + sieć",
    pvTargetNeedsGrid: "Cel wymaga sieci",
    deviceSwitchBlocked: "Zapisz lub odrzuć zmiany planera przed zmianą ładowarki",
    plannerCommand: "Komenda Tuya",
    plannerManual: "Sterowanie ręczne",
    plannerCharge30: "Ładuj 30 min",
    plannerCharge60: "Ładuj 60 min",
    plannerAddEnergy: "Doładuj energię",
    plannerPause: "Wstrzymaj do następnego przedziału",
    plannerClear: "Wróć do planu",
    plannerEnergyPlaceholder: "kWh",
    plannerDirty: "Niezapisane zmiany",
    plannerSaved: "Plan zapisany",
    plannerActual: "Rzeczywisty stan HA",
    plannerDraftOn: "Planer będzie włączony",
    plannerDraftOff: "Planer będzie wyłączony",
    plannerChangeAfterSave: "Zmiana zacznie działać po zapisaniu.",
    plannerDiscard: "Odrzuć zmiany",
    plannerEdit: "Edytuj plan tygodniowy",
    plannerWeeklyActive: "Aktywny jest plan tygodniowy",
    plannerControlSource: "Źródło sterowania",
    plannerOverrideActive: "Aktywne sterowanie ręczne",
    plannerOverrideChargeUntil: "Ładowanie ręczne do",
    plannerOverrideEnergy: "Doładowanie {target} kWh",
    plannerOverridePauseUntil: "Wstrzymanie do",
    plannerOverridePauseIndefinite: "Wstrzymane do ręcznego wznowienia",
    plannerDelivered: "Dostarczono {value} kWh",
    plannerEffectiveNext: "Najbliższa obowiązująca akcja",
    plannerWeeklyNext: "Następna akcja planu tygodniowego",
    plannerResumePlan: "Wznów plan tygodniowy",
    plannerStopEnergy: "Zatrzymaj po dostarczeniu {value} kWh",
    plannerCommandSetMode: "Ustaw tryb Ładuj teraz",
    plannerCommandSetCurrent: "Ustaw limit prądu",
    plannerCommandStart: "Rozpocznij ładowanie",
    plannerCommandStop: "Zatrzymaj ładowanie",
    plannerCommandTime: "o {time}",
    plannerNoWindowsError: "Włączony planer wymaga co najmniej jednego przedziału.",
    plannerNoDaysError: "Wybierz co najmniej jeden dzień tygodnia.",
    plannerSameTimeError: "Godzina początku i końca musi być różna.",
    plannerCurrentError: "Prąd musi mieścić się w zakresie {min}–{max} A.",
    plannerEnergyLimitError: "Limit energii musi mieścić się w zakresie 0,1–200 kWh albo zostać pusty (bez limitu).",
    plannerStopWindowEnergy: "Stop po {target} kWh, najpóźniej {time}",
    plannerWindowEnergyProgress: "W tym przedziale dostarczono {delivered} z {target} kWh",
    plannerWindowEnergyNoMeter: "Brak odczytu energii: przedział ładuje do swojego końca",
    plannerWindowEnergyResume: "Limit energii osiągnięty · następny start {time}",
    plannerWindowEnergyDone: "Limit energii osiągnięty · brak kolejnego startu",
    plannerSaveFailed: "Nie udało się zapisać planu: {error}",
    plannerOverrideFailed: "Nie udało się wykonać akcji ręcznej: {error}",
    plannerDeleted: "Przedział usunięto ze szkicu.",
    plannerUndo: "Cofnij",
    plannerSaving: "Zapisywanie…",
    plannerIdle: "brak aktywnej komendy",
    plannerPending: "oczekuje na potwierdzenie",
    plannerConfirmed: "potwierdzona",
    plannerFailed: "brak potwierdzenia",
    plannerDisabled: "wyłączony",
    plannerWaiting: "oczekuje na przedział",
    plannerScheduledCharging: "ładowanie z planu",
    plannerOverrideCharging: "ładowanie ręczne",
    plannerOverridePaused: "wstrzymany ręcznie",
    plannerSourceUnavailable: "Tuya niedostępna",
    plannerWindowEnergyReached: "limit energii osiągnięty",
    dayMon: "Pon",
    dayTue: "Wt",
    dayWed: "Śr",
    dayThu: "Czw",
    dayFri: "Pt",
    daySat: "Sob",
    daySun: "Nd",
    dashboardSettings: "Ustawienia integracji",
    dashboardVersion: "Wersja dashboardu",
    dashboardUpToDate: "aktualna",
    dashboardUpdateAvailable: "dostępna aktualizacja do v{version}",
    dashboardUpdateUnknown: "stan aktualizacji niedostępny",
    temperature: "Temperatura",
    voltage: "Napięcie",
  },
  de: {
    active: "aktiv",
    activeDraw: "Verbrauch aktiv",
    activePhases: "aktive Phasen",
    activeSession: "Aktive Sitzung",
    carCp: "Auto / CP",
    charging: "Lädt",
    code: "Code",
    control: "Steuerung",
    current: "Strom",
    currentLimit: "Stromlimit",
    daily: "Heute",
    dataNote: "Änderungen des Limits werden an Home Assistant gesendet. Die Sitzungsenergie wird aus der Differenz des Gesamtzählers berechnet.",
    deviceState: "Gerätestatus",
    diagnostics: "Diagnose",
    dp: "DP",
    energy: "Energie",
    fault: "Fehler",
    lastSessionDelta: "Letzte Sitzung aus Delta",
    lastSessionDp25: "Letzte Sitzung aus DP25",
    meter: "Zähler",
    noData: "Noch keine unterstützten Datenpunkte verfügbar.",
    noDraw: "kein Verbrauch",
    noFault: "Keine Fehler",
    stateReady: "Bereit",
    stateComplete: "Abgeschlossen",
    stateSleeping: "Ruhezustand",
    stateVehicleConnected: "Fahrzeug verbunden",
    stateVehicleDetected: "Fahrzeug erkannt",
    statePaused: "Pausiert",
    stateOffline: "Offline",
    stateUnavailable: "Nicht verfügbar",
    stateUnknown: "Unbekannt",
    faultOverCurrent: "Überstrom",
    faultOverVoltage: "Überspannung",
    faultUnderVoltage: "Unterspannung",
    faultLeakage: "Fehlerstrom erkannt",
    faultOverTemperature: "Übertemperatur",
    faultEarth: "Erdungsproblem",
    faultRelay: "Relaisfehler",
    faultCp: "CP-Signalfehler",
    faultDeviceOffline: "Gerät offline",
    faultNoData: "Keine Daten",
    phaseMeasurements: "Phasenmessungen",
    power: "Leistung",
    powerNow: "Aktuelle Leistung",
    rawApi: "Raw API",
    rawDp: "Raw-DP-Diagnose",
    rawHint: "Code / Raw API / skalierten Wert anzeigen",
    readableParameters: "lesbare Parameter",
    ready: "Bereit",
    readyPhase: "bereit",
    readyToCharge: "Bereit zum Laden",
    scaledMeaning: "Skaliert / Bedeutung",
    session: "Sitzung",
    sessionEnergy: "Sitzungsenergie",
    sessionStart: "Start",
    sessionTime: "Zeit",
    status: "Status",
    stop: "Stop",
    temperature: "Temperatur",
    voltage: "Spannung",
  },
  cs: {
    active: "aktivní",
    activeDraw: "aktivní odběr",
    activePhases: "aktivní fáze",
    activeSession: "Aktivní relace",
    carCp: "Auto / CP",
    charging: "Nabíjení",
    code: "Kód",
    control: "Ovládání",
    current: "Proud",
    currentLimit: "Limit proudu",
    daily: "Dnes",
    dataNote: "Změna limitu se odesílá do Home Assistant. Energie relace se počítá z rozdílu celkového elektroměru.",
    deviceState: "Stav zařízení",
    diagnostics: "Diagnostika",
    dp: "DP",
    energy: "Energie",
    fault: "Chyba",
    lastSessionDelta: "Poslední relace z delty",
    lastSessionDp25: "Poslední relace z DP25",
    meter: "Elektroměr",
    noData: "Zatím nejsou dostupné podporované datapointy.",
    noDraw: "bez odběru",
    noFault: "Bez chyb",
    stateReady: "Připraveno",
    stateComplete: "Dokončeno",
    stateSleeping: "Spánek",
    stateVehicleConnected: "Vozidlo připojeno",
    stateVehicleDetected: "Vozidlo rozpoznáno",
    statePaused: "Pozastaveno",
    stateOffline: "Offline",
    stateUnavailable: "Nedostupné",
    stateUnknown: "Neznámý",
    faultOverCurrent: "Nadproud",
    faultOverVoltage: "Přepětí",
    faultUnderVoltage: "Podpětí",
    faultLeakage: "Zjištěn unikající proud",
    faultOverTemperature: "Přehřátí",
    faultEarth: "Problém s uzemněním",
    faultRelay: "Chyba relé",
    faultCp: "Chyba signálu CP",
    faultDeviceOffline: "Zařízení offline",
    faultNoData: "Žádná data",
    phaseMeasurements: "Měření fází",
    power: "Výkon",
    powerNow: "Aktuální výkon",
    rawApi: "Raw API",
    rawDp: "Diagnostika raw DP",
    rawHint: "zobrazit kód / raw API / hodnotu po škálování",
    readableParameters: "čitelné parametry",
    ready: "Připraveno",
    readyPhase: "připravena",
    readyToCharge: "Připraveno k nabíjení",
    scaledMeaning: "Po škálování / význam",
    session: "Relace",
    sessionEnergy: "Energie relace",
    sessionStart: "Start",
    sessionTime: "Čas",
    status: "Stav",
    stop: "Stop",
    temperature: "Teplota",
    voltage: "Napětí",
  },
  es: {
    active: "activa",
    activeDraw: "consumo activo",
    activePhases: "fases activas",
    activeSession: "Sesión activa",
    carCp: "Coche / CP",
    charging: "Cargando",
    code: "Código",
    control: "Control",
    current: "Corriente",
    currentLimit: "Límite de corriente",
    daily: "Hoy",
    dataNote: "El cambio de límite se envía a Home Assistant. La energía de la sesión se calcula con la delta del contador total.",
    deviceState: "Estado del dispositivo",
    diagnostics: "Diagnóstico",
    dp: "DP",
    energy: "Energía",
    fault: "Error",
    lastSessionDelta: "Última sesión por delta",
    lastSessionDp25: "Última sesión de DP25",
    meter: "Contador",
    noData: "Aún no hay datapoints compatibles disponibles.",
    noDraw: "sin consumo",
    noFault: "Sin errores",
    stateReady: "Listo",
    stateComplete: "Completado",
    stateSleeping: "En reposo",
    stateVehicleConnected: "Vehículo conectado",
    stateVehicleDetected: "Vehículo detectado",
    statePaused: "En pausa",
    stateOffline: "Sin conexión",
    stateUnavailable: "No disponible",
    stateUnknown: "Desconocido",
    faultOverCurrent: "Sobrecorriente",
    faultOverVoltage: "Sobretensión",
    faultUnderVoltage: "Subtensión",
    faultLeakage: "Corriente de fuga detectada",
    faultOverTemperature: "Sobretemperatura",
    faultEarth: "Problema de toma de tierra",
    faultRelay: "Fallo del relé",
    faultCp: "Fallo de la señal CP",
    faultDeviceOffline: "Dispositivo sin conexión",
    faultNoData: "Sin datos",
    phaseMeasurements: "Mediciones de fases",
    power: "Potencia",
    powerNow: "Potencia actual",
    rawApi: "Raw API",
    rawDp: "Diagnóstico raw DP",
    rawHint: "mostrar código / raw API / valor escalado",
    readableParameters: "parámetros legibles",
    ready: "Listo",
    readyPhase: "lista",
    readyToCharge: "Listo para cargar",
    scaledMeaning: "Escalado / significado",
    session: "Sesión",
    sessionEnergy: "Energía de sesión",
    sessionStart: "Inicio",
    sessionTime: "Tiempo",
    status: "Estado",
    stop: "Stop",
    temperature: "Temperatura",
    voltage: "Voltaje",
  },
  fr: {
    active: "active",
    activeDraw: "consommation active",
    activePhases: "phases actives",
    activeSession: "Session active",
    carCp: "Voiture / CP",
    charging: "Charge",
    code: "Code",
    control: "Commande",
    current: "Courant",
    currentLimit: "Limite de courant",
    daily: "Aujourd'hui",
    dataNote: "Le changement de limite est envoyé à Home Assistant. L'énergie de session est calculée à partir du delta du compteur total.",
    deviceState: "État de l'appareil",
    diagnostics: "Diagnostic",
    dp: "DP",
    energy: "Énergie",
    fault: "Erreur",
    lastSessionDelta: "Dernière session par delta",
    lastSessionDp25: "Dernière session depuis DP25",
    meter: "Compteur",
    noData: "Aucun datapoint pris en charge n'est encore disponible.",
    noDraw: "pas de consommation",
    noFault: "Aucun défaut",
    stateReady: "Prêt",
    stateComplete: "Terminé",
    stateSleeping: "En veille",
    stateVehicleConnected: "Véhicule connecté",
    stateVehicleDetected: "Véhicule détecté",
    statePaused: "En pause",
    stateOffline: "Hors ligne",
    stateUnavailable: "Indisponible",
    stateUnknown: "Inconnu",
    faultOverCurrent: "Surintensité",
    faultOverVoltage: "Surtension",
    faultUnderVoltage: "Sous-tension",
    faultLeakage: "Courant de fuite détecté",
    faultOverTemperature: "Surchauffe",
    faultEarth: "Problème de mise à la terre",
    faultRelay: "Défaut du relais",
    faultCp: "Défaut du signal CP",
    faultDeviceOffline: "Appareil hors ligne",
    faultNoData: "Aucune donnée",
    phaseMeasurements: "Mesures des phases",
    power: "Puissance",
    powerNow: "Puissance actuelle",
    rawApi: "Raw API",
    rawDp: "Diagnostic raw DP",
    rawHint: "afficher code / raw API / valeur mise à l'échelle",
    readableParameters: "paramètres lisibles",
    ready: "Prêt",
    readyPhase: "prête",
    readyToCharge: "Prêt à charger",
    scaledMeaning: "Mise à l'échelle / signification",
    session: "Session",
    sessionEnergy: "Énergie de session",
    sessionStart: "Début",
    sessionTime: "Temps",
    status: "État",
    stop: "Stop",
    temperature: "Température",
    voltage: "Tension",
  },
  hu: {
    active: "aktív",
    activeDraw: "aktív fogyasztás",
    activePhases: "aktív fázis",
    activeSession: "Aktív munkamenet",
    carCp: "Autó / CP",
    charging: "Töltés",
    code: "Kód",
    control: "Vezérlés",
    current: "Áram",
    currentLimit: "Áramkorlát",
    daily: "Ma",
    dataNote: "A korlát módosítása a Home Assistant felé kerül elküldésre. A munkamenet energiája a teljes mérő delta értékéből számolódik.",
    deviceState: "Eszköz állapota",
    diagnostics: "Diagnosztika",
    dp: "DP",
    energy: "Energia",
    fault: "Hiba",
    lastSessionDelta: "Utolsó munkamenet deltából",
    lastSessionDp25: "Utolsó munkamenet DP25-ből",
    meter: "Mérő",
    noData: "Még nincs elérhető támogatott datapoint.",
    noDraw: "nincs fogyasztás",
    noFault: "Nincs hiba",
    stateReady: "Kész",
    stateComplete: "Befejezve",
    stateSleeping: "Alvó állapot",
    stateVehicleConnected: "Jármű csatlakoztatva",
    stateVehicleDetected: "Jármű észlelve",
    statePaused: "Szüneteltetve",
    stateOffline: "Offline",
    stateUnavailable: "Nem elérhető",
    stateUnknown: "Ismeretlen",
    faultOverCurrent: "Túláram",
    faultOverVoltage: "Túlfeszültség",
    faultUnderVoltage: "Alacsony feszültség",
    faultLeakage: "Szivárgó áram észlelve",
    faultOverTemperature: "Túlmelegedés",
    faultEarth: "Földelési probléma",
    faultRelay: "Relé hiba",
    faultCp: "CP jel hiba",
    faultDeviceOffline: "Eszköz offline",
    faultNoData: "Nincs adat",
    phaseMeasurements: "Fázismérések",
    power: "Teljesítmény",
    powerNow: "Aktuális teljesítmény",
    rawApi: "Raw API",
    rawDp: "Raw DP diagnosztika",
    rawHint: "kód / raw API / skálázott érték megjelenítése",
    readableParameters: "olvasható paraméterek",
    ready: "Kész",
    readyPhase: "kész",
    readyToCharge: "Töltésre kész",
    scaledMeaning: "Skálázott / jelentés",
    session: "Munkamenet",
    sessionEnergy: "Munkamenet energiája",
    sessionStart: "Kezdés",
    sessionTime: "Idő",
    status: "Állapot",
    stop: "Stop",
    temperature: "Hőmérséklet",
    voltage: "Feszültség",
  },
};

// The integration publishes its status and fault sensors as fixed Polish
// labels (models.py STATUS_MAP and ERROR_MAP), and automations compare
// against them. The card translates those labels for display instead of
// changing the sensor states.
const AP_Q22_STATE_KEYS = Object.fromEntries(
  Object.entries({
    charging: ["ladowanie", "ladownie", "charging", "charger charging", "charger is charging"],
    readyToCharge: ["gotowy do ladowania", "ready to charge", "controlpi 6v", "control pilot 6v", "6v"],
    noFault: ["brak bledu", "brak bledow", "no faults", "no fault", "0", "false"],
    fault: ["blad", "fault", "error"],
    stateReady: ["gotowy", "ready"],
    stateComplete: ["zakonczone", "complete", "completed"],
    stateSleeping: ["uspiony"],
    stateVehicleConnected: ["auto podlaczone"],
    stateVehicleDetected: ["auto wykryte"],
    statePaused: ["wstrzymane"],
    stateOffline: ["offline"],
    stateUnavailable: ["niedostepne"],
    stateUnknown: ["nieznany"],
    faultOverCurrent: ["przekroczony prad"],
    faultOverVoltage: ["zbyt wysokie napiecie"],
    faultUnderVoltage: ["zbyt niskie napiecie"],
    faultLeakage: ["wykryto uplyw pradu"],
    faultOverTemperature: ["zbyt wysoka temperatura"],
    faultEarth: ["problem z uziemieniem"],
    faultRelay: ["blad przekaznika"],
    faultCp: ["blad sygnalu cp"],
    faultDeviceOffline: ["urzadzenie offline"],
    faultNoData: ["brak danych", "no data"],
  }).flatMap(([key, values]) => values.map((value) => [value, key]))
);

const AP_Q22_LOCALES = {
  cs: "cs-CZ",
  de: "de-DE",
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  hu: "hu-HU",
  pl: "pl-PL",
};

class AmperePointQ22Card extends HTMLElement {
  setConfig(config) {
    this._currentLimitEditing = false;
    this.config = {
      title: "AmperePoint",
      subtitle: "Ampere Point - Tuya dashboard",
      language: "auto",
      maxPowerKw: 22,
      phaseMaxPowerKw: 7.4,
      dashboardVersion: AP_Q22_DASHBOARD_VERSION,
      settingsPath: `/config/integrations/integration/${AP_Q22_INTEGRATION_DOMAIN}`,
      ...config,
      entities: { ...(config.entities || {}) },
    };
    this._autoEntityCacheKey = null;
    this._autoEntityRegistryRef = null;
    this._autoDeviceRegistryRef = null;
    this._autoStateCount = -1;
    this._hacsUpdateEntityId = null;
    this._hacsUpdateEntityResolved = false;
    this._lastHassRenderSignature = null;
    if (this._hass) {
      this.refreshAutoEntities(true);
      this._lastHassRenderSignature = this.hassRenderSignature();
      this.requestRender();
    }
  }

  set hass(hass) {
    this._hass = hass;
    const entitiesChanged = this.refreshAutoEntities();
    const pendingChanged = this.reconcilePendingState(hass);
    const signature = this.hassRenderSignature();
    if (!entitiesChanged && !pendingChanged && signature === this._lastHassRenderSignature) {
      return;
    }
    this._lastHassRenderSignature = signature;
    this.requestRender();
  }

  reconcilePendingState(hass) {
    let changed = false;
    const modeEntity = this.config?.entities?.chargingMode;
    if (
      this._pendingChargingMode &&
      modeEntity &&
      hass.states?.[modeEntity]?.state === this._pendingChargingMode
    ) {
      this.clearPendingChargingMode();
      changed = true;
    }
    if (
      this._pendingCharging !== null &&
      this._pendingCharging !== undefined &&
      this.chargingControlState() === this._pendingCharging
    ) {
      this.clearPendingCharging();
      changed = true;
    }
    const limitEntity = this.config?.entities?.currentLimit;
    if (this._pendingCurrentLimit !== null && this._pendingCurrentLimit !== undefined && limitEntity) {
      const reported = Number(hass.states?.[limitEntity]?.state);
      if (Number.isFinite(reported) && Math.abs(reported - this._pendingCurrentLimit) < 0.51) {
        this.clearPendingCurrentLimit();
        changed = true;
      }
    }
    return changed;
  }

  refreshAutoEntities(force = false) {
    const entities = this._hass?.entities || null;
    const devices = this._hass?.devices || null;
    const stateCount = Object.keys(this._hass?.states || {}).length;
    const stateCountChanged = stateCount !== this._autoStateCount;
    if (stateCountChanged) {
      // HACS can finish creating its update entity after the card's first
      // Home Assistant update. Give the cached lookup another chance when
      // entities are added or removed, even if charger discovery is stable.
      this._hacsUpdateEntityId = null;
      this._hacsUpdateEntityResolved = false;
    }
    if (
      !force &&
      this._autoEntityCacheKey !== null &&
      entities === this._autoEntityRegistryRef &&
      devices === this._autoDeviceRegistryRef &&
      stateCount === this._autoStateCount &&
      !this._autoDiscoveryUsesStateIds
    ) {
      return false;
    }

    this._autoEntityRegistryRef = entities;
    this._autoDeviceRegistryRef = devices;
    this._autoStateCount = stateCount;
    const cacheKey = this.autoEntityCacheKey();
    if (!force && cacheKey === this._autoEntityCacheKey) return false;

    this._autoEntityCacheKey = cacheKey;
    this._hacsUpdateEntityId = null;
    this._hacsUpdateEntityResolved = false;
    this.applyAutoEntities();
    return true;
  }

  autoEntityCacheKey() {
    const configuredEntityIds = new Set(Object.values(this.config?.entities || {}));
    const registryRows = Object.entries(this._hass?.entities || {})
      .filter(
        ([entityId, meta]) =>
          meta?.platform === AP_Q22_INTEGRATION_DOMAIN ||
          configuredEntityIds.has(entityId)
      )
      .map(([entityId, meta]) => [
        entityId,
        meta?.platform || "",
        meta?.device_id || "",
        meta?.translation_key || "",
      ])
      .sort((a, b) => a[0].localeCompare(b[0]));
    const deviceIds = new Set(registryRows.map((row) => row[2]).filter(Boolean));
    const deviceRows = [...deviceIds]
      .map((deviceId) => {
        const device = this._hass?.devices?.[deviceId] || {};
        return [deviceId, device.name_by_user || "", device.name || ""];
      })
      .sort((a, b) => a[0].localeCompare(b[0]));
    const fallbackStateIds = registryRows.length
      ? []
      : Object.keys(this._hass?.states || {}).sort();
    this._autoDiscoveryUsesStateIds = fallbackStateIds.length > 0;
    return JSON.stringify([registryRows, deviceRows, fallbackStateIds]);
  }

  hassRenderSignature() {
    const entityIds = new Set(
      Object.values(this.config?.entities || {}).filter(
        (entityId) => typeof entityId === "string" && entityId.includes(".")
      )
    );
    const updateEntity = this.hacsUpdateEntity();
    if (updateEntity?.entity_id) entityIds.add(updateEntity.entity_id);
    const states = [...entityIds]
      .sort()
      .map((entityId) => {
        const state = this._hass?.states?.[entityId];
        return [
          entityId,
          state?.state ?? null,
          state?.attributes ?? null,
        ];
      });
    try {
      return JSON.stringify([
        this.config?.title || "",
        this.config?.subtitle || "",
        this.config?.language || "auto",
        this._hass?.language || this._hass?.locale?.language || "",
        this._deviceOverride || "",
        Object.entries(this.config?.entities || {}).sort(([a], [b]) => a.localeCompare(b)),
        states,
      ]);
    } catch (_error) {
      // Home Assistant state attributes are JSON data. If a custom entity
      // violates that contract, its state object identity is still enough to
      // avoid suppressing a potentially relevant render.
      return `${Date.now()}:${states.map((row) => String(this._hass?.states?.[row[0]])).join("|")}`;
    }
  }

  getCardSize() {
    return 12;
  }

  applyAutoEntities() {
    if (!this._hass?.states || !this.config) return;
    // Detection is scoped to one charger so a shared panel never mixes
    // entities of different devices.
    const deviceId = this.apSelectedDeviceId();
    const detected = this.detectEntities(deviceId);
    if (this._deviceOverride) {
      // A charger picked from the device selector replaces the static
      // entity mapping so the card follows the chosen device.
      this.config.entities = { ...detected.entities };
    } else {
      this.config.entities = {
        ...detected.entities,
        ...(this.config.entities || {}),
      };
    }
    if (!this.config.title || this.config.title === "AmperePoint") {
      const device = deviceId ? this._hass?.devices?.[deviceId] : null;
      const label = device?.name_by_user || device?.name || detected.title;
      if (label) this.config.title = label;
    }
  }

  apRegistryEntities(deviceId) {
    // Language-independent mapping from the integration's entity registry
    // (translation_key) to card entity keys, mirroring dashboard.py.
    const keys = {
      charging_energy: "chargingEnergy",
      charging: "switch",
      current_limit: "currentLimit",
      target_energy: "targetEnergy",
      charging_mode: "chargingMode",
      schedule_start_time: "scheduleStartTime",
      schedule_end_time: "scheduleEndTime",
      planner: "planner",
      status: "status",
      vehicle_connected: "cp",
      error: "faults",
      power: "power",
      session_energy: "sessionEnergy",
      session_duration: "sessionDuration",
      pv_mode: "pvMode",
      pv_surplus: "pvSurplus",
      session_pv_energy: "sessionPvEnergy",
      session_pv_share: "sessionPvShare",
      daily_pv_energy: "dailyPvEnergy",
      total_energy: "totalEnergy",
      last_session_energy: "lastSessionDp25",
      temperature: "temperature",
      system_version: "systemVersion",
      raw_dp: "rawDp",
      phase_count: "phaseCount",
      voltage_l1: "l1Voltage",
      voltage_l2: "l2Voltage",
      voltage_l3: "l3Voltage",
      current_l1: "l1Current",
      current_l2: "l2Current",
      current_l3: "l3Current",
      power_l1: "l1Power",
      power_l2: "l2Power",
      power_l3: "l3Power",
    };
    const detected = {};
    for (const [entityId, meta] of Object.entries(this._hass?.entities || {})) {
      if (meta?.platform !== "tuyaextend_amperepoint") continue;
      if (deviceId && meta.device_id !== deviceId) continue;
      const cardKey = keys[meta.translation_key];
      if (cardKey && !detected[cardKey]) detected[cardKey] = entityId;
    }
    return detected;
  }

  apDeviceOptions() {
    const registry = this._hass?.entities || {};
    const devices = this._hass?.devices || {};
    const found = new Map();
    for (const meta of Object.values(registry)) {
      if (meta?.platform !== "tuyaextend_amperepoint" || !meta.device_id) continue;
      if (found.has(meta.device_id)) continue;
      const device = devices[meta.device_id] || {};
      found.set(meta.device_id, {
        id: meta.device_id,
        name: device.name_by_user || device.name || meta.device_id,
      });
    }
    return [...found.values()].sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  apEntityDeviceId(entityId) {
    return this._hass?.entities?.[String(entityId || "")]?.device_id || null;
  }

  apSelectedDeviceId() {
    const options = this.apDeviceOptions();
    if (!options.length) return null;
    if (this._deviceOverride && options.some((option) => option.id === this._deviceOverride)) {
      return this._deviceOverride;
    }
    for (const entityId of Object.values(this.config?.entities || {})) {
      const deviceId = this.apEntityDeviceId(entityId);
      if (deviceId) return deviceId;
    }
    return options[0].id;
  }

  deviceSelectionLocked() {
    return Boolean(
      this._plannerDirty ||
        this._plannerSaving ||
        this._plannerActionPending ||
        this._pendingChargingMode
    );
  }

  resetDeviceTransientState() {
    this._currentLimitEditing = false;
    this.clearPendingCharging();
    this.clearPendingCurrentLimit();
    this.clearPendingChargingMode();
    this._plannerDirty = false;
    this._plannerSaved = false;
    this._plannerSaving = false;
    this._plannerSource = null;
    this._plannerDraft = null;
    this._plannerValidation = null;
    this._plannerError = null;
    this._plannerUndo = null;
    this._plannerActionPending = null;
    this._plannerEnergyValue = null;
  }

  selectDevice(deviceId) {
    if (!deviceId || deviceId === this.apSelectedDeviceId()) return;
    if (this.deviceSelectionLocked()) {
      this.requestRender();
      return;
    }
    this.resetDeviceTransientState();
    this._deviceOverride = deviceId;
    const detected = this.detectEntities(deviceId);
    this.config.entities = { ...detected.entities };
    const device = this._hass?.devices?.[deviceId];
    this.config.title =
      device?.name_by_user || device?.name || detected.title || this.config.title;
    this._lastHassRenderSignature = null;
    this.requestRender();
  }

  detectEntities(deviceId = null) {
    const registryDetected = this.apRegistryEntities(deviceId);
    const specs = {
      chargingEnergy: { domains: ["sensor"], any: ["charging energy", "energia ladowania"], not: ["session", "sesji"] },
      switch: { domains: ["switch"], any: [" charging", "_charging", " ladowanie", "_switch", " start stop"], not: [] },
      currentLimit: { domains: ["number", "input_number"], any: ["current limit", "current_limit", "charging current", "charging_current", "charge cur set", "charge_cur_set", "limit pradu"], not: ["current_l1", "current_l2", "current_l3"] },
      targetEnergy: { domains: ["number", "input_number"], any: ["target energy", "target_energy", "energy charge", "energy_charge", "energia docelowa"], not: [] },
      chargingMode: { domains: ["select"], any: ["charging mode", "charging_mode", "work mode", "work_mode", "tryb ladowania"], not: [] },
      scheduleStartTime: { domains: ["time"], any: ["schedule starts", "schedule_start_time", "poczatek harmonogramu", "schedule_time"], not: ["end", "koniec"] },
      scheduleEndTime: { domains: ["time"], any: ["schedule ends", "schedule_end_time", "koniec harmonogramu"], not: [] },
      status: { domains: ["sensor"], any: [" status", "_status", "work state", "work_state", "status czytelny"], not: ["connection", "cp"] },
      cp: { domains: ["binary_sensor", "sensor"], any: ["vehicle connected", "vehicle_connected", "connection state", "connection_state", "controlpi", "control pilot", " cp", "_cp"], not: [] },
      faults: { domains: ["sensor", "binary_sensor"], any: [" error", "_error", " fault", "_fault", " bled", "_bled"], not: [] },
      power: { domains: ["sensor"], any: [" power", "_power", "total power", "total_power", "moc chwilowa", "moc teraz"], not: ["power_l1", "power_l2", "power_l3", "moc_l1", "moc_l2", "moc_l3", "phase", "faza"] },
      sessionEnergy: { domains: ["sensor"], any: ["session energy", "session_energy", "energia biezacej sesji", "energia_biezacej_sesji"], not: ["last", "ostatniej", "charge_energy_once"] },
      sessionDuration: { domains: ["sensor"], any: ["session duration", "session_duration", "czas sesji", "czas biezacej sesji", "czas_biezacej_sesji"], not: [] },
      pvMode: { domains: ["select"], any: ["pv mode", "pv_mode", "tryb pv"], not: [] },
      pvSurplus: { domains: ["sensor"], any: ["pv surplus", "pv_surplus", "nadwyzka pv"], not: [] },
      sessionPvEnergy: { domains: ["sensor"], any: ["session solar energy", "energia sloneczna sesji"], not: [] },
      sessionPvShare: { domains: ["sensor"], any: ["session solar share", "udzial sloneczny sesji"], not: [] },
      dailyPvEnergy: { domains: ["sensor"], any: ["daily solar energy", "dzienna energia sloneczna"], not: [] },
      pvProduction: { domains: ["sensor"], any: ["pv production", "produkcja pv", "solar power"], not: [] },
      totalEnergy: { domains: ["sensor"], any: ["total energy", "total_energy", "forward energy total", "forward_energy_total", "energia calkowita"], not: [] },
      dailyEnergy: { domains: ["sensor"], any: ["daily energy", "daily_energy", "daily total energy", "daily_total_energy", "energia dzienna"], not: [] },
      lastSessionDelta: { domains: ["sensor"], any: ["last session delta", "ostatniej sesji delta", "energia_ostatniej_sesji_delta"], not: [] },
      lastSessionDp25: { domains: ["sensor"], any: ["last session energy", "last_session_energy", "charge energy once", "charge_energy_once", "charge_energy_single", "ostatnia sesja"], not: [] },
      temperature: { domains: ["sensor"], any: ["temperature", "temperatura", "temp current", "temp_current"], not: [] },
      phaseCount: { domains: ["sensor"], any: ["phase count", "phase_count", "liczba faz"], not: [] },
      sessionStart: { domains: ["input_datetime"], any: ["session start", "session_started", "start sesji"], not: [] },
      rawDp: { domains: ["sensor"], any: ["raw dp", "raw_dp", "datapoint", "datapoints"], not: [] },
      planner: { domains: ["sensor"], any: ["charging planner", "planer ladowania", "_planner"], not: [] },
      l1Voltage: { domains: ["sensor"], any: ["voltage_l1", "voltage l1", "napiecie_l1", "phase a voltage", "faza a napiecie"], not: [] },
      l1Current: { domains: ["sensor"], any: ["current_l1", "current l1", "prad_l1", "phase a current", "faza a prad"], not: [] },
      l1Power: { domains: ["sensor"], any: ["power_l1", "power l1", "moc_l1", "phase a power", "faza a moc"], not: [] },
      l2Voltage: { domains: ["sensor"], any: ["voltage_l2", "voltage l2", "napiecie_l2", "phase b voltage", "faza b napiecie"], not: [] },
      l2Current: { domains: ["sensor"], any: ["current_l2", "current l2", "prad_l2", "phase b current", "faza b prad"], not: [] },
      l2Power: { domains: ["sensor"], any: ["power_l2", "power l2", "moc_l2", "phase b power", "faza b moc"], not: [] },
      l3Voltage: { domains: ["sensor"], any: ["voltage_l3", "voltage l3", "napiecie_l3", "phase c voltage", "faza c napiecie"], not: [] },
      l3Current: { domains: ["sensor"], any: ["current_l3", "current l3", "prad_l3", "phase c current", "faza c prad"], not: [] },
      l3Power: { domains: ["sensor"], any: ["power_l3", "power l3", "moc_l3", "phase c power", "faza c moc"], not: [] },
    };
    const detected = {};
    for (const [key, spec] of Object.entries(specs)) {
      detected[key] = registryDetected[key] || this.findEntity(spec, deviceId);
    }
    Object.keys(detected).forEach((key) => {
      if (!detected[key]) delete detected[key];
    });
    return {
      entities: detected,
      title: this.detectTitle(Object.values(detected).filter(Boolean)),
    };
  }

  findEntity(spec, deviceId = null) {
    const prefix = this.normalizeSearch(this.config?.entityPrefix || "");
    let all = Object.keys(this._hass?.states || {}).sort();
    if (deviceId) {
      all = all.filter((entityId) => this.apEntityDeviceId(entityId) === deviceId);
    }
    const relevant = deviceId
      ? all
      : all.filter((entityId) => this.isRelevantEntity(entityId, prefix));
    const pools = relevant.length ? [relevant, all] : [all];
    for (const pool of pools) {
      for (const entityId of pool) {
        const domain = entityId.split(".", 1)[0];
        if (spec.domains && !spec.domains.includes(domain)) continue;
        const text = this.entitySearchText(entityId);
        if (prefix && !text.includes(prefix)) continue;
        if (spec.not?.some((item) => text.includes(this.normalizeSearch(item)))) continue;
        if (spec.any?.some((item) => text.includes(this.normalizeSearch(item)))) return entityId;
      }
    }
    return null;
  }

  isRelevantEntity(entityId, prefix) {
    const text = this.entitySearchText(entityId);
    if (prefix && text.includes(prefix)) return true;
    return ["amperepoint", "ampere point", "tuyaextend", "q series", "q11", "q22", "q37", "ev charger", "evse"].some((item) =>
      text.includes(item)
    );
  }

  entitySearchText(entityId) {
    const state = this._hass?.states?.[entityId];
    return this.normalizeSearch(`${entityId} ${state?.attributes?.friendly_name || ""}`);
  }

  normalizeSearch(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[_\-.]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  detectTitle(entityIds) {
    for (const entityId of entityIds) {
      const name = this._hass?.states?.[entityId]?.attributes?.friendly_name;
      if (!name) continue;
      const clean = String(name)
        .replace(/\b(Status|Power|Moc|Energia|Session energy|Total energy|Temperature|Temperatura)\b.*$/i, "")
        .trim();
      if (clean) return clean;
    }
    return null;
  }

  lang() {
    const configured = this.config?.language;
    const raw =
      configured && configured !== "auto"
        ? configured
        : this._hass?.language || this._hass?.locale?.language || navigator.language || "en";
    const base = String(raw).toLowerCase().split(/[-_]/)[0];
    const normalized = base === "cz" ? "cs" : base;
    return AP_Q22_I18N[normalized] ? normalized : "en";
  }

  t(key) {
    const language = this.lang();
    return AP_Q22_I18N[language]?.[key] || AP_Q22_I18N.en[key] || key;
  }

  tt(key, values = {}) {
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
      this.t(key)
    );
  }

  locale() {
    return AP_Q22_LOCALES[this.lang()] || AP_Q22_LOCALES.en;
  }

  stateObj(entity) {
    return this._hass?.states?.[entity] || null;
  }

  isMissingValue(value) {
    return value === undefined || value === null || value === "" || value === "unknown" || value === "unavailable";
  }

  hasEntity(entity) {
    const value = this.stateObj(entity)?.state;
    return !this.isMissingValue(value);
  }

  hasAttr(entity, name) {
    const value = this.stateObj(entity)?.attributes?.[name];
    return !this.isMissingValue(value);
  }

  state(entity, fallback = null) {
    const value = this.stateObj(entity)?.state;
    return this.isMissingValue(value) ? fallback : value;
  }

  attr(entity, name, fallback = null) {
    const value = this.stateObj(entity)?.attributes?.[name];
    return this.isMissingValue(value) ? fallback : value;
  }

  num(entity, fallback = 0) {
    const parsed = Number(String(this.state(entity, fallback)).replace(",", "."));
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  fmt(value, unit = "", digits = 1) {
    if (this.isMissingValue(value)) return null;
    const parsed = Number(String(value).replace(",", "."));
    if (!Number.isFinite(parsed)) return `${this.escape(value)}${unit ? ` ${unit}` : ""}`;
    return `${parsed.toFixed(digits)}${unit ? ` ${unit}` : ""}`;
  }

  escape(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  normalize(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[_-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  human(value) {
    if (this.isMissingValue(value)) return null;
    const key = AP_Q22_STATE_KEYS[this.normalize(value)];
    return key ? this.t(key) : this.escape(value);
  }

  formatDate(entity) {
    const raw = this.state(entity, null);
    if (!raw) return null;
    const normalized = String(raw).includes("T") ? raw : String(raw).replace(" ", "T");
    const date = new Date(normalized);
    if (Number.isNaN(date.getTime())) return this.escape(raw);
    return date.toLocaleString(this.locale(), {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  isCharging() {
    const status = this.normalize(this.state(this.config.entities.status, ""));
    const power = this.num(this.config.entities.power, 0);
    const chargingStates = ["ladowanie", "ladownie", "charging", "charger charging", "charger is charging"];
    return power > 0.1 || chargingStates.includes(status);
  }

  chargingControlState() {
    if (this.attr(this.config.entities.rawDp, "source_type") === "amperepoint_local") {
      return this.state(this.config.entities.switch) === "on";
    }
    return this.isCharging();
  }

  async toggleCharging() {
    const running =
      this._pendingCharging !== null && this._pendingCharging !== undefined
        ? this._pendingCharging
        : this.chargingControlState();
    const planner = this.stateObj(this.config.entities.planner);
    if (planner?.attributes?.enabled && this.attr(this.config.entities.rawDp, "source_type") !== "amperepoint_local") {
      await this.setPlannerOverride(running ? "pause" : "charge", {
        duration_minutes: 60,
      });
      return;
    }
    const entityId = this.config.entities.switch;
    if (!this.hasEntity(entityId)) return;
    // Act on what the button offers, not on the switch's own state: with the
    // switch already permitting charging, "start" must keep it on rather than
    // toggle it off.
    const target = !running;
    this._pendingCharging = target;
    clearTimeout(this._pendingChargingTimer);
    this._pendingChargingTimer = setTimeout(() => {
      this.clearPendingCharging();
      this.requestRender();
    }, 20_000);
    this.requestRender();
    try {
      await this._hass.callService("switch", target ? "turn_on" : "turn_off", {
        entity_id: entityId,
      });
    } catch (error) {
      this.clearPendingCharging();
      this.requestRender();
      throw error;
    }
  }

  clearPendingCharging() {
    this._pendingCharging = null;
    clearTimeout(this._pendingChargingTimer);
    this._pendingChargingTimer = null;
  }

  // A controllable LAN charger may not have reported its start/pause state
  // (DP140) yet: after power-up some firmware reports it only once charging
  // starts. The current limit works; start/pause cannot be confirmed. The
  // switch is then unknown, so the card shows no Start button.
  localSwitchPending(attrs = {}) {
    return attrs.source_type === "amperepoint_local" && !attrs.read_only
      && attrs.local_switch_observed === false;
  }

  localSwitchPendingHint() {
    return this.lang() === "pl"
      ? "Start i pauza z Home Assistant zadziałają, gdy ładowarka zgłosi stan ładowania. Po włączeniu zasilania zgłasza go dopiero po rozpoczęciu ładowania."
      : "Start and pause from Home Assistant work once the charger reports its charging state. After power-up it reports it only once charging starts.";
  }

  localControlTitle(running, pending) {
    const pl = this.lang() === "pl";
    if (pending) return pl ? "Stan ładowania nieznany" : "Charging state unknown";
    return pl ? (running ? "Ładowanie włączone" : "Ładowanie wyłączone")
      : (running ? "Charging enabled" : "Charging disabled");
  }

  localSourceLabel(attrs = {}) {
    const pl = this.lang() === "pl";
    if (attrs.read_only) {
      return pl ? "Odczyt bez Tuya Local i bez chmury. Sterowanie niezweryfikowane."
        : "Readings without Tuya Local or cloud. Controls not verified.";
    }
    if (this.localSwitchPending(attrs)) {
      return pl ? "Bez Tuya Local i bez chmury. Prąd przez LAN · start/stop, gdy ładowarka zgłosi stan ładowania · tryby i planer w Home Assistant."
        : "No Tuya Local or cloud. Current over LAN · start/stop once the charger reports its charging state · modes and planner in Home Assistant.";
    }
    return pl ? "Bez Tuya Local i bez chmury. Start/stop i prąd przez LAN · tryby i planer w Home Assistant."
      : "No Tuya Local or cloud. Start/stop and current over LAN · modes and planner in Home Assistant.";
  }

  localCommandErrorText(code) {
    if (code === "local_switch_not_observed") {
      return this.lang() === "pl"
        ? "ładowarka nie zgłosiła stanu ładowania, nic nie wysłano"
        : "the charger has not reported its charging state, nothing was sent";
    }
    return code;
  }

  async setCurrentLimit(value) {
    const entityId = this.config.entities.currentLimit;
    if (!this.hasEntity(entityId)) return;
    // The charger applies the new limit at once, but its entity keeps the
    // old reading until the next poll, which would snap the slider back.
    this._pendingCurrentLimit = Number(value);
    clearTimeout(this._pendingCurrentLimitTimer);
    this._pendingCurrentLimitTimer = setTimeout(() => {
      this.clearPendingCurrentLimit();
      this.requestRender();
    }, 30_000);
    try {
      await this._hass.callService("number", "set_value", { entity_id: entityId, value: Number(value) });
    } catch (error) {
      this.clearPendingCurrentLimit();
      this.requestRender();
      throw error;
    }
  }

  clearPendingCurrentLimit() {
    this._pendingCurrentLimit = null;
    clearTimeout(this._pendingCurrentLimitTimer);
    this._pendingCurrentLimitTimer = null;
  }

  currentLimitValue() {
    return this._pendingCurrentLimit ?? this.num(this.config.entities.currentLimit, 6);
  }

  bindCurrentLimitSlider() {
    const slider = this.querySelector(".current-slider");
    const valueLabel = this.querySelector(".current-limit-value");
    if (!slider || !valueLabel) return;

    const finish = () => {
      if (!this._currentLimitEditing) return;
      this._currentLimitEditing = false;
      this.requestRender();
    };
    const cancel = () => {
      if (!this._currentLimitEditing) return;
      // A cancelled gesture must not leave an unsent value on the control.
      slider.value = String(this.currentLimitValue());
      valueLabel.textContent = `${slider.value} A`;
      finish();
    };
    slider.addEventListener("pointerdown", (event) => {
      this._currentLimitEditing = true;
      slider.setPointerCapture?.(event.pointerId);
    });
    slider.addEventListener("input", () => {
      // Also covers keyboard input. Update only the label, never the range
      // element or the charger, while the user is choosing a value.
      this._currentLimitEditing = true;
      valueLabel.textContent = `${slider.value} A`;
    });
    slider.addEventListener("change", () => {
      this._currentLimitEditing = false;
      this.setCurrentLimit(slider.value);
      this.requestRender();
    });
    slider.addEventListener("pointerup", finish);
    slider.addEventListener("lostpointercapture", cancel);
    slider.addEventListener("pointercancel", cancel);
    slider.addEventListener("blur", cancel);
  }

  async setChargingMode(value) {
    const entityId = this.config.entities.chargingMode;
    if (!this.hasEntity(entityId)) return;
    this._pendingChargingMode = value;
    clearTimeout(this._pendingChargingModeTimer);
    this._pendingChargingModeTimer = setTimeout(() => {
      this.clearPendingChargingMode();
      this.requestRender();
    }, 30_000);
    this.requestRender();
    try {
      await this._hass.callService("select", "select_option", { entity_id: entityId, option: value });
    } catch (error) {
      this.clearPendingChargingMode();
      this.requestRender();
      throw error;
    }
  }

  clearPendingChargingMode() {
    this._pendingChargingMode = null;
    clearTimeout(this._pendingChargingModeTimer);
    this._pendingChargingModeTimer = null;
  }

  async setTargetEnergy(value) {
    const entityId = this.config.entities.targetEnergy;
    if (!this.hasEntity(entityId)) return;
    await this._hass.callService("number", "set_value", { entity_id: entityId, value: Number(value) });
  }

  async setScheduleBoundary(entityId, value) {
    if (!this.hasEntity(entityId) || !value) return;
    await this._hass.callService("time", "set_value", { entity_id: entityId, time: `${value}:00` });
  }

  syncPlannerDraft(attributes) {
    const source = JSON.stringify([Boolean(attributes.enabled), attributes.windows || []]);
    if (this._plannerDirty || this._plannerSource === source) return;
    this._plannerSource = source;
    this._plannerDraft = {
      enabled: Boolean(attributes.enabled),
      windows: JSON.parse(JSON.stringify(attributes.windows || [])),
    };
    this._plannerValidation = null;
    this._plannerError = null;
    this._plannerUndo = null;
  }

  plannerEntryId() {
    return this.config.configEntryId || this.stateObj(this.config.entities.planner)?.attributes?.config_entry_id;
  }

  integrationSettingsPath() {
    const base = this.config.settingsPath || `/config/integrations/integration/${AP_Q22_INTEGRATION_DOMAIN}`;
    const entryId = this.plannerEntryId();
    return entryId ? `${base}#config_entry=${encodeURIComponent(entryId)}` : base;
  }

  hacsUpdateEntity() {
    if (this.config?.updateEntity && this.stateObj(this.config.updateEntity)) {
      this._hacsUpdateEntityId = this.config.updateEntity;
      this._hacsUpdateEntityResolved = true;
      return this.stateObj(this.config.updateEntity);
    }
    if (this.stateObj("update.tuyaextend_amperepoint_update")) {
      this._hacsUpdateEntityId = "update.tuyaextend_amperepoint_update";
      this._hacsUpdateEntityResolved = true;
      return this.stateObj("update.tuyaextend_amperepoint_update");
    }
    if (this._hacsUpdateEntityResolved) {
      return this.stateObj(this._hacsUpdateEntityId);
    }
    const found = Object.values(this._hass?.states || {}).find((entity) => {
      if (!entity.entity_id?.startsWith("update.")) return false;
      const haystack = [
        entity.entity_id,
        entity.attributes?.friendly_name,
        entity.attributes?.title,
        entity.attributes?.release_url,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes("tuyaextend_amperepoint") || haystack.includes("tuyaextend-amperepoint");
    });
    this._hacsUpdateEntityId = found?.entity_id || null;
    this._hacsUpdateEntityResolved = true;
    return found;
  }

  dashboardVersionInfo() {
    const version = String(this.config.dashboardVersion || AP_Q22_DASHBOARD_VERSION);
    const updateEntity = this.hacsUpdateEntity();
    if (!updateEntity) {
      return { version, status: this.t("dashboardUpdateUnknown"), state: "unknown" };
    }
    if (updateEntity.state === "on") {
      const latest = String(updateEntity.attributes?.latest_version || "?").replace(/^v/i, "");
      return {
        version,
        status: this.tt("dashboardUpdateAvailable", { version: latest }),
        state: "update",
      };
    }
    return { version, status: this.t("dashboardUpToDate"), state: "current" };
  }

  detectedProductId() {
    const value = this.attr(this.config.entities.rawDp, "product_id");
    return typeof value === "string" && value.trim() ? value.trim() : null;
  }

  productIdFooter() {
    const pid = this.detectedProductId();
    const missing = this.lang() === "pl" ? "nie wykryto" : "not detected";
    return `<span class="product-id" data-render-key="product-id">PID: <strong>${this.escape(pid || missing)}</strong></span>`;
  }

  energySetupGuide() {
    const id = this.config.entities.chargingEnergy;
    const pl = this.lang() === "pl";
    const method = this.attr(id, "measurement_method");
    return `<details class="energy-setup" data-render-key="energy-setup">
      <summary>${pl ? "Energia w Home Assistant" : "Energy in Home Assistant"}</summary>
      <p>${pl ? "W ustawieniach panelu Energia dodaj ładowarkę w sekcji poszczególnych urządzeń. Wybierz tylko encję Energia ładowania — nie dodawaj obok niej energii sesji ani licznika źródłowego." : "In the Energy dashboard settings, add the charger under individual devices. Select only Charging energy — do not also add session energy or the source counter."}</p>
      <p>${id ? `<code>${this.escape(id)}</code>` : (pl ? "Encja energii będzie dostępna po uruchomieniu integracji." : "The energy entity becomes available when the integration starts.")}</p>
      <p>${pl ? "Licznik zaczyna od zera przy pierwszym odczycie i zachowuje stan po restarcie. Statystyki pojawiają się po ich przetworzeniu przez HA; Recorder musi zapisywać tę encję." : "The meter starts at zero on its first reading and survives restarts. Statistics appear after HA processes them; Recorder must include this entity."}</p>
      ${method === "power_estimate" ? `<p>${pl ? "Pomiar szacowany z mocy. Przerwy w danych nie są uzupełniane." : "Estimated from power. Missing intervals are not filled in."}</p>` : ""}
      ${this.attr(id, "incomplete_history") ? `<p>${pl ? "Historia zawiera niepełne dane, np. po zmianie źródła lub przerwie w pomiarach. Suma może być zaniżona." : "History includes incomplete data, for example after a source change or a measurement gap. The total may be understated."}</p>` : ""}
      ${this.attr(id, "data_quality") === "storage_error" ? `<p>${pl ? "Nie można odczytać zapisanego stanu licznika. Przywróć zgodną kopię zapasową integracji; nie zeruj statystyk HA." : "The saved meter state cannot be read. Restore a compatible integration backup; do not reset HA statistics."}</p>` : ""}
      <a data-navigate href="/config/energy">${pl ? "Otwórz ustawienia energii →" : "Open energy settings →"}</a>
    </details>`;
  }

  navigateTo(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed"));
  }

  async savePlanner() {
    const configEntryId = this.plannerEntryId();
    if (!configEntryId || !this._plannerDraft) return;
    const { min, max } = this.plannerCurrentBounds();
    this._plannerValidation = this.validatePlannerDraft(this._plannerDraft, min, max);
    if (this._plannerValidation.hasErrors) {
      this.requestRender();
      return;
    }
    this._plannerSaving = true;
    this._plannerError = null;
    this.requestRender();
    try {
      await this._hass.callService("tuyaextend_amperepoint", "set_planner", {
        config_entry_id: configEntryId,
        enabled: Boolean(this._plannerDraft.enabled),
        windows: this.plannerWindowsPayload(this._plannerDraft.windows),
      });
      this._plannerDirty = false;
      this._plannerSaved = true;
      this._plannerUndo = null;
    } catch (error) {
      this._plannerError = this.tt("plannerSaveFailed", { error: error?.message || error });
    } finally {
      this._plannerSaving = false;
      this.requestRender();
    }
  }

  async setPlannerOverride(mode, values = {}) {
    const configEntryId = this.plannerEntryId();
    if (!configEntryId) return;
    this._plannerActionPending = mode;
    this._plannerError = null;
    this.requestRender();
    try {
      await this._hass.callService("tuyaextend_amperepoint", "set_planner_override", {
        config_entry_id: configEntryId,
        mode,
        ...values,
      });
    } catch (error) {
      this._plannerError = this.tt("plannerOverrideFailed", { error: error?.message || error });
    } finally {
      this._plannerActionPending = null;
      this.requestRender();
    }
  }

  plannerWindowsPayload(windows) {
    // An empty energy limit means "no limit": the key is left out.
    return windows.map(({ energy_kwh: energy, ...window }) =>
      this.plannerEnergyIsEmpty(energy) ? window : { ...window, energy_kwh: Number(energy) }
    );
  }

  plannerEnergyIsEmpty(value) {
    return value === null || value === undefined || value === "";
  }

  plannerFieldValue(field, input) {
    if (field === "current_a") return Number(input.value);
    if (field === "energy_kwh") {
      // A number the browser cannot read arrives as "" with badInput: keep it
      // invalid instead of silently removing the limit.
      if (input.validity?.badInput) return Number.NaN;
      const value = String(input.value ?? "").trim().replace(",", ".");
      return value === "" ? null : Number(value);
    }
    return input.value;
  }

  plannerKwh(value) {
    const number = Number(value);
    return Number.isFinite(number)
      ? number.toLocaleString(this.locale(), { maximumFractionDigits: 2 })
      : "-";
  }

  plannerCurrentBounds() {
    const entity = this.stateObj(this.config.entities.currentLimit);
    return {
      min: Number(entity?.attributes?.min ?? 6),
      max: Number(entity?.attributes?.max ?? 32),
    };
  }

  validatePlannerDraft(draft, minCurrent, maxCurrent) {
    const rowErrors = {};
    const globalErrors = [];
    if (draft.enabled && !draft.windows.length) {
      globalErrors.push(this.t("plannerNoWindowsError"));
    }
    draft.windows.forEach((window, index) => {
      const errors = [];
      if (!window.days?.length) errors.push(this.t("plannerNoDaysError"));
      if (!window.start || !window.end || window.start === window.end) {
        errors.push(this.t("plannerSameTimeError"));
      }
      const current = Number(window.current_a);
      if (!Number.isFinite(current) || current < minCurrent || current > maxCurrent) {
        errors.push(this.tt("plannerCurrentError", { min: minCurrent, max: maxCurrent }));
      }
      if (!this.plannerEnergyIsEmpty(window.energy_kwh)) {
        const energy = Number(window.energy_kwh);
        if (!Number.isFinite(energy) || energy < 0.1 || energy > 200) {
          errors.push(this.t("plannerEnergyLimitError"));
        }
      }
      if (errors.length) rowErrors[index] = errors;
    });
    return {
      globalErrors,
      rowErrors,
      hasErrors: globalErrors.length > 0 || Object.keys(rowErrors).length > 0,
    };
  }

  markPlannerDirty() {
    const { min, max } = this.plannerCurrentBounds();
    this._plannerDirty = true;
    this._plannerSaved = false;
    this._plannerError = null;
    this._plannerValidation = this.validatePlannerDraft(this._plannerDraft, min, max);
  }

  discardPlannerChanges() {
    this._plannerDirty = false;
    this._plannerSaved = false;
    this._plannerSource = null;
    this._plannerUndo = null;
    this._plannerValidation = null;
    this._plannerError = null;
    this.syncPlannerDraft(this.stateObj(this.config.entities.planner)?.attributes || {});
    this.requestRender();
  }

  undoPlannerRemove() {
    if (!this._plannerUndo || !this._plannerDraft) return;
    this._plannerDraft.windows.splice(this._plannerUndo.index, 0, this._plannerUndo.window);
    this._plannerUndo = null;
    this.markPlannerDirty();
    this.requestRender();
  }

  addPlannerWindow() {
    if (!this._plannerDraft) return;
    this._plannerDraft.windows.push({
      id: `window-${Date.now()}`,
      days: [0, 1, 2, 3, 4, 5, 6],
      start: "22:00",
      end: "06:00",
      current_a: 16,
      priority: 0,
    });
    this.markPlannerDirty();
    this._plannerEditorOpen = true;
    this.requestRender();
  }

  plannerStateLabel(value) {
    const key = {
      disabled: "plannerDisabled",
      waiting: "plannerWaiting",
      scheduled_charging: "plannerScheduledCharging",
      override_charging: "plannerOverrideCharging",
      override_paused: "plannerOverridePaused",
      source_unavailable: "plannerSourceUnavailable",
      window_energy_reached: "plannerWindowEnergyReached",
      pending: "plannerPending",
      failed: "plannerFailed",
      // The planner reports the PV decision while the surplus owns charging.
      waiting_for_surplus: "pvWaiting",
      charging_from_pv: "pvCharging",
      charging_pv_grid: "pvChargingMixed",
      target_needs_grid: "pvTargetNeedsGrid",
      surplus_no_data: "pvNoData",
    }[value];
    return this.t(key || "plannerIdle");
  }

  plannerCommandLabel(value) {
    return this.t(
      {
        pending: "plannerPending",
        confirmed: "plannerConfirmed",
        failed: "plannerFailed",
        idle: "plannerIdle",
      }[value] || "plannerIdle"
    );
  }

  plannerCommandAction(action) {
    return this.t(
      {
        set_mode: "plannerCommandSetMode",
        set_current: "plannerCommandSetCurrent",
        start: "plannerCommandStart",
        stop: "plannerCommandStop",
      }[action] || "plannerCommand"
    );
  }

  plannerCommandDetail(attributes) {
    const pending = attributes.pending;
    const last = attributes.last_confirmation;
    const command = pending || last;
    if (!command?.action) return "";
    const timestamp = pending?.requested_at || last?.confirmed_at || last?.failed_at;
    const time = timestamp
      ? new Date(timestamp).toLocaleTimeString(this.locale(), { hour: "2-digit", minute: "2-digit" })
      : null;
    const error =
      !pending && attributes.command_status === "failed" && last?.error
        ? this.escape(String(last.error))
        : null;
    return `${this.plannerCommandAction(command.action)}${time ? ` · ${this.tt("plannerCommandTime", { time })}` : ""}${error ? ` · ${error}` : ""}`;
  }

  formatPlannerDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return this.escape(value || "-");
    return date.toLocaleString(this.locale(), {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  plannerEffectiveNext(attributes) {
    const override = attributes.override;
    if (override?.reason === "energy_ready") {
      return {label: this.t("plannerEffectiveNext"), text: this.lang() === "pl" ? "Doładowanie po naciśnięciu Start" : "Energy charging when you press Start"};
    }
    if (override?.mode === "charge") {
      return {
        label: this.t("plannerEffectiveNext"),
        text: `${this.t("plannerStopAction")} · ${this.formatPlannerDate(override.until)}`,
      };
    }
    if (override?.mode === "energy") {
      return {
        label: this.t("plannerEffectiveNext"),
        text: this.tt("plannerStopEnergy", { value: override.target_kwh }),
      };
    }
    if (override?.mode === "pause") {
      return {
        label: this.t("plannerEffectiveNext"),
        text: override.until
          ? `${this.t("plannerResumePlan")} · ${this.formatPlannerDate(override.until)}`
          : this.t("plannerOverridePauseIndefinite"),
      };
    }
    const next = attributes.enabled ? attributes.next_action : null;
    const windowEnergy = attributes.enabled ? attributes.window_energy : null;
    if (windowEnergy?.reached) {
      return {
        label: this.t("plannerWeeklyNext"),
        text: windowEnergy.resume_at
          ? this.tt("plannerWindowEnergyResume", { time: this.formatPlannerDate(windowEnergy.resume_at) })
          : this.t("plannerWindowEnergyDone"),
        detail: this.tt("plannerWindowEnergyProgress", {
          delivered: this.plannerKwh(windowEnergy.delivered_kwh),
          target: this.plannerKwh(windowEnergy.target_kwh),
        }),
      };
    }
    let text = next ? `${this.plannerNextActionText(next)} · ${this.formatPlannerDate(next.at)}` : this.t("plannerNoNext");
    let detail = "";
    if (windowEnergy) {
      if (next?.action === "stop") {
        text = this.tt("plannerStopWindowEnergy", {
          target: this.plannerKwh(windowEnergy.target_kwh),
          time: this.formatPlannerDate(next.at),
        });
      }
      detail = windowEnergy.meter_available
        ? this.tt("plannerWindowEnergyProgress", {
            delivered: this.plannerKwh(windowEnergy.delivered_kwh),
            target: this.plannerKwh(windowEnergy.target_kwh),
          })
        : this.t("plannerWindowEnergyNoMeter");
    }
    return { label: this.t("plannerWeeklyNext"), text, detail };
  }

  plannerNextActionText(next) {
    if (next.action === "start") return this.t("plannerStartAction");
    if (next.action === "set_current") {
      const current = Number(next.current_a);
      return `${this.t("plannerCommandSetCurrent")}${Number.isFinite(current) ? ` ${current} A` : ""}`;
    }
    return this.t("plannerStopAction");
  }

  plannerOverrideBanner(override, attributes = {}) {
    if (!override) {
      const title = attributes.enabled ? this.t("plannerWeeklyActive") : (this.lang() === "pl" ? "Sterowanie ręczne · planer wyłączony" : "Manual control · planner disabled");
      return `<div class="override-banner weekly">${this.icon(attributes.enabled ? "mdi:calendar-check" : "mdi:gesture-tap-button")}<div><small>${this.t("plannerControlSource")}</small><strong>${title}</strong></div></div>`;
    }
    let title = this.t("plannerOverrideActive");
    let detail = "";
    if (override.mode === "charge") {
      title = Number(override.duration_minutes) === 30 ? this.t("plannerCharge30") : this.t("plannerCharge60");
      detail = `${this.t("plannerOverrideChargeUntil")} ${this.formatPlannerDate(override.until)}`;
    } else if (override.mode === "energy") {
      title = this.tt("plannerOverrideEnergy", { target: override.target_kwh });
      detail = this.tt("plannerDelivered", { value: Number(override.delivered_kwh || 0).toFixed(2) });
    } else if (override.mode === "pause") {
      detail = override.until
        ? `${this.t("plannerOverridePauseUntil")} ${this.formatPlannerDate(override.until)}`
        : this.t("plannerOverridePauseIndefinite");
      if (override.reason === "energy_ready") {
        title = this.lang() === "pl" ? "Gotowe do doładowania" : "Ready for energy charging";
        detail = this.lang() === "pl" ? "Ustaw cel kWh i naciśnij Start w sekcji sterowania." : "Set the kWh target and press Start in the controls.";
      } else if (override.reason === "energy_target_reached") {
        title = this.lang() === "pl" ? "Cel energii osiągnięty" : "Energy target reached";
      } else if (override.reason === "energy_meter_unavailable") {
        title = this.lang() === "pl" ? "Wstrzymano: brak odczytu energii" : "Paused: energy reading unavailable";
      }
    }
    return `<div class="override-banner active">${this.icon("mdi:gesture-tap-button")}<div><small>${this.t("plannerControlSource")}</small><strong>${title}</strong>${detail ? `<span>${detail}</span>` : ""}</div></div>`;
  }

  renderPlannerCard(attributes, minCurrent, maxCurrent) {
    this.syncPlannerDraft(attributes);
    const draft = this._plannerDraft || { enabled: false, windows: [] };
    const dayKeys = ["dayMon", "dayTue", "dayWed", "dayThu", "dayFri", "daySat", "daySun"];
    const state = this.state(this.config.entities.planner, "disabled");
    const actualEnabled = Boolean(attributes.enabled);
    const validation = this._plannerValidation || this.validatePlannerDraft(draft, minCurrent, maxCurrent);
    const effectiveNext = this.plannerEffectiveNext(attributes);
    const override = attributes.override;
    const overrideMode = override?.reason === "energy_ready" ? null : override?.mode || null;
    const commandDetail = this.plannerCommandDetail(attributes);
    if (this._plannerEditorOpen === undefined) {
      const width = this.getBoundingClientRect().width;
      this._plannerEditorOpen = !width || width > 680;
    }
    const rows = draft.windows
      .map(
        (window, index) => `
          <div class="planner-window ${validation.rowErrors[index] ? "invalid" : ""}" data-window="${index}">
            <div class="planner-days" aria-label="${this.t("plannerDays")}">
              ${dayKeys
                .map(
                  (key, day) => `<button class="day-chip ${window.days?.includes(day) ? "selected" : ""}" type="button" data-planner-day="${day}" data-render-key="planner-${index}-day-${day}" aria-pressed="${window.days?.includes(day) ? "true" : "false"}">
                    <span class="day-check">${window.days?.includes(day) ? "✓" : ""}</span>${this.t(key)}
                  </button>`
                )
                .join("")}
            </div>
            <label class="planner-field"><span>${this.t("plannerStart")}</span><input data-planner-field="start" data-render-key="planner-${index}-start" type="time" step="60" value="${this.escape(window.start)}" /></label>
            <label class="planner-field"><span>${this.t("plannerEnd")}</span><input data-planner-field="end" data-render-key="planner-${index}-end" type="time" step="60" value="${this.escape(window.end)}" /></label>
            <label class="planner-field"><span>${this.t("plannerCurrent")}</span><div class="planner-number"><input data-planner-field="current_a" data-render-key="planner-${index}-current" type="number" min="${minCurrent}" max="${maxCurrent}" step="1" value="${this.escape(window.current_a)}" /><b>A</b></div></label>
            <label class="planner-field"><span>${this.t("plannerEnergyLimit")}</span><div class="planner-number"><input data-planner-field="energy_kwh" data-render-key="planner-${index}-energy" type="number" min="0.1" max="200" step="0.1" inputmode="decimal" placeholder="${this.escape(this.t("plannerEnergyNoLimit"))}" value="${this.plannerEnergyIsEmpty(window.energy_kwh) ? "" : this.escape(window.energy_kwh)}" /><b>kWh</b></div></label>
            <button class="planner-remove" data-render-key="planner-${index}-remove" type="button" aria-label="${this.t("plannerRemove")}">${this.icon("mdi:trash-can-outline")}<span>${this.t("plannerRemove")}</span></button>
            ${validation.rowErrors[index] ? `<div class="planner-row-error" role="alert">${validation.rowErrors[index].map((error) => `<span>${this.icon("mdi:alert-circle-outline")} ${this.escape(error)}</span>`).join("")}</div>` : ""}
          </div>`
      )
      .join("");

    return `
      <section class="planner-card">
        <div class="planner-head">
          <div>
            <span>${this.t("plannerSubtitle")}</span>
            <strong>${this.t("plannerTitle")}</strong>
          </div>
          <div class="planner-actual"><small>${this.t("plannerActual")}</small><span class="planner-state ${this.escape(state)}">${this.plannerStateLabel(state)}</span></div>
        </div>
        <div class="planner-summary">
          <div>${this.icon("mdi:calendar-arrow-right")}<span><small>${effectiveNext.label}</small><b>${effectiveNext.text}</b>${effectiveNext.detail ? `<em>${effectiveNext.detail}</em>` : ""}</span></div>
          <div>${this.icon(attributes.control_source === "home_assistant_lan" ? "mdi:lan-connect" : attributes.command_status === "pending" ? "mdi:cloud-sync-outline" : attributes.command_status === "failed" ? "mdi:cloud-alert" : "mdi:cloud-check-outline")}<span><small>${attributes.control_source === "home_assistant_lan" ? (this.lang() === "pl" ? "Komenda LAN" : "LAN command") : this.t("plannerCommand")}</small><b>${this.plannerCommandLabel(attributes.command_status)}</b>${commandDetail ? `<em>${commandDetail}</em>` : ""}</span></div>
        </div>
        <label class="planner-master">
          <input class="planner-enabled" data-render-key="planner-enabled" type="checkbox" role="switch" ${draft.enabled ? "checked" : ""} aria-label="${draft.enabled ? this.t("plannerDraftOn") : this.t("plannerDraftOff")}" />
          <span class="switch-track"><span></span></span>
          <span class="switch-copy"><strong>${draft.enabled ? this.t("plannerDraftOn") : this.t("plannerDraftOff")}</strong>${draft.enabled !== actualEnabled ? `<small>${this.t("plannerChangeAfterSave")}</small>` : ""}</span>
        </label>
        ${this._plannerError ? `<div class="planner-feedback error" role="alert">${this.icon("mdi:alert-circle-outline")}<span>${this.escape(this._plannerError)}</span></div>` : ""}
        ${validation.globalErrors.map((error) => `<div class="planner-feedback error" role="alert">${this.icon("mdi:alert-circle-outline")}<span>${this.escape(error)}</span></div>`).join("")}
        ${this._plannerUndo ? `<div class="planner-feedback undo" role="status"><span>${this.t("plannerDeleted")}</span><button class="planner-undo" data-render-key="planner-undo" type="button">${this.t("plannerUndo")}</button></div>` : ""}
        ${
          this._plannerDirty || this._plannerSaved || this._plannerSaving
            ? `<div class="planner-savebar ${this._plannerDirty ? "dirty" : ""}">
                <span>${this._plannerSaving ? this.t("plannerSaving") : this._plannerDirty ? this.t("plannerDirty") : this._plannerSaved ? this.t("plannerSaved") : ""}</span>
                <button class="planner-discard" data-render-key="planner-discard" type="button" ${this._plannerDirty && !this._plannerSaving ? "" : "disabled"}>${this.t("plannerDiscard")}</button>
                <button class="planner-save" data-render-key="planner-save" type="button" ${this._plannerDirty && !validation.hasErrors && !this._plannerSaving ? "" : "disabled"}>${this.icon(this._plannerSaving ? "mdi:loading" : "mdi:content-save-outline")} ${this._plannerSaving ? this.t("plannerSaving") : this.t("plannerSave")}</button>
              </div>`
            : ""
        }
        <div class="planner-override">
          ${this.plannerOverrideBanner(override, attributes)}
          <div class="override-actions">
            <button class="${overrideMode === "charge" && Number(override.duration_minutes) === 30 ? "active" : ""}" data-render-key="planner-charge-30" type="button" data-planner-override="charge" data-duration="30" aria-pressed="${overrideMode === "charge" && Number(override.duration_minutes) === 30}">${this._plannerActionPending === "charge" ? this.icon("mdi:loading") : ""}${this.t("plannerCharge30")}</button>
            <button class="${overrideMode === "charge" && Number(override.duration_minutes) === 60 ? "active" : ""}" data-render-key="planner-charge-60" type="button" data-planner-override="charge" data-duration="60" aria-pressed="${overrideMode === "charge" && Number(override.duration_minutes) === 60}">${this._plannerActionPending === "charge" ? this.icon("mdi:loading") : ""}${this.t("plannerCharge60")}</button>
            <div class="planner-energy"><input class="planner-energy-value" data-render-key="planner-energy" type="number" min="0.1" max="200" step="0.1" value="${this.escape(this._plannerEnergyValue || override?.target_kwh || 10)}" aria-label="${this.t("plannerEnergyPlaceholder")}" /><b>kWh</b><button class="${overrideMode === "energy" ? "active" : ""}" data-render-key="planner-energy-submit" type="button" data-planner-override="energy" aria-pressed="${overrideMode === "energy"}">${this._plannerActionPending === "energy" ? this.icon("mdi:loading") : ""}${this.t("plannerAddEnergy")}</button></div>
            <button class="${overrideMode === "pause" ? "active" : ""}" data-render-key="planner-pause" type="button" data-planner-override="pause" aria-pressed="${overrideMode === "pause"}">${this._plannerActionPending === "pause" ? this.icon("mdi:loading") : ""}${this.t("plannerPause")}</button>
            <button data-render-key="planner-clear" type="button" data-planner-override="clear" ${override ? "" : "disabled"}>${this._plannerActionPending === "clear" ? this.icon("mdi:loading") : ""}${this.t("plannerClear")}</button>
          </div>
        </div>
        <details class="planner-editor" data-render-key="planner-editor" ${this._plannerEditorOpen ? "open" : ""}>
          <summary>${this.icon("mdi:calendar-edit")}<span><strong>${this.t("plannerEdit")}</strong><small>${draft.windows.length} · ${this.t("plannerAddWindow")}</small></span>${this.icon("mdi:chevron-down")}</summary>
          <div class="planner-editor-body">
            <div class="planner-windows">${rows || `<div class="planner-empty">${this.t("plannerNoWindows")}</div>`}</div>
            <div class="planner-actions"><button class="planner-add" data-render-key="planner-add" type="button">${this.icon("mdi:plus")} ${this.t("plannerAddWindow")}</button></div>
          </div>
        </details>
      </section>`;
  }

  chargingModeKind(value) {
    const normalized = this.normalize(value);
    if (["charge energy", "fixed charge", "fixed_charge"].includes(normalized)) return "energy";
    if (["charge schedule", "scheduled charge", "scheduled_charge"].includes(normalized)) return "schedule";
    return "now";
  }

  chargingModeLabel(value) {
    const kind = this.chargingModeKind(value);
    if (kind === "energy") return this.t("modeChargeEnergy");
    if (kind === "schedule") return this.t("modeChargeSchedule");
    return this.t("modeChargeNow");
  }

  icon(name) {
    return `<ha-icon icon="${name}"></ha-icon>`;
  }

  metric(labelKey, entity, unit, digits, icon, tone = "") {
    if (!this.hasEntity(entity)) return "";
    const value = this.fmt(this.state(entity), "", digits);
    return `
      <div class="metric ${tone}">
        <div class="metric-icon">${this.icon(icon)}</div>
        <div>
          <div class="metric-label">${this.t(labelKey)}</div>
          <div class="metric-value">${value}<span>${unit}</span></div>
        </div>
      </div>
    `;
  }

  phaseData() {
    const e = this.config.entities;
    return [
      { label: "L1", voltage: e.l1Voltage, current: e.l1Current, power: e.l1Power },
      { label: "L2", voltage: e.l2Voltage, current: e.l2Current, power: e.l2Power },
      { label: "L3", voltage: e.l3Voltage, current: e.l3Current, power: e.l3Power },
    ].filter((phase) => this.hasEntity(phase.voltage) || this.hasEntity(phase.current) || this.hasEntity(phase.power));
  }

  phase(phase) {
    const voltage = this.hasEntity(phase.voltage) ? this.num(phase.voltage) : null;
    const current = this.hasEntity(phase.current) ? this.num(phase.current) : null;
    const power = this.hasEntity(phase.power) ? this.num(phase.power) : null;
    const active = (current || 0) > 0.2 || (power || 0) > 0.05;
    const width = power === null ? 2 : Math.max(2, Math.min(100, (power / this.config.phaseMaxPowerKw) * 100));
    const cells = [
      voltage !== null ? `<div><span>${this.t("voltage")}</span><b>${this.fmt(voltage, "V", 0)}</b></div>` : "",
      current !== null ? `<div><span>${this.t("current")}</span><b>${this.fmt(current, "A", 1)}</b></div>` : "",
    ].join("");
    return `
      <div class="phase ${active ? "active" : ""}">
        <div class="phase-head">
          <div>
            <strong>${phase.label}</strong>
            <span>${active ? this.t("active") : this.t("readyPhase")}</span>
          </div>
          ${power !== null ? `<b>${this.fmt(power, "kW", 2)}</b>` : ""}
        </div>
        ${power !== null ? `<div class="bar"><i style="width:${width}%"></i></div>` : ""}
        ${cells ? `<div class="phase-grid">${cells}</div>` : ""}
      </div>
    `;
  }

  statusRow(icon, labelKey, value, tone = "") {
    if (this.isMissingValue(value)) return "";
    return `
      <div class="status-row ${tone}">
        <div class="row-icon">${this.icon(icon)}</div>
        <span>${this.t(labelKey)}</span>
        <strong>${value}</strong>
      </div>
    `;
  }

  localDataTables() {
    const raw = this.config.entities.rawDp;
    if (this.attr(raw, "source_type") !== "amperepoint_local") return "";
    const rows = this.attr(raw, "local_diagnostics", []);
    if (!Array.isArray(rows) || !rows.length) return "";
    const lang = this.lang() === "pl" ? "pl" : "en";
    const local = (v) => v && typeof v === "object" ? (v[lang] ?? v.en ?? "") : (v ?? "");
    const headings = {
      session: {pl: "Status i sesja", en: "Status and session"},
      electrical: {pl: "Pomiary elektryczne", en: "Electrical measurements"},
      settings: {pl: "Ustawienia odczytane z ładowarki", en: "Settings reported by the charger"},
      device: {pl: "Informacje o urządzeniu", en: "Device information"},
      technical: {pl: "Dodatkowe wartości techniczne", en: "Additional technical values"},
      other: {pl: "Pozostałe dane", en: "Additional data"},
    };
    const title = lang === "pl" ? "Wszystkie odczyty LAN" : "All LAN readings";
    const hint = lang === "pl" ? "parametry z numerami DP" : "parameters with DP numbers";
    // Collapsed by default like the raw DP view; data-render-key keeps it open across refreshes.
    return `<details class="diagnostics local-data-details" data-render-key="local-data">
      <summary><span>${this.icon("mdi:table-eye")} ${title}</span><small>${hint}</small></summary>
      <section class="local-data" aria-label="${title}">${Object.entries(headings).map(([group, heading]) => {
      const selected = rows.filter((row) => row.group === group);
      if (!selected.length) return "";
      return `<div class="panel local-data-panel"><h3>${this.escape(local(heading))}</h3>
        <div class="table-wrap"><table class="local-readings"><thead><tr>
        <th>${lang === "pl" ? "Parametr" : "Parameter"}</th><th>${lang === "pl" ? "Wartość" : "Value"}</th>
        <th>${lang === "pl" ? "Źródło LAN" : "LAN source"}</th>
        </tr></thead><tbody>${selected.map((row) => {
          let value = row.display ? local(row.display) : row.value;
          if (typeof value === "boolean") value = lang === "pl" ? (value ? "Tak" : "Nie") : (value ? "Yes" : "No");
          else if (Array.isArray(value)) value = value.join(", ");
          else if (value && typeof value === "object") value = JSON.stringify(value);
          else if (typeof value === "number") value = value.toLocaleString(lang, {maximumFractionDigits: 3});
          const source = `DP${row.dp}${row.path ? " · " + row.path : ""}`;
          return `<tr><td>${this.escape(local(row.label))}</td><td><strong>${this.escape(value ?? "—")}${row.unit ? " " + this.escape(row.unit) : ""}</strong></td>
            <td><code>${this.escape(source)}</code></td></tr>`;
        }).join("")}</tbody></table></div></div>`;
    }).join("")}</section>
    </details>`;
  }

  pvStateLabel(state) {
    return this.t(
      {
        disabled: "pvDisabled",
        no_data: "pvNoData",
        waiting_for_surplus: "pvWaiting",
        charging_from_pv: "pvCharging",
        charging_pv_grid: "pvChargingMixed",
        target_needs_grid: "pvTargetNeedsGrid",
      }[state] || "pvDisabled"
    );
  }

  pvFlow(labelKey, value, unit, icon) {
    if (value === null || value === undefined || value === "") return "";
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "";
    return `
      <div class="pv-flow">
        <div class="pv-flow-icon">${this.icon(icon)}</div>
        <div>
          <small>${this.t(labelKey)}</small>
          <b>${Math.round(numeric)}<span> ${unit}</span></b>
        </div>
      </div>
    `;
  }

  pvCard() {
    const e = this.config.entities;
    const modeEntity = this.stateObj(e.pvMode);
    const surplus = this.stateObj(e.pvSurplus);
    if (!modeEntity && !surplus) return "";

    const attributes = this.stateObj(e.planner)?.attributes || {};
    const state = attributes.surplus_state || this.attr(e.pvSurplus, "surplus_state");
    const grid = this.num(e.pvSurplus, null);
    const share = this.hasEntity(e.sessionPvShare) ? this.num(e.sessionPvShare) : null;
    const flows = [
      // Without a card-level production entity, use the source the integration reads.
      this.pvFlow("pvProduction", this.state(e.pvProduction, null) ?? this.attr(e.pvSurplus, "pv_power_w"), "W", "mdi:solar-power"),
      this.pvFlow("pvSurplusLabel", grid, "W", "mdi:transmission-tower-export"),
    ]
      .filter(Boolean)
      .join("");

    const modeOptions = modeEntity?.attributes?.options || [];
    return `
      <section class="pv-card">
        <div class="panel-head">
          <div>
            <span>${this.t("pvSubtitle")}</span>
            <strong>${this.t("pvTitle")}</strong>
          </div>
          <em class="pv-state ${this.escape(state || "")}">${this.pvStateLabel(state)}</em>
        </div>
        ${flows ? `<div class="pv-flows">${flows}</div>` : ""}
        ${
          modeOptions.length
            ? `<label class="pv-mode"><span>${this.t("pvMode")}</span><select class="pv-mode-select" data-render-key="pv-mode-select">${modeOptions
                .map(
                  (option) =>
                    `<option value="${this.escape(option)}" ${option === modeEntity.state ? "selected" : ""}>${this.escape(option)}</option>`
                )
                .join("")}</select></label>`
            : ""
        }
        ${
          share !== null
            ? `<div class="pv-share"><span>${this.t("pvShare")}</span><b>${share}%</b></div>`
            : ""
        }
      </section>
    `;
  }

  rawRows() {
    const raw = this.config.entities.rawDp;
    const snapshot = this.attr(raw, "raw_dp", null);
    const metadata = this.attr(raw, "dp_metadata", {}) || {};
    const knownDpIds = {
      forward_energy_total: 1,
      work_state: 3,
      charge_cur_set: 4,
      phase_a: 6,
      phase_b: 7,
      phase_c: 8,
      power_total: 9,
      fault: 10,
      connection_state: 13,
      work_mode: 14,
      energy_charge: 17,
      switch: 18,
      local_timer: 19,
      system_version: 23,
      temp_current: 24,
      charge_energy_once: 25,
      mode_set: 33,
    };

    if (
      snapshot &&
      typeof snapshot === "object" &&
      !Array.isArray(snapshot) &&
      Object.keys(snapshot).length > 0
    ) {
      return Object.entries(snapshot)
        .map(([code, value]) => {
          const definition = metadata[code] || {};
          return {
            code,
            value,
            definition,
            dp: definition.dp_id ?? knownDpIds[code] ?? "–",
          };
        })
        .sort((a, b) => {
          const aDp = typeof a.dp === "number" ? a.dp : Number.MAX_SAFE_INTEGER;
          const bDp = typeof b.dp === "number" ? b.dp : Number.MAX_SAFE_INTEGER;
          return aDp - bDp || a.code.localeCompare(b.code);
        })
        .map(({ code, value, definition, dp }) => {
          let decoded = value;
          if (typeof value === "number" && Number(definition.scale || 0) > 0) {
            decoded = value / 10 ** Number(definition.scale);
          }
          if (typeof value === "boolean") decoded = value ? "true" : "false";
          if (typeof decoded === "object") decoded = JSON.stringify(decoded);
          // A source that packs several readings into one payload supplies a
          // rendered summary instead of repeating the raw JSON. It already
          // carries its unit, so the suffix below must not be appended again.
          const rendered = Boolean(definition.meaning);
          if (rendered) decoded = definition.meaning;
          const unit =
            definition.unit && !rendered ? ` ${this.escape(definition.unit)}` : "";
          const access = definition.writable ? " ↔" : "";
          return `
            <tr>
              <td>${this.escape(dp)}</td>
              <td><code>${this.escape(code)}</code>${access}</td>
              <td><code>${this.escape(typeof value === "object" ? JSON.stringify(value) : value)}</code></td>
              <td>${this.escape(decoded)}${unit}</td>
            </tr>
          `;
        })
        .join("");
    }

    const rowDefs = [
      ["1", "forward_energy_total", "raw_forward_energy_total", this.attr(raw, "forward_energy_total_kwh"), "kWh"],
      ["3", "work_state", "raw_work_state", this.human(this.state(this.config.entities.status)), ""],
      ["4", "charge_cur_set", "raw_charge_cur_set", this.attr(raw, "charge_current_a"), "A"],
      ["6", "phase_a", "raw_phase_a", this.phaseRawText(raw, "phase_a"), ""],
      ["7", "phase_b", "raw_phase_b", this.phaseRawText(raw, "phase_b"), ""],
      ["8", "phase_c", "raw_phase_c", this.phaseRawText(raw, "phase_c"), ""],
      ["9", "power_total", "raw_power_total", this.attr(raw, "power_total_kw"), "kW"],
      ["10", "fault", "raw_fault", this.human(this.state(this.config.entities.faults)), ""],
      ["13", "connection_state", "raw_connection_state", this.human(this.state(this.config.entities.cp)), ""],
      ["17", "energy_charge", "raw_energy_charge", this.attr(raw, "energy_charge_kwh"), "kWh"],
      ["18", "switch", "raw_switch", this.state(this.config.entities.switch), ""],
      ["24", "temp_current", "raw_temp_current", this.attr(raw, "temp_current_c"), "C"],
      ["25", "charge_energy_once", "raw_charge_energy_once", this.attr(raw, "charge_energy_once_kwh"), "kWh"],
    ];

    return rowDefs
      .filter(([, , rawKey, decoded]) => this.hasAttr(raw, rawKey) || !this.isMissingValue(decoded))
      .map(([dp, code, rawKey, decoded, unit]) => {
        const rawValue = this.attr(raw, rawKey, null);
        const decodedText = this.isMissingValue(decoded) ? "" : `${this.escape(decoded)}${unit ? ` ${unit}` : ""}`;
        return `
          <tr>
            <td>${dp}</td>
            <td><code>${code}</code></td>
            <td>${rawValue === null ? "" : `<code>${this.escape(rawValue)}</code>`}</td>
            <td>${decodedText}</td>
          </tr>
        `;
      })
      .join("");
  }

  phaseRawText(raw, prefix) {
    const voltage = this.attr(raw, `${prefix}_voltage_v`, null);
    const current = this.attr(raw, `${prefix}_current_a`, null);
    const power = this.attr(raw, `${prefix}_power_kw`, null);
    if (this.isMissingValue(voltage) && this.isMissingValue(current) && this.isMissingValue(power)) return null;
    return `${voltage ?? "-"} V / ${current ?? "-"} A / ${power ?? "-"} kW`;
  }

  animationFrame(callback) {
    const owner = globalThis.window || globalThis;
    const schedule = globalThis.requestAnimationFrame || owner?.requestAnimationFrame;
    return typeof schedule === "function" ? schedule.call(owner, callback) : null;
  }

  cancelAnimationFrame(frame) {
    if (frame === null || frame === undefined) return;
    const owner = globalThis.window || globalThis;
    const cancel = globalThis.cancelAnimationFrame || owner?.cancelAnimationFrame;
    if (typeof cancel === "function") cancel.call(owner, frame);
  }

  requestRender() {
    if (this._renderQueued) return;
    this._renderQueued = true;
    let callbackRan = false;
    const frame = this.animationFrame(() => {
      callbackRan = true;
      this._renderQueued = false;
      this._renderFrame = null;
      this.render();
    });
    if (frame === null) {
      this._renderQueued = false;
      this.render();
      return;
    }
    // Browser requestAnimationFrame is asynchronous, but this also keeps the
    // scheduler correct under synchronous test/polyfill implementations.
    if (!callbackRan) this._renderFrame = frame;
  }

  deepActiveElement() {
    let active = globalThis.document?.activeElement || null;
    while (active?.shadowRoot?.activeElement) {
      active = active.shadowRoot.activeElement;
    }
    return active;
  }

  scrollContainers() {
    const containers = [];
    const seen = new Set();
    const add = (node) => {
      if (!node || seen.has(node)) return;
      seen.add(node);
      if (typeof node.scrollTop === "number" || typeof node.scrollLeft === "number") {
        containers.push(node);
      }
    };

    add(globalThis.document?.scrollingElement);
    let node = this;
    while (node && !seen.has(node)) {
      add(node);
      if (node.parentNode) {
        node = node.parentNode;
      } else if (node.host) {
        node = node.host;
      } else {
        const root = node.getRootNode?.();
        node = root && root !== node ? root.host || null : null;
      }
    }
    return containers;
  }

  captureRenderState() {
    const scroll = this.scrollContainers().map((node) => ({
      node,
      top: Number(node.scrollTop || 0),
      left: Number(node.scrollLeft || 0),
    }));
    const elementScroll = [...(this.querySelectorAll?.("[data-render-key]") || [])]
      .filter((element) => Number(element.scrollTop || 0) || Number(element.scrollLeft || 0))
      .map((element) => ({
        key: element.dataset.renderKey,
        top: Number(element.scrollTop || 0),
        left: Number(element.scrollLeft || 0),
      }));
    const details = [...(this.querySelectorAll?.("details[data-render-key]") || [])].map(
      (element) => ({ key: element.dataset.renderKey, open: Boolean(element.open) })
    );
    const active = this.deepActiveElement();
    let focus = null;
    if (
      active &&
      typeof this.contains === "function" &&
      this.contains(active) &&
      active.dataset?.renderKey
    ) {
      focus = {
        key: active.dataset.renderKey,
        value: "value" in active ? active.value : undefined,
        checked: "checked" in active ? Boolean(active.checked) : undefined,
        selectionStart:
          typeof active.selectionStart === "number" ? active.selectionStart : null,
        selectionEnd: typeof active.selectionEnd === "number" ? active.selectionEnd : null,
        selectionDirection: active.selectionDirection || "none",
      };
    }
    return { scroll, elementScroll, details, focus };
  }

  renderStateElement(key) {
    if (!key) return null;
    return [...(this.querySelectorAll?.("[data-render-key]") || [])].find(
      (element) => element.dataset?.renderKey === key
    );
  }

  restoreScroll(snapshot) {
    for (const position of snapshot?.scroll || []) {
      if (!position.node) continue;
      if (typeof position.node.scrollTop === "number") position.node.scrollTop = position.top;
      if (typeof position.node.scrollLeft === "number") position.node.scrollLeft = position.left;
    }
    for (const position of snapshot?.elementScroll || []) {
      const element = this.renderStateElement(position.key);
      if (!element) continue;
      if (typeof element.scrollTop === "number") element.scrollTop = position.top;
      if (typeof element.scrollLeft === "number") element.scrollLeft = position.left;
    }
  }

  restoreRenderState(snapshot, restoreFocus = true) {
    for (const detail of snapshot?.details || []) {
      const element = this.renderStateElement(detail.key);
      if (element && "open" in element) element.open = detail.open;
    }
    this.restoreScroll(snapshot);
    if (!restoreFocus || !snapshot?.focus) return;

    const element = this.renderStateElement(snapshot.focus.key);
    if (!element) return;
    if (snapshot.focus.value !== undefined && "value" in element) {
      element.value = snapshot.focus.value;
    }
    if (snapshot.focus.checked !== undefined && "checked" in element) {
      element.checked = snapshot.focus.checked;
    }
    try {
      element.focus?.({ preventScroll: true });
    } catch (_error) {
      element.focus?.();
    }
    if (
      snapshot.focus.selectionStart !== null &&
      snapshot.focus.selectionEnd !== null &&
      typeof element.setSelectionRange === "function"
    ) {
      try {
        element.setSelectionRange(
          snapshot.focus.selectionStart,
          snapshot.focus.selectionEnd,
          snapshot.focus.selectionDirection
        );
      } catch (_error) {
        // Range inputs and some Home Assistant controls do not expose text
        // selection even though they provide selection-like properties.
      }
    }
    // focus() can move the page before preventScroll is supported. Restore
    // the captured containers once more after focus has been returned.
    this.restoreScroll(snapshot);
  }

  beginDomReplacement() {
    this.finishDomReplacement();
    const snapshot = this.captureRenderState();
    if (this.style && Number(this.offsetHeight) > 0) {
      this._renderPreviousMinHeight = this.style.minHeight;
      this.style.minHeight = `${this.offsetHeight}px`;
    }
    return snapshot;
  }

  completeDomReplacement(snapshot) {
    this.restoreRenderState(snapshot);
    const release = () => {
      this._renderRestoreFrame = null;
      this.restoreScroll(snapshot);
      if (this.style && this._renderPreviousMinHeight !== undefined) {
        this.style.minHeight = this._renderPreviousMinHeight;
      }
      this._renderPreviousMinHeight = undefined;
    };
    let callbackRan = false;
    const frame = this.animationFrame(() => {
      callbackRan = true;
      release();
    });
    if (frame === null) {
      release();
    } else if (!callbackRan) {
      this._renderRestoreFrame = frame;
    }
  }

  finishDomReplacement() {
    if (this._renderRestoreFrame !== null && this._renderRestoreFrame !== undefined) {
      this.cancelAnimationFrame(this._renderRestoreFrame);
      this._renderRestoreFrame = null;
    }
    if (this.style && this._renderPreviousMinHeight !== undefined) {
      this.style.minHeight = this._renderPreviousMinHeight;
    }
    this._renderPreviousMinHeight = undefined;
  }

  render() {
    if (!this.config || !this._hass) return;
    // HA can report other readings during a drag. Replacing the DOM here
    // would interrupt pointer capture and overwrite the value being chosen.
    if (this._currentLimitEditing) return;

    const deviceOptions = this.apDeviceOptions();
    const selectedDeviceId = this.apSelectedDeviceId();
    const deviceSelectionLocked = this.deviceSelectionLocked();
    const e = this.config.entities;
    const localAttrs = this._hass?.states?.[e.rawDp]?.attributes || {};
    const nativeLocal = localAttrs.source_type === "amperepoint_local";
    const switchPending = this.localSwitchPending(localAttrs);
    const nativeStatus = localAttrs.local_diagnostics?.find((row) => row.dp === "101")?.display;
    const statusText = nativeLocal && nativeStatus ? this.escape(nativeStatus[this.lang()] || nativeStatus.en) : this.human(this.state(e.status));
    const cpState = this.state(e.cp);
    const cpText = nativeLocal && ["on", "off"].includes(cpState)
      ? (this.lang() === "pl" ? (cpState === "on" ? "Podłączone" : "Odłączone") : (cpState === "on" ? "Connected" : "Disconnected"))
      : this.human(cpState);
    const powerAvailable = this.hasEntity(e.power);
    const power = this.num(e.power);
    const powerPct = powerAvailable ? Math.max(2, Math.min(100, (power / this.config.maxPowerKw) * 100)) : 0;
    const powerArc = Math.min(78, powerPct * 0.78);
    const charging = this.isCharging();
    const currentEntity = this.stateObj(e.currentLimit);
    const hasCurrentLimit = this.hasEntity(e.currentLimit);
    const hasSwitch = this.hasEntity(e.switch);
    // The charger's switch reports whether charging is permitted, not whether
    // a session runs: it is on with no vehicle attached. The button therefore
    // follows the session, and shows the requested state until the charger
    // confirms it.
    const sessionRunning =
      this._pendingCharging !== null && this._pendingCharging !== undefined
        ? this._pendingCharging
        : this.chargingControlState();
    const chargingModeEntity = this.stateObj(e.chargingMode);
    const hasChargingMode = this.hasEntity(e.chargingMode);
    const chargingModes = chargingModeEntity?.attributes?.options || [];
    const chargingMode = this._pendingChargingMode || this.state(e.chargingMode, "charge_now");
    const chargingModeKind = this.chargingModeKind(chargingMode);
    const targetEnergyEntity = this.stateObj(e.targetEnergy);
    const hasTargetEnergy = this.hasEntity(e.targetEnergy);
    const showTargetEnergy = hasTargetEnergy && chargingModeKind === "energy";
    const scheduleStartEntity = e.scheduleStartTime || e.scheduleTime;
    const scheduleEndEntity = e.scheduleEndTime;
    const hasScheduleStart = this.hasEntity(scheduleStartEntity);
    const hasScheduleEnd = this.hasEntity(scheduleEndEntity);
    const hasScheduleWindow = hasScheduleStart && hasScheduleEnd;
    const showSchedule = hasChargingMode && chargingModeKind === "schedule";
    const scheduleStartTime = hasScheduleStart ? String(this.state(scheduleStartEntity)).slice(0, 5) : "";
    const scheduleEndTime = hasScheduleEnd ? String(this.state(scheduleEndEntity)).slice(0, 5) : "";
    const scheduleCrossesMidnight =
      hasScheduleWindow && Number(scheduleEndTime.slice(0, 2)) < Number(scheduleStartTime.slice(0, 2));
    const current = this.currentLimitValue();
    const minCurrent = Number(currentEntity?.attributes?.min ?? 6);
    const maxCurrent = Number(currentEntity?.attributes?.max ?? 32);
    const stepCurrent = Number(currentEntity?.attributes?.step ?? 1);
    const plannerEntity = this.stateObj(e.planner);
    const plannerCard = plannerEntity
      ? this.renderPlannerCard(plannerEntity.attributes || {}, minCurrent, maxCurrent)
      : "";
    const faults = this.human(this.state(e.faults));
    const hasFault = faults && faults !== this.t("noFault") && faults !== "0";
    const phases = this.phaseData();
    const rawRows = this.rawRows();
    const hasRaw = rawRows.length > 0 && this.hasEntity(e.rawDp);
    const heroMeta = [
      this.hasEntity(e.cp) ? `<span>${this.icon("mdi:ev-station")} ${cpText}</span>` : "",
      phases.length ? `<span>${this.icon("mdi:sine-wave")} ${phases.length} ${this.t("activePhases")}</span>` : "",
      this.hasEntity(e.temperature) ? `<span>${this.icon("mdi:thermometer")} ${this.fmt(this.state(e.temperature), "C", 0)}</span>` : "",
    ].join("");

    const powerCard = powerAvailable
      ? `
        <div class="power-card">
          <div class="gauge" style="--power:${powerArc}%;">
            <div>
              <strong>${this.fmt(power, "", 2)}</strong>
              <span>kW ${this.t("powerNow").toLowerCase()}</span>
            </div>
          </div>
          <div class="session-strip">
            ${this.hasEntity(e.sessionEnergy) ? `<div><span>${this.t("sessionEnergy")}</span><b>${this.fmt(this.state(e.sessionEnergy), "kWh", 2)}</b></div>` : ""}
            ${this.hasEntity(e.sessionDuration) ? `<div><span>${this.t("sessionTime")}</span><b>${this.escape(this.state(e.sessionDuration))} min</b></div>` : ""}
            ${this.hasEntity(e.sessionStart) ? `<div><span>${this.t("sessionStart")}</span><b>${this.formatDate(e.sessionStart)}</b></div>` : ""}
          </div>
        </div>
      `
      : "";

    const controlCard =
      hasSwitch || hasCurrentLimit || hasChargingMode || showTargetEnergy || showSchedule
        ? `
        <div class="control-card">
          <div class="card-title">
            <div>
              <span>${this.t("control")}</span>
              <strong${switchPending ? ` title="${this.escape(this.localSwitchPendingHint())}"` : ""}>${nativeLocal ? this.localControlTitle(sessionRunning, switchPending) : (charging ? this.t("activeSession") : this.t("ready"))}</strong>
            </div>
            ${
              hasSwitch
                ? `<button class="power-button ${sessionRunning ? "on" : ""}" data-render-key="charging-toggle" type="button">
                    ${this.icon(sessionRunning ? "mdi:pause" : "mdi:play")}
                    ${sessionRunning ? this.t("stop") : nativeLocal ? "Start" : this.t("charging")}
                  </button>`
                : ""
            }
          </div>
          ${
            hasCurrentLimit
              ? `
                <label class="slider-label">
                  <span>${this.t("currentLimit")}</span>
                  <b class="current-limit-value">${current} A</b>
                </label>
                <input class="current-slider" data-render-key="current-limit" aria-label="${this.t("currentLimit")}" type="range" min="${minCurrent}" max="${maxCurrent}" step="${stepCurrent}" value="${current}" />
                <div class="slider-scale"><span>${minCurrent} A</span><span>${maxCurrent} A</span></div>
              `
              : ""
          }
          <div class="control-fields ${showTargetEnergy ? "" : "single"}">
            ${
              hasChargingMode
                ? `<label><span>${this.t("chargingMode")}</span><select class="charging-mode" data-render-key="charging-mode" ${this._pendingChargingMode ? "disabled" : ""}>${chargingModes
                    .map((option) => `<option value="${this.escape(option)}" ${option === chargingMode ? "selected" : ""}>${this.escape(this.chargingModeLabel(option))}</option>`)
                    .join("")}</select></label>`
                : ""
            }
            ${
              showTargetEnergy
                ? `<label><span>${this.t("targetEnergy")}</span><div class="number-field"><input class="target-energy" data-render-key="target-energy" type="number" min="${targetEnergyEntity?.attributes?.min ?? 0}" max="${targetEnergyEntity?.attributes?.max ?? 200}" step="${targetEnergyEntity?.attributes?.step ?? 1}" value="${this.escape(this.state(e.targetEnergy))}" /><b>kWh</b></div></label>`
                : ""
            }
          </div>
          ${this._pendingChargingMode ? `<div class="mode-pending">${this.icon(nativeLocal ? "mdi:lan-connect" : "mdi:cloud-sync")} ${nativeLocal ? (this.lang() === "pl" ? "Zapisywanie trybu w HA…" : "Saving mode in HA…") : this.t("modePending")}</div>` : ""}
          ${
            showSchedule
              ? `<div class="schedule-card">
                  ${this.icon("mdi:calendar-clock")}
                  <div>
                    <strong>${nativeLocal ? (this.lang() === "pl" ? "Harmonogram Home Assistant" : "Home Assistant schedule") : this.t("scheduleTitle")}</strong>
                    ${
                      nativeLocal
                        ? `<span>${this.lang() === "pl" ? "Dni tygodnia, godziny, limit prądu i opcjonalny limit energii ustawisz w planerze poniżej. Plan wykonuje HA przez LAN." : "Set weekdays, times, current limits and optional energy limits in the planner below. HA executes the plan over LAN."}</span>`
                        : hasScheduleWindow
                        ? `<div class="schedule-window">
                            <label><span>${this.t("scheduleStartTime")}</span><input class="schedule-start-time" data-render-key="schedule-start" type="time" step="3600" value="${this.escape(scheduleStartTime)}" /></label>
                            <label><span>${this.t("scheduleEndTime")}</span><input class="schedule-end-time" data-render-key="schedule-end" type="time" step="3600" value="${this.escape(scheduleEndTime)}" /></label>
                          </div>
                          <span>${this.t("scheduleWholeHours")}</span>
                          ${scheduleCrossesMidnight ? `<span class="schedule-overnight">${this.t("scheduleOvernight")}</span>` : ""}`
                        : `<span>${this.t("scheduleFallback")}</span>`
                    }
                  </div>
                </div>`
              : ""
          }
          ${
            hasCurrentLimit || hasChargingMode || showTargetEnergy || showSchedule
              ? `<div class="control-note">
                  ${this.icon("mdi:shield-check")}
                  <span>${nativeLocal ? (this.lang() === "pl" ? "Tryby i planer wykonuje Home Assistant przez LAN — HA musi być uruchomiony. Cel kWh liczymy od naciśnięcia Start. Harmonogram w aplikacji ładowarki pozostaw wyłączony." : "Home Assistant runs modes and the planner over LAN — HA must stay running. The energy budget starts when you press Start. Keep the device app schedule disabled.") : this.t("dataNote")}</span>
                </div>`
              : ""
          }
        </div>
      `
        : "";

    const metrics = [
      this.metric("power", e.power, "kW", 2, "mdi:flash", "accent"),
      this.metric("session", e.sessionEnergy, "kWh", 2, "mdi:battery-charging"),
      this.metric("daily", e.dailyEnergy, "kWh", 2, "mdi:calendar-today"),
      this.metric("meter", e.totalEnergy, "kWh", 1, "mdi:counter"),
    ].join("");

    const phasePanel = phases.length
      ? `
        <div class="panel phases-panel">
          <div class="panel-head">
            <div>
              <span>${this.t("phaseMeasurements")}</span>
              <strong>${phases.map((phase) => phase.label).join(" / ")}</strong>
            </div>
            <em>${power > 0.1 ? this.t("activeDraw") : this.t("noDraw")}</em>
          </div>
          ${phases.map((phase) => this.phase(phase)).join("")}
        </div>
      `
      : "";

    const statusRows = [
      this.statusRow("mdi:state-machine", "status", statusText, charging ? "good" : ""),
      this.statusRow("mdi:car-electric", "carCp", cpText),
      this.statusRow("mdi:alert-circle-outline", "diagnostics", nativeLocal && faults === this.t("faultNoData") ? null : faults, hasFault ? "bad" : "good"),
      this.statusRow("mdi:thermometer", "temperature", this.hasEntity(e.temperature) ? this.fmt(this.state(e.temperature), "C", 0) : null),
      this.statusRow("mdi:history", "lastSessionDp25", this.hasEntity(e.lastSessionDp25) ? this.fmt(this.state(e.lastSessionDp25), "kWh", 2) : null),
      this.statusRow("mdi:delta", "lastSessionDelta", this.hasEntity(e.lastSessionDelta) ? this.fmt(this.state(e.lastSessionDelta), "kWh", 2) : null),
    ].join("");

    const statusPanel = statusRows
      ? `
        <div class="panel">
          <div class="panel-head">
            <div>
              <span>${this.t("deviceState")}</span>
              <strong>${this.t("readableParameters")}</strong>
            </div>
          </div>
          ${statusRows}
        </div>
      `
      : "";

    const contentPanels = [phasePanel, statusPanel].filter(Boolean);
    const pvCard = this.pvCard();
    const hasAnyData = powerCard || controlCard || plannerCard || pvCard || metrics || contentPanels.length || hasRaw;
    const versionInfo = this.dashboardVersionInfo();
    const settingsPath = this.integrationSettingsPath();
    const localOnline = nativeLocal && localAttrs.source_online && !["unavailable", "unknown"].includes(this.state(e.rawDp));
    const localLabel = this.localSourceLabel(localAttrs);
    const localNotice = nativeLocal ? '<div class="empty-state" role="status">' + this.escape(
      'AmperePoint Local · ' + (localOnline ? 'LAN OK' : 'OFFLINE') + ' · ' +
      (localAttrs.local_host || 'LAN') + '. ' + localLabel) + '<br>' +
      this.escape((this.lang() === 'pl' ? 'Komenda LAN: ' : 'LAN command: ') +
        this.plannerCommandLabel(localAttrs.local_command_status) +
        (localAttrs.local_command_error ? ' · ' + this.localCommandErrorText(localAttrs.local_command_error) : '')) + '</div>' : '';
    const renderState = this.beginDomReplacement();

    this.innerHTML = `
      <ha-card>
        <div class="app">
          <section class="hero">
            <div class="hero-main">
              <div class="eyebrow">${this.escape(this.config.subtitle)}</div>
              <h1>${this.escape(this.config.title)}</h1>
              ${heroMeta ? `<div class="hero-meta">${heroMeta}</div>` : ""}
            </div>
            <div class="hero-status">
              ${
                deviceOptions.length > 1
                  ? `<label class="device-select-wrap"><span>${this.t("deviceSelect")}</span><select class="device-select" data-render-key="device-select" ${deviceSelectionLocked ? "disabled" : ""} title="${deviceSelectionLocked ? this.escape(this.t("deviceSwitchBlocked")) : ""}">${deviceOptions
                      .map(
                        (option) =>
                          `<option value="${this.escape(option.id)}" ${option.id === selectedDeviceId ? "selected" : ""}>${this.escape(option.name)}</option>`
                      )
                      .join("")}</select></label>`
                  : ""
              }
              ${this.hasEntity(e.rawDp) ? `<small>${this.t("dp")}: ${this.escape(this.state(e.rawDp))}</small>` : ""}
            </div>
          </section>

          ${
            hasAnyData
              ? `
                <section class="dashboard ${!powerCard || !controlCard ? "single" : ""}">
                  ${powerCard}
                  ${controlCard}
                  ${metrics ? `<div class="metrics-grid">${metrics}</div>` : ""}
                </section>
                ${pvCard}
                ${plannerCard}
                ${contentPanels.length ? `<section class="content-grid ${contentPanels.length === 1 ? "single" : ""}">${contentPanels.join("")}</section>` : ""}
                ${this.localDataTables()}
                ${
                  hasRaw
                    ? `<details class="diagnostics" data-render-key="diagnostics" ${nativeLocal ? "" : "open"}>
                        <summary>
                          <span>${this.icon("mdi:database-search")} ${this.t("rawDp")}</span>
                          <small>${this.t("rawHint")}</small>
                        </summary>
                        <div class="table-wrap" data-render-key="raw-table-scroll">
                          <table>
                            <thead>
                              <tr><th>${this.t("dp")}</th><th>${this.t("code")}</th><th>${this.t("rawApi")}</th><th>${this.t("scaledMeaning")}</th></tr>
                            </thead>
                            <tbody>${rawRows}</tbody>
                          </table>
                        </div>
                      </details>`
                    : ""
                }
              `
              : `<div class="empty-state">${this.icon("mdi:database-off")} ${this.t("noData")}</div>`
          }
          ${localNotice}
          ${this.energySetupGuide()}
          <footer class="card-footer">
            ${this.productIdFooter()}
            <a class="footer-link" data-render-key="settings-link" data-navigate href="${this.escape(settingsPath)}">
              ${this.icon("mdi:cog-outline")}
              <span>${this.t("dashboardSettings")}</span>
            </a>
            <a
              class="version-flag ${versionInfo.state}"
              data-render-key="version-link"
              data-navigate
              href="${AP_Q22_HACS_PATH}"
              title="${this.escape(versionInfo.status)}"
            >
              <span class="version-dot" aria-hidden="true"></span>
              <span>${this.t("dashboardVersion")}: <strong>v${this.escape(versionInfo.version)}</strong></span>
              <span class="version-status">${this.escape(versionInfo.status)}</span>
            </a>
          </footer>
        </div>
      </ha-card>
    `;

    if (this._style) {
      this.prepend(this._style);
    }

    this.querySelector(".device-select")?.addEventListener("change", (event) =>
      this.selectDevice(event.target.value)
    );
    this.querySelector(".pv-mode-select")?.addEventListener("change", (event) => {
      this._hass?.callService("select", "select_option", {
        entity_id: this.config.entities.pvMode,
        option: event.target.value,
      });
    });
    this.querySelectorAll("[data-navigate]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        this.navigateTo(link.getAttribute("href"));
      });
    });
    this.querySelector(".power-button")?.addEventListener("click", () => this.toggleCharging());
    this.bindCurrentLimitSlider();
    this.querySelector(".charging-mode")?.addEventListener("change", (event) => {
      this.setChargingMode(event.target.value);
    });
    this.querySelector(".target-energy")?.addEventListener("change", (event) => {
      this.setTargetEnergy(event.target.value);
    });
    this.querySelector(".schedule-start-time")?.addEventListener("change", (event) => {
      this.setScheduleBoundary(this.config.entities.scheduleStartTime || this.config.entities.scheduleTime, event.target.value);
    });
    this.querySelector(".schedule-end-time")?.addEventListener("change", (event) => {
      this.setScheduleBoundary(this.config.entities.scheduleEndTime, event.target.value);
    });
    this.querySelector(".planner-enabled")?.addEventListener("change", (event) => {
      this._plannerDraft.enabled = event.target.checked;
      this.markPlannerDirty();
      this.requestRender();
    });
    this.querySelector(".planner-add")?.addEventListener("click", () => this.addPlannerWindow());
    this.querySelector(".planner-save")?.addEventListener("click", () => this.savePlanner());
    this.querySelector(".planner-discard")?.addEventListener("click", () => this.discardPlannerChanges());
    this.querySelector(".planner-undo")?.addEventListener("click", () => this.undoPlannerRemove());
    this.querySelector(".planner-editor")?.addEventListener("toggle", (event) => {
      this._plannerEditorOpen = event.target.open;
    });
    this.querySelectorAll(".planner-window").forEach((row) => {
      const index = Number(row.dataset.window);
      row.querySelector(".planner-remove")?.addEventListener("click", () => {
        const [window] = this._plannerDraft.windows.splice(index, 1);
        this._plannerUndo = { window, index };
        this.markPlannerDirty();
        this.requestRender();
      });
      row.querySelectorAll("[data-planner-day]").forEach((button) => {
        button.addEventListener("click", () => {
          const day = Number(button.dataset.plannerDay);
          const days = new Set(this._plannerDraft.windows[index].days || []);
          days.has(day) ? days.delete(day) : days.add(day);
          this._plannerDraft.windows[index].days = [...days].sort();
          this.markPlannerDirty();
          this.requestRender();
        });
      });
      row.querySelectorAll("[data-planner-field]").forEach((input) => {
        input.addEventListener("change", () => {
          const field = input.dataset.plannerField;
          this._plannerDraft.windows[index][field] = this.plannerFieldValue(field, input);
          this.markPlannerDirty();
          this.requestRender();
        });
      });
    });
    this.querySelector(".planner-energy-value")?.addEventListener("input", (event) => {
      this._plannerEnergyValue = event.target.value;
    });
    this.querySelectorAll("[data-planner-override]").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.plannerOverride;
        const values = {};
        if (button.dataset.duration) values.duration_minutes = Number(button.dataset.duration);
        if (mode === "energy") {
          values.energy_kwh = Number(this.querySelector(".planner-energy-value")?.value || 0);
        }
        this.setPlannerOverride(mode, values);
      });
    });
    this.completeDomReplacement(renderState);
  }

  connectedCallback() {
    if (!this._style) {
      this._style = document.createElement("style");
      this._style.textContent = `
        amperepoint-q22-card {
          display: block;
          container-type: inline-size;
          container-name: amperepoint-card;
        }
        .app {
          --ap-bg: #101214;
          --ap-panel: #171a1d;
          --ap-panel-2: #202329;
          --ap-border: rgba(255,255,255,.08);
          --ap-text: #f5f5f3;
          --ap-muted: #a6adb4;
          --ap-orange: #ff970f;
          --ap-orange-soft: rgba(255,151,15,.16);
          --ap-blue: #38a3ff;
          --ap-green: #35c46d;
          --ap-red: #ff5c5c;
          color: var(--ap-text);
        }
        ha-card {
          overflow: hidden;
          border: 1px solid var(--ap-border);
          border-radius: 18px;
          background:
            radial-gradient(circle at top left, rgba(255,151,15,.18), transparent 36rem),
            linear-gradient(135deg, #161819, #101214 52%, #151719);
          box-shadow: 0 18px 42px rgba(0,0,0,.28);
        }
        .app {
          padding: 22px;
          max-width: 1500px;
          margin: 0 auto;
        }
        .hero, .dashboard, .content-grid {
          display: grid;
          gap: 16px;
        }
        .hero {
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: start;
          padding: 6px 2px 18px;
          border-bottom: 1px solid var(--ap-border);
        }
        .eyebrow {
          color: var(--ap-orange);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .04em;
          text-transform: uppercase;
        }
        h1 {
          margin: 5px 0 10px;
          font-size: clamp(30px, 3vw, 48px);
          line-height: 1;
          font-weight: 860;
          letter-spacing: 0;
        }
        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          color: var(--ap-muted);
          font-size: 13px;
        }
        .hero-meta span, .control-note {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }
        ha-icon {
          width: 18px;
          height: 18px;
          color: var(--ap-orange);
        }
        .hero-status {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        .device-select-wrap {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--ap-muted);
          font-size: 12px;
          font-weight: 700;
        }
        .device-select {
          font: inherit;
          color: var(--ap-text);
          background: var(--ap-panel-2);
          border: 1px solid var(--ap-border);
          border-radius: 10px;
          padding: 8px 10px;
          max-width: min(260px, 60vw);
          cursor: pointer;
        }
        .hero-status small {
          color: var(--ap-muted);
          font-size: 12px;
        }
        .dashboard {
          grid-template-columns: minmax(320px, 1.25fr) minmax(300px, .95fr);
          margin-top: 18px;
        }
        .dashboard.single,
        .content-grid.single {
          grid-template-columns: 1fr;
        }
        .power-card, .control-card, .planner-card, .panel, .metric, .diagnostics, .empty-state {
          background: rgba(23,26,29,.88);
          border: 1px solid var(--ap-border);
          border-radius: 16px;
        }
        .power-card {
          display: grid;
          grid-template-columns: 280px minmax(0, 1fr);
          align-items: center;
          min-height: 290px;
          padding: 22px;
          gap: 20px;
        }
        .gauge {
          position: relative;
          width: min(260px, 100%);
          justify-self: center;
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: conic-gradient(from -140deg, var(--ap-orange) var(--power), rgba(255,255,255,.09) 0 78%, rgba(255,255,255,0) 78% 100%);
          box-shadow: inset 0 0 30px rgba(0,0,0,.42), 0 0 0 1px rgba(255,151,15,.08);
        }
        .gauge::before {
          content: "";
          position: absolute;
          inset: 24px;
          border-radius: inherit;
          background: linear-gradient(135deg, #171a1d, #111315);
          box-shadow: inset 0 0 34px rgba(0,0,0,.5);
        }
        .gauge div {
          position: relative;
          z-index: 1;
          text-align: center;
        }
        .gauge strong {
          display: block;
          font-size: clamp(42px, 5vw, 70px);
          line-height: .9;
          font-weight: 870;
        }
        .gauge span {
          display: block;
          margin-top: 8px;
          color: var(--ap-muted);
          font-size: 14px;
        }
        .session-strip {
          display: grid;
          gap: 12px;
        }
        .session-strip div {
          padding: 16px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(255,151,15,.13), rgba(255,255,255,.035));
          border: 1px solid rgba(255,151,15,.14);
        }
        .session-strip span, .metric-label, .phase span, .status-row span, .panel-head span, .slider-label span {
          display: block;
          color: var(--ap-muted);
          font-size: 12px;
          font-weight: 700;
        }
        .session-strip b {
          display: block;
          margin-top: 5px;
          font-size: 26px;
        }
        .control-card {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }
        .card-title, .panel-head, .phase-head, .slider-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .card-title strong, .panel-head strong {
          display: block;
          margin-top: 5px;
          font-size: 22px;
        }
        button {
          font: inherit;
        }
        .power-button {
          min-width: 120px;
          height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 0;
          border-radius: 999px;
          color: #15100a;
          background: linear-gradient(135deg, #ffc15c, var(--ap-orange));
          font-weight: 860;
          cursor: pointer;
          box-shadow: 0 12px 24px rgba(255,151,15,.2);
        }
        .power-button.on {
          color: #fff;
          background: linear-gradient(135deg, #2f3338, #202329);
          border: 1px solid var(--ap-border);
          box-shadow: none;
        }
        .power-button ha-icon {
          color: currentColor;
        }
        .current-slider {
          width: 100%;
          accent-color: var(--ap-orange);
        }
        .slider-scale {
          display: flex;
          justify-content: space-between;
          color: var(--ap-muted);
          font-size: 12px;
        }
        .control-note {
          margin-top: auto;
          padding: 14px;
          border-radius: 14px;
          background: rgba(56,163,255,.09);
          color: #c7e7ff;
          font-size: 13px;
          line-height: 1.45;
        }
        .control-note ha-icon {
          color: var(--ap-blue);
          flex: 0 0 auto;
        }
        .control-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .control-fields label {
          display: grid;
          gap: 7px;
          color: var(--ap-muted);
          font-size: 12px;
          font-weight: 750;
        }
        .control-fields select, .control-fields input {
          box-sizing: border-box;
          width: 100%;
          min-height: 42px;
          padding: 9px 11px;
          color: var(--ap-text);
          background: rgba(255,255,255,.06);
          border: 1px solid var(--ap-border);
          border-radius: 10px;
        }
        .control-fields select {
          color: #ffd08c;
          color-scheme: dark;
          background-color: #25282c;
          font-weight: 800;
        }
        .control-fields select option {
          color: #151719;
          background-color: #f5f5f3;
          font-weight: 700;
        }
        .control-fields select:focus-visible {
          outline: 2px solid var(--ap-orange);
          outline-offset: 2px;
        }
        .control-fields select:disabled {
          cursor: wait;
          opacity: .72;
        }
        .number-field {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .control-fields.single {
          grid-template-columns: 1fr;
        }
        .mode-pending {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--ap-blue);
          font-size: 12px;
        }
        .schedule-card {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: start;
          gap: 12px;
          padding: 14px;
          border: 1px solid rgba(56,163,255,.2);
          border-radius: 14px;
          background: rgba(56,163,255,.09);
        }
        .schedule-card > ha-icon {
          color: var(--ap-blue);
        }
        .schedule-card strong, .schedule-card span {
          display: block;
        }
        .schedule-card span {
          margin-top: 5px;
          color: var(--ap-muted);
          font-size: 12px;
          line-height: 1.45;
        }
        .schedule-card label {
          display: grid;
          gap: 7px;
          margin-top: 10px;
        }
        .schedule-window {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 220px));
          gap: 10px;
        }
        .schedule-card .schedule-overnight {
          color: var(--ap-orange);
          font-weight: 700;
        }
        .schedule-card input {
          box-sizing: border-box;
          width: min(220px, 100%);
          min-height: 42px;
          padding: 9px 11px;
          color: var(--ap-text);
          color-scheme: dark;
          background: rgba(255,255,255,.06);
          border: 1px solid var(--ap-border);
          border-radius: 10px;
        }
        .metrics-grid {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }
        .planner-card {
          margin-top: 16px;
          padding: 20px;
        }
        .pv-card {
          margin-top: 16px;
          padding: 20px;
          background: rgba(23,26,29,.88);
          border: 1px solid var(--ap-border);
          border-radius: 16px;
        }
        .pv-state {
          color: var(--ap-orange);
          font-style: normal;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
        }
        .pv-state.charging_from_pv, .pv-state.charging_pv_grid {
          color: var(--ap-green);
        }
        .pv-state.no_data {
          color: var(--ap-red);
        }
        .pv-flows {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 12px;
          margin: 14px 0;
        }
        .pv-flow {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          border-radius: 14px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.055);
        }
        .pv-flow-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          border-radius: 12px;
          background: var(--ap-orange-soft);
        }
        .pv-flow small, .pv-mode > span, .pv-share span {
          display: block;
          color: var(--ap-muted);
          font-size: 12px;
          font-weight: 700;
        }
        .pv-flow b {
          font-size: 20px;
        }
        .pv-flow b span {
          font-size: 12px;
          color: var(--ap-muted);
        }
        .pv-mode {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .pv-mode-select {
          font: inherit;
          color: var(--ap-text);
          background: var(--ap-panel-2);
          border: 1px solid var(--ap-border);
          border-radius: 10px;
          padding: 8px 10px;
          cursor: pointer;
        }
        .pv-share {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 12px;
        }
        .pv-share b {
          font-size: 20px;
        }
        .planner-head, .planner-actions, .planner-savebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .planner-head > div > span, .planner-summary small, .planner-field > span, .planner-actual small, .override-banner small {
          display: block;
          color: var(--ap-muted);
          font-size: 12px;
          font-weight: 700;
        }
        .planner-head strong {
          display: block;
          margin-top: 4px;
          font-size: 22px;
        }
        .planner-actual {
          display: grid;
          justify-items: end;
          gap: 5px;
        }
        .planner-state {
          padding: 7px 11px;
          border: 1px solid var(--ap-border);
          border-radius: 999px;
          color: #c7e7ff;
          background: rgba(56,163,255,.09);
          font-size: 12px;
          font-weight: 800;
        }
        .planner-state.scheduled_charging, .planner-state.override_charging {
          color: #15100a;
          background: var(--ap-orange);
          border-color: var(--ap-orange);
        }
        .planner-state.failed, .planner-state.source_unavailable {
          color: #ffd0d0;
          background: rgba(255,92,92,.12);
          border-color: rgba(255,92,92,.3);
        }
        .planner-summary {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 16px;
        }
        .planner-summary > div {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 12px;
          border-radius: 12px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.055);
        }
        .planner-summary b {
          display: block;
          margin-top: 3px;
          overflow-wrap: anywhere;
        }
        .planner-summary em {
          display: block;
          margin-top: 3px;
          color: var(--ap-muted);
          font-size: 11px;
          font-style: normal;
        }
        .planner-master {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 14px;
          padding: 13px 14px;
          border: 1px solid var(--ap-border);
          border-radius: 13px;
          background: rgba(255,255,255,.025);
          color: var(--ap-text);
          cursor: pointer;
        }
        .planner-master input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
        }
        .switch-track {
          width: 48px;
          height: 28px;
          padding: 3px;
          box-sizing: border-box;
          flex: 0 0 auto;
          border: 1px solid var(--ap-border);
          border-radius: 999px;
          background: #34383d;
          transition: .18s ease;
        }
        .switch-track span {
          display: block;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #d7d9db;
          transition: .18s ease;
        }
        .planner-master input:checked + .switch-track {
          border-color: var(--ap-orange);
          background: var(--ap-orange);
        }
        .planner-master input:checked + .switch-track span {
          transform: translateX(20px);
          background: #15100a;
        }
        .switch-copy {
          display: grid;
          gap: 3px;
        }
        .switch-copy small {
          color: var(--ap-orange);
        }
        .planner-feedback {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 10px;
          padding: 10px 12px;
          border-radius: 11px;
          font-size: 12px;
          font-weight: 700;
        }
        .planner-feedback.error {
          color: #ffd0d0;
          border: 1px solid rgba(255,92,92,.25);
          background: rgba(255,92,92,.09);
        }
        .planner-feedback.error ha-icon {
          color: var(--ap-red);
        }
        .planner-feedback.undo {
          justify-content: space-between;
          color: #c7e7ff;
          border: 1px solid rgba(56,163,255,.22);
          background: rgba(56,163,255,.08);
        }
        .planner-savebar {
          min-height: 46px;
          margin-top: 10px;
          padding: 8px 10px 8px 13px;
          border: 1px solid transparent;
          border-radius: 12px;
          color: var(--ap-muted);
          background: rgba(255,255,255,.02);
          font-size: 12px;
          font-weight: 800;
        }
        .planner-savebar.dirty {
          color: #ffd08c;
          border-color: rgba(255,151,15,.25);
          background: var(--ap-orange-soft);
        }
        .planner-windows {
          display: grid;
          gap: 10px;
        }
        .planner-window {
          display: grid;
          grid-template-columns: minmax(300px, 1fr) repeat(4, minmax(104px, .3fr)) minmax(96px, auto);
          align-items: end;
          gap: 10px;
          padding: 12px;
          border: 1px solid var(--ap-border);
          border-radius: 14px;
          background: rgba(0,0,0,.14);
        }
        .planner-window.invalid {
          border-color: rgba(255,92,92,.32);
        }
        .planner-days {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
          min-height: 42px;
        }
        .day-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 3px;
          min-width: 36px;
          height: 34px;
          padding: 0 5px;
          border: 1px solid var(--ap-border);
          border-radius: 9px;
          color: var(--ap-muted);
          background: rgba(255,255,255,.04);
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }
        .day-chip.selected {
          color: #ffd08c;
          background: var(--ap-orange-soft);
          border-color: var(--ap-orange);
        }
        .day-check {
          width: 10px;
          color: var(--ap-orange);
          font-size: 10px;
        }
        .planner-field {
          display: grid;
          gap: 6px;
        }
        .planner-field input, .planner-energy input {
          box-sizing: border-box;
          width: 100%;
          min-height: 42px;
          padding: 8px 10px;
          color: var(--ap-text);
          color-scheme: dark;
          background: rgba(255,255,255,.06);
          border: 1px solid var(--ap-border);
          border-radius: 10px;
        }
        .planner-number, .planner-energy {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .planner-remove {
          width: auto;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0 10px;
          border: 1px solid rgba(255,92,92,.24);
          border-radius: 10px;
          color: var(--ap-red);
          background: rgba(255,92,92,.08);
          cursor: pointer;
        }
        .planner-remove ha-icon {
          color: currentColor;
        }
        .planner-empty {
          padding: 16px;
          border: 1px dashed var(--ap-border);
          border-radius: 12px;
          color: var(--ap-muted);
          text-align: center;
        }
        .planner-row-error {
          grid-column: 1 / -1;
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
          color: #ffbaba;
          font-size: 11px;
        }
        .planner-row-error span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .planner-row-error ha-icon {
          width: 14px;
          height: 14px;
          color: var(--ap-red);
        }
        .planner-actions {
          margin-top: 12px;
        }
        .planner-actions button, .planner-savebar button, .override-actions button, .planner-undo {
          min-height: 40px;
          padding: 8px 13px;
          border: 1px solid var(--ap-border);
          border-radius: 10px;
          color: var(--ap-text);
          background: rgba(255,255,255,.06);
          font-weight: 800;
          cursor: pointer;
        }
        .planner-actions button, .planner-savebar button, .override-actions button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }
        .planner-savebar > span {
          margin-right: auto;
        }
        .planner-save {
          color: #15100a;
          background: var(--ap-orange);
          border-color: var(--ap-orange);
        }
        .planner-save ha-icon {
          color: currentColor;
        }
        .planner-card button:disabled {
          cursor: not-allowed;
          opacity: .42;
        }
        .planner-override {
          display: grid;
          grid-template-columns: minmax(230px, .7fr) minmax(0, 1.3fr);
          align-items: stretch;
          gap: 10px;
          margin-top: 14px;
        }
        .override-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 12px;
          border: 1px solid rgba(56,163,255,.18);
          border-radius: 12px;
          background: rgba(56,163,255,.07);
        }
        .override-banner.active {
          border-color: rgba(255,151,15,.3);
          background: var(--ap-orange-soft);
        }
        .override-banner strong, .override-banner span {
          display: block;
          margin-top: 2px;
          overflow-wrap: anywhere;
        }
        .override-banner span {
          color: var(--ap-muted);
          font-size: 11px;
        }
        .override-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 7px;
        }
        .override-actions button.active {
          color: #ffd08c;
          border-color: var(--ap-orange);
          background: var(--ap-orange-soft);
        }
        .planner-energy input {
          width: 76px;
        }
        .planner-editor {
          margin-top: 14px;
          border: 1px solid var(--ap-border);
          border-radius: 13px;
          background: rgba(0,0,0,.1);
        }
        .planner-editor summary {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          cursor: pointer;
          list-style: none;
        }
        .planner-editor summary::-webkit-details-marker {
          display: none;
        }
        .planner-editor summary span {
          display: grid;
          gap: 2px;
        }
        .planner-editor summary small {
          color: var(--ap-muted);
        }
        .planner-editor summary > ha-icon:last-child {
          color: var(--ap-muted);
          transition: transform .18s ease;
        }
        .planner-editor[open] summary > ha-icon:last-child {
          transform: rotate(180deg);
        }
        .planner-editor-body {
          padding: 0 12px 12px;
        }
        .planner-card button:focus-visible, .planner-card input:focus-visible, .planner-editor summary:focus-visible, .planner-master:has(input:focus-visible) {
          outline: 2px solid var(--ap-orange);
          outline-offset: 2px;
        }
        ha-icon[icon="mdi:loading"] {
          animation: planner-spin 1s linear infinite;
        }
        @keyframes planner-spin {
          to { transform: rotate(360deg); }
        }
        .metric {
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .metric-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          border-radius: 12px;
          background: rgba(255,255,255,.06);
        }
        .metric.accent .metric-icon {
          background: var(--ap-orange-soft);
        }
        .metric-value {
          margin-top: 4px;
          font-size: 24px;
          font-weight: 860;
        }
        .metric-value span {
          margin-left: 5px;
          color: var(--ap-muted);
          font-size: 13px;
          font-weight: 700;
        }
        .content-grid {
          grid-template-columns: 1.1fr .9fr;
          margin-top: 16px;
        }
        .panel {
          padding: 20px;
        }
        .panel-head {
          margin-bottom: 14px;
        }
        .panel-head em {
          color: var(--ap-orange);
          font-style: normal;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
        }
        .phases-panel {
          display: grid;
          gap: 12px;
        }
        .phase {
          padding: 14px;
          border-radius: 14px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.055);
        }
        .phase.active {
          border-color: rgba(255,151,15,.25);
          background: rgba(255,151,15,.08);
        }
        .phase-head b {
          font-size: 20px;
        }
        .bar {
          height: 8px;
          overflow: hidden;
          margin: 12px 0;
          border-radius: 999px;
          background: rgba(255,255,255,.08);
        }
        .bar i {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #ffba4c, var(--ap-orange));
        }
        .phase-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .phase-grid div {
          padding: 10px;
          border-radius: 10px;
          background: rgba(0,0,0,.18);
        }
        .phase-grid b {
          display: block;
          margin-top: 4px;
        }
        .status-row {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          min-height: 45px;
          border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .status-row:last-child {
          border-bottom: 0;
        }
        .status-row strong {
          text-align: right;
        }
        .row-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          margin-right: 2px;
          border-radius: 10px;
          background: rgba(255,255,255,.045);
        }
        .status-row.good .row-icon ha-icon {
          color: var(--ap-green);
        }
        .status-row.bad .row-icon ha-icon {
          color: var(--ap-red);
        }
        .local-data { display: grid; gap: 16px; margin-top: 20px; min-width: 0; }
        .local-data-details .local-data { margin: 0; padding: 0 16px 16px; }
        .local-data-panel { min-width: 0; padding: 20px; }
        .local-data-panel h3 { margin: 0 0 14px; font-size: 17px; }
        .local-readings { min-width: 620px; }
        .local-readings td { white-space: normal; overflow-wrap: anywhere; vertical-align: top; }
        .local-readings td:first-child { width: 27%; }
        .local-readings td:nth-child(2) { width: 19%; }
        .local-readings td:last-child { color: var(--muted); font-size: 12px; }
        .diagnostics {
          margin-top: 16px;
          padding: 0;
        }
        .diagnostics summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 18px;
          cursor: pointer;
          list-style: none;
        }
        .diagnostics summary::-webkit-details-marker {
          display: none;
        }
        .diagnostics summary span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 800;
        }
        .diagnostics summary small {
          color: var(--ap-muted);
        }
        .table-wrap {
          overflow-x: auto;
          border-top: 1px solid var(--ap-border);
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        th, td {
          padding: 10px 12px;
          border-bottom: 1px solid rgba(255,255,255,.055);
          text-align: left;
          white-space: nowrap;
        }
        th {
          color: var(--ap-muted);
          font-size: 11px;
          text-transform: uppercase;
        }
        code {
          padding: 3px 6px;
          border-radius: 6px;
          background: rgba(0,0,0,.22);
          color: #f4d6a7;
        }
        .empty-state {
          margin-top: 18px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--ap-muted);
        }
        .energy-setup {
          margin-top: 18px;
          padding: 14px;
          border: 1px solid var(--ap-border);
          border-radius: 12px;
          color: var(--ap-muted);
          font-size: 13px;
          overflow-wrap: anywhere;
        }
        .energy-setup summary { cursor: pointer; color: var(--ap-text); font-weight: 700; }
        .energy-setup a { color: var(--ap-text); text-decoration: underline; }
        .energy-setup code { white-space: normal; }
        .card-footer {
          /* Keep the standard footer separate from the optional setup guide. */
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px 16px;
          margin-top: 16px;
          padding: 12px 2px 0;
          border-top: 1px solid var(--ap-border);
          color: var(--ap-muted);
          font-size: 12px;
        }
        .footer-link, .version-flag {
          color: inherit;
          text-decoration: none;
          transition: color .18s ease, background .18s ease, border-color .18s ease;
        }
        .product-id {
          min-width: 0;
          overflow-wrap: anywhere;
          user-select: text;
        }
        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 34px;
          padding: 0 10px;
          border-radius: 9px;
          font-weight: 760;
        }
        .footer-link:hover, .footer-link:focus-visible {
          color: var(--ap-text);
          background: rgba(255,255,255,.06);
          outline: none;
        }
        .version-flag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 30px;
          padding: 0 10px;
          border: 1px solid var(--ap-border);
          border-radius: 999px;
          background: rgba(255,255,255,.035);
        }
        .version-flag:hover, .version-flag:focus-visible {
          color: var(--ap-text);
          border-color: rgba(255,255,255,.18);
          outline: none;
        }
        .version-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 auto;
          border-radius: 50%;
          background: var(--ap-green);
          box-shadow: 0 0 0 3px rgba(53,196,109,.12);
        }
        .version-flag.update {
          color: #ffd292;
          border-color: rgba(255,151,15,.35);
          background: var(--ap-orange-soft);
        }
        .version-flag.update .version-dot {
          background: var(--ap-orange);
          box-shadow: 0 0 0 3px rgba(255,151,15,.14);
        }
        .version-flag.unknown .version-dot {
          background: var(--ap-muted);
          box-shadow: none;
        }
        .version-status::before {
          content: "·";
          margin-right: 7px;
        }
        @media (max-width: 1100px) {
          .dashboard, .content-grid, .power-card {
            grid-template-columns: 1fr;
          }
          .metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .planner-window {
            grid-template-columns: repeat(4, minmax(96px, 1fr)) minmax(96px, auto);
          }
          .planner-days {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 680px) {
          .app {
            padding: 14px;
          }
          .hero {
            grid-template-columns: 1fr;
          }
          .hero-status {
            align-items: flex-start;
          }
          .metrics-grid {
            grid-template-columns: 1fr;
          }
          .control-fields {
            grid-template-columns: 1fr;
          }
          .schedule-window {
            grid-template-columns: 1fr;
          }
          .control-card .card-title {
            align-items: stretch;
            flex-direction: column;
          }
          .power-button {
            width: 100%;
          }
          .diagnostics summary {
            align-items: flex-start;
            flex-wrap: wrap;
          }
          .diagnostics summary small {
            flex: 1 0 100%;
            overflow-wrap: anywhere;
          }
          .status-row {
            grid-template-columns: 36px minmax(0, 1fr);
          }
          .status-row strong {
            grid-column: 2;
            text-align: left;
          }
          .planner-summary, .planner-window, .planner-override {
            grid-template-columns: 1fr;
          }
          .planner-actual {
            justify-items: start;
          }
          .planner-remove {
            width: 100%;
          }
          .planner-actions > * {
            flex: 1 1 100%;
          }
          .planner-savebar.dirty {
            position: sticky;
            bottom: 8px;
            z-index: 3;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #1b1d20;
            box-shadow: 0 10px 24px rgba(0,0,0,.35);
          }
          .planner-savebar > span {
            grid-column: 1 / -1;
          }
          .override-actions {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .override-actions > button, .planner-energy {
            width: 100%;
          }
          .planner-energy {
            grid-column: 1 / -1;
          }
          .planner-energy button {
            flex: 1;
          }
          .card-footer {
            align-items: stretch;
            flex-direction: column;
          }
          .footer-link, .version-flag {
            width: 100%;
            box-sizing: border-box;
            justify-content: center;
          }
        }
        @container amperepoint-card (max-width: 1100px) {
          .dashboard, .content-grid, .power-card {
            grid-template-columns: 1fr;
          }
          .metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .planner-window {
            grid-template-columns: repeat(4, minmax(96px, 1fr)) minmax(96px, auto);
          }
          .planner-days {
            grid-column: 1 / -1;
          }
        }
        @container amperepoint-card (max-width: 680px) {
          .app {
            padding: 14px;
          }
          .hero {
            grid-template-columns: 1fr;
          }
          .hero-status {
            align-items: flex-start;
          }
          .metrics-grid, .control-fields, .schedule-window {
            grid-template-columns: 1fr;
          }
          .control-card .card-title {
            align-items: stretch;
            flex-direction: column;
          }
          .power-button {
            width: 100%;
          }
          .diagnostics summary {
            align-items: flex-start;
            flex-wrap: wrap;
          }
          .diagnostics summary small {
            flex: 1 0 100%;
            overflow-wrap: anywhere;
          }
          .status-row {
            grid-template-columns: 36px minmax(0, 1fr);
          }
          .status-row strong {
            grid-column: 2;
            text-align: left;
          }
          .planner-summary, .planner-window, .planner-override {
            grid-template-columns: 1fr;
          }
          .planner-actual {
            justify-items: start;
          }
          .planner-remove {
            width: 100%;
          }
          .planner-actions > * {
            flex: 1 1 100%;
          }
          .planner-savebar.dirty {
            position: sticky;
            bottom: 8px;
            z-index: 3;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #1b1d20;
            box-shadow: 0 10px 24px rgba(0,0,0,.35);
          }
          .planner-savebar > span {
            grid-column: 1 / -1;
          }
          .override-actions {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .override-actions > button, .planner-energy {
            width: 100%;
          }
          .planner-energy {
            grid-column: 1 / -1;
          }
          .planner-energy button {
            flex: 1;
          }
          .card-footer {
            align-items: stretch;
            flex-direction: column;
          }
          .footer-link, .version-flag {
            width: 100%;
            box-sizing: border-box;
            justify-content: center;
          }
        }
      `;
      this.appendChild(this._style);
    }
    if (this._hass && this.config && !this.querySelector?.("ha-card")) {
      this.requestRender();
    }
  }

  disconnectedCallback() {
    this._currentLimitEditing = false;
    if (this._renderFrame !== null && this._renderFrame !== undefined) {
      this.cancelAnimationFrame(this._renderFrame);
    }
    this._renderFrame = null;
    this._renderQueued = false;
    this.finishDomReplacement();
    // A disconnected card cannot display timeout feedback. Drop transient
    // optimistic values so reconnecting always starts from actual HA state.
    this.clearPendingCharging();
    this.clearPendingCurrentLimit();
    this.clearPendingChargingMode();
  }
}

if (!customElements.get("amperepoint-q22-card")) {
  customElements.define("amperepoint-q22-card", AmperePointQ22Card);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "amperepoint-q22-card",
  name: "Ampere Point - Tuya dashboard",
  description: "Ampere Point EV charger dashboard for Q Series and supported Prime telemetry",
});
