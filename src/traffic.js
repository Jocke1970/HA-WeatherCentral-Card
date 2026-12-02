// Separate optional view of native Trafikverket station measurements.
const DOMAIN = "trafikverket_weatherstation";
export const FIELDS = [
  ["road_temp","traffic_road_temp","mdi:road-variant"],
  ["air_temp","temperature","mdi:thermometer"],
  ["dew_point","dew_point","mdi:water-thermometer-outline"],
  ["precipitation_amount","traffic_precipitation_rate","mdi:weather-rainy"],
  ["precipitation","traffic_precipitation_type","mdi:weather-pouring"],
  ["humidity","humidity","mdi:water-percent"],
  ["wind_speed","wind_speed","mdi:weather-windy"],
  ["wind_speed_max","traffic_wind_max","mdi:weather-windy-variant"],
  ["wind_direction","wind_bearing","mdi:compass-outline"],
  ["visible_distance","visibility","mdi:eye-outline"],
  ["road_ice_depth","traffic_ice_depth","mdi:snowflake-alert"],
  ["road_snow_depth","traffic_snow_depth","mdi:snowflake"],
  ["road_water_depth","traffic_water_depth","mdi:water"],
  ["road_water_equivalent_depth","traffic_water_equivalent","mdi:water-outline"],
  ["wind_height","traffic_wind_height","mdi:arrow-expand-vertical"],
];
const known = new Set([...FIELDS.map(([k])=>k),"measure_time","modified_time"]);
const aliases = {air_temperature:"air_temp",road_temperature:"road_temp"};
export function discoverStations(entities,devices) {
  const names = new Map(devices.map(d=>[d.id,d.name_by_user || d.name]));
  const groups = new Map();
  for (const e of entities) {
    if (e.platform !== DOMAIN || e.disabled_by || !e.entity_id?.startsWith("sensor.")) continue;
    const id = e.device_id || e.config_entry_id;
    if (!id) continue;
    const prefix = e.config_entry_id ? e.config_entry_id+"_" : null;
    const nativeKey = prefix && e.unique_id?.startsWith(prefix) ? e.unique_id.slice(prefix.length) : null;
    const key = known.has(nativeKey) ? nativeKey : aliases[e.translation_key] || e.translation_key;
    const group = groups.get(id) || {id,name:names.get(id) || id,fields:{}};
    // Keep newly introduced sensor types too, with their friendly names.
    const field = known.has(key) ? key : "extra:"+e.entity_id;
    group.fields[field] = e.entity_id;
    groups.set(id,group);
  }
  return [...groups.values()].sort((a,b)=>a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}
export function readState(hass,id) {
  const s=hass?.states?.[id];
  return s && s.state != null && !["","unknown","unavailable"].includes(String(s.state).toLowerCase()) ? s:null;
}
export function readTimes(station,hass,now=Date.now()) {
  const time = key => {
    const t=Date.parse(readState(hass,station.fields[key])?.state);
    return Number.isFinite(t) ? t : null;
  };
  const measured=time("measure_time"), modified=time("modified_time");
  const times=["road_temp","air_temp"].map(k=>Date.parse(readState(hass,station.fields[k])?.last_updated)).filter(Number.isFinite);
  const updated=times.length ? Math.min(...times) : null;
  const basis=measured !== null?"measurement":modified !== null?"modified":updated !== null?"ha_update":null;
  const timestamp=measured ?? modified ?? updated;
  const age=timestamp === null || timestamp > now+300000 ? null : Math.max(0,(now-timestamp)/60000);
  return {measured,modified,updated,basis,status:age===null?"unknown":age<=20?"fresh":age<=60?"aging":"stale"};
}
export class TrafficReader {
  constructor(onChange) {
    this.onChange=onChange; this.stations=[]; this.status="idle";
    this.lastAttempt=-Infinity; this.pending=null; this.generation=0;
  }
  refresh(hass,now=Date.now()) {
    if (!hass || this.pending || now-this.lastAttempt<60000) return;
    this.lastAttempt=now;
    if (this.status==="idle") this.status="loading";
    const g=this.generation;
    this.pending=Promise.resolve().then(()=>Promise.all([
      hass.callWS({type:"config/entity_registry/list"}),
      hass.callWS({type:"config/device_registry/list"}),
    ])).then(([entities,devices])=>{
      if (g!==this.generation) return;
      if (!Array.isArray(entities)||!Array.isArray(devices)) throw Error("Invalid registry");
      this.stations=discoverStations(entities,devices); this.status="ready";
    }).catch(()=>{if(g===this.generation)this.status="error";})
      .finally(()=>{if(g===this.generation){this.pending=null;this.onChange();}});
    return this.pending;
  }
  disconnect() {
    this.generation++;this.pending=null;this.lastAttempt=-Infinity;this.status="idle";this.stations=[];
  }
}
