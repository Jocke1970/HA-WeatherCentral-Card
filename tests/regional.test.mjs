import test from "node:test";
import assert from "node:assert/strict";
import { installationCountry, detectRegionalModules, regionalModuleOptions } from "../src/regional.js";
import { TrafficReader } from "../src/traffic.js";

const station={platform:"trafikverket_weatherstation",entity_id:"sensor.renamed_road",device_id:"station"};
const camera={platform:"trafikverket_camera",entity_id:"camera.road",device_id:"camera"};
const ha=country=>({config:{country}});
const opts=(country,entities,view)=>regionalModuleOptions(ha(country),detectRegionalModules(entities),view)[0];

test("country is read only from HA config, not locale or time zone",()=>{
  assert.equal(installationCountry(ha("se")),"SE");
  assert.equal(installationCountry(ha(" NO ")),"NO");
  for(const hass of [undefined,{},ha("Sweden"),{locale:{language:"sv"},config:{time_zone:"Europe/Stockholm"}}]) assert.equal(installationCountry(hass),null);
});
test("station availability, not installation country, determines visibility",()=>{
  for(const country of ["SE","NO","DE",undefined]){
    assert.equal(opts(country,[station]).visible,true);
    assert.equal(opts(country,[]).visible,false);
    assert.equal(opts(country,[station]).available,true);
  }
  assert.equal(opts("SE",[]).local,true);
  assert.equal(opts("NO",[station]).local,false);
});
test("cameras alone, disabled and unrelated entities do not expose station view",()=>{
  for(const entities of [[camera],[{...station,disabled_by:"user"}],[{...station,platform:"other"}],[{...station,device_id:null}],[{...station,entity_id:"weather.road"}]]) assert.equal(opts("SE",entities).visible,false);
});
test("existing traffic view remains selectable with no station or unknown registry",()=>{
  assert.equal(opts("DE",[],"traffic_weather").visible,true);
  assert.equal(opts("DE",[],"traffic_weather").available,false);
});
test("reader updates module discovery after registry changes and retains prior evidence on transient error",async()=>{
  let entries=[];
  const h={callWS:async ({type})=>type.includes("entity_registry")?entries:[]};
  const r=new TrafficReader(()=>{});
  await r.refresh(h,0); assert.deepEqual(r.modules,[]);
  entries=[station];await r.refresh(h,60000);assert.deepEqual(r.modules,["se_trafikverket"]);
  await r.refresh({callWS:async()=>{throw Error("temporary")}},120000);assert.deepEqual(r.modules,["se_trafikverket"]);
  entries=[];await r.refresh(h,180000);assert.deepEqual(r.modules,[]);
  r.disconnect();assert.deepEqual(r.modules,[]);
});
