import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

globalThis.HTMLElement = class {};
globalThis.customElements = {
  elements: new Map(),
  get(name) {
    return this.elements.get(name);
  },
  define(name, element) {
    this.elements.set(name, element);
  },
};
globalThis.window = { customCards: [] };
Object.defineProperty(globalThis, "navigator", {
  configurable: true,
  value: { language: "en" },
});

const here = dirname(fileURLToPath(import.meta.url));
const cardPath = resolve(
  here,
  "../custom_components/tuyaextend_amperepoint/frontend/amperepoint-q22-card.js",
);
await import(pathToFileURL(cardPath));

const Card = customElements.get("amperepoint-q22-card");
test("Energy guide resolves the selected charger's canonical meter", () => {
  const instance = new Card();
  instance.setConfig({ entities: { chargingEnergy: "sensor.garage_energy" }, language: "en" });
  instance._hass = {
    entities: {
      "sensor.garage_energy": { platform: "tuyaextend_amperepoint", device_id: "garage", translation_key: "charging_energy" },
      "sensor.driveway_energy": { platform: "tuyaextend_amperepoint", device_id: "driveway", translation_key: "charging_energy" },
    },
    states: { "sensor.garage_energy": { state: "12", attributes: { measurement_method: "device_counter" } } },
  };
  assert.equal(instance.apRegistryEntities("garage").chargingEnergy, "sensor.garage_energy");
  assert.equal(instance.detectEntities("garage").entities.chargingEnergy, "sensor.garage_energy");
  const html = instance.energySetupGuide();
  assert.match(html, /sensor.garage_energy/);
  assert.doesNotMatch(html, /sensor.driveway_energy/);
  assert.match(html, /href="\/config\/energy"/);
  assert.match(html, /individual devices/);
  assert.doesNotMatch(html, /Estimated from power/);
});

test("Energy guide translates and distinguishes estimates and missing history", () => {
  const instance = new Card();
  instance.setConfig({ entities: { chargingEnergy: "sensor.energy" }, language: "pl" });
  instance._hass = { states: { "sensor.energy": { state: "1", attributes: {
    measurement_method: "power_estimate", incomplete_history: true,
  } } } };
  const html = instance.energySetupGuide();
  assert.match(html, /Energia w Home Assistant/);
  assert.match(html, /Pomiar szacowany z mocy/);
  assert.match(html, /Historia zawiera niepełne dane/);
});

test("Energy guide handles an absent or malicious entity name without service calls", () => {
  const instance = new Card();
  instance.setConfig({ entities: {}, language: "en" });
  instance._hass = { states: {}, callService() { throw new Error("Energy guide must be read-only"); } };
  assert.match(instance.energySetupGuide(), /becomes available/);
  instance.config.entities.chargingEnergy = '<img src=x onerror="bad()">';
  const html = instance.energySetupGuide();
  assert.doesNotMatch(html, /<img/);
  assert.match(html, /&lt;img/);
});

test("Energy guide makes a saved-meter failure actionable", () => {
  const instance = new Card();
  instance.setConfig({ entities: { chargingEnergy: "sensor.energy" }, language: "en" });
  instance._hass = { states: { "sensor.energy": { state: "unavailable", attributes: { data_quality: "storage_error" } } } };
  assert.match(instance.energySetupGuide(), /Restore a compatible integration backup/);
});

const card = new Card();
card.setConfig({
  entities: { power: "sensor.garage_power" },
});
card.render = () => {};
card._hass = {
  devices: {
    garage: { name: "Garage" },
    driveway: { name: "Driveway" },
  },
  entities: {
    "sensor.garage_power": {
      platform: "tuyaextend_amperepoint",
      device_id: "garage",
      translation_key: "power",
    },
    "time.garage_schedule_start": {
      platform: "tuyaextend_amperepoint",
      device_id: "garage",
      translation_key: "schedule_start_time",
    },
    "sensor.garage_session_duration": {
      platform: "tuyaextend_amperepoint",
      device_id: "garage",
      translation_key: "session_duration",
    },
    "sensor.driveway_power": {
      platform: "tuyaextend_amperepoint",
      device_id: "driveway",
      translation_key: "power",
    },
  },
  states: {
    "sensor.garage_power": { state: "3.7", attributes: {} },
    "time.garage_schedule_start": { state: "18:00:00", attributes: {} },
    "sensor.driveway_power": { state: "0", attributes: {} },
  },
};

