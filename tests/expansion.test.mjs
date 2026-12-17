import test from "node:test";
import assert from "node:assert/strict";
import { VIEW_ICONS, collapsible, expansionKey, initialExpanded, rememberExpanded, formatRange } from "../src/expansion.js";

// The card uses native DOM only in its constructor/render. A small host stub
// allows testing the actual summary, configuration and render dispatch logic.
globalThis.HTMLElement = class {
  constructor() { this.style = { removeProperty() {} }; }
  attachShadow() {
    this.shadowRoot = {
      innerHTML: "", activeElement: null,
      addEventListener() {}, querySelectorAll() { return []; }
    };
  }
};
const { WeatherCentralCard } = await import("../src/card.js");
const { WeatherCentralCardEditor } = await import("../src/editor.js");

test("all twelve detail views are collapsible; overview is always expanded", () => {
  assert.equal(Object.keys(VIEW_ICONS).length, 12);
  for (const view of Object.keys(VIEW_ICONS)) {
    assert.equal(collapsible(view), true);
    assert.equal(initialExpanded({view}, "key"), false);
    assert.equal(initialExpanded({view, start_expanded: true}, "key"), true);
  }
  assert.equal(collapsible("overview"), false);
  assert.equal(collapsible("toString"), false);
  assert.equal(initialExpanded({view: "overview", start_expanded: false}, "key"), true);
});

test("optional stored state wins over default and unavailable storage is safe", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const config = {view: "wind", start_expanded: true, remember_expanded: true};
  const key = expansionKey(config, "/lovelace/weather");
  assert.equal(initialExpanded(config, key, storage), true);
  rememberExpanded(config, key, false, storage);
  assert.equal(initialExpanded(config, key, storage), false);
  assert.equal(initialExpanded({...config, remember_expanded: false}, key, storage), true);
  const blocked = { getItem() { throw Error("blocked"); }, setItem() { throw Error("blocked"); } };
  assert.equal(initialExpanded(config, key, blocked), true);
  assert.doesNotThrow(() => rememberExpanded(config, key, false, blocked));
  rememberExpanded({...config, remember_expanded: false}, key, true, storage);
  assert.equal(values.get(key), "false");
});

test("persistence scope is stable and separates views, dashboards and explicit IDs", () => {
  const a = {view: "wind", parameters: {wind_speed: {primary: "sensor.wind"}}, remember_expanded: true};
  assert.equal(expansionKey(a, "/a"), expansionKey({remember_expanded: true, parameters: a.parameters, view: a.view}, "/a"));
  assert.notEqual(expansionKey(a, "/a"), expansionKey(a, "/b"));
  assert.notEqual(expansionKey(a, "/a"), expansionKey({...a, view: "pressure"}, "/a"));
  assert.notEqual(expansionKey({...a, expansion_id: "one"}, "/a"), expansionKey({...a, expansion_id: "two"}, "/a"));
  assert.notEqual(expansionKey({...a, expansion_id: "one"}, "/a"), expansionKey({...a, expansion_id: "one", start_expanded: true}, "/a"));
});

test("ranges preserve zero and ignore missing, non-numeric and invalid values", () => {
  assert.equal(formatRange([null, undefined, NaN, "2"], "°C"), "");
  assert.equal(formatRange([null, 0, 0], "°C"), "0 °C");
  assert.match(formatRange([3, -2, null], "°C"), /^[−-]2–3 °C$/);
  assert.equal(formatRange([3.1, 2.5], "°C", 1), "2,5–3,1 °C");
});

function card(view) {
  const c = new WeatherCentralCard();
  c._scheduleRender = () => {};
  c.setConfig({view, data_mode: "backend"});
  c._hass = {language: "sv", states: {}};
  return c;
}

