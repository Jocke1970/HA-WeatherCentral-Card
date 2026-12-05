// Optional regional modules. Home Assistant's installation country is a hint,
 // never a permission check. No coordinates, browser locale or external lookups.
export const REGIONAL_MODULES = Object.freeze([
  Object.freeze({
    id: "se_trafikverket",
    country: "SE",
    view: "traffic_weather",
    labelKey: "view_traffic_weather",
    requiredPlatform: "trafikverket_weatherstation",
    entityDomain: "sensor",
    optionalPlatforms: Object.freeze(["trafikverket_camera"]),
    setupHintKey: "traffic_regional_hint",
  }),
]);

export function installationCountry(hass) {
  const country=hass?.config?.country;
  return typeof country==="string" && /^[a-z]{2}$/i.test(country.trim())
    ? country.trim().toUpperCase() : null;
}

export function detectRegionalModules(entities) {
  const list=Array.isArray(entities)?entities:[];
  return REGIONAL_MODULES.filter(m=>list.some(e=>
    e.platform===m.requiredPlatform && !e.disabled_by &&
    e.entity_id?.startsWith(m.entityDomain+".") && (e.device_id||e.config_entry_id)
  )).map(m=>m.id);
}

export function regionalModuleOptions(hass, discovered=[], configuredView=null) {
  const country=installationCountry(hass);
  return REGIONAL_MODULES.map(m=>{
    const available=discovered.includes(m.id);
    const local=country===m.country;
    return {...m,available,local,visible:available||configuredView===m.view};
  }).sort((a,b)=>Number(b.local)-Number(a.local)||a.id.localeCompare(b.id));
}
