import test from "node:test";
import assert from "node:assert/strict";
import { BackendReader, backendMode, backendEntity } from "../src/backend.js";
import { getRiskData } from "../src/extras.js";

const state = (attributes, value="1") => ({state:value,attributes});
const snap = {schema_version:1,source_order:["weather.a"],providers:{"weather.a":{id:"generic",label:"A"}},readings:{temperature:{value:0,unit:"°C",source_entity:"weather.a",source_label:"A",freshness:"fresh"},precipitation_rate:{value:0,unit:"mm/h",source_entity:"sensor.rain",freshness:"fresh"}},condition:{value:"cloudy",source_entity:"weather.a"},per_source:{"weather.a":{temperature:{value:0,freshness:"fresh"}}},consensus:{enabled:false}};
const hass = {states:{"sensor.weathercentral_snapshot":state(snap),"weather.a":state({temperature:99}),"sensor.vaderkonsensus_temperatur":state({}, "99"),"binary_sensor.frost_halka_relevant":state({max_risk:4},"on")}};
test("backend mode is explicit; values preserve zero and provenance",()=>{
  assert.equal(backendMode({}),false);
  assert.equal(backendMode({data_mode:"backend"}),true);
  const r=new BackendReader(hass,{});
  assert.equal(r.resolve("temperature").value,0);
  assert.equal(r.resolve("precipitation").sourceUnit,"mm/h");
  assert.equal(r.conditionState().state,"cloudy");
  assert.equal(r.resolve("humidity"),null);
  assert.equal(r.comparison().consensus.temperature,null);
  assert.equal(r.comparison().providers.length,1);
});
test("backend missing or unavailable never falls back to legacy",()=>{
  const r=new BackendReader({states:{...hass.states,"sensor.weathercentral_snapshot":state(snap,"unavailable")}},{});
  assert.equal(r.resolve("temperature"),null);
  assert.equal(r.comparison().providers.length,0);
  const frost=getRiskData(hass,{},null,r.frost()).frost;
  assert.equal(frost.available,false);
  assert.equal(frost.level,null);
});
test("backend frost overrides legacy without recalculation",()=>{
  const r=new BackendReader({states:{...hass.states,"sensor.weathercentral_frost_risk":state({method:"heuristic_v1",available:true,level:0,timeline:[],forecastSource:"A"})}},{});
  const frost=getRiskData(hass,{},null,r.frost()).frost;
  assert.equal(frost.level,0);
  assert.equal(frost.available,true);
});
test("backend forecast keeps complete selected series",()=>{
  const entries=[{datetime:"2026-12-01T10:00:00Z",temperature:0}];
  const r=new BackendReader({states:{"sensor.weathercentral_hourly_forecast":state({schema_version:1,type:"hourly",forecast:entries,selected:{forecast:entries,source_entity:"weather.a",source_label:"A",freshness:"fresh"}})}},{});
  assert.deepEqual(r.get("hourly").forecast,entries);
  assert.equal(r.get("daily"),null);
});
test("renamed entity detection and explicit selection",()=>{
  const h={states:{"sensor.renamed":state(snap)}};
  assert.equal(backendEntity(h,{},"snapshot"),"sensor.renamed");
  assert.equal(backendEntity(h,{backend_snapshot_entity:"sensor.explicit"},"snapshot"),"sensor.explicit");
});

test("provider status diagnostics optional and compatible with older backend",()=>{
  assert.deepEqual(new BackendReader(hass,{}).providerHealth(),[]);
  const updated={...snap,provider_health:{"weather.a":{entity_id:"sensor.renamed_status",state:"stale",age_minutes:120,ttl_minutes:90,last_success_at:"2026-12-10T18:00:00+00:00"}}};
  const r=new BackendReader({states:{"sensor.weathercentral_snapshot":state(updated)}},{});
  assert.deepEqual(r.providerHealth(),[{source:"A",entityId:"sensor.renamed_status",state:"stale",age:120,ttl:90,lastSuccess:"2026-12-10T18:00:00+00:00"}]);
});
test("stale rate does not mask fresh amount",()=>{
  const updated={...snap,readings:{precipitation_rate:{value:1,unit:"mm/h",freshness:"stale"},precipitation:{value:0,unit:"mm",freshness:"fresh"}}};
  const r=new BackendReader({states:{"sensor.weathercentral_snapshot":state(updated)}},{});
  assert.equal(r.resolve("precipitation").sourceUnit,"mm");
  assert.equal(r.resolve("precipitation").value,0);
});
