import test from "node:test";
import assert from "node:assert/strict";
import {discoverStations,readTimes,readState,TrafficReader,FIELDS,windBearing,temperatureC,trafficTemperatureVisual,discoverCameras,matchCamera,cameraPicture} from "../src/traffic.js";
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

test("station names match only unique native Trafikverket cameras",()=>{
  const cams=[{entityId:"camera.trafikplats_alta",name:"Trafikplats Älta",fields:{}},{entityId:"camera.farsta",name:"Farsta",fields:{}},{entityId:"camera.vasterhaninge",name:"Västerhaninge",fields:{}}];
  for(const [id,name,camera] of [["a","Älta","camera.trafikplats_alta"],["b","Farsta","camera.farsta"],["c","Västerhaninge","camera.vasterhaninge"]]) assert.equal(matchCamera({id,name},cams).entityId,camera);
  assert.equal(matchCamera({id:"a",name:"Älta"},[...cams,{entityId:"camera.other",name:"Älta"}]),null);
  assert.equal(matchCamera({id:"a",name:"Älta"},cams,{a:"none"}),null);
  assert.equal(matchCamera({id:"a",name:"Älta"},cams,{a:"camera.farsta"}).entityId,"camera.farsta");
});
test("camera sensor metadata stays scoped to device",()=>{
  const entries=[{platform:"trafikverket_camera",device_id:"x",entity_id:"camera.renamed"},{platform:"trafikverket_camera",device_id:"x",entity_id:"sensor.photo_renamed",translation_key:"photo_time"},{platform:"trafikverket_camera",device_id:"y",entity_id:"sensor.other",translation_key:"direction"},{platform:"other",device_id:"x",entity_id:"camera.foreign"}];
  const [c]=discoverCameras(entries,[{id:"x",name:"Trafikplats Älta"}]);
  assert.equal(c.fields.photo_time,"sensor.photo_renamed");assert.equal(c.fields.direction,undefined);
  assert.equal(discoverCameras(entries,[]).length,1);
});
test("camera image uses only its local proxy and respects inactive camera",()=>{
  const c={entityId:"camera.a",fields:{active:"binary_sensor.active",photo_time:"sensor.photo"}};
  const h={states:{"camera.a":{state:"idle",attributes:{entity_picture:"/api/camera_proxy/camera.a?token=example"}},"binary_sensor.active":{state:"on"},"sensor.photo":{state:"2026-12-03T16:00:00Z"}}};
  assert.match(cameraPicture(c,h),/^\/api\/camera_proxy\/camera.a\?/);
  assert.match(cameraPicture(c,h),/wc_photo=/);
  h.states["binary_sensor.active"].state="off";assert.equal(cameraPicture(c,h),null);
  h.states["binary_sensor.active"].state="on";h.states["camera.a"].attributes.entity_picture="https://example.com/image.jpg";assert.equal(cameraPicture(c,h),null);
  h.states["camera.a"].attributes.entity_picture="/api/camera_proxy/camera.b";assert.equal(cameraPicture(c,h),null);
});
