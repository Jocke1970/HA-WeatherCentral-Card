import { formatValue } from "./core.js";

export const VIEW_ICONS = Object.freeze({
  temperature: "mdi:thermometer",
  precipitation: "mdi:weather-partly-rainy",
  forecast: "mdi:calendar-week",
  wind: "mdi:weather-windy",
  pressure: "mdi:gauge",
  sky: "mdi:weather-sunset",
  risks: "mdi:shield-alert-outline",
  alerts: "mdi:hazard-lights",
  air_quality: "mdi:air-filter",
  comparison: "mdi:compare-horizontal",
  diagnostics: "mdi:stethoscope",
  traffic_weather: "mdi:road-variant",
});

export function collapsible(view) {
  return Object.hasOwn(VIEW_ICONS, view);
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}

// Scope optional persistence to a dashboard page and the card configuration.
export function expansionKey(config, path = "") {
  const identity = config.expansion_id
    ? [config.view, config.expansion_id, config.start_expanded === true, config.remember_expanded === true]
    : canonical(config);
  return "weathercentral:expanded:v1:" + JSON.stringify([path, identity]);
}

export function initialExpanded(config, key, storage) {
  if (!collapsible(config.view)) return true;
  if (config.remember_expanded === true) {
    try {
      const value = storage?.getItem(key);
      if (value === "true" || value === "false") return value === "true";
    } catch { /* blocked storage: use configured default */ }
  }
  return config.start_expanded === true;
}

export function rememberExpanded(config, key, expanded, storage) {
  if (!collapsible(config.view) || config.remember_expanded !== true) return;
  try { storage?.setItem(key, String(expanded)); } catch { /* optional persistence */ }
}

export function formatRange(values, unit, decimals = 0) {
  const valid = values.filter(Number.isFinite);
  if (!valid.length) return "";
  const low = formatValue(Math.min(...valid), decimals);
  const high = formatValue(Math.max(...valid), decimals);
  return (low === high ? low : low + "–" + high) + " " + unit;
}