assert.equal(
  card.apRegistryEntities("garage").scheduleStartTime,
  "time.garage_schedule_start",
  "schedule_start_time should use the exact translation-key mapping",
);

assert.equal(
  card.apRegistryEntities("garage").sessionDuration,
  "sensor.garage_session_duration",
  "session_duration must resolve through the registry map (Prime telemetry)",
);

card._plannerDirty = true;
card.selectDevice("driveway");
assert.equal(card.apSelectedDeviceId(), "garage");
assert.equal(card.config.entities.power, "sensor.garage_power");

card._plannerDirty = false;
card._plannerDraft = { enabled: true, windows: [{ start: "18:00" }] };
card._plannerError = "old charger error";
card.selectDevice("driveway");
assert.equal(card.apSelectedDeviceId(), "driveway");
assert.equal(card.config.entities.power, "sensor.driveway_power");
assert.equal(card.config.title, "Driveway");
assert.equal(card._plannerDraft, null);
assert.equal(card._plannerError, null);

// Optimistic command state belongs to the charger that received the command.
// It must not be rendered on another charger after a device switch.
card._pendingCharging = true;
card._pendingCurrentLimit = 16;
card.selectDevice("garage");
assert.equal(card._pendingCharging, null);
assert.equal(card._pendingCurrentLimit, null);
assert.equal(card.apSelectedDeviceId(), "garage");

console.log("frontend device selector tests passed");

test("PID footer uses only the selected charger and remains visible when unknown", () => {
  const instance = new Card();
  instance.setConfig({ entities: { rawDp: "sensor.first_raw" }, language: "en" });
  instance.render = () => {};
  instance._hass = { states: {
    "sensor.first_raw": { state: "22", attributes: { product_id: "first-pid" } },
    "sensor.second_raw": { state: "22", attributes: { product_id: "second-pid" } },
  } };
  assert.equal(instance.detectedProductId(), "first-pid");
  assert.match(instance.productIdFooter(), /PID: <strong>first-pid<\/strong>/);
  instance.config.entities.rawDp = "sensor.second_raw";
  assert.equal(instance.detectedProductId(), "second-pid");
  instance.config.entities.rawDp = "sensor.missing";
  assert.equal(instance.detectedProductId(), null);
  assert.match(instance.productIdFooter(), /PID: <strong>not detected<\/strong>/);
});

test("PID footer escapes source text and does not hide last identity while offline", () => {
  const instance = new Card();
  instance.setConfig({ entities: { rawDp: "sensor.raw" } });
  instance._hass = { states: {
    "sensor.raw": { state: "unavailable", attributes: { product_id: '<img src=x onerror="bad()">' } },
  } };
  assert.match(instance.productIdFooter(), /&lt;img/);
  assert.doesNotMatch(instance.productIdFooter(), /<img/);
});

// A charger applies a new current limit before its entity reports it, so the
// card holds the requested value instead of snapping the slider back.
const limitCard = new Card();
limitCard.setConfig({ entities: { currentLimit: "number.limit" } });
limitCard.render = () => {};
const limitStates = { "number.limit": { state: "6", attributes: { min: 6, max: 16 } } };
limitCard._hass = { states: limitStates, callService: async () => {} };

await limitCard.setCurrentLimit(16);
assert.equal(limitCard._pendingCurrentLimit, 16);

limitCard.hass = { states: limitStates, callService: async () => {} };
assert.equal(limitCard._pendingCurrentLimit, 16, "a stale reading must not clear it");

limitStates["number.limit"] = { state: "16", attributes: { min: 6, max: 16 } };
limitCard.hass = { states: limitStates, callService: async () => {} };
assert.equal(limitCard._pendingCurrentLimit, null, "confirmation releases it");
clearTimeout(limitCard._pendingCurrentLimitTimer);

console.log("current limit tests passed");

