import test from "node:test";
import assert from "node:assert/strict";
import {discoverStations,readTimes,readState,TrafficReader,FIELDS,windBearing,temperatureC,trafficTemperatureVisual} from "../src/traffic.js";
const entry=(id,key,more={})=>({platform:"trafikverket_weatherstation",config_entry_id:id,device_id:id,entity_id:"sensor.renamed_"+id+"_"+key,unique_id:id+"_"+key,...more});
const devices=[{id:"b",name:"B"},{id:"a",name:"A",name_by_user:"Station A"}];
test("groups stations, ignores disabled and other domains, includes new native fields",()=>{
  const stations=discoverStations([entry("a","road_temp"),entry("a","air_temp"),entry("b","road_temp"),entry("a","new_field"),entry("a","road_ice_depth",{disabled_by:"user"}),entry("b","air_temp",{platform:"other"})],devices);
  assert.deepEqual(stations.map(s=>s.name),["B","Station A"]);
  const a=stations.find(s=>s.id==="a");
  assert.equal(a.fields.road_temp,"sensor.renamed_a_road_temp");
  assert.equal(a.fields.road_ice_depth,undefined);
  assert.equal(a.fields["extra:sensor.renamed_a_new_field"],"sensor.renamed_a_new_field");
  assert.equal(stations.find(s=>s.id==="b").fields.air_temp,undefined);
});
test("all known measurements and both timestamps discovered",()=>{
  const keys=[...FIELDS.map(([k])=>k),"measure_time","modified_time"];
  const [s]=discoverStations(keys.map(k=>entry("a",k)),devices);
  assert.equal(Object.keys(s.fields).length,17);
});
test("measurement and modification timestamps stay separate",()=>{
  const [s]=discoverStations([entry("a","road_temp"),entry("a","measure_time"),entry("a","modified_time")],devices);
  const now=Date.parse("2026-12-02T18:00:00Z");
  const hass={states:{[s.fields.measure_time]:{state:"2026-12-02T16:00:00Z"},[s.fields.modified_time]:{state:"2026-12-02T17:59:00Z"},[s.fields.road_temp]:{state:"0",last_updated:"2026-12-02T17:58:00Z"}}};
  const t=readTimes(s,hass,now);
  assert.equal(t.status,"stale"); assert.equal(t.basis,"measurement"); assert.notEqual(t.measured,t.modified);
  assert.equal(readState(hass,s.fields.road_temp).state,"0");
  delete hass.states[s.fields.measure_time];
  assert.equal(readTimes(s,hass,now).basis,"modified");
  delete hass.states[s.fields.modified_time];
  assert.equal(readTimes(s,hass,now).basis,"ha_update");
  assert.equal(readTimes(s,{},now).status,"unknown");
});
test("refresh discovers added stations, reports failures and throttles",async()=>{
  let entities=[entry("a","road_temp")],calls=0;
  const hass={callWS:async ({type})=>{calls++;return type.includes("entity_registry")?entities:devices}};
  const r=new TrafficReader(()=>{});
  await r.refresh(hass,0); assert.equal(r.stations.length,1);
  entities.push(entry("b","road_temp"));
  await r.refresh(hass,1000); assert.equal(calls,2);
  await r.refresh(hass,60000); assert.equal(r.stations.length,2);
  await r.refresh({callWS:async()=>{throw Error("no access")}},120000);
  assert.equal(r.status,"error");r.disconnect();assert.equal(r.status,"idle");
});

test("compass uses meteorological from-bearing and rejects unknown values",()=>{
  assert.equal(windBearing(0,"°"),0);
  assert.equal(windBearing(90,"°"),90);
  assert.equal(windBearing(360,"°"),0);
  assert.equal(windBearing(139,"°"),139);
  assert.equal(windBearing(-1,"°"),null);
  assert.equal(windBearing(361,"°"),null);
  assert.equal(windBearing(NaN,"°"),null);
});
test("temperature tints reflect Celsius equivalents, never invent zero",()=>{
  assert.equal(temperatureC(32,"°F"),0);
  assert.deepEqual(trafficTemperatureVisual(32,"°F",true),trafficTemperatureVisual(0,"°C",true));
  assert.notDeepEqual(trafficTemperatureVisual(0.5,"°C",true),trafficTemperatureVisual(6,"°C",true));
  assert.equal(trafficTemperatureVisual(NaN,"°C",true),null);
  assert.equal(trafficTemperatureVisual(6,"",true),null);
});

test("road near-freezing warning includes 0 and +0.5 C, only for road temperatures",()=>{
  for(const n of [0,0.1,0.5]) assert.equal(trafficTemperatureVisual(n,"°C",true).warning,true);
  for(const n of [-0.1,0.51,6]) assert.notEqual(trafficTemperatureVisual(n,"°C",true).warning,true);
  assert.notEqual(trafficTemperatureVisual(0.3,"°C",false).warning,true);
  assert.equal(trafficTemperatureVisual(32,"°F",true).warning,true);
});
