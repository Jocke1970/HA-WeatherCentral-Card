import test from "node:test";
import assert from "node:assert/strict";
import {frostVisual,frostPrecipitationMetric} from "../src/risk_visual.js";
test("high risk is explicitly red and stronger than the old tint",()=>{
  assert.equal(frostVisual(3).color,"#e53935");
  assert.equal(frostVisual(3).tint,"rgba(229,57,53,0.22)");
  assert.equal(frostVisual(2).color,"#fb8c00");
  assert.equal(frostVisual(4).color,"#8e24aa");
  assert.equal(frostVisual(null,false).color,null);
});
test("distinguish new backend rate from interval amount, preserve older backend semantics",()=>{
  assert.deepEqual(frostPrecipitationMetric({maxRain:8}),{key:"max_rain",value:8,unit:"mm"});
  assert.deepEqual(frostPrecipitationMetric({maxPrecipitationRate:0}),{key:"max_precipitation_rate",value:0,unit:"mm/h"});
  assert.equal(frostPrecipitationMetric({maxRain:8,forecastSourceKind:"provider_hourly_sensors"}).unit,"mm/h");
  assert.equal(frostPrecipitationMetric({}).value,null);
});