function currentSliderFixture() {
  const instance = new Card();
  instance.setConfig({ entities: { currentLimit: "number.limit" } });
  const calls = [];
  instance._hass = {
    states: { "number.limit": { state: "6", attributes: { min: 6, max: 32, step: 1 } } },
    callService: async (...args) => calls.push(args),
  };
  const handlers = new Map();
  const slider = {
    value: "6",
    addEventListener: (name, handler) => handlers.set(name, handler),
    setPointerCapture: () => {},
  };
  const label = { textContent: "6 A" };
  instance.querySelector = (selector) => selector === ".current-slider" ? slider : label;
  instance.requestRender = () => {}; // simulate a queued browser frame
  instance.bindCurrentLimitSlider();
  return { instance, calls, slider, label, fire: (name) => handlers.get(name)({ pointerId: 1 }) };
}

test("drag previews amperes without commands and release sends the chosen value once", () => {
  const { instance, calls, slider, label, fire } = currentSliderFixture();
  try {
    fire("pointerdown");
    for (const value of [15, 17, 16]) {
      slider.value = String(value);
      fire("input");
      assert.equal(label.textContent, `${value} A`);
      assert.equal(calls.length, 0);
    }
    // A queued HA render must not replace the range under an active pointer.
    instance.innerHTML = "original DOM";
    instance.render();
    assert.equal(instance.innerHTML, "original DOM");
    fire("pointerup");
    fire("change");
    fire("lostpointercapture");
    fire("blur");
    assert.deepEqual(calls, [["number", "set_value", { entity_id: "number.limit", value: 16 }]]);
    assert.equal(instance.currentLimitValue(), 16);
    assert.equal(label.textContent, "16 A");
    assert.equal(instance._currentLimitEditing, false);
  } finally {
    instance.disconnectedCallback();
  }
});

test("cancelled or interrupted slider gestures restore the reported value without commands", () => {
  for (const ending of ["pointercancel", "lostpointercapture", "blur"]) {
    const { instance, calls, slider, label, fire } = currentSliderFixture();
    fire("pointerdown");
    slider.value = "23";
    fire("input");
    fire(ending);
    assert.equal(slider.value, "6");
    assert.equal(label.textContent, "6 A");
    assert.equal(instance._currentLimitEditing, false);
    assert.equal(calls.length, 0);
  }
});

test("keyboard input previews fractional ampere steps before committing", () => {
  const { instance, calls, slider, label, fire } = currentSliderFixture();
  try {
    slider.value = "6.5";
    fire("input");
    assert.equal(label.textContent, "6.5 A");
    assert.equal(calls.length, 0);
    fire("change");
    assert.equal(calls[0][2].value, 6.5);
  } finally {
    instance.disconnectedCallback();
  }
});

test("switching device or detaching the card ends an uncommitted preview", () => {
  for (const reset of ["resetDeviceTransientState", "disconnectedCallback"]) {
    const { instance, calls, slider, fire } = currentSliderFixture();
    fire("pointerdown");
    slider.value = "16";
    fire("input");
    instance[reset]();
    assert.equal(instance._currentLimitEditing, false);
    assert.equal(calls.length, 0);
  }
});

// The charger's switch permits charging; it is on with no vehicle attached,
// so the button must follow the session instead of the switch.
const btnCard = new Card();
btnCard.setConfig({
  entities: { switch: "switch.charging", status: "sensor.status", power: "sensor.power" },
});
btnCard.render = () => {};
const calls = [];
const btnStates = {
  "switch.charging": { state: "on", attributes: {} },
  "sensor.status": { state: "Gotowy", attributes: {} },
  "sensor.power": { state: "0", attributes: {} },
};
btnCard._hass = {
  states: btnStates,
  callService: async (domain, service, data) => calls.push(`${domain}.${service}`),
};

assert.equal(btnCard.isCharging(), false, "an enabled switch is not a session");

// Pressing start keeps the switch on rather than toggling it off.
await btnCard.toggleCharging();
assert.deepEqual(calls, ["switch.turn_on"]);
assert.equal(btnCard._pendingCharging, true, "the requested state is held");

// Once the charger reports the session, the requested state is released.
btnStates["sensor.status"] = { state: "Ladowanie", attributes: {} };
btnCard.hass = btnCard._hass;
assert.equal(btnCard._pendingCharging, null);

// Stopping now turns the switch off.
await btnCard.toggleCharging();
assert.deepEqual(calls, ["switch.turn_on", "switch.turn_off"]);
clearTimeout(btnCard._pendingChargingTimer);

console.log("charging button tests passed");


