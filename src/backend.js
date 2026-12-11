// Presentation adapter for WeatherCentral's versioned HA entity contract.
const valid = (state) => state && !["unknown", "unavailable"].includes(state.state);
const attrs = (state) => valid(state) && state.attributes?.schema_version === 1 ? state.attributes : null;
const status = (value) => ["fresh", "aging", "stale", "unknown"].includes(value) ? value : "unknown";
const freshness = (value, ageMinutes = null, timestamp = null) => ({
  status: status(value), ageMinutes, timestamp: timestamp ? Date.parse(timestamp) : null,
});
const shape = {
  snapshot: (a) => Array.isArray(a?.source_order) && a?.readings,
  hourly: (a) => a?.type === "hourly" && Array.isArray(a?.forecast),
  daily: (a) => a?.type === "daily" && Array.isArray(a?.forecast),
  frost: (a) => a?.method === "heuristic_v1" && Array.isArray(a?.timeline),
};
const defaults = {
  snapshot: "sensor.weathercentral_snapshot",
  hourly: "sensor.weathercentral_hourly_forecast",
  daily: "sensor.weathercentral_daily_forecast",
  frost: "sensor.weathercentral_frost_risk",
};
export const backendMode = (config) => config?.data_mode === "backend";

export function backendEntity(hass, config, kind) {
  const states = hass?.states || {};
  const explicit = config?.["backend_" + kind + "_entity"];
  if (explicit) return explicit;
  // Default IDs are stable unless renamed; accept only unambiguous schema matches.
  if (states[defaults[kind]]) return defaults[kind];
  const found = Object.keys(states).filter((id) => id.startsWith("sensor.") &&
    shape[kind](states[id]?.attributes) &&
    (kind === "frost" || states[id]?.attributes?.schema_version === 1));
  return found.length === 1 ? found[0] : defaults[kind];
}

export class BackendReader {
  constructor(hass, config) { this.update(hass, config); }
  update(hass, config) { this.hass = hass; this.config = config; }
  entity(kind) { return backendEntity(this.hass, this.config, kind); }
  state(kind) { return this.hass?.states?.[this.entity(kind)]; }
  snapshot() {
    const data = attrs(this.state("snapshot"));
    return shape.snapshot(data) ? data : null;
  }
  providerHealth() {
    const data=this.snapshot();
    return (data?.source_order||[]).flatMap(id=>{
      const h=data.provider_health?.[id];
      if(!h || typeof h!=="object") return [];
      const state=["current","stale","no_data"].includes(h.state)?h.state:"unknown";
      return [{source:data.providers?.[id]?.label||id,entityId:h.entity_id||id,state,
        lastSuccess:typeof h.last_success_at==="string"?h.last_success_at:null,
        age:Number.isFinite(h.age_minutes)&&h.age_minutes>=0?h.age_minutes:null,
        ttl:Number.isFinite(h.ttl_minutes)&&h.ttl_minutes>0?h.ttl_minutes:null}];
    });
  }
  baseProvider() {
    const data = this.snapshot(), id = data?.source_order?.[0];
    const p = data?.providers?.[id];
    return { id: p?.id || "backend", label: p?.label || id || "WeatherCentral" };
  }
  resolve(param) {
    const readings = this.snapshot()?.readings;
    const rate=readings?.precipitation_rate, amount=readings?.precipitation;
    // Keep distinct units; prefer a usable current rate, then usable amount,
    // before showing stale evidence. Never convert or average them.
    const rain=[rate,amount].filter(r=>Number.isFinite(r?.value));
    const item = param === "precipitation" ? (rain.find(r=>r.freshness!=="stale")||rain[0]) : readings?.[param];
    if (!Number.isFinite(item?.value)) return null;
    return {
      param, value: item.value, entityId: item.source_entity,
      source: (["weather","provider","derived"].includes(item.role) && item.provider_id && Object.values(this.snapshot()?.providers || {}).find(p => p.id === item.provider_id)?.label) || item.source_label || item.source_entity || "WeatherCentral",
      sourceId: item.provider_id || "backend", role: item.role,
      fallbackLevel: item.fallback_level ?? 0,
      freshness: freshness(item.freshness, item.age_minutes, item.updated),
      sourceUnit: item.unit, stale: item.freshness === "stale", derived: item.derived === true,
    };
  }
  conditionState() {
    const item = this.snapshot()?.condition;
    return item?.value ? { state: item.value, last_updated: item.updated, entityId: item.source_entity } : null;
  }
  get(kind) {
    const data = attrs(this.state(kind));
    const s = shape[kind](data) ? data.selected : null;
    if (!s || !Array.isArray(s.forecast) || !s.forecast.length) return null;
    return {
      entityId: s.source_entity, type: kind, forecast: s.forecast,
      source: s.source_label || s.source_entity, sourceId: s.provider_id,
      fallbackLevel: s.fallback_level ?? 0,
      freshness: freshness(s.freshness, s.age_minutes, s.timestamp),
      summaryFacts: data.summary_facts || null,
    };
  }
  ensure() {}
  disconnect() {}
  frost() {
    const entityId = this.entity("frost"), state = this.state("frost"), a = state?.attributes;
    if (!valid(state) || !shape.frost(a) || a.available !== true ||
        !Number.isInteger(a.level) || a.level < 0 || a.level > 4)
      return { entityId, available: false, active: false, level: null, timeline: [], freshness: freshness("unknown") };
    return {
      ...a, entityId, active: a.level > 0,
      source: a.forecastSource || "WeatherCentral",
      freshness: freshness(a.forecast_freshness, null, a.forecast_timestamp),
      roadTempSource: a.roadTempEntity ? (this.hass?.states?.[a.roadTempEntity]?.attributes?.friendly_name || a.roadTempEntity) : "",
      roadTempFreshness: freshness(a.road_freshness),
      iceUnit: "mm",
    };
  }
  comparison() {
    const data = this.snapshot(), fields = ["temperature", "humidity", "wind_speed", "wind_gust", "pressure", "cloud_coverage"];
    const providers = (data?.source_order || []).map((entityId) => {
      const p = data.providers?.[entityId], rows = data.per_source?.[entityId] || {};
      const statuses = Object.values(rows).map((r) => r.freshness);
      const worst = ["stale", "unknown", "aging", "fresh"].find((s) => statuses.includes(s)) || "unknown";
      return { entityId, source: p?.label || entityId, sourceId: p?.id,
        modelFamily: p?.model_family, freshness: freshness(worst),
        values: Object.fromEntries(fields.map((f) => [f, Number.isFinite(rows[f]?.value) ? rows[f].value : null])) };
    });
    const read = (field) => {
      const v = data?.consensus?.enabled ? data.consensus.readings?.[field] : null;
      return Number.isFinite(v?.value) ? { value: v.value, freshness: freshness(v.freshness), entityId: this.entity("snapshot") } : null;
    };
    return { providers, consensus: { temperature: read("temperature"), wind: read("wind_speed") } };
  }
}