test("per-instance expanded state survives identical config and HA updates", () => {
  const c = card("wind");
  assert.equal(c.getCardSize(), 1);
  c._expanded = true;
  c.setConfig({view: "wind", data_mode: "backend"});
  c.hass = {language: "en", states: {}};
  assert.equal(c._expanded, true);
  c.setConfig({view: "wind", data_mode: "backend", start_expanded: true});
  assert.equal(c._expanded, true);
  c.setConfig({view: "wind", data_mode: "backend", start_expanded: false});
  assert.equal(c._expanded, false);
  c.setConfig({view: "overview", data_mode: "backend"});
  assert.equal(c._expanded, true);
});

test("collapsed forecast renders only live header; expanded details are rendered once", () => {
  const c = card("forecast");
  c._forecast = {get: () => ({forecast: [{temperature: 3, templow: 0}], freshness: {status: "fresh"}})};
  let count = 0;
  c._dailyForecast = () => { count++; return '<div class="forecast-days">detail</div>'; };
  c._render();
  assert.match(c.shadowRoot.innerHTML, /aria-expanded="false"/);
  assert.match(c.shadowRoot.innerHTML, /0–3 °C/);
  assert.doesNotMatch(c.shadowRoot.innerHTML, /<div class="forecast-days">detail/);
  assert.equal(count, 0);
  c._expanded = true;
  c._render();
  assert.match(c.shadowRoot.innerHTML, /aria-expanded="true"/);
  assert.match(c.shadowRoot.innerHTML, /<div class="forecast-days">detail/);
  assert.equal(count, 1);
});

test("risk header keeps all active severities and never hides high frost risk", () => {
  const c = card("risks");
  c._config.dynamic_backgrounds = false;
  const data = {
    frost: {available: true, level: 3, freshness: {status: "fresh"}},
    thunder: {available: true, active: true, value: 80},
    fire: {available: true, index: 25}
  };
  c._riskData = () => data;
  c._render();
  const html = c.shadowRoot.innerHTML;
  assert.match(html, /Frost &amp; is · Hög risk/);
  assert.match(html, /Åska · Hög risk/);
  assert.match(html, /Brandrisk · Mycket hög/);
  assert.match(html, /color:#e53935/);
  assert.doesNotMatch(html, /<div class="risk-grid">/);
  const missing = c._headerSummary("risks", "sv", {frost: {available: false}, thunder: {available: false}, fire: {available: false}});
  assert.equal(missing[0].text, "Saknas");
});

test("traffic summary uses only road temperatures in known units and skips camera rendering", () => {
  const c = card("traffic_weather");
  c._traffic.status = "ready";
  c._traffic.stations = [
    {fields: {road_temp: "sensor.a"}},
    {fields: {road_temp: "sensor.b"}},
    {fields: {road_temp: "sensor.c"}},
  ];
  c._hass.states = {
    "sensor.a": {state: "0", attributes: {unit_of_measurement: "°C"}},
    "sensor.b": {state: "41", attributes: {unit_of_measurement: "°F"}},
    "sensor.c": {state: "unavailable", attributes: {unit_of_measurement: "°C"}}
  };
  c._trafficWeather = () => { throw Error("should not render collapsed camera details"); };
  c._render();
  assert.match(c.shadowRoot.innerHTML, /0,0–5,0 °C/);
  assert.match(c.shadowRoot.innerHTML, /3 stationer/);
});

test("editor offers both settings for each detail view, not overview", () => {
  const editor = new WeatherCentralCardEditor();
  assert.equal(editor._expansionOptions({view: "overview"}, "sv"), "");
  for (const view of Object.keys(VIEW_ICONS)) {
    const html = editor._expansionOptions({view, start_expanded: true, remember_expanded: false}, "en");
    assert.match(html, /data-field="start_expanded" type="checkbox" checked/);
    assert.match(html, /data-field="remember_expanded" type="checkbox"/);
    assert.doesNotMatch(html, /data-field="remember_expanded" type="checkbox" checked/);
  }
});