// Render scheduling and DOM-state regression coverage for issue #30.
const chargerEntity = {
  platform: "tuyaextend_amperepoint",
  device_id: "charger",
  translation_key: "power",
};

function state(entityId, value, attributes = {}) {
  return {
    entity_id: entityId,
    state: String(value),
    attributes,
    last_changed: "2026-08-13T10:00:00+00:00",
    last_updated: "2026-08-13T10:00:00+00:00",
  };
}

test("the HA state may arrive before Lovelace calls setConfig", () => {
  const card = new Card();
  let renders = 0;
  card.render = () => {
    renders += 1;
  };

  assert.doesNotThrow(() => {
    card.hass = {
      entities: {},
      devices: {},
      states: { "sensor.unrelated": state("sensor.unrelated", 1) },
    };
  });
  assert.equal(renders, 1);

  assert.doesNotThrow(() => {
    card.setConfig({ entities: { power: "sensor.charger_power" } });
  });
  assert.equal(renders, 2);
});

test("unrelated Home Assistant updates neither render nor repeat device discovery", () => {
  const card = new Card();
  card.setConfig({ entities: { power: "sensor.charger_power" } });

  let detections = 0;
  let renders = 0;
  card.detectEntities = () => {
    detections += 1;
    return { entities: {}, title: null };
  };
  card.render = () => {
    renders += 1;
  };

  const entities = { "sensor.charger_power": chargerEntity };
  const devices = { charger: { name: "Garage charger" } };
  const power = state("sensor.charger_power", "3.7", { unit_of_measurement: "kW" });

  card.hass = {
    entities,
    devices,
    states: {
      "sensor.charger_power": power,
      "sensor.weather_temperature": state("sensor.weather_temperature", 20),
    },
  };
  assert.equal(renders, 1);
  assert.equal(detections, 1);

  card.hass = {
    entities,
    devices,
    states: {
      "sensor.charger_power": power,
      "sensor.weather_temperature": state("sensor.weather_temperature", 21),
    },
  };
  assert.equal(renders, 1, "an unrelated state update must not replace the card DOM");
  assert.equal(detections, 1, "stable registries must reuse charger discovery");

  card.hass = {
    entities,
    devices,
    states: {
      "sensor.charger_power": {
        ...power,
        last_updated: "2026-08-13T10:00:01+00:00",
      },
      "sensor.weather_temperature": state("sensor.weather_temperature", 21),
    },
  };
  assert.equal(renders, 1, "timestamps that are not displayed must not trigger a render");
  assert.equal(detections, 1);

  card.hass = {
    entities: { ...entities },
    devices: { ...devices },
    states: {
      "sensor.charger_power": power,
      "sensor.weather_temperature": state("sensor.weather_temperature", 21),
    },
  };
  assert.equal(renders, 1, "equivalent registry snapshots must reuse the discovery key");
  assert.equal(detections, 1);

  card.hass = {
    entities,
    devices,
    states: {
      "sensor.charger_power": state("sensor.charger_power", "4.1", {
        unit_of_measurement: "kW",
      }),
      "sensor.weather_temperature": state("sensor.weather_temperature", 21),
    },
  };
  assert.equal(renders, 2, "a charger state update must still refresh the UI");
  assert.equal(detections, 1);
});

test("fallback discovery notices a same-count replacement of state IDs", () => {
  const card = new Card();
  card.setConfig({});
  let detections = 0;
  card.detectEntities = () => {
    detections += 1;
    return { entities: {}, title: null };
  };
  card.render = () => {};

  card.hass = {
    states: { "sensor.old_charger_power": state("sensor.old_charger_power", 0) },
  };
  card.hass = {
    states: { "sensor.new_charger_power": state("sensor.new_charger_power", 0) },
  };

  assert.equal(detections, 2, "changed entity IDs must invalidate fallback discovery");
});

