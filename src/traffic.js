import { detectRegionalModules } from "./regional.js";
// Separate optional view of native Trafikverket station measurements.
const DOMAIN = "trafikverket_weatherstation";
const CAMERA_DOMAIN = "trafikverket_camera";
export const FIELDS = [
  ["road_temp","traffic_road_temp","mdi:road-variant"],
  ["air_temp","traffic_air_temp","mdi:thermometer"],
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
    this.onChange=onChange; this.stations=[]; this.cameras=[]; this.modules=[]; this.status="idle";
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
      this.stations=discoverStations(entities,devices); this.cameras=discoverCameras(entities,devices); this.modules=detectRegionalModules(entities); this.status="ready";
    }).catch(()=>{if(g===this.generation)this.status="error";})
      .finally(()=>{if(g===this.generation){this.pending=null;this.onChange();}});
    return this.pending;
  }
  disconnect() {
    this.generation++;this.pending=null;this.lastAttempt=-Infinity;this.status="idle";this.stations=[];this.cameras=[];this.modules=[];
  }
}

/** Meteorological bearing: arrow points toward the direction the wind comes FROM. */
export function windBearing(value, unit) {
  return Number.isFinite(value) && unit === "°" && value >= 0 && value <= 360 ? value % 360 : null;
}

export function temperatureC(value, unit) {
  if (!Number.isFinite(value)) return null;
  if (unit === "°C") return value;
  if (unit === "°F") return (value - 32) * 5 / 9;
  return null;
}

export function trafficTemperatureVisual(value, unit, road = false) {
  const c = temperatureC(value, unit);
  if (c === null) return null;
  if (road && c >= 0 && c <= 0.5) return {color:"#f9a825",tint:"rgba(255,193,7,0.23)",warning:true};
  if (c <= 0) return {color:"#2979ff",tint:"rgba(41,121,255,0.22)"};
  if (c <= 5) return {color:"#039be5",tint:"rgba(3,169,244,0.15)"};
  if (c <= 15) return {color:"#00838f",tint:"rgba(0,188,212,0.12)"};
  if (c <= 22) return {color:"#f9a825",tint:"rgba(255,193,7,0.12)"};
  if (c <= 28) return {color:"#fb8c00",tint:"rgba(255,152,0,0.15)"};
  return {color:"#e53935",tint:"rgba(244,67,54,0.16)"};
}

const cameraKeys = new Set(["photo_time","direction","status","active","camera_type","modified"]);
export function discoverCameras(entities, devices) {
  const names = new Map(devices.map(d=>[d.id,d.name_by_user || d.name]));
  const enabled=entities.filter(e=>e.platform===CAMERA_DOMAIN&&!e.disabled_by);
  return enabled.filter(e=>e.entity_id?.startsWith("camera.")).map(e=>{
    const id=e.device_id||e.config_entry_id;
    const fields={};
    for(const s of enabled) {
      if(!id || (s.device_id||s.config_entry_id)!==id || !/^(sensor|binary_sensor)\./.test(s.entity_id||"")) continue;
      const prefix=s.config_entry_id?s.config_entry_id+"_":"";
      const key=s.translation_key||(prefix&&s.unique_id?.startsWith(prefix)?s.unique_id.slice(prefix.length):null);
      if(cameraKeys.has(key)) fields[key]=s.entity_id;
    }
    return {entityId:e.entity_id,name:names.get(id)||e.name||e.original_name||e.entity_id.slice(7),fields};
  });
}
export function normalizedStationName(name) {
  return String(name||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/[_-]+/g," ").trim().replace(/^(trafikplats|vaderstation)\s+/,"").replace(/\s+/g," ");
}
export function matchCamera(station,cameras,overrides={}) {
  if(Object.prototype.hasOwnProperty.call(overrides||{},station.id)) {
    const id=overrides[station.id];
    return cameras.find(c=>c.entityId===id)||null;
  }
  const name=normalizedStationName(station.name);
  const matches=cameras.filter(c=>name&&normalizedStationName(c.name)===name);
  return matches.length===1?matches[0]:null;
}
/** Only the local authenticated HA camera proxy; never external photo URLs. */
export function cameraPicture(camera,hass) {
  const st=readState(hass,camera?.entityId);
  if(!st || readState(hass,camera.fields.active)?.state==="off") return null;
  const raw=st.attributes?.entity_picture;
  if(typeof raw!=="string"||!raw.startsWith("/api/camera_proxy/")) return null;
  try {
    const url=new URL(raw,"http://ha.invalid");
    if(url.origin!=="http://ha.invalid" || url.pathname!=="/api/camera_proxy/"+camera.entityId) return null;
    const photo=readState(hass,camera.fields.photo_time)?.state;
    if(photo && Number.isFinite(Date.parse(photo))) url.searchParams.set("wc_photo",photo);
    return url.pathname+url.search;
  } catch {return null;}
}
