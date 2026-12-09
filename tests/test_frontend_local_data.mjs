import assert from "node:assert/strict";
import test from "node:test";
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
  value: { language: "pl" },
});

const here = dirname(fileURLToPath(import.meta.url));
const cardPath = resolve(
  here,
  "../custom_components/tuyaextend_amperepoint/frontend/amperepoint-q22-card.js",
);
await import(pathToFileURL(cardPath));

const Card = customElements.get("amperepoint-q22-card");
const rows = [
  { dp: "102", path: "d", group: "session", label: { pl: "Czas sesji", en: "Session duration" }, value: 19276.8, unit: "s" },
  { dp: "150", path: "", group: "settings", label: { pl: "Zadany prąd ładowania", en: "Requested charging current" }, value: 10, unit: "A" },
];

function makeCard(sourceType) {
  const card = new Card();
  card.setConfig({ language: "pl", entities: { rawDp: "sensor.prime_raw_dp" } });
  card.render = () => {};
  card._hass = {
    language: "pl",
    states: {
      "sensor.prime_raw_dp": {
        state: "2",
        attributes: { source_type: sourceType, local_diagnostics: rows },
      },
    },
    entities: {},
    devices: {},
  };
  return card;
}

test("LAN readings with DP numbers are collapsed by default", () => {
  const html = makeCard("amperepoint_local").localDataTables();
  const opening = html.match(/<details[^>]*data-render-key="local-data"[^>]*>/);
  assert.ok(opening, "LAN tables sit inside a details element with a render key");
  assert.doesNotMatch(opening[0], /\sopen\b/);
  assert.match(html, /<summary>[\s\S]*Wszystkie odczyty LAN[\s\S]*<\/summary>/);
  assert.match(html, /DP102 · d/);
  assert.match(html, /Czas sesji/);
});

test("Entries without the LAN source render no LAN tables", () => {
  assert.equal(makeCard("native_tuya").localDataTables(), "");
});

function localCard(language, attributes) {
  const card = new Card();
  card.setConfig({ language, entities: { rawDp: "sensor.prime_raw_dp" } });
  card.render = () => {};
  card._hass = { language, states: {}, entities: {}, devices: {} };
  return [card, { source_type: "amperepoint_local", ...attributes }];
}

test("LAN start/pause waits until the charger reports its charging state", () => {
  // Power-up read of 2026-12-09: current limit confirmed, no DP140 reported.
  const [card, attrs] = localCard("pl", { read_only: false, local_switch_observed: false });
  assert.equal(card.localSwitchPending(attrs), true);
  assert.equal(card.localControlTitle(false, true), "Stan ładowania nieznany");
  assert.match(card.localSourceLabel(attrs), /Prąd przez LAN · start\/stop, gdy ładowarka zgłosi stan ładowania/);
  assert.match(card.localSwitchPendingHint(), /dopiero po rozpoczęciu ładowania/);
  assert.equal(card.localCommandErrorText("local_switch_not_observed"),
    "ładowarka nie zgłosiła stanu ładowania, nic nie wysłano");
  const [english, englishAttrs] = localCard("en", { read_only: false, local_switch_observed: false });
  assert.equal(english.localControlTitle(false, true), "Charging state unknown");
  assert.match(english.localSourceLabel(englishAttrs), /Current over LAN · start\/stop once the charger reports/);
});

test("LAN labels stay unchanged when start/pause is confirmable or read-only", () => {
  for (const observed of [true, undefined, null]) {
    const [card, attrs] = localCard("pl", { read_only: false, local_switch_observed: observed });
    assert.equal(card.localSwitchPending(attrs), false);
    assert.equal(card.localSourceLabel(attrs),
      "Bez Tuya Local i bez chmury. Start/stop i prąd przez LAN · tryby i planer w Home Assistant.");
    assert.equal(card.localControlTitle(true, false), "Ładowanie włączone");
    assert.equal(card.localControlTitle(false, false), "Ładowanie wyłączone");
  }
  const [card, attrs] = localCard("pl", { read_only: true, local_switch_observed: false });
  assert.equal(card.localSwitchPending(attrs), false);
  assert.match(card.localSourceLabel(attrs), /Sterowanie niezweryfikowane/);
  assert.equal(card.localSwitchPending({ source_type: "native_tuya", local_switch_observed: false }), false);
  assert.equal(card.localCommandErrorText("local_command_unconfirmed"), "local_command_unconfirmed");
});

test("the rendered LAN card names an unknown charging state instead of 'disabled'", () => {
  const originalDocument = globalThis.document;
  const originalFrame = globalThis.requestAnimationFrame;
  globalThis.document = { activeElement: null, scrollingElement: null, querySelectorAll: () => [] };
  globalThis.requestAnimationFrame = () => 0;
  try {
    const render = (observed) => {
      const card = new Card();
      card.setConfig({ language: "pl", entities: { rawDp: "sensor.dp", switch: "switch.ev", currentLimit: "number.limit" } });
      card.querySelector = () => null;
      card.querySelectorAll = () => [];
      card.style = {};
      card._hass = { language: "pl", entities: {}, devices: {}, states: {
        "sensor.dp": { state: "18", attributes: {
          source_type: "amperepoint_local", read_only: false, local_switch_observed: observed,
          source_online: true, local_command_status: "failed",
          local_command_error: observed ? null : "local_switch_not_observed" } },
        // The switch follows DP140: unknown until the charger reports it.
        "switch.ev": { state: observed ? "on" : "unknown", attributes: {} },
        "number.limit": { state: "16", attributes: { min: 6, max: 16, step: 1 } },
      } };
      card.render();
      return String(card.innerHTML);
    };
    const pending = render(false);
    assert.match(pending, /<strong title="Start i pauza z Home Assistant zadziałają[^"]*">Stan ładowania nieznany<\/strong>/);
    assert.doesNotMatch(pending, /Ładowanie wyłączone/);
    assert.doesNotMatch(pending, /class="power-button/);
    assert.match(pending, /class="current-slider"/);
    assert.match(pending, /ładowarka nie zgłosiła stanu ładowania, nic nie wysłano/);
    const reported = render(true);
    assert.match(reported, /<strong>Ładowanie włączone<\/strong>/);
    assert.match(reported, /class="power-button on"/);
    assert.match(reported, /Start\/stop i prąd przez LAN/);
  } finally {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
    if (originalFrame === undefined) delete globalThis.requestAnimationFrame;
    else globalThis.requestAnimationFrame = originalFrame;
  }
});