test("rapid relevant updates are coalesced into one animation-frame render", () => {
  const originalRequest = globalThis.requestAnimationFrame;
  const frames = [];
  globalThis.requestAnimationFrame = (callback) => {
    frames.push(callback);
    return frames.length;
  };

  try {
    const card = new Card();
    card.setConfig({ entities: { power: "sensor.charger_power" } });
    card.detectEntities = () => ({ entities: {}, title: null });
    let renders = 0;
    card.render = () => {
      renders += 1;
    };
    const entities = { "sensor.charger_power": chargerEntity };
    const devices = { charger: { name: "Garage charger" } };

    card.hass = {
      entities,
      devices,
      states: { "sensor.charger_power": state("sensor.charger_power", "1.0") },
    };
    card.hass = {
      entities,
      devices,
      states: { "sensor.charger_power": state("sensor.charger_power", "2.0") },
    };
    card.hass = {
      entities,
      devices,
      states: { "sensor.charger_power": state("sensor.charger_power", "3.0") },
    };

    assert.equal(renders, 0);
    assert.equal(frames.length, 1, "only one browser frame should be scheduled");
    frames.shift()();
    assert.equal(renders, 1);
    assert.equal(card._renderQueued, false);
    assert.equal(card._renderFrame, null);
  } finally {
    if (originalRequest === undefined) delete globalThis.requestAnimationFrame;
    else globalThis.requestAnimationFrame = originalRequest;
  }
});

test("a late HACS update entity invalidates the negative lookup cache", () => {
  const card = new Card();
  card.setConfig({ entities: { power: "sensor.charger_power" } });
  card.detectEntities = () => ({ entities: {}, title: null });
  card.render = () => {};
  const entities = { "sensor.charger_power": chargerEntity };
  const devices = { charger: { name: "Garage charger" } };

  card.hass = {
    entities,
    devices,
    states: { "sensor.charger_power": state("sensor.charger_power", "0") },
  };
  assert.equal(card.hacsUpdateEntity(), null);

  const update = state("update.tuyaextend_amperepoint_update", "off", {
    installed_version: "0.5.35",
    latest_version: "0.5.35",
  });
  card.hass = {
    entities,
    devices,
    states: {
      "sensor.charger_power": state("sensor.charger_power", "0"),
      "update.tuyaextend_amperepoint_update": update,
    },
  };
  assert.equal(card.hacsUpdateEntity(), update);
});

test("a necessary DOM replacement preserves scroll, details and an edited field", () => {
  const originalDocument = globalThis.document;
  const originalRequest = globalThis.requestAnimationFrame;
  const frames = [];
  globalThis.requestAnimationFrame = (callback) => {
    frames.push(callback);
    return frames.length;
  };

  const page = { scrollTop: 640, scrollLeft: 3 };
  const scroller = { scrollTop: 420, scrollLeft: 7, parentNode: null };
  const oldDetails = {
    dataset: { renderKey: "planner-editor" },
    open: true,
  };
  const oldInput = {
    dataset: { renderKey: "planner-0-start" },
    value: "18:37",
    selectionStart: 2,
    selectionEnd: 5,
    selectionDirection: "forward",
  };
  const oldTable = {
    dataset: { renderKey: "raw-table-scroll" },
    scrollTop: 12,
    scrollLeft: 180,
  };
  globalThis.document = { activeElement: oldInput, scrollingElement: page };

  try {
    const card = new Card();
    card.parentNode = scroller;
    card.style = { minHeight: "12px" };
    card.offsetHeight = 900;
    let renderedElements = [oldDetails, oldInput, oldTable];
    card.contains = (element) => renderedElements.includes(element);
    card.querySelectorAll = (selector) => {
      if (selector === "details[data-render-key]") {
        return renderedElements.filter((element) => "open" in element);
      }
      if (selector === "[data-render-key]") return renderedElements;
      return [];
    };

    const snapshot = card.beginDomReplacement();
    assert.equal(card.style.minHeight, "900px", "the old card height prevents layout collapse");

    page.scrollTop = 0;
    page.scrollLeft = 0;
    scroller.scrollTop = 0;
    scroller.scrollLeft = 0;
    let focused = false;
    let selection = null;
    const newDetails = {
      dataset: { renderKey: "planner-editor" },
      open: false,
    };
    const newInput = {
      dataset: { renderKey: "planner-0-start" },
      value: "18:00",
      focus: () => {
        focused = true;
      },
      setSelectionRange: (...args) => {
        selection = args;
      },
    };
    const newTable = {
      dataset: { renderKey: "raw-table-scroll" },
      scrollTop: 0,
      scrollLeft: 0,
    };
    renderedElements = [newDetails, newInput, newTable];

    card.completeDomReplacement(snapshot);
    assert.equal(page.scrollTop, 640);
    assert.equal(page.scrollLeft, 3);
    assert.equal(scroller.scrollTop, 420);
    assert.equal(scroller.scrollLeft, 7);
    assert.equal(newDetails.open, true, "expanded diagnostics/planner state must survive");
    assert.equal(newInput.value, "18:37", "an unsaved planner edit must not be erased");
    assert.equal(newTable.scrollTop, 12);
    assert.equal(newTable.scrollLeft, 180, "raw DP horizontal scroll must survive");
    assert.equal(focused, true);
    assert.deepEqual(selection, [2, 5, "forward"]);
    assert.equal(frames.length, 1);

    // Browsers can clamp scroll once more when the new layout is committed.
    // The next-frame restoration is the final guard against the reported jump.
    page.scrollTop = 0;
    scroller.scrollTop = 0;
    newTable.scrollLeft = 0;
    frames.shift()();
    assert.equal(page.scrollTop, 640);
    assert.equal(scroller.scrollTop, 420);
    assert.equal(newTable.scrollLeft, 180);
    assert.equal(card.style.minHeight, "12px");
  } finally {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
    if (originalRequest === undefined) delete globalThis.requestAnimationFrame;
    else globalThis.requestAnimationFrame = originalRequest;
  }
});

