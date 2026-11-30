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
