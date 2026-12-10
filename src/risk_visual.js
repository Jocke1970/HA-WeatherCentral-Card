// Severity colors for the compact frost card, consistent with the detail panel.
export function frostVisual(level, known=true) {
  if(!known || !Number.isInteger(level) || level<0 || level>4) return {color:null,tint:"rgba(120,144,156,0.03)"};
  return [
    {color:"#43a047",tint:"rgba(67,160,71,0.05)"},
    {color:"#039be5",tint:"rgba(3,155,229,0.08)"},
    {color:"#fb8c00",tint:"rgba(251,140,0,0.17)"},
    {color:"#e53935",tint:"rgba(229,57,53,0.22)"},
    {color:"#8e24aa",tint:"rgba(142,36,170,0.24)"},
  ][level];
}
export function frostPrecipitationMetric(data) {
  if(Number.isFinite(data?.maxPrecipitationRate)) return {key:"max_precipitation_rate",value:data.maxPrecipitationRate,unit:"mm/h"};
  const rate=["legacy_hourly","provider_hourly_sensors"].includes(data?.forecastSourceKind);
  return {key:rate?"max_precipitation_rate":"max_rain",value:Number.isFinite(data?.maxRain)?data.maxRain:null,unit:rate?"mm/h":"mm"};
}