test("local charging control can stop an enabled zero-load tester", async () => {
  const instance = new Card();
  instance.setConfig({entities:{rawDp:"sensor.dp",power:"sensor.power",switch:"switch.ev"}});
  instance.render = () => {};
  const calls=[];
  instance._hass={states:{
    "sensor.dp":{state:"1",attributes:{source_type:"amperepoint_local"}},
    "sensor.power":{state:"0",attributes:{}},
    "switch.ev":{state:"on",attributes:{}},
  },callService:async (...args)=>calls.push(args)};
  assert.equal(instance.isCharging(),false);
  assert.equal(instance.chargingControlState(),true);
  await instance.toggleCharging();
  instance.clearPendingCharging();
  assert.equal(calls[0][1],"turn_off");
});

test("local tables show readable labels, false and zero, and escape device text", () => {
  const instance = new Card();
  instance.setConfig({ entities: {rawDp: "sensor.local_dp"} });
  instance._hass = { language: "pl", states: { "sensor.local_dp": {state: "3", attributes: {
    source_type: "amperepoint_local",
    local_diagnostics: [
      {dp:"140",group:"settings",label:{pl:"Ładowanie włączone",en:"Enabled"},value:false,note:{pl:"Potwierdzone"}},
      {dp:"102",path:"p",group:"session",label:{pl:"Moc",en:"Power"},value:0,unit:"kW"},
      {dp:"999",group:"technical",label:{en:"DP999"},value:"<script>bad()</script>",note:{pl:"Znaczenie niepotwierdzone"}},
    ],
  }}}};
  const html = instance.localDataTables();
  assert.match(html,/Ładowanie włączone/);
  assert.match(html,/>Nie</);
  assert.match(html,/>0 kW</);
  assert.match(html,/DP102 · p/);
  assert.match(html,/&lt;script&gt;/);
  assert.doesNotMatch(html,/<script>/);
  assert.match(html,/Dodatkowe wartości techniczne/);
  assert.doesNotMatch(html,/niepotwierdzone|OBJAŚNIENIE/);
});

test("disabled planner does not claim an active weekly plan or next action", () => {
  const instance = new Card();
  instance.setConfig({});
  instance._hass = {language:"pl", states:{}};
  const attributes = {enabled:false, next_action:{action:"start",at:"2026-09-12T10:00:00+02:00"}};
  assert.match(instance.plannerOverrideBanner(null, attributes), /planer wyłączony/);
  assert.doesNotMatch(instance.plannerOverrideBanner(null, attributes), /Aktywny jest plan/);
  assert.match(instance.plannerEffectiveNext(attributes).text, /Brak zaplanowanej akcji/);
  assert.match(instance.plannerOverrideBanner({mode:"pause",reason:"energy_ready"}), /Gotowe do doładowania/);
});

test("planner window energy limit is optional, validated and sent only when set", () => {
  const instance = new Card();
  instance.setConfig({});
  instance._hass = {language:"pl", states:{}};
  const base = {id:"w", days:[0], start:"22:05", end:"05:55", current_a:16};
  const check = (energy) => instance.validatePlannerDraft({enabled:true, windows:[{...base, energy_kwh:energy}]}, 6, 32);
  for (const empty of [undefined, null, ""]) assert.equal(check(empty).hasErrors, false);
  assert.equal(check(20).hasErrors, false);
  for (const invalid of [0.05, 250, Number.NaN]) {
    assert.deepEqual(check(invalid).rowErrors[0], ["Limit energii musi mieścić się w zakresie 0,1–200 kWh albo zostać pusty (bez limitu)."]);
  }
  assert.deepEqual(
    instance.plannerWindowsPayload([{...base, energy_kwh:null}, {...base, energy_kwh:"20"}, {...base}]),
    [{...base}, {...base, energy_kwh:20}, {...base}],
  );
  assert.equal(instance.plannerFieldValue("energy_kwh", {value:""}), null);
  assert.equal(instance.plannerFieldValue("energy_kwh", {value:"12,5"}), 12.5);
  assert.ok(Number.isNaN(instance.plannerFieldValue("energy_kwh", {value:"", validity:{badInput:true}})));
  assert.equal(instance.plannerFieldValue("current_a", {value:"10"}), 10);
  assert.equal(instance.plannerFieldValue("start", {value:"22:05"}), "22:05");
});

test("planner rows show the energy limit field with a no-limit placeholder", () => {
  const instance = new Card();
  instance.setConfig({entities:{planner:"sensor.planner"}});
  instance._hass = {language:"pl", states:{"sensor.planner":{state:"waiting", attributes:{}}}};
  instance._plannerEditorOpen = true;
  const attributes = {enabled:true, windows:[
    {id:"a", days:[0], start:"22:05", end:"05:55", current_a:16, energy_kwh:20},
    {id:"b", days:[1], start:"10:00", end:"12:00", current_a:10},
  ]};
  const html = instance.renderPlannerCard(attributes, 6, 32);
  assert.match(html, /Limit energii/);
  assert.match(html, /data-planner-field="energy_kwh" data-render-key="planner-0-energy"[^>]*placeholder="bez limitu" value="20"/);
  assert.match(html, /data-planner-field="energy_kwh" data-render-key="planner-1-energy"[^>]*value=""/);
});

test("planner summary explains the window energy limit and what happens next", () => {
  const instance = new Card();
  instance.setConfig({});
  instance._hass = {language:"pl", states:{}};
  const running = instance.plannerEffectiveNext({
    enabled:true,
    next_action:{action:"stop", at:"2026-12-15T05:55:00+01:00"},
    window_energy:{target_kwh:20, delivered_kwh:12.345, reached:false, meter_available:true},
  });
  assert.match(running.text, /^Stop po 20 kWh, najpóźniej /);
  assert.equal(running.detail, "W tym przedziale dostarczono 12,35 z 20 kWh");

  const noMeter = instance.plannerEffectiveNext({
    enabled:true,
    next_action:{action:"stop", at:"2026-12-15T05:55:00+01:00"},
    window_energy:{target_kwh:20, delivered_kwh:0, reached:false, meter_available:false},
  });
  assert.equal(noMeter.detail, "Brak odczytu energii: przedział ładuje do swojego końca");

  const reached = instance.plannerEffectiveNext({
    enabled:true,
    next_action:{action:"stop", at:"2026-12-15T05:55:00+01:00"},
    window_energy:{target_kwh:20, delivered_kwh:20.1, reached:true, meter_available:true, resume_at:"2026-12-15T22:05:00+01:00"},
  });
  assert.match(reached.text, /^Limit energii osiągnięty · następny start /);
  assert.equal(instance.plannerStateLabel("window_energy_reached"), "limit energii osiągnięty");

  const plain = instance.plannerEffectiveNext({enabled:true, next_action:{action:"stop", at:"2026-12-15T05:55:00+01:00"}});
  assert.match(plain.text, /^Zatrzymaj ładowanie · /);
  assert.equal(plain.detail, "");
});

test("disconnect cancels queued rendering and delayed restoration", () => {
  const originalRequest = globalThis.requestAnimationFrame;
  const originalCancel = globalThis.cancelAnimationFrame;
  let nextFrame = 0;
  const cancelled = [];
  globalThis.requestAnimationFrame = () => {
    nextFrame += 1;
    return nextFrame;
  };
  globalThis.cancelAnimationFrame = (frame) => cancelled.push(frame);

  try {
    const card = new Card();
    card.style = { minHeight: "640px" };
    card._renderPreviousMinHeight = "";
    card._pendingCharging = true;
    card._pendingCurrentLimit = 16;
    card._pendingChargingMode = "charge_now";
    card.requestRender();
    card._renderRestoreFrame = 2;

    card.disconnectedCallback();
    assert.deepEqual(cancelled, [1, 2]);
    assert.equal(card._renderQueued, false);
    assert.equal(card._renderFrame, null);
    assert.equal(card._renderRestoreFrame, null);
    assert.equal(card.style.minHeight, "");
    assert.equal(card._pendingCharging, null);
    assert.equal(card._pendingCurrentLimit, null);
    assert.equal(card._pendingChargingMode, null);
  } finally {
    if (originalRequest === undefined) delete globalThis.requestAnimationFrame;
    else globalThis.requestAnimationFrame = originalRequest;
    if (originalCancel === undefined) delete globalThis.cancelAnimationFrame;
    else globalThis.cancelAnimationFrame = originalCancel;
  }
});

// The integration publishes these sensor states in Polish whatever the HA
// language is (models.py). A label the card does not recognise reaches the
// dashboard verbatim, and an unrecognised "no fault" is drawn as a fault.
const modelsSource = readFileSync(
  resolve(here, "../custom_components/tuyaextend_amperepoint/models.py"),
  "utf-8",
);
const publishedLabels = (mapName) => {
  const body = modelsSource.match(new RegExp(`^${mapName} = \\{([\\s\\S]*?)^\\}`, "m"))[1];
  return [...body.matchAll(/:\s*"([^"]+)"/g)].map((match) => match[1]);
};
const integrationLabels = [
  ...new Set([
    ...publishedLabels("STATUS_MAP"),
    ...publishedLabels("ERROR_MAP"),
    ...[...modelsSource.matchAll(/^def normalize_(?:status|error)\b[\s\S]*?(?=^def )/gm)].flatMap((fn) =>
      [...fn[0].matchAll(/return "([^"]+)"/g)].map((match) => match[1]),
    ),
  ]),
];

test("every status and fault label published by the integration is translated", () => {
  assert.ok(integrationLabels.includes("Gotowy"));
  assert.ok(integrationLabels.includes("Brak bledu"));
  assert.ok(integrationLabels.includes("Brak danych"));
  for (const language of ["en", "de", "cs", "es", "fr", "hu"]) {
    const card = new Card();
    card.setConfig({ entities: {}, language });
    for (const label of integrationLabels) {
      if (label === "Offline") continue;
      assert.notEqual(card.human(label), label, `${language}: ${label}`);
    }
  }
});

test("Polish labels keep their meaning and gain diacritics in Polish", () => {
  const card = new Card();
  card.setConfig({ entities: {}, language: "pl" });
  assert.equal(card.human("Gotowy"), "Gotowy");
  assert.equal(card.human("Brak bledu"), "Brak błędów");
  assert.equal(card.human("Zbyt niskie napiecie"), "Zbyt niskie napięcie");
  assert.equal(card.human("charger_wait"), "charger_wait");
});

test("an English dashboard shows a healthy idle charger as ready without a fault", () => {
  const card = new Card();
  card.setConfig({ entities: { status: "sensor.ap_status", faults: "sensor.ap_blad" }, language: "en" });
  card._hass = {
    states: {
      "sensor.ap_status": { state: "Gotowy", attributes: {} },
      "sensor.ap_blad": { state: "Brak bledu", attributes: {} },
    },
  };
  card.querySelector = () => null;
  card.querySelectorAll = () => [];
  card.render();
  const html = card.innerHTML.replace(/\s+/g, " ");
  assert.match(html, /<span>Status<\/span> <strong>Ready<\/strong>/);
  assert.match(html, /class="status-row good">[^]*?<span>Diagnostics<\/span> <strong>No faults<\/strong>/);
  assert.doesNotMatch(html, /Gotowy|Brak bledu/);
});
