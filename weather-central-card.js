/* HA-WeatherCentral-Card · generated bundle · MIT */
(()=>{var Qe=new Set(["unknown","unavailable","none","null",""]),de=["temperature","apparent_temperature","humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","wind_bearing","pressure","visibility"],V={temperature:{icon:"mdi:thermometer",unit:"\xB0C",decimals:1},apparent_temperature:{icon:"mdi:thermometer-lines",unit:"\xB0C",decimals:1},humidity:{icon:"mdi:water-percent",unit:"%",decimals:0},cloud_coverage:{icon:"mdi:weather-cloudy",unit:"%",decimals:0},dew_point:{icon:"mdi:water-thermometer-outline",unit:"\xB0C",decimals:1},precipitation:{icon:"mdi:weather-rainy",unit:"mm",decimals:1},wind_speed:{icon:"mdi:weather-windy",unit:"m/s",decimals:1},wind_gust:{icon:"mdi:weather-windy-variant",unit:"m/s",decimals:1},wind_bearing:{icon:"mdi:compass-outline",unit:"\xB0",decimals:0},pressure:{icon:"mdi:gauge",unit:"mbar",decimals:0},visibility:{icon:"mdi:eye-outline",unit:"km",decimals:1}},xe={temperature:["temperature"],apparent_temperature:["apparent_temperature"],humidity:["humidity"],cloud_coverage:["cloud_coverage"],dew_point:["dew_point"],precipitation:["precipitation"],wind_speed:["wind_speed"],wind_gust:["wind_gust_speed","wind_gust"],wind_bearing:["wind_bearing"],pressure:["pressure"],visibility:["visibility"]};function ue(s){let e=Number(s);return Number.isFinite(e)?e:null}function C(s){return!!(s&&!Qe.has(String(s.state??"").toLowerCase()))}function Z(s){let e=s?.last_reported||s?.last_updated||s?.last_changed;if(!e)return null;let t=Date.parse(e);return Number.isFinite(t)?t:null}function I(s,e,t){let i=ue(e);if(i===null)return null;let r=String(t||"").trim().toLowerCase();return["temperature","apparent_temperature","dew_point"].includes(s)?["\xB0f","f","fahrenheit"].includes(r)?(i-32)*5/9:i:["wind_speed","wind_gust"].includes(s)?["km/h","kmh","kph"].includes(r)?i/3.6:r==="mph"?i*.44704:["kn","kt","knot","knots"].includes(r)?i*.514444:i:s==="pressure"?r==="pa"?i/100:r==="kpa"?i*10:i:s==="visibility"?r==="m"?i/1e3:["mi","mile","miles"].includes(r)?i*1.609344:i:s==="precipitation"&&["in","inch","inches"].includes(r)?i*25.4:i}function Y(s,e){let t=s?.attributes||{};return["temperature","apparent_temperature","dew_point"].includes(e)?t.temperature_unit||"\xB0C":["wind_speed","wind_gust"].includes(e)?t.wind_speed_unit||"m/s":e==="pressure"?t.pressure_unit||"hPa":e==="visibility"?t.visibility_unit||"km":["humidity","cloud_coverage"].includes(e)?"%":e==="wind_bearing"?"\xB0":e==="precipitation"?t.precipitation_unit||"mm":null}function F(s,e=1){return Number.isFinite(s)?s.toLocaleString("sv-SE",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013"}function pe(s,e="sv"){return Number.isFinite(s)?(e==="sv"?["N","N\xD6","\xD6","S\xD6","S","SV","V","NV"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round((s%360+360)%360/45)%8]:"\u2013"}var ke={subtitle:"V\xE4der\xF6versikt",temperature:"Temperatur",apparent_temperature:"K\xE4nns som",humidity:"Fukt",cloud_coverage:"Moln",dew_point:"Daggpunkt",precipitation:"Nederb\xF6rd",wind_speed:"Vind",wind_gust:"Vindby",wind_bearing:"Riktning",pressure:"Lufttryck",visibility:"Sikt",no_data:"Ingen anv\xE4ndbar data",view_overview:"\xD6versikt",view_temperature:"Temperatur 12 h",view_precipitation:"12h-prognos",view_forecast:"7-dygnsprognos",view_wind:"Vind & luft",view_pressure:"Lufttryck",view_diagnostics:"Diagnostik",next_12_hours:"Kommande 12 timmar",today_plus_6:"Idag + 6 dagar",precipitation_probability:"Nederb\xF6rdsrisk",high:"H\xF6gst",low:"L\xE4gst",editor_weather:"V\xE4derk\xE4lla",editor_view:"Vy",editor_sources:"Visa k\xE4llor",editor_freshness:"Visa freshness",editor_fallbacks:"Anv\xE4nd fallback",editor_advanced:"Avancerade datak\xE4llor",editor_primary:"Prim\xE4r entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Tomma f\xE4lt anv\xE4nder providerprofilen och d\xE4refter weather-entitetens kompatibla attribut.",fresh:"F\xE4rsk",aging:"\xC5ldrande",stale:"F\xF6r gammal",unknown:"Freshness ok\xE4nd","clear-night":"Klart",cloudy:"Mulet",fog:"Dimma",hail:"Hagel",lightning:"\xC5ska","lightning-rainy":"\xC5ska och regn",partlycloudy:"Delvis molnigt",pouring:"Skyfall",rainy:"Regn",snowy:"Sn\xF6","snowy-rainy":"Sn\xF6blandat regn",sunny:"Soligt",windy:"Bl\xE5sigt","windy-variant":"Bl\xE5sigt",data_coverage:"Datat\xE4ckning",missing:"Saknas",view_sky:"Himmel",view_risks:"Risker",view_alerts:"Varningar",view_air_quality:"Luftkvalitet",view_comparison:"J\xE4mf\xF6relse",sun:"Solen",sun_up:"Uppe",sun_down:"Nere",sunset:"Solnedg\xE5ng",sunrise:"Soluppg\xE5ng",moon:"M\xE5nen",moon_phase:"Aktuell m\xE5nfas",aurora:"Norrsken",uv_low:"L\xE5gt",uv_moderate:"M\xE5ttligt",uv_high:"H\xF6gt",uv_very_high:"Mycket h\xF6gt",uv_extreme:"Extremt",aurora_very_low:"Mycket l\xE5g chans",aurora_low:"L\xE5g chans",aurora_possible:"M\xF6jligt",aurora_good:"Bra chans",aurora_very_good:"Mycket bra chans",moon_new:"Nym\xE5ne",moon_waxing_crescent:"Tilltagande sk\xE4ra",moon_first_quarter:"F\xF6rsta kvarteret",moon_waxing_gibbous:"Tilltagande m\xE5ne",moon_full:"Fullm\xE5ne",moon_waning_gibbous:"Avtagande m\xE5ne",moon_last_quarter:"Sista kvarteret",moon_waning_crescent:"Avtagande sk\xE4ra",risk_none:"Ingen risk",risk_low:"L\xE5g risk",risk_elevated:"F\xF6rh\xF6jd risk",risk_high:"H\xF6g risk",frost_ice:"Frost & is",minimum:"Minimum",thunder:"\xC5ska",fire_risk:"Brandrisk",risk_relevant:"Relevant",risk_not_relevant:"Ej relevant",index:"Index",message:"Meddelande",smhi_message:"SMHI-meddelande",no_active_alerts:"Inga aktiva varningar eller meddelanden",warnings:"varningar",messages:"meddelanden",aqi_good:"Bra",aqi_moderate:"M\xE5ttlig",aqi_sensitive:"Oh\xE4lsosam f\xF6r k\xE4nsliga",aqi_unhealthy:"Oh\xE4lsosam",aqi_very_unhealthy:"Mycket oh\xE4lsosam",aqi_hazardous:"Farlig",dominant_pollutant:"Dominerande f\xF6rorening",consensus_temperature:"Consensus temperatur",consensus_wind:"Consensus vind",source:"K\xE4lla",editor_extra_sources:"Extra integrationer",editor_extra_hint:"Autodetekterade v\xE4rden anv\xE4nds om f\xE4ltet \xE4r tomt. V\xE4lj annan entity f\xF6r att ers\xE4tta en k\xE4lla.",editor_sun:"Sol",editor_moon:"M\xE5nfas",editor_uv:"UV-index",editor_aurora:"Norrsken",editor_frost:"Frost/isrisk",editor_fire:"Brandrisk",editor_thunder:"\xC5skrisk",editor_alerts_status:"SMHI varningsstatus",editor_alerts:"SMHI varningsmeddelanden",editor_aqi:"AQI",editor_dominant:"Dominerande f\xF6rorening",editor_ozone:"Ozon",editor_no2:"Kv\xE4vedioxid",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamisk bakgrund",calculated:"Ber\xE4knad",precipitation_hour:"Nederb\xF6rd 1 h",precipitation_now:"Regn nu",updated:"Uppdaterad",editor_overview:"\xD6versikt",editor_overview_hint:"V\xE4lj vilka fyra detaljrutor som ska visas i standardkortet. Daggpunkt kan ber\xE4knas fr\xE5n temperatur och fukt om direkt k\xE4lla saknas.",editor_overview_metric:"Detaljruta",editor_summary_entity:"Sammanfattning (valfri entity)",frost_none_text:"Inga tydliga tecken p\xE5 frost eller halka",frost_low_text:"Lokalt frost- eller halkl\xE4ge m\xF6jligt",frost_elevated_text:"Var uppm\xE4rksam p\xE5 frost och hala ytor",frost_high_text:"F\xF6ruts\xE4ttningar f\xF6r halka eller isbildning",first_signal:"F\xF6rsta signal",frost_reason_ice:"isbildning i prognosen",frost_reason_precip:"nederb\xF6rd n\xE4ra fryspunkten",frost_reason_below_zero:"temperatur under 0 \xB0C",frost_reason_cold_humid:"kallt och fuktigt",frost_reason_dewpoint:"temperatur n\xE4ra daggpunkten",lowest:"L\xE4gst",dew_margin:"Daggmarginal",max_rain:"Max nederb.",ice_forecast:"Isprognos",frost_disclaimer:"Indikativ prognos baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd och is \xB7 ej v\xE4gytetemperatur",fire_low:"L\xE5g",fire_moderate:"M\xE5ttlig",fire_high:"H\xF6g",fire_very_high:"Mycket h\xF6g",fire_extreme:"Extrem",fire_missing_text:"Brandv\xE4derindex saknas",fire_low_text:"Lugnt meteorologiskt brandv\xE4der",fire_moderate_text:"Viss meteorologisk brandrisk",fire_high_text:"Ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_very_high_text:"Mycket ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_extreme_text:"Extrema brandv\xE4derf\xF6rh\xE5llanden",now:"Nu",max_12h:"Max 12 h",peak:"Topp",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorologiskt brandv\xE4der \xB7 tar inte h\xE4nsyn till vegetationens eller markens torrhet",precip_type_snow:"Sn\xF6",precip_type_sleet:"Sn\xF6blandat",precip_type_rain:"Regn",precip_type_drizzle:"Duggregn",precip_type_freezing_rain:"Underkylt regn",precip_type_freezing_drizzle:"Underkylt dugg",precip_type_snow_showers:"Sn\xF6byar",precip_type_rain_showers:"Regnskurar",precip_type_heavy_rain_showers:"Kraftiga skurar",precip_type_sleet_showers:"Sn\xF6bl. skurar",precip_type_heavy_snow_showers:"Kraftiga sn\xF6byar",alerts_popup_title:"SMHI \u2013 aktuella varningar",open_full_alert:"\xD6ppna hela varningen",from:"Fr\xE5n",to:"Till",until_further_notice:"Tills vidare",risk_very_high:"Mycket h\xF6g risk",editor_road_temperature:"V\xE4gtemperatur (valfri)",frost_very_high_text:"Underkyld nederb\xF6rd eller mycket stor risk f\xF6r snabb isbildning",frost_reason_freezing_rain:"SMHI prognostiserar underkylt regn",frost_reason_freezing_drizzle:"SMHI prognostiserar underkylt duggregn",frost_reason_road_surface:"flytande nederb\xF6rd mot kall v\xE4gyta",frost_reason_rain_after_freeze:"regn efter flera timmar med minusgrader",road_temperature:"V\xE4gtemp",frost_disclaimer_with_road:"Indikativ isrisk baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd, nederb\xF6rdstyp och aktuell v\xE4gtemperatur",view_traffic_weather:"Trafikv\xE4der",traffic_road_temp:"V\xE4gtemperatur",traffic_precipitation_rate:"Nederb\xF6rdsintensitet",traffic_precipitation_type:"Nederb\xF6rdstyp",traffic_wind_max:"Maxvind",traffic_ice_depth:"Isdjup",traffic_snow_depth:"Sn\xF6djup",traffic_water_depth:"Vattendjup",traffic_water_equivalent:"Vattenekvivalent",traffic_wind_height:"Vindm\xE4tarh\xF6jd",traffic_measured:"M\xE4ttid",traffic_modified:"Senast \xE4ndrad",traffic_ha_updated:"HA uppdaterad",traffic_loading:"L\xE4ser v\xE4derstationer\u2026",traffic_registry_error:"Kunde inte l\xE4sa HA:s enhetsregister.",traffic_no_stations:"Inga aktiverade Trafikverket-v\xE4derstationer hittades.",traffic_editor_hint:"Alla aktiverade Trafikverket-v\xE4derstationer uppt\xE4cks automatiskt. Ingen v\xE4derk\xE4lla beh\xF6ver anges.",traffic_precip_no:"Ingen",traffic_precip_rain:"Regn",traffic_precip_freezing_rain:"Underkylt regn",traffic_precip_snow:"Sn\xF6",traffic_precip_sleet:"Sn\xF6blandat regn",traffic_precip_yes:"Nederb\xF6rd",traffic_air_temp:"Lufttemperatur",traffic_wind_from:"Riktning vinden kommer fr\xE5n",traffic_near_freezing:"N\xE4ra fryspunkten",traffic_camera_show:"Visa kamerabild",traffic_camera_hide:"D\xF6lj kamerabild",traffic_camera_unavailable:"Kamerabild saknas",traffic_photo_time:"Fotograferad",traffic_camera_direction:"Kamerariktning",traffic_camera_auto:"Automatiskt",traffic_camera_none:"Ingen kamera",traffic_camera_settings:"Kameror (valfritt)",traffic_regional_hint:"Valfritt: l\xE4gg till en Trafikverket-v\xE4derstation i Home Assistant f\xF6r att f\xE5 tillg\xE5ng till Trafikv\xE4der."};var $e={subtitle:"Weather overview",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",cloud_coverage:"Clouds",dew_point:"Dew point",precipitation:"Precipitation",wind_speed:"Wind",wind_gust:"Wind gust",wind_bearing:"Direction",pressure:"Pressure",visibility:"Visibility",no_data:"No usable data",view_overview:"Overview",view_temperature:"Temperature 12 h",view_precipitation:"12-hour forecast",view_forecast:"7-day forecast",view_wind:"Wind & air",view_pressure:"Pressure",view_diagnostics:"Diagnostics",next_12_hours:"Next 12 hours",today_plus_6:"Today + 6 days",precipitation_probability:"Precipitation chance",high:"High",low:"Low",editor_weather:"Weather source",editor_view:"View",editor_sources:"Show sources",editor_freshness:"Show freshness",editor_fallbacks:"Use fallbacks",editor_advanced:"Advanced data sources",editor_primary:"Primary entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Empty fields use the provider profile and then compatible weather-entity attributes.",fresh:"Fresh",aging:"Aging",stale:"Stale",unknown:"Freshness unknown","clear-night":"Clear",cloudy:"Cloudy",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning and rain",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy",data_coverage:"Data coverage",missing:"Missing",view_sky:"Sky",view_risks:"Risks",view_alerts:"Alerts",view_air_quality:"Air quality",view_comparison:"Comparison",sun:"Sun",sun_up:"Up",sun_down:"Down",sunset:"Sunset",sunrise:"Sunrise",moon:"Moon",moon_phase:"Current moon phase",aurora:"Aurora",uv_low:"Low",uv_moderate:"Moderate",uv_high:"High",uv_very_high:"Very high",uv_extreme:"Extreme",aurora_very_low:"Very low chance",aurora_low:"Low chance",aurora_possible:"Possible",aurora_good:"Good chance",aurora_very_good:"Very good chance",moon_new:"New moon",moon_waxing_crescent:"Waxing crescent",moon_first_quarter:"First quarter",moon_waxing_gibbous:"Waxing gibbous",moon_full:"Full moon",moon_waning_gibbous:"Waning gibbous",moon_last_quarter:"Last quarter",moon_waning_crescent:"Waning crescent",risk_none:"No risk",risk_low:"Low risk",risk_elevated:"Elevated risk",risk_high:"High risk",frost_ice:"Frost & ice",minimum:"Minimum",thunder:"Thunder",fire_risk:"Fire risk",risk_relevant:"Relevant",risk_not_relevant:"Not relevant",index:"Index",message:"Message",smhi_message:"SMHI message",no_active_alerts:"No active warnings or messages",warnings:"warnings",messages:"messages",aqi_good:"Good",aqi_moderate:"Moderate",aqi_sensitive:"Unhealthy for sensitive groups",aqi_unhealthy:"Unhealthy",aqi_very_unhealthy:"Very unhealthy",aqi_hazardous:"Hazardous",dominant_pollutant:"Dominant pollutant",consensus_temperature:"Consensus temperature",consensus_wind:"Consensus wind",source:"Source",editor_extra_sources:"Extra integrations",editor_extra_hint:"Auto-detected values are used when a field is empty. Select another entity to override a source.",editor_sun:"Sun",editor_moon:"Moon phase",editor_uv:"UV index",editor_aurora:"Aurora",editor_frost:"Frost/ice risk",editor_fire:"Fire risk",editor_thunder:"Thunder risk",editor_alerts_status:"SMHI alert status",editor_alerts:"SMHI alert messages",editor_aqi:"AQI",editor_dominant:"Dominant pollutant",editor_ozone:"Ozone",editor_no2:"Nitrogen dioxide",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamic background",calculated:"Calculated",precipitation_hour:"Precipitation 1 h",precipitation_now:"Rain now",updated:"Updated",editor_overview:"Overview",editor_overview_hint:"Choose the four detail tiles shown in the standard card. Dew point can be calculated from temperature and humidity when no direct source exists.",editor_overview_metric:"Detail tile",editor_summary_entity:"Summary (optional entity)",frost_none_text:"No clear signs of frost or slippery conditions",frost_low_text:"Local frost or slippery conditions possible",frost_elevated_text:"Be alert for frost and slippery surfaces",frost_high_text:"Conditions support ice or slippery surfaces",first_signal:"First signal",frost_reason_ice:"ice accumulation in forecast",frost_reason_precip:"precipitation near freezing",frost_reason_below_zero:"temperature below 0 \xB0C",frost_reason_cold_humid:"cold and humid",frost_reason_dewpoint:"temperature close to dew point",lowest:"Lowest",dew_margin:"Dew margin",max_rain:"Max precip.",ice_forecast:"Ice forecast",frost_disclaimer:"Indicative forecast based on air temperature, dew point, precipitation and ice \xB7 not road-surface temperature",fire_low:"Low",fire_moderate:"Moderate",fire_high:"High",fire_very_high:"Very high",fire_extreme:"Extreme",fire_missing_text:"Fire weather index unavailable",fire_low_text:"Calm meteorological fire weather",fire_moderate_text:"Some meteorological fire risk",fire_high_text:"Unfavourable fire weather conditions",fire_very_high_text:"Very unfavourable fire weather conditions",fire_extreme_text:"Extreme fire weather conditions",now:"Now",max_12h:"Max 12 h",peak:"Peak",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorological fire weather \xB7 does not include vegetation or soil dryness",precip_type_snow:"Snow",precip_type_sleet:"Sleet",precip_type_rain:"Rain",precip_type_drizzle:"Drizzle",precip_type_freezing_rain:"Freezing rain",precip_type_freezing_drizzle:"Freezing drizzle",precip_type_snow_showers:"Snow showers",precip_type_rain_showers:"Rain showers",precip_type_heavy_rain_showers:"Heavy showers",precip_type_sleet_showers:"Sleet showers",precip_type_heavy_snow_showers:"Heavy snow showers",alerts_popup_title:"SMHI \u2013 current warnings",open_full_alert:"Open full warning",from:"From",to:"To",until_further_notice:"Until further notice",risk_very_high:"Very high risk",editor_road_temperature:"Road temperature (optional)",frost_very_high_text:"Freezing precipitation or very high risk of rapid ice formation",frost_reason_freezing_rain:"SMHI forecasts freezing rain",frost_reason_freezing_drizzle:"SMHI forecasts freezing drizzle",frost_reason_road_surface:"liquid precipitation on a cold road surface",frost_reason_rain_after_freeze:"rain after several hours below freezing",road_temperature:"Road temp",frost_disclaimer_with_road:"Indicative ice risk based on air temperature, dew point, precipitation, precipitation type and current road temperature",view_traffic_weather:"Road weather",traffic_road_temp:"Road temperature",traffic_precipitation_rate:"Precipitation rate",traffic_precipitation_type:"Precipitation type",traffic_wind_max:"Maximum wind",traffic_ice_depth:"Road ice depth",traffic_snow_depth:"Road snow depth",traffic_water_depth:"Road water depth",traffic_water_equivalent:"Road water equivalent",traffic_wind_height:"Wind measurement height",traffic_measured:"Measurement time",traffic_modified:"Last modified",traffic_ha_updated:"HA updated",traffic_loading:"Discovering weather stations\u2026",traffic_registry_error:"Could not read the HA entity registry.",traffic_no_stations:"No enabled Trafikverket weather stations found.",traffic_editor_hint:"All enabled Trafikverket weather stations are discovered automatically. No weather source is required.",traffic_precip_no:"None",traffic_precip_rain:"Rain",traffic_precip_freezing_rain:"Freezing rain",traffic_precip_snow:"Snow",traffic_precip_sleet:"Sleet",traffic_precip_yes:"Precipitation",traffic_air_temp:"Air temperature",traffic_wind_from:"Direction the wind comes from",traffic_near_freezing:"Near freezing",traffic_camera_show:"Show camera image",traffic_camera_hide:"Hide camera image",traffic_camera_unavailable:"Camera image unavailable",traffic_photo_time:"Photo taken",traffic_camera_direction:"Camera direction",traffic_camera_auto:"Automatic",traffic_camera_none:"No camera",traffic_camera_settings:"Cameras (optional)",traffic_regional_hint:"Optional: add a Trafikverket Weather Station in Home Assistant to enable the Road weather view."};var Se={sv:ke,en:$e};function U(s){return String(s?.language||s?.locale?.language||"en").toLowerCase().startsWith("sv")?"sv":"en"}function a(s,e){return Se[s]?.[e]||Se.en[e]||e}var Me=[{id:"smhi_local",label:"SMHI Local",matchWeather:s=>s==="weather.smhi_local"||String(s||"").includes("smhi_local"),entities:{temperature:"sensor.smhi_local_temperatur",apparent_temperature:"sensor.smhi_local_kanns_som",humidity:"sensor.smhi_local_luftfuktighet",cloud_coverage:"sensor.smhi_local_molnmangd",wind_speed:"sensor.smhi_local_vindhastighet",wind_gust:"sensor.smhi_local_vindby",pressure:"sensor.smhi_local_lufttryck",visibility:"sensor.smhi_local_sikt"},forecastFreshnessEntity:"sensor.smhi_local_prognos_skapad",freshness:{greenMinutes:20,yellowMinutes:90},forecastFreshness:{greenMinutes:180,yellowMinutes:360}},{id:"smhi_core",label:"SMHI Core",matchWeather:s=>s==="weather.smhi"||/weather\.smhi($|_)/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"pirateweather",label:"Pirate Weather",matchWeather:s=>s==="weather.pirateweather"||String(s||"").includes("pirateweather"),entities:{apparent_temperature:"sensor.pirateweather_apparent_temperature",humidity:"sensor.pirateweather_humidity",cloud_coverage:"sensor.pirateweather_cloud_coverage",dew_point:"sensor.pirateweather_dew_point",precipitation:"sensor.pirateweather_precip_intensity",wind_gust:"sensor.pirateweather_wind_gust",wind_bearing:"sensor.pirateweather_wind_bearing",pressure:"sensor.pirateweather_pressure",visibility:"sensor.pirateweather_visibility"},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"met",label:"MET Norway",matchWeather:s=>/forecast_home|met_no|met\.no|met_norway/i.test(String(s||"")),entities:{},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"open_meteo",label:"Open-Meteo",matchWeather:s=>/open.?meteo|weather\.garaget/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"owm",label:"OpenWeatherMap",matchWeather:s=>/openweathermap|owm/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}}];function ee(s){return Me.find(e=>e.matchWeather(s))||null}function K(s,e){if(!s)return{id:"unknown",label:"Unknown",entities:{}};if(/vaderkonsensus|weather_consensus|weather.*consensus/i.test(s))return{id:"consensus",label:"Weather Consensus",entities:{}};for(let i of Me)if(i.matchWeather(s)||Object.values(i.entities||{}).includes(s))return i;return{id:"custom",label:e?.states?.[s]?.attributes?.friendly_name||s,entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}function Ye(s,e){let t=s?.states?.[e];if(!C(t))return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:Z(t)}function et(s,e,t,i=!1){let r=i?t?.forecastFreshness||{greenMinutes:180,yellowMinutes:360}:t?.freshness||{greenMinutes:45,yellowMinutes:120},n=null;if(i&&t?.forecastFreshnessEntity&&(n=Ye(s,t.forecastFreshnessEntity)),!n&&e&&(n=Z(s?.states?.[e])),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let o=Math.max(0,(Date.now()-n)/6e4);return o<=r.greenMinutes?{status:"fresh",ageMinutes:o,timestamp:n}:o<=r.yellowMinutes?{status:"aging",ageMinutes:o,timestamp:n}:{status:"stale",ageMinutes:o,timestamp:n}}function tt(s,e,t){let i=s?.states?.[e];if(!C(i))return null;for(let r of xe[t]||[]){let n=i.attributes?.[r];if(n==null)continue;let o=I(t,n,Y(i,t));if(o!==null)return{value:o,entityId:e,weatherAttribute:r,sourceUnit:Y(i,t)}}return null}function it(s,e,t){if(!e)return null;if(e.startsWith("weather."))return tt(s,e,t);let i=s?.states?.[e];if(!C(i))return null;let r=I(t,i.state,i.attributes?.unit_of_measurement);return r===null?null:{value:r,entityId:e,sourceUnit:i.attributes?.unit_of_measurement||null}}var re=class{constructor(e,t){this.hass=e,this.config=t||{},this.selectedSources=new Map,this.freshSince=new Map}update(e,t){this.hass=e,this.config=t||{}}baseProvider(){return ee(this.config.weather_entity)||{id:"generic",label:this.hass?.states?.[this.config.weather_entity]?.attributes?.friendly_name||"Weather",entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}parameterConfig(e){let t=this.config.parameters?.[e]||{};return{primary:t.primary||null,fallbacks:Array.isArray(t.fallbacks)?t.fallbacks.filter(Boolean):[]}}candidates(e){let t=this.baseProvider(),i=this.parameterConfig(e),r=[],n=(o,c,d=!1)=>{o&&(r.some(p=>p.entityId===o)||r.push({entityId:o,role:c,useForecastClock:d}))};if(i.primary&&(n(i.primary,"manual-primary"),this.config.use_fallbacks!==!1))for(let o of i.fallbacks)n(o,"manual-fallback");if(n(t.entities?.[e],"provider",t.id==="smhi_local"),n(this.config.weather_entity,"base-weather",t.id==="smhi_local"),this.config.use_fallbacks!==!1){if(!i.primary)for(let o of i.fallbacks)n(o,"manual-fallback");n(this.config.fallback_weather_1,"fallback-weather"),n(this.config.fallback_weather_2,"fallback-weather")}return r}resolveCandidate(e,t,i){let r=it(this.hass,t.entityId,e);if(!r)return null;let n=K(t.entityId,this.hass);n.id==="custom"&&t.entityId===this.config.weather_entity&&(n=this.baseProvider());let o=et(this.hass,t.entityId,n,t.useForecastClock&&n.id==="smhi_local");return{param:e,value:r.value,entityId:t.entityId,source:n.label,sourceId:n.id,role:t.role,fallbackLevel:i,freshness:o,sourceUnit:r.sourceUnit||null,stale:o.status==="stale"}}trackFresh(e,t){if(!t)return;let i=`${e}:${t.entityId}`;t.freshness.status==="fresh"?this.freshSince.has(i)||this.freshSince.set(i,Date.now()):this.freshSince.delete(i)}resolve(e){let t=this.candidates(e).map((c,d)=>this.resolveCandidate(e,c,d)).filter(Boolean);for(let c of t)this.trackFresh(e,c);if(!t.length)return null;let r=t.filter(c=>!c.stale)[0]||t[0],n=this.selectedSources.get(e),o=t.find(c=>c.entityId===n);if(o&&!o.stale&&r.entityId!==o.entityId&&r.fallbackLevel<o.fallbackLevel){let c=`${e}:${r.entityId}`,d=this.freshSince.get(c)||Date.now(),p=Math.max(0,Number(this.config.recovery_grace_seconds??120))*1e3;Date.now()-d<p&&(r=o)}return this.selectedSources.set(e,r.entityId),r}};function rt(s,e){let t=s?.states?.[e];if(!t)return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:Z(t)}function st(s,e,t,i){let r=t?.forecastFreshness||{greenMinutes:90,yellowMinutes:240},n=null;if(t?.forecastFreshnessEntity&&(n=rt(s,t.forecastFreshnessEntity)),n||(n=i||null),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let o=Math.max(0,(Date.now()-n)/6e4);return o<=r.greenMinutes?{status:"fresh",ageMinutes:o,timestamp:n}:o<=r.yellowMinutes?{status:"aging",ageMinutes:o,timestamp:n}:{status:"stale",ageMinutes:o,timestamp:n}}function nt(s,e,t){if(!t||!t.datetime)return null;let r=s?.states?.[e]?.attributes||{},n=r.temperature_unit||"\xB0C",o=r.wind_speed_unit||"m/s",c=r.pressure_unit||"hPa",d=r.precipitation_unit||"mm",p=$=>{let g=ue(t[$]);return g===null?null:g},u=t.temperature==null?null:I("temperature",t.temperature,n),f=t.templow==null?null:I("temperature",t.templow,n),m=t.apparent_temperature==null?null:I("apparent_temperature",t.apparent_temperature,n),h=t.dew_point==null?null:I("dew_point",t.dew_point,n),_=t.precipitation==null?null:I("precipitation",t.precipitation,d),v=t.pressure==null?null:I("pressure",t.pressure,c),y=t.wind_speed==null?null:I("wind_speed",t.wind_speed,o),k=t.wind_gust_speed==null?null:I("wind_gust",t.wind_gust_speed,o);return{datetime:t.datetime,condition:t.condition||null,is_daytime:typeof t.is_daytime=="boolean"?t.is_daytime:null,temperature:u,templow:f,apparent_temperature:m,dew_point:h,precipitation:_,precipitation_probability:p("precipitation_probability"),precipitation_category:p("precipitation_category"),precipitation_frozen_part:p("precipitation_frozen_part"),probability_of_frozen_precipitation:p("probability_of_frozen_precipitation"),humidity:p("humidity"),cloud_coverage:p("cloud_coverage"),pressure:v,wind_bearing:t.wind_bearing??null,wind_speed:y,wind_gust_speed:k}}function ot(s){let e=s.filter(i=>Array.isArray(i?.forecast)&&i.forecast.length>0);return e.length?e.find(i=>i.freshness?.status!=="stale")||e[0]:null}var te=class{constructor(e){this.onChange=e,this.hass=null,this.config={},this.connection=null,this.subscriptions=new Map,this.series=new Map}update(e,t){this.connection&&e?.connection&&this.connection!==e.connection&&this.disconnect(),this.hass=e,this.config=t||{},this.connection=e?.connection||null}entities(){let e=[],t=i=>{i&&i.startsWith("weather.")&&!e.includes(i)&&e.push(i)};return t(this.config.weather_entity),this.config.use_fallbacks!==!1&&(t(this.config.fallback_weather_1),t(this.config.fallback_weather_2)),e}ensure(e){this._ensure(e).catch(t=>{console.warn("Weather Central forecast subscription failed",e,t)})}async _ensure(e){if(!this.connection)return;let t=new Set(this.entities().map(i=>`${i}|${e}`));for(let[i,r]of this.subscriptions)if(i.endsWith(`|${e}`)&&!t.has(i)){this.subscriptions.delete(i);try{(await r.unsubscribePromise)?.()}catch{}}for(let i of this.entities()){let r=`${i}|${e}`;if(this.subscriptions.has(r))continue;let n=this.connection.subscribeMessage(o=>{let c=Array.isArray(o?.forecast)?o.forecast.map(d=>nt(this.hass,i,d)).filter(Boolean):[];this.series.set(r,{entityId:i,type:e,forecast:c,receivedAt:Date.now()}),this.onChange?.()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:i});this.subscriptions.set(r,{entityId:i,type:e,unsubscribePromise:n})}}get(e){let t=this.entities().map((i,r)=>{let n=`${i}|${e}`,o=this.series.get(n);if(!o)return null;let c=K(i,this.hass);return{...o,source:c.label,sourceId:c.id,fallbackLevel:r,freshness:st(this.hass,i,c,o.receivedAt)}}).filter(Boolean);return ot(t)}disconnect(){let e=[...this.subscriptions.values()];this.subscriptions.clear(),this.series.clear();for(let t of e)Promise.resolve(t.unsubscribePromise).then(i=>i?.()).catch(()=>{})}};var ze=s=>s&&!["unknown","unavailable"].includes(s.state),Fe=s=>ze(s)&&s.attributes?.schema_version===1?s.attributes:null,at=s=>["fresh","aging","stale","unknown"].includes(s)?s:"unknown",B=(s,e=null,t=null)=>({status:at(s),ageMinutes:e,timestamp:t?Date.parse(t):null}),se={snapshot:s=>Array.isArray(s?.source_order)&&s?.readings,hourly:s=>s?.type==="hourly"&&Array.isArray(s?.forecast),daily:s=>s?.type==="daily"&&Array.isArray(s?.forecast),frost:s=>s?.method==="heuristic_v1"&&Array.isArray(s?.timeline)},fe={snapshot:"sensor.weathercentral_snapshot",hourly:"sensor.weathercentral_hourly_forecast",daily:"sensor.weathercentral_daily_forecast",frost:"sensor.weathercentral_frost_risk"},G=s=>s?.data_mode==="backend";function _e(s,e,t){let i=s?.states||{},r=e?.["backend_"+t+"_entity"];if(r)return r;if(i[fe[t]])return fe[t];let n=Object.keys(i).filter(o=>o.startsWith("sensor.")&&se[t](i[o]?.attributes)&&(t==="frost"||i[o]?.attributes?.schema_version===1));return n.length===1?n[0]:fe[t]}var ne=class{constructor(e,t){this.update(e,t)}update(e,t){this.hass=e,this.config=t}entity(e){return _e(this.hass,this.config,e)}state(e){return this.hass?.states?.[this.entity(e)]}snapshot(){let e=Fe(this.state("snapshot"));return se.snapshot(e)?e:null}baseProvider(){let e=this.snapshot(),t=e?.source_order?.[0],i=e?.providers?.[t];return{id:i?.id||"backend",label:i?.label||t||"WeatherCentral"}}resolve(e){let t=this.snapshot()?.readings,i=e==="precipitation"?t?.precipitation_rate||t?.precipitation:t?.[e];return Number.isFinite(i?.value)?{param:e,value:i.value,entityId:i.source_entity,source:["weather","provider","derived"].includes(i.role)&&i.provider_id&&Object.values(this.snapshot()?.providers||{}).find(r=>r.id===i.provider_id)?.label||i.source_label||i.source_entity||"WeatherCentral",sourceId:i.provider_id||"backend",role:i.role,fallbackLevel:i.fallback_level??0,freshness:B(i.freshness,i.age_minutes,i.updated),sourceUnit:i.unit,stale:i.freshness==="stale",derived:i.derived===!0}:null}conditionState(){let e=this.snapshot()?.condition;return e?.value?{state:e.value,last_updated:e.updated,entityId:e.source_entity}:null}get(e){let t=Fe(this.state(e)),i=se[e](t)?t.selected:null;return!i||!Array.isArray(i.forecast)||!i.forecast.length?null:{entityId:i.source_entity,type:e,forecast:i.forecast,source:i.source_label||i.source_entity,sourceId:i.provider_id,fallbackLevel:i.fallback_level??0,freshness:B(i.freshness,i.age_minutes,i.timestamp),summaryFacts:t.summary_facts||null}}ensure(){}disconnect(){}frost(){let e=this.entity("frost"),t=this.state("frost"),i=t?.attributes;return!ze(t)||!se.frost(i)||i.available!==!0||!Number.isInteger(i.level)||i.level<0||i.level>4?{entityId:e,available:!1,active:!1,level:null,timeline:[],freshness:B("unknown")}:{...i,entityId:e,active:i.level>0,source:i.forecastSource||"WeatherCentral",freshness:B(i.forecast_freshness,null,i.forecast_timestamp),roadTempSource:i.roadTempEntity?this.hass?.states?.[i.roadTempEntity]?.attributes?.friendly_name||i.roadTempEntity:"",roadTempFreshness:B(i.road_freshness),iceUnit:"mm"}}comparison(){let e=this.snapshot(),t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=(e?.source_order||[]).map(n=>{let o=e.providers?.[n],c=e.per_source?.[n]||{},d=Object.values(c).map(u=>u.freshness),p=["stale","unknown","aging","fresh"].find(u=>d.includes(u))||"unknown";return{entityId:n,source:o?.label||n,sourceId:o?.id,modelFamily:o?.model_family,freshness:B(p),values:Object.fromEntries(t.map(u=>[u,Number.isFinite(c[u]?.value)?c[u].value:null]))}}),r=n=>{let o=e?.consensus?.enabled?e.consensus.readings?.[n]:null;return Number.isFinite(o?.value)?{value:o.value,freshness:B(o.freshness),entityId:this.entity("snapshot")}:null};return{providers:i,consensus:{temperature:r("temperature"),wind:r("wind_speed")}}}};var Ne=Object.freeze([Object.freeze({id:"se_trafikverket",country:"SE",view:"traffic_weather",labelKey:"view_traffic_weather",requiredPlatform:"trafikverket_weatherstation",entityDomain:"sensor",optionalPlatforms:Object.freeze(["trafikverket_camera"]),setupHintKey:"traffic_regional_hint"})]);function ct(s){let e=s?.config?.country;return typeof e=="string"&&/^[a-z]{2}$/i.test(e.trim())?e.trim().toUpperCase():null}function Ie(s){let e=Array.isArray(s)?s:[];return Ne.filter(t=>e.some(i=>i.platform===t.requiredPlatform&&!i.disabled_by&&i.entity_id?.startsWith(t.entityDomain+".")&&(i.device_id||i.config_entry_id))).map(t=>t.id)}function Te(s,e=[],t=null){let i=ct(s);return Ne.map(r=>{let n=e.includes(r.id),o=i===r.country;return{...r,available:n,local:o,visible:n||t===r.view}}).sort((r,n)=>Number(n.local)-Number(r.local)||r.id.localeCompare(n.id))}var lt="trafikverket_weatherstation",dt="trafikverket_camera",me=[["road_temp","traffic_road_temp","mdi:road-variant"],["air_temp","traffic_air_temp","mdi:thermometer"],["dew_point","dew_point","mdi:water-thermometer-outline"],["precipitation_amount","traffic_precipitation_rate","mdi:weather-rainy"],["precipitation","traffic_precipitation_type","mdi:weather-pouring"],["humidity","humidity","mdi:water-percent"],["wind_speed","wind_speed","mdi:weather-windy"],["wind_speed_max","traffic_wind_max","mdi:weather-windy-variant"],["wind_direction","wind_bearing","mdi:compass-outline"],["visible_distance","visibility","mdi:eye-outline"],["road_ice_depth","traffic_ice_depth","mdi:snowflake-alert"],["road_snow_depth","traffic_snow_depth","mdi:snowflake"],["road_water_depth","traffic_water_depth","mdi:water"],["road_water_equivalent_depth","traffic_water_equivalent","mdi:water-outline"],["wind_height","traffic_wind_height","mdi:arrow-expand-vertical"]],Ee=new Set([...me.map(([s])=>s),"measure_time","modified_time"]),ut={air_temperature:"air_temp",road_temperature:"road_temp"};function pt(s,e){let t=new Map(e.map(r=>[r.id,r.name_by_user||r.name])),i=new Map;for(let r of s){if(r.platform!==lt||r.disabled_by||!r.entity_id?.startsWith("sensor."))continue;let n=r.device_id||r.config_entry_id;if(!n)continue;let o=r.config_entry_id?r.config_entry_id+"_":null,c=o&&r.unique_id?.startsWith(o)?r.unique_id.slice(o.length):null,d=Ee.has(c)?c:ut[r.translation_key]||r.translation_key,p=i.get(n)||{id:n,name:t.get(n)||n,fields:{}},u=Ee.has(d)?d:"extra:"+r.entity_id;p.fields[u]=r.entity_id,i.set(n,p)}return[...i.values()].sort((r,n)=>r.name.localeCompare(n.name)||r.id.localeCompare(n.id))}function P(s,e){let t=s?.states?.[e];return t&&t.state!=null&&!["","unknown","unavailable"].includes(String(t.state).toLowerCase())?t:null}function Ce(s,e,t=Date.now()){let i=f=>{let m=Date.parse(P(e,s.fields[f])?.state);return Number.isFinite(m)?m:null},r=i("measure_time"),n=i("modified_time"),o=["road_temp","air_temp"].map(f=>Date.parse(P(e,s.fields[f])?.last_updated)).filter(Number.isFinite),c=o.length?Math.min(...o):null,d=r!==null?"measurement":n!==null?"modified":c!==null?"ha_update":null,p=r??n??c,u=p===null||p>t+3e5?null:Math.max(0,(t-p)/6e4);return{measured:r,modified:n,updated:c,basis:d,status:u===null?"unknown":u<=20?"fresh":u<=60?"aging":"stale"}}var J=class{constructor(e){this.onChange=e,this.stations=[],this.cameras=[],this.modules=[],this.status="idle",this.lastAttempt=-1/0,this.pending=null,this.generation=0}refresh(e,t=Date.now()){if(!e||this.pending||t-this.lastAttempt<6e4)return;this.lastAttempt=t,this.status==="idle"&&(this.status="loading");let i=this.generation;return this.pending=Promise.resolve().then(()=>Promise.all([e.callWS({type:"config/entity_registry/list"}),e.callWS({type:"config/device_registry/list"})])).then(([r,n])=>{if(i===this.generation){if(!Array.isArray(r)||!Array.isArray(n))throw Error("Invalid registry");this.stations=pt(r,n),this.cameras=mt(r,n),this.modules=Ie(r),this.status="ready"}}).catch(()=>{i===this.generation&&(this.status="error")}).finally(()=>{i===this.generation&&(this.pending=null,this.onChange())}),this.pending}disconnect(){this.generation++,this.pending=null,this.lastAttempt=-1/0,this.status="idle",this.stations=[],this.cameras=[],this.modules=[]}};function he(s,e){return Number.isFinite(s)&&e==="\xB0"&&s>=0&&s<=360?s%360:null}function ft(s,e){return Number.isFinite(s)?e==="\xB0C"?s:e==="\xB0F"?(s-32)*5/9:null:null}function De(s,e,t=!1){let i=ft(s,e);return i===null?null:t&&i>=0&&i<=.5?{color:"#f9a825",tint:"rgba(255,193,7,0.23)",warning:!0}:i<=0?{color:"#2979ff",tint:"rgba(41,121,255,0.22)"}:i<=5?{color:"#039be5",tint:"rgba(3,169,244,0.15)"}:i<=15?{color:"#00838f",tint:"rgba(0,188,212,0.12)"}:i<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:i<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.15)"}:{color:"#e53935",tint:"rgba(244,67,54,0.16)"}}var _t=new Set(["photo_time","direction","status","active","camera_type","modified"]);function mt(s,e){let t=new Map(e.map(r=>[r.id,r.name_by_user||r.name])),i=s.filter(r=>r.platform===dt&&!r.disabled_by);return i.filter(r=>r.entity_id?.startsWith("camera.")).map(r=>{let n=r.device_id||r.config_entry_id,o={};for(let c of i){if(!n||(c.device_id||c.config_entry_id)!==n||!/^(sensor|binary_sensor)\./.test(c.entity_id||""))continue;let d=c.config_entry_id?c.config_entry_id+"_":"",p=c.translation_key||(d&&c.unique_id?.startsWith(d)?c.unique_id.slice(d.length):null);_t.has(p)&&(o[p]=c.entity_id)}return{entityId:r.entity_id,name:t.get(n)||r.name||r.original_name||r.entity_id.slice(7),fields:o}})}function Ae(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[_-]+/g," ").trim().replace(/^(trafikplats|vaderstation)\s+/,"").replace(/\s+/g," ")}function Le(s,e,t={}){if(Object.prototype.hasOwnProperty.call(t||{},s.id)){let n=t[s.id];return e.find(o=>o.entityId===n)||null}let i=Ae(s.name),r=e.filter(n=>i&&Ae(n.name)===i);return r.length===1?r[0]:null}function Re(s,e){let t=P(e,s?.entityId);if(!t||P(e,s.fields.active)?.state==="off")return null;let i=t.attributes?.entity_picture;if(typeof i!="string"||!i.startsWith("/api/camera_proxy/"))return null;try{let r=new URL(i,"http://ha.invalid");if(r.origin!=="http://ha.invalid"||r.pathname!=="/api/camera_proxy/"+s.entityId)return null;let n=P(e,s.fields.photo_time)?.state;return n&&Number.isFinite(Date.parse(n))&&r.searchParams.set("wc_photo",n),r.pathname+r.search}catch{return null}}var ve={sun_entity:"sun.sun",moon_entity:"sensor.moon_phase",uv_entity:"sensor.openuv_aktuellt_uv_index",aurora_entity:"sensor.aurora_59_18",frost_risk_entity:"binary_sensor.frost_halka_relevant",fire_risk_entity:"binary_sensor.brandrisk_relevant",thunder_risk_entity:"sensor.smhi_local_askrisk_nu",road_temperature_entity:null,alerts_status_entity:"binary_sensor.smhi_alerts_active_stockholms_lan",alerts_entity:"sensor.smhi_alerts_stockholms_lan",aqi_entity:"sensor.stockholm_sodermalm_sweden_luftkvalitetsindex",dominant_pollutant_entity:"sensor.stockholm_sodermalm_sweden_dominerande_fororening",ozone_entity:"sensor.stockholm_sodermalm_sweden_ozon",no2_entity:"sensor.stockholm_sodermalm_sweden_kvavedioxid",pm25_entity:"sensor.stockholm_sodermalm_sweden_pm25",pm10_entity:"sensor.stockholm_sodermalm_sweden_pm10"},ht={sun_entity:"Home Assistant Sun",moon_entity:"Home Assistant Moon",uv_entity:"OpenUV",aurora_entity:"Aurora",frost_risk_entity:"Weather Central",fire_risk_entity:"Brandrisk",thunder_risk_entity:"SMHI Local",alerts_status_entity:"SMHI",alerts_entity:"SMHI",aqi_entity:"Luftkvalitet",dominant_pollutant_entity:"Luftkvalitet",ozone_entity:"Luftkvalitet",no2_entity:"Luftkvalitet",pm25_entity:"Luftkvalitet",pm10_entity:"Luftkvalitet"};function R(s,e,t){let i=e?.extras?.[t]||e?.[t];if(i)return i;let r=ve[t];return r&&s?.states?.[r]?r:null}function W(s,e,t){let i=R(s,e,t);if(!i)return"";let r=K(i,s);return r&&!["custom","unknown"].includes(r.id)?r.label:ht[t]||s?.states?.[i]?.attributes?.friendly_name||i}function D(s,e){let t=s?.states?.[e];if(!C(t))return null;let i=Number(t.state);return Number.isFinite(i)?i:null}function vt(s,e){let t=s?.states?.[e];return C(t)?String(t.state):null}function L(s,e,t=45,i=180){let r=s?.states?.[e];if(!r)return{status:"unknown",ageMinutes:null};let n=r.last_reported||r.last_updated||r.last_changed,o=Date.parse(n||"");if(!Number.isFinite(o))return{status:"unknown",ageMinutes:null};let c=Math.max(0,(Date.now()-o)/6e4);return c<=t?{status:"fresh",ageMinutes:c}:c<=i?{status:"aging",ageMinutes:c}:{status:"stale",ageMinutes:c}}function Oe(s,e){let t=R(s,e,"sun_entity"),i=R(s,e,"moon_entity"),r=R(s,e,"uv_entity"),n=R(s,e,"aurora_entity"),o=s?.states?.[t]||null,c=s?.states?.[i]||null;return{sun:o?{entityId:t,state:o.state,elevation:Number.isFinite(Number(o.attributes?.elevation))?Number(o.attributes.elevation):null,nextRising:o.attributes?.next_rising||null,nextSetting:o.attributes?.next_setting||null,source:W(s,e,"sun_entity"),freshness:L(s,t,180,720)}:null,moon:c?{entityId:i,phase:c.state,source:W(s,e,"moon_entity"),freshness:L(s,i,720,2880)}:null,uv:r?{entityId:r,value:D(s,r),source:W(s,e,"uv_entity"),freshness:L(s,r,90,240)}:null,aurora:n?{entityId:n,value:D(s,n),source:W(s,e,"aurora_entity"),freshness:L(s,n,90,240)}:null}}function Q(s,e){let t=D(s,e);return Number.isFinite(t)?t:null}function wt(s){let e=[];for(let t=1;t<=12;t+=1){let i=`sensor.pirateweather_temperature_${t}h`;if(!s?.states?.[i])continue;let r=Q(s,i),n=Q(s,`sensor.pirateweather_dew_point_${t}h`),o=Q(s,`sensor.pirateweather_precip_intensity_${t}h`)??0,c=Q(s,`sensor.pirateweather_ice_accumulation_${t}h`)??0,d=String(s?.states?.[`sensor.pirateweather_precip_${t}h`]?.state||"").toLowerCase(),p=new Date(Date.now()+t*36e5).toISOString();e.push({datetime:p,temp:r,dew:n,precip:o,ice:c,precipType:d,source:"Pirate Weather",sourceKind:"legacy_hourly"})}return e}function gt(s){return(s?.forecast||[]).slice(0,12).map((e,t)=>({datetime:e.datetime,hourIndex:t,temp:Number.isFinite(e.temperature)?e.temperature:null,dew:Number.isFinite(e.dew_point)?e.dew_point:null,precip:Number.isFinite(e.precipitation)?e.precipitation:0,precipProbability:Number.isFinite(e.precipitation_probability)?e.precipitation_probability:null,precipCategory:Number.isFinite(e.precipitation_category)?e.precipitation_category:null,frozenPart:Number.isFinite(e.precipitation_frozen_part)?e.precipitation_frozen_part:null,frozenProbability:Number.isFinite(e.probability_of_frozen_precipitation)?e.probability_of_frozen_precipitation:null,ice:0,precipType:String(e.condition||"").toLowerCase(),source:s?.source||"",sourceKind:"weather_forecast"}))}function yt(s,e,t,i){let r=s.temp;if(!Number.isFinite(r))return{...s,spread:null,risk:0,reason:""};let n=Number.isFinite(s.dew)?r-s.dew:null,o=Number.isFinite(s.precipCategory)?Number(s.precipCategory):null,c=["rain","rainy","pouring","sleet","snow","snowy","snowy-rainy"].includes(s.precipType),d=o!==null&&[3,4,5,6,8,9].includes(o),p=o===5||o===6,u=s.precip>0||Number.isFinite(s.precipProbability)&&s.precipProbability>=20||c,f=s.precip>=.1||Number.isFinite(s.precipProbability)&&s.precipProbability>=50,m=t.slice(Math.max(0,e-4),e).filter(v=>Number.isFinite(v.temp)&&v.temp<=0).length,h=0,_="";return p?(h=f?4:u?3:2,_=o===5?"freezing_rain":"freezing_drizzle"):s.ice>0?(h=3,_="ice_forecast"):Number.isFinite(i)&&i<=.5&&d&&u&&e<=2?(h=3,_="road_surface_freezing"):m>=2&&d&&u&&r<=2.5?(h=3,_="rain_after_freeze"):r<=.5&&(s.precip>0||c)?(h=3,_="precip_freezing"):r<=0?(h=2,_="below_zero"):r<=1.5&&(s.precip>0||n!==null&&n<=1.5)?(h=2,_="cold_humid"):r<=3&&n!==null&&n<=1&&(h=1,_="near_dewpoint"),{...s,spread:n,risk:h,reason:_}}function bt(s,e=null,t={}){let i=e?wt(e):[],r=gt(s),o=r.some(g=>Number.isFinite(g.precipCategory)&&g.precipCategory>0)?r:i.length>=6?i:r,c=Number.isFinite(t.roadTemp)?t.roadTemp:null,d=o.map((g,T)=>yt(g,T,o,c)),p=d.some(g=>Number.isFinite(g.temp)),u=d.map(g=>g.risk),f=u.length?Math.max(...u):0,m=d.find(g=>g.risk>0)||null,h=g=>d.map(T=>T[g]).filter(Number.isFinite),_=h("temp"),v=h("spread"),y=h("precip"),k=h("ice"),$=d.filter(g=>g.precipCategory===5||g.precipCategory===6).length;return{available:p,level:f,first:m,minTemp:_.length?Math.min(..._):null,minSpread:v.length?Math.min(...v):null,maxRain:y.length?Math.max(...y):null,maxIce:k.length?Math.max(...k):null,freezingHours:$,roadTemp:c,timeline:d,forecastSource:d[0]?.source||s?.source||"",forecastSourceKind:d[0]?.sourceKind||null}}function xt(s){let e=Q(s,"sensor.pirateweather_fire_index"),t=[];for(let n=1;n<=12;n+=1){let o=Q(s,`sensor.pirateweather_fire_index_${n}h`);Number.isFinite(o)&&t.push({hour:n,value:o,datetime:new Date(Date.now()+n*36e5).toISOString()})}let i=[...Number.isFinite(e)?[{hour:0,value:e,datetime:new Date().toISOString()}]:[],...t],r=i.length?i.reduce((n,o)=>o.value>n.value?o:n,i[0]):null;return{current:e,timeline:t,peak:r}}function Pe(s,e,t,i=null){let r=R(s,e,"frost_risk_entity"),n=R(s,e,"fire_risk_entity"),o=R(s,e,"thunder_risk_entity"),c=R(s,e,"road_temperature_entity"),d=c?s?.states?.[c]:null,p=C(d)?I("temperature",d.state,d.attributes?.unit_of_measurement):null,u=i||bt(t,s,{roadTemp:p}),f=r?s.states[r]:null,m=C(f),h=Number(f?.attributes?.max_risk);i||(Number.isFinite(h)?(u.available=!0,u.level=Math.max(u.level,Math.max(0,Math.min(4,h)))):!u.available&&m?(u.available=!0,u.level=f.state==="on"?1:0):u.available&&m&&f.state==="on"&&u.level===0&&(u.level=1));let _=n?s.states[n]:null,v=xt(s),y=Number(_?.attributes?.max_index_12h),k=Number.isFinite(v.peak?.value)?v.peak.value:Number.isFinite(y)?y:D(s,n),$=Number.isFinite(v.current)?v.current:D(s,n),g=C(_)||Number.isFinite(k),T=g&&(_?.state==="on"||Number.isFinite(k)&&k>=5),E=D(s,o),x=(t?.forecast||[]).slice(0,12),b=x.some(j=>!!j.condition),A=x.some(j=>["lightning","lightning-rainy"].includes(j.condition));!Number.isFinite(E)&&A&&(E=100);let H=Number.isFinite(E)||b;return{frost:i||{...u,entityId:r,active:u.available&&u.level>0,source:u.forecastSource||(m?W(s,e,"frost_risk_entity"):""),freshness:u.forecastSource&&t?.freshness?t.freshness:m?L(s,r,45,180):{status:"unknown"},roadTempEntity:c,roadTempSource:c?W(s,e,"road_temperature_entity"):"",roadTempFreshness:c?L(s,c,30,120):{status:"unknown"}},fire:{entityId:n,available:g,active:T,index:Number.isFinite(k)?k:null,current:Number.isFinite($)?$:null,timeline:v.timeline,peak:v.peak,source:n?W(s,e,"fire_risk_entity"):v.timeline.length?"Pirate Weather":"",freshness:n?L(s,n,60,240):{status:"unknown"}},thunder:{entityId:o,available:H,value:Number.isFinite(E)?E:null,active:Number.isFinite(E)?E>=20:A,source:o?W(s,e,"thunder_risk_entity"):t?.source||"",freshness:o?L(s,o,60,240):t?.freshness||{status:"unknown"}}}}function we(s,e){let t=R(s,e,"alerts_status_entity"),i=R(s,e,"alerts_entity"),r=s?.states?.[t]||null,n=s?.states?.[i]||null,o=Array.isArray(n?.attributes?.messages)?n.attributes.messages:[];return{available:C(r)||C(n),statusEntity:t,alertsEntity:i,warnings:Number(r?.attributes?.warnings_count)||0,messagesCount:Number(r?.attributes?.messages_count)||o.length||0,alertsCount:Number(r?.attributes?.alerts_count)||o.length||0,severity:String(r?.attributes?.highest_severity||"").toUpperCase(),lastUpdate:r?.attributes?.last_update_local||r?.attributes?.last_update||null,messages:o,source:"SMHI",freshness:t?L(s,t,60,240):{status:"unknown"}}}function qe(s,e){let i=Object.fromEntries(Object.entries({aqi:"aqi_entity",dominant:"dominant_pollutant_entity",o3:"ozone_entity",no2:"no2_entity",pm25:"pm25_entity",pm10:"pm10_entity"}).map(([n,o])=>[n,R(s,e,o)])),r=i.aqi?String(s?.states?.[i.aqi]?.attributes?.friendly_name||"").replace(/luftkvalitetsindex/ig,"").replace(/s+/g," ").trim():"";return{entities:i,station:r,aqi:D(s,i.aqi),dominant:vt(s,i.dominant),o3:D(s,i.o3),no2:D(s,i.no2),pm25:D(s,i.pm25),pm10:D(s,i.pm10),source:i.aqi?W(s,e,"aqi_entity"):"",freshness:i.aqi?L(s,i.aqi,90,360):{status:"unknown"}}}function kt(s){let e=String(s||"").toLowerCase();return{temperature:"temperature",humidity:"humidity",wind_speed:"wind_speed",wind_gust_speed:"wind_gust",wind_gust:"wind_gust",pressure:"pressure",cloud_coverage:"cloud_coverage"}[e]||null}function $t(s){let e=new Map;for(let[t,i]of Object.entries(s?.states||{})){if(!t.startsWith("sensor."))continue;let r=i?.attributes||{},n=r.source,o=kt(r.parameter);if(!n||!o)continue;let c=String(r.friendly_name||"").toLowerCase();if(!(c.includes("v\xE4derj\xE4mf\xF6relse v2")||c.includes("vaderjamforelse v2")||String(r.implementation||"").length>0||String(r.model_family||"").length>0))continue;let p=Number(i.state);if(!Number.isFinite(p))continue;let u=String(n);e.has(u)||e.set(u,{source:u,sourceId:u.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),modelFamily:r.model_family||null,implementation:r.implementation||null,entities:{},values:{},freshness:{status:"unknown",ageMinutes:null}});let f=e.get(u);f.entities[o]=t,f.values[o]=p;let m=r.sampled_at||r.source_last_updated||i.last_reported||i.last_updated||i.last_changed,h=Date.parse(m||"");if(Number.isFinite(h)){let _=Math.max(0,(Date.now()-h)/6e4),v=_<=30?"fresh":_<=120?"aging":"stale",y={unknown:0,fresh:1,aging:2,stale:3};y[v]>y[f.freshness.status]?f.freshness={status:v,ageMinutes:_}:(f.freshness.ageMinutes===null||_>f.freshness.ageMinutes)&&(f.freshness.ageMinutes=_)}}return[...e.values()]}function St(s,e,t){let i=s?.states?.[e];if(!C(i))return null;let r=t==="wind_gust"?i.attributes?.wind_gust_speed??i.attributes?.wind_gust:i.attributes?.[t];return r==null?null:I(t,r,Y(i,t))}function Mt(s,e){let t=[],i=r=>{r&&s?.states?.[r]&&r.startsWith("weather.")&&!t.includes(r)&&t.push(r)};return i(e?.weather_entity),i(e?.fallback_weather_1),i(e?.fallback_weather_2),Object.keys(s?.states||{}).filter(r=>r.startsWith("weather.")).filter(r=>ee(r)).forEach(i),t.slice(0,6)}function je(s,e){let t=e==="temperature"?["vaderkonsensus_temperatur","weather_consensus_temperature"]:["vaderkonsensus_vind","weather_consensus_wind"];return Object.keys(s?.states||{}).find(i=>{let r=String(s.states[i]?.attributes?.friendly_name||"").toLowerCase().replaceAll("\xE4","a"),n=i.toLowerCase().replaceAll("\xE4","a");return t.some(o=>n.includes(o)||r.includes(o.replaceAll("_"," ")))})||null}function We(s,e){let t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=$t(s).map(d=>({entityId:d.entities.temperature||d.entities.wind_speed||Object.values(d.entities)[0]||null,source:d.source,sourceId:d.sourceId,modelFamily:d.modelFamily,implementation:d.implementation,freshness:d.freshness,values:Object.fromEntries(t.map(p=>[p,Number.isFinite(d.values[p])?d.values[p]:null]))})),r=[...i],n=new Set(i.map(d=>d.source.toLowerCase()));for(let d of Mt(s,e)){let p=ee(d)||{id:"generic",label:s.states[d]?.attributes?.friendly_name||d};n.has(String(p.label).toLowerCase())||r.push({entityId:d,source:p.label,sourceId:p.id,modelFamily:p.id==="smhi_local"||p.id==="smhi_core"?"SMHI snow1g":null,implementation:null,freshness:L(s,d,60,240),values:Object.fromEntries(t.map(u=>[u,St(s,d,u)]))})}let o=je(s,"temperature"),c=je(s,"wind");return{providers:r,consensus:{temperature:o?{entityId:o,value:D(s,o),freshness:L(s,o,30,120)}:null,wind:c?{entityId:c,value:D(s,c),freshness:L(s,c,30,120)}:null}}}var He="2026.12.0b5",Ft={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},zt=`
  .traffic-station-tools{display:flex;align-items:center;gap:6px;min-width:0;font-weight:400}.traffic-station-tools .traffic-meta{margin:0;white-space:nowrap}.traffic-camera-toggle{background:none;border:0;color:var(--primary-color);cursor:pointer;padding:3px;display:inline-flex;align-items:center}.traffic-camera-toggle ha-icon{--mdc-icon-size:20px}.traffic-combined{display:flex;flex-direction:column;justify-content:center;gap:2px}.traffic-combined [data-more-info]{cursor:pointer}.traffic-subvalue{font-size:11px;color:var(--secondary-text-color);display:flex;justify-content:center;align-items:center;gap:3px}.traffic-camera-panel{margin-top:7px;padding:8px;border-radius:9px;background:var(--secondary-background-color)}.traffic-camera-panel img{display:block;width:100%;height:auto;border-radius:7px;cursor:pointer}.traffic-camera-panel img[hidden]{display:none}.traffic-camera-description{font-size:11px;color:var(--secondary-text-color);margin-top:5px;line-height:1.35}.traffic-camera-error{font-size:11px;color:var(--secondary-text-color);padding:10px;text-align:center}.traffic-camera-error[hidden]{display:none}

  .traffic-warning{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;font-weight:600;line-height:1.15;margin-top:3px}.traffic-warning ha-icon{--mdc-icon-size:13px}

  .day-condition{font-size:10px;font-weight:600;line-height:1.2;overflow-wrap:anywhere;min-height:12px;margin:2px 0 4px}

  .traffic-station{border-top:1px solid var(--divider-color);padding:8px 0 6px;margin-top:5px}
  .traffic-station-name{font-size:13px;font-weight:650;overflow-wrap:anywhere;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:6px}
  .traffic-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(103px,100%),1fr));gap:5px}
  .tile.traffic-tile{padding:6px 4px;text-align:center;border-radius:9px;min-height:0}
  .traffic-tile .tile-head{justify-content:center;white-space:normal;overflow-wrap:anywhere;gap:3px;font-size:10px;line-height:1.15}.traffic-tile .tile-head ha-icon{--mdc-icon-size:15px}
  .traffic-tile .tile-value{font-size:14px;white-space:normal;overflow-wrap:anywhere;margin-top:3px;line-height:1.2}.traffic-compass{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;border:1px solid var(--divider-color);border-radius:50%;width:21px;height:21px;margin-right:4px;color:var(--primary-color)}.traffic-compass ha-icon{--mdc-icon-size:16px}
  .traffic-meta{font-size:10px;color:var(--secondary-text-color);display:flex;align-items:center;gap:5px;margin-top:5px}
  .traffic-attribution{font-size:10px;text-align:right;color:var(--secondary-text-color);margin-top:8px}

  :host{display:block;min-width:0}
  ha-card{padding:16px;overflow:hidden}
  .top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px}
  .heading{display:flex;align-items:center;gap:12px;min-width:0}
  .hero-icon{--mdc-icon-size:70px;color:var(--primary-color)}
  .title{font-size:11px;color:var(--secondary-text-color)}
  .condition{font-size:18px;font-weight:650;line-height:1.2;margin-top:2px}
  .provider{font-size:10px;color:var(--secondary-text-color);white-space:nowrap}
  .overview-hero{display:grid;grid-template-columns:82px minmax(0,1fr) auto;gap:12px;align-items:center;padding:2px 0 10px}
  .overview-info{min-width:0}
  .overview-big{font-size:32px;font-weight:650;line-height:1.05}
  .overview-condition{font-size:18px;font-weight:650;line-height:1.2;margin-top:3px}
  .overview-detail{font-size:12px;color:var(--secondary-text-color);line-height:1.45;margin-top:5px}
  .overview-summary{border-top:1px solid var(--divider-color);padding:10px 0 9px;font-size:12px;line-height:1.45}
  .overview-updated{text-align:right;font-size:10px;color:var(--secondary-text-color);margin-top:6px}
  .main{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:end;margin:2px 0 14px}
  .big{font-size:38px;font-weight:650;line-height:1}
  .secondary{font-size:12px;color:var(--secondary-text-color);margin-top:5px}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .wind-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:7px}
  .wind-tile{padding:9px 6px 8px;text-align:center;border-radius:11px}
  .wind-tile .tile-head{justify-content:center;gap:5px;font-size:10.5px}
  .wind-tile .tile-head ha-icon{--mdc-icon-size:19px}
  .wind-tile .tile-value{font-size:16px;margin-top:4px}
  .wind-tile .meta{justify-content:center;margin-top:4px}
  .overview-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .tile{padding:11px;border-radius:12px;background:var(--secondary-background-color);min-width:0}
  .overview-tile{padding:9px 5px 8px;border-radius:11px;text-align:center}
  .overview-tile .tile-head{justify-content:center;gap:5px;font-size:10.5px;font-weight:600;color:var(--primary-text-color)}
  .overview-tile .tile-head ha-icon{--mdc-icon-size:19px}
  .overview-tile .tile-value{font-size:13px;margin-top:2px;font-weight:500}
  .overview-tile .meta{justify-content:center;margin-top:4px}
  .tile-head{display:flex;align-items:center;gap:7px;color:var(--secondary-text-color);font-size:11px}
  .tile-head ha-icon{--mdc-icon-size:19px;color:var(--primary-color);flex:none}
  .tile-value{font-size:18px;font-weight:650;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .meta{display:flex;align-items:center;gap:5px;margin-top:5px;font-size:9.5px;color:var(--secondary-text-color);min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex:none;background:var(--disabled-text-color)}
  .dot.fresh{background:var(--success-color,#43a047)}
  .dot.aging{background:var(--warning-color,#f9a825)}
  .dot.stale{background:var(--error-color,#e53935)}
  .dot.unknown{background:var(--disabled-text-color,#9e9e9e)}
  .fallback{opacity:.9}
  .section-title{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:650;margin-bottom:12px}
  .section-title ha-icon{--mdc-icon-size:23px;color:var(--primary-color)}
  .diag{display:grid;gap:7px}
  .diag-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--divider-color)}
  .diag-row:first-child{border-top:0}
  .diag-name{font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis}
  .diag-sub{font-size:10px;color:var(--secondary-text-color);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .diag-value{text-align:right;font-size:12px;white-space:nowrap}
  .empty{padding:22px 8px;text-align:center;color:var(--secondary-text-color)}
  .footer{margin-top:12px;padding-top:10px;border-top:1px solid var(--divider-color);display:flex;justify-content:space-between;gap:10px;font-size:9.5px;color:var(--secondary-text-color)}
  .forecast-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
  .forecast-sub{font-size:11px;color:var(--secondary-text-color)}
  .hours{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
  .hour{padding:9px 3px 8px;border-radius:10px;background:var(--secondary-background-color);text-align:center;min-width:0;min-height:96px;box-sizing:border-box}
  .hour-time{font-size:10px;color:var(--secondary-text-color)}
  .hour-icon{display:block;--mdc-icon-size:23px;margin:5px auto 2px;color:var(--primary-color)}
  .hour-temp{font-size:16px;font-weight:700;line-height:1.1;margin-top:2px;white-space:nowrap}
  .hour-precip{display:flex;align-items:center;justify-content:center;gap:3px;font-size:9.5px;color:var(--secondary-text-color);margin-top:5px;white-space:nowrap}
  .hour-precip ha-icon{--mdc-icon-size:12px;color:#039be5}
  .hour-amount{font-size:9px;color:var(--secondary-text-color);margin-top:2px;white-space:nowrap}
  .hour-type{display:flex;align-items:center;justify-content:center;gap:3px;font-size:9px;font-weight:600;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hour-type ha-icon{--mdc-icon-size:13px;flex:none}
  .forecast-days{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}
  .day{flex:0 1 calc(25% - 6px);box-sizing:border-box;padding:10px 5px;border-radius:12px;background:var(--secondary-background-color);text-align:center;min-width:0}
  .day ha-icon{--mdc-icon-size:29px;color:var(--primary-color);margin:7px 0 3px}
  .day-name{font-size:12px;font-weight:650}
  .day-date{font-size:9.5px;color:var(--secondary-text-color);margin-top:1px}
  .day-temp{font-size:16px;font-weight:650;margin-top:5px}
  .day-low{font-size:12px;color:var(--secondary-text-color);font-weight:400;margin-left:3px}
  .series-meta{display:flex;align-items:center;justify-content:flex-end;gap:5px;font-size:9.5px;color:var(--secondary-text-color);margin-top:9px}
  .temp-chart{width:100%;height:auto;display:block;overflow:visible;margin-top:4px}
  .extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .extra-tile{padding:12px;border-radius:12px;background:var(--secondary-background-color);min-width:0}
  .extra-title{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--secondary-text-color)}
  .extra-title ha-icon{--mdc-icon-size:20px;color:var(--primary-color)}
  .extra-value{font-size:20px;font-weight:650;margin-top:6px}
  .extra-sub{font-size:10px;color:var(--secondary-text-color);margin-top:4px;line-height:1.35}
  .risk-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .risk-card{padding:12px;border-radius:12px;background:var(--secondary-background-color);min-width:0}
  .risk-icon{--mdc-icon-size:25px;margin-bottom:7px}
  .risk-name{font-size:11px;color:var(--secondary-text-color)}
  .risk-state{font-size:17px;font-weight:650;margin-top:4px}
  .risk-detail{margin-top:10px;padding:12px;border-radius:13px;background:var(--secondary-background-color)}
  .risk-detail-head{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center}
  .risk-detail-head ha-icon{--mdc-icon-size:38px}
  .risk-detail-title{font-size:19px;font-weight:700;line-height:1.15}
  .risk-detail-text{font-size:11px;color:var(--secondary-text-color);line-height:1.35;margin-top:3px}
  .risk-timeline{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin-top:10px}
  .risk-hour{padding:7px 2px;border-radius:9px;text-align:center;min-width:0}
  .risk-hour-time{font-size:9.5px;color:var(--secondary-text-color)}
  .risk-hour-value{font-size:13px;font-weight:650;margin-top:2px}
  .risk-hour-dot{width:6px;height:6px;margin:3px auto 0;border-radius:50%}
  .risk-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:7px;margin-top:8px}
  .risk-metric{padding:9px 3px;border-radius:11px;background:var(--ha-card-background,var(--card-background-color));text-align:center;min-width:0}
  .risk-metric ha-icon{--mdc-icon-size:19px;margin-bottom:3px}
  .risk-metric-label{font-size:9.5px;color:var(--secondary-text-color)}
  .risk-metric-value{font-size:13px;font-weight:650;margin-top:2px;white-space:nowrap}
  .risk-foot{margin-top:9px;padding-top:9px;border-top:1px solid var(--divider-color);font-size:10px;line-height:1.35;text-align:center;color:var(--secondary-text-color)}
  .alert-list{display:grid;gap:8px}
  .alert-item{display:grid;grid-template-columns:34px minmax(0,1fr);gap:9px;padding:11px;border-radius:12px;background:var(--secondary-background-color);border-left:5px solid var(--divider-color)}
  .alert-item[data-alert-popup]{cursor:pointer;transition:filter .12s ease,transform .12s ease}
  .alert-item[data-alert-popup]:hover{filter:brightness(.98)}
  .alert-item[data-alert-popup]:active{transform:scale(.995)}
  .alert-item[data-alert-popup]:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .alert-item ha-icon{--mdc-icon-size:25px;margin-top:2px}
  .alert-title{font-size:13px;font-weight:650;line-height:1.25}
  .alert-sub{font-size:10px;color:var(--secondary-text-color);line-height:1.35;margin-top:4px}
  .aqi-hero{display:grid;grid-template-columns:105px minmax(0,1fr);gap:14px;align-items:center;padding:14px;border-radius:12px;background:var(--secondary-background-color)}
  .aqi-number{font-size:38px;font-weight:700;text-align:center}
  .pollutants{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:9px}
  .pollutant{padding:10px 4px;border-radius:11px;background:var(--secondary-background-color);text-align:center}
  .pollutant strong{display:block;font-size:15px;margin-top:4px}
  .comparison-wrap{overflow-x:auto}
  .comparison{width:100%;border-collapse:collapse;font-size:11px}
  .comparison th,.comparison td{padding:7px 5px;border-top:1px solid var(--divider-color);text-align:right;white-space:nowrap}
  .comparison th:first-child,.comparison td:first-child{text-align:left}
  .comparison thead th{border-top:0;color:var(--secondary-text-color);font-weight:600}
  .consensus-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
  .consensus-chip{padding:7px 9px;border-radius:10px;background:var(--secondary-background-color);font-size:11px}
  .pressure-main .big{font-size:34px}
  @media(max-width:420px){ha-card{padding:13px}.big{font-size:34px}.hero-icon{--mdc-icon-size:58px}.overview-hero{grid-template-columns:64px minmax(0,1fr) auto;gap:9px}.overview-big{font-size:28px}.overview-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hours{grid-template-columns:repeat(3,minmax(0,1fr))}.day{flex-basis:calc(50% - 5px)}.risk-grid{grid-template-columns:1fr}.risk-timeline{grid-template-columns:repeat(4,minmax(0,1fr))}.risk-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.pollutants{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;function l(s){return String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Nt(s){return s?.freshness?.status||"unknown"}function ge(s){return Ft[s]||"mdi:weather-partly-cloudy"}function Ve(s,e="var(--secondary-background-color)"){return`linear-gradient(${s}, ${s}), ${e}`}function It(s){return Number.isFinite(s)?s<3?{color:"#43a047",tint:"rgba(67,160,71,0.10)"}:s<6?{color:"#f9a825",tint:"rgba(249,168,37,0.11)"}:s<8?{color:"#fb8c00",tint:"rgba(251,140,0,0.12)"}:s<11?{color:"#e53935",tint:"rgba(229,57,53,0.12)"}:{color:"#8e24aa",tint:"rgba(142,36,170,0.13)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function Tt(s){return Number.isFinite(s)?s<5?{color:"#9575cd",tint:"rgba(149,117,205,0.08)"}:s<20?{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"}:s<40?{color:"#5e35b1",tint:"rgba(94,53,177,0.12)"}:s<70?{color:"#00897b",tint:"rgba(0,137,123,0.12)"}:{color:"#43a047",tint:"rgba(67,160,71,0.14)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function Et(s,e=!0){return e?["rgba(67,160,71,0.030)","rgba(3,155,229,0.045)","rgba(251,140,0,0.055)","rgba(229,57,53,0.060)","rgba(142,36,170,0.070)"][Math.max(0,Math.min(4,Number(s)||0))]:"rgba(120,144,156,0.03)"}function At(s,e=!0){return!e||!Number.isFinite(s)?"rgba(120,144,156,0.03)":s>=30?"rgba(198,40,40,0.060)":s>=20?"rgba(229,57,53,0.055)":s>=10?"rgba(251,140,0,0.050)":s>=5?"rgba(249,168,37,0.045)":"rgba(67,160,71,0.030)"}function Ct(s,e,t=!0){return t?e?Number.isFinite(s)?s>=70?"rgba(229,57,53,0.060)":s>=40?"rgba(251,140,0,0.055)":"rgba(249,168,37,0.045)":"rgba(251,140,0,0.050)":"rgba(67,160,71,0.030)":"rgba(120,144,156,0.03)"}function Dt(s){if(!s?.available)return"rgba(120,144,156,0.03)";if(s.warnings>0){let e=String(s.severity||"").toUpperCase();return["RED","R\xD6D"].includes(e)?"rgba(229,57,53,0.055)":e==="ORANGE"?"rgba(251,140,0,0.050)":"rgba(255,179,0,0.045)"}return s.messagesCount>0?"rgba(120,144,156,0.035)":"rgba(67,160,71,0.025)"}function Lt(s){return Number.isFinite(s)?s<=50?"rgba(67,160,71,0.045)":s<=100?"rgba(249,168,37,0.045)":s<=150?"rgba(251,140,0,0.050)":s<=200?"rgba(229,57,53,0.055)":s<=300?"rgba(142,36,170,0.055)":"rgba(127,29,29,0.060)":"rgba(120,144,156,0.03)"}function Ue(s){return Number.isFinite(s)?s<=-5?{color:"#2979ff",tint:"rgba(41,121,255,0.16)"}:s<=5?{color:"#039be5",tint:"rgba(3,169,244,0.14)"}:s<=15?{color:"#00acc1",tint:"rgba(0,188,212,0.12)"}:s<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:s<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.13)"}:{color:"#e53935",tint:"rgba(244,67,54,0.14)"}:{color:"#039be5",tint:"rgba(3,169,244,0.10)"}}function Rt(s,e){let t={color:"#78909c",tint:"rgba(120,144,156,0.07)",icon:V[s]?.icon};return Number.isFinite(e)?s==="humidity"?e>=90?{color:"#0277bd",tint:"rgba(2,119,189,0.15)",icon:"mdi:water-percent"}:e>=75?{color:"#039be5",tint:"rgba(3,155,229,0.12)",icon:"mdi:water-percent"}:e>=50?{color:"#00acc1",tint:"rgba(0,172,193,0.09)",icon:"mdi:water-percent"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:water-percent"}:s==="cloud_coverage"?e>=80?{color:"#78909c",tint:"rgba(120,144,156,0.14)",icon:"mdi:weather-cloudy"}:e>=50?{color:"#90a4ae",tint:"rgba(144,164,174,0.11)",icon:"mdi:weather-partly-cloudy"}:e>=20?{color:"#42a5f5",tint:"rgba(66,165,245,0.08)",icon:"mdi:weather-partly-cloudy"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:weather-sunny"}:s==="dew_point"?e>=18?{color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:water-thermometer-outline"}:e>=12?{color:"#00acc1",tint:"rgba(0,172,193,0.11)",icon:"mdi:water-thermometer-outline"}:e>=5?{color:"#00b8d4",tint:"rgba(0,184,212,0.10)",icon:"mdi:water-thermometer-outline"}:{color:"#039be5",tint:"rgba(3,155,229,0.09)",icon:"mdi:water-thermometer-outline"}:s==="precipitation"?e>=7?{color:"#1565c0",tint:"rgba(21,101,192,0.18)",icon:"mdi:weather-pouring"}:e>=3?{color:"#1976d2",tint:"rgba(25,118,210,0.15)",icon:"mdi:weather-pouring"}:e>=1?{color:"#0288d1",tint:"rgba(2,136,209,0.13)",icon:"mdi:weather-rainy"}:e>0?{color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:weather-rainy"}:{color:"#90a4ae",tint:"rgba(144,164,174,0.06)",icon:"mdi:weather-partly-cloudy"}:{color:"var(--primary-color)",tint:"rgba(120,144,156,0.06)",icon:V[s]?.icon}:t}function jt(s,e){if(!Number.isFinite(s)||!Number.isFinite(e)||e<=0||e>100)return null;let t=17.62,i=243.12,r=Math.log(e/100)+t*s/(i+s),n=i*r/(t-r);return Number.isFinite(n)?n:null}var oe=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._resolver=null,this._forecast=new te(()=>this._scheduleRender()),this._backend=null,this._traffic=new J(()=>this._scheduleRender()),this._trafficOpen=new Set,this._scheduled=!1,this.shadowRoot.addEventListener("click",e=>{let t=e.target.closest?.("[data-traffic-camera]");if(t){let o=t.dataset.trafficCamera;this._trafficOpen.has(o)?this._trafficOpen.delete(o):this._trafficOpen.add(o),this._scheduleRender();return}if(e.target.closest?.("[data-alert-popup]")){e.preventDefault(),e.stopPropagation(),this._openAlertsPopup();return}let n=e.target.closest?.("[data-more-info]")?.dataset?.moreInfo;n&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}),this.shadowRoot.addEventListener("keydown",e=>{!["Enter"," "].includes(e.key)||!e.target.closest?.("[data-alert-popup]")||(e.preventDefault(),this._openAlertsPopup())})}static async getConfigElement(){return document.createElement("weather-central-card-editor")}static getStubConfig(e){let t=Object.keys(e?.states||{}).find(n=>n==="weather.smhi_local")||Object.keys(e?.states||{}).find(n=>n.startsWith("weather."))||"",i=_e(e,{},"snapshot");return{type:"custom:weather-central-card",data_mode:!!e?.states?.[i]?.attributes?.source_order?"backend":"legacy",weather_entity:t,view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid card configuration");if(e.view!=="traffic_weather"&&!G(e)&&!e.weather_entity)throw new Error("weather_entity is required");this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],recovery_grace_seconds:120,...e},this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}set hass(e){this._hass=e,this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}_syncDataReaders(){if(this._config.view==="traffic_weather"){this._forecast.disconnect(),this._traffic.refresh(this._hass);return}if(this._traffic.status!=="idle"&&this._traffic.disconnect(),G(this._config)){this._backend?this._backend.update(this._hass,this._config):(this._forecast.disconnect(),this._backend=new ne(this._hass,this._config),this._resolver=this._forecast=this._backend);return}this._backend&&(this._backend=null,this._resolver=null,this._forecast=new te(()=>this._scheduleRender())),this._resolver?this._resolver.update(this._hass,this._config):this._resolver=new re(this._hass,this._config),this._forecast.update(this._hass,this._config)}get hass(){return this._hass}disconnectedCallback(){this._traffic.disconnect(),this._trafficOpen.clear(),this._forecast.disconnect()}_updateForecastSubscriptions(){if(this._backend||this._config.view==="traffic_weather")return;let e=this._config.view||"overview";["temperature","precipitation","pressure","risks"].includes(e)&&this._forecast.ensure("hourly"),["overview","forecast"].includes(e)&&this._forecast.ensure("daily"),e==="overview"&&this._forecast.ensure("hourly")}getCardSize(){return this._config.view==="diagnostics"?5:4}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_scheduleRender(){this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this._render()}))}_meta(e,t,i=!1){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let r=this._config.show_freshness?`<span class="dot ${Nt(e)}" title="${l(a(t,e.freshness.status))}"></span>`:"",n=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",o=this._resolver?.baseProvider()?.label,c=i&&e.fallbackLevel===0&&e.source===o,d=this._config.show_sources&&!c?l(e.source):"";return!r&&!n&&!d?"":`<div class="meta">${r}${n}${d}</div>`}_formatReading(e,t,i){if(!t)return"\u2013";let r=V[e];if(e==="wind_bearing")return`${pe(t.value,i)} ${Math.round(t.value)}\xB0`;let n=r?.unit||"";return e==="precipitation"&&/\/h|per.?hour/i.test(String(t.sourceUnit||""))&&(n="mm/h"),`${F(t.value,r?.decimals??1)} ${n}`.trim()}_derivedDewPoint(e,t){let i=jt(e?.value,t?.value);if(!Number.isFinite(i))return null;let r=[e?.freshness?.status,t?.freshness?.status],n={unknown:3,stale:2,aging:1,fresh:0},o=r.filter(Boolean).sort((c,d)=>(n[d]??3)-(n[c]??3))[0]||"unknown";return{param:"dew_point",value:i,entityId:null,source:a(U(this._hass),"calculated"),sourceId:"calculated",role:"derived",fallbackLevel:1,freshness:{status:o},stale:o==="stale",derived:!0}}_overviewMetricReading(e,t,i){let r=this._resolver.resolve(e);if(r)return r;if(this._backend)return null;if(e==="dew_point")return this._derivedDewPoint(t,i);if(e==="precipitation"){let n=this._hourlySeries(),o=n?.forecast?.[0];if(o&&Number.isFinite(o.precipitation))return{param:e,value:o.precipitation,entityId:n.entityId,source:n.source,sourceId:n.sourceId,role:"forecast-current-hour",fallbackLevel:n.fallbackLevel,freshness:n.freshness,stale:n.freshness?.status==="stale",forecastFallback:!0}}return null}_overviewSummary(e){let t=this._resolver.baseProvider(),i=!this._backend&&t.id==="pirateweather"&&this._hass?.states?.["sensor.pirateweather_daily_summary"]?"sensor.pirateweather_daily_summary":null,r=this._config.summary_entity||i,n=r&&this._hass?.states?.[r];if(n&&!["unknown","unavailable",""].includes(String(n.state).toLowerCase()))return{text:String(n.state),source:n.attributes?.friendly_name||r,freshness:{status:"unknown"},fallbackLevel:0};let o=this._forecast.get("daily");if(this._backend){let _=o?.summaryFacts;if(!_)return null;let v=e==="sv"?"sv-SE":"en-GB",y=$=>new Date($).toLocaleDateString(v,{weekday:"long"}),k=[];if(_.wet_days?.length){let $=_.wet_days.map(y).join(", ");k.push(e==="sv"?"Nederb\xF6rd v\xE4ntas "+$+".":"Precipitation expected "+$+".")}else _.precipitation_known&&k.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");if(_.highest&&Number.isFinite(_.highest.value)){let $=Math.round(_.highest.value)+" \xB0C "+y(_.highest.datetime)+".";k.push(e==="sv"?"H\xF6gst omkring "+$:"High around "+$)}return k.length?{text:k.join(" "),source:o.source,freshness:o.freshness,fallbackLevel:o.fallbackLevel}:null}let c=(o?.forecast||[]).slice(0,7);if(!c.length)return null;let d=c.filter(_=>["rainy","pouring","lightning","lightning-rainy","snowy-rainy"].includes(_.condition)),u=c.map(_=>({datetime:_.datetime,value:_.temperature})).filter(_=>Number.isFinite(_.value)).sort((_,v)=>v.value-_.value)[0],f=e==="sv"?"sv-SE":"en-GB",m=_=>new Date(_).toLocaleDateString(f,{weekday:"long"}),h=[];if(d.length){let _=d.slice(0,3).map(v=>m(v.datetime));h.push(e==="sv"?`Nederb\xF6rd v\xE4ntas ${_.join(", ")}.`:`Precipitation expected ${_.join(", ")}.`)}else h.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");return u&&h.push(e==="sv"?`H\xF6gst omkring ${Math.round(u.value)} \xB0C ${m(u.datetime)}.`:`High around ${Math.round(u.value)} \xB0C on ${m(u.datetime)}.`),{text:h.join(" "),source:o.source,freshness:o.freshness,fallbackLevel:o.fallbackLevel}}_overviewTile(e,t,i){let r=Rt(e,t?.value),n=t?.entityId?` data-more-info="${l(t.entityId)}"`:"",o=e==="precipitation"?t?.forecastFallback?a(i,"precipitation_hour"):a(i,"precipitation_now"):a(i,e);return`
      <div
        class="tile overview-tile"
        style="background:${this._tint(r.tint)}"
        ${n}
      >
        <div class="tile-head">
          <ha-icon
            icon="${r.icon||V[e]?.icon||"mdi:information-outline"}"
            style="color:${r.color}"
          ></ha-icon>
          <span>${l(o)}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_tile(e,t,i,r=!1){let n=V[e]||{},o=t?.entityId?` data-more-info="${l(t.entityId)}"`:"";return`
      <div class="${r?"tile overview-tile":"tile"}"${o}>
        <div class="tile-head">
          <ha-icon icon="${n.icon||"mdi:information-outline"}"></ha-icon>
          <span>${l(a(i,e))}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_overview(e){let t=this._backend?this._backend.conditionState():this._hass?.states?.[this._config.weather_entity];if(!t)return`<div class="empty">${l(a(e,"no_data"))}: ${l(this._backend?this._backend.entity("snapshot"):this._config.weather_entity)}</div>`;let i=this._resolver.baseProvider(),r=this._resolver.resolve("temperature"),n=this._resolver.resolve("apparent_temperature"),o=this._resolver.resolve("humidity"),c=this._resolver.resolve("cloud_coverage"),d=this._overviewMetricReading("dew_point",r,o),p=t.state,u=Ue(r?.value),f=this._overviewSummary(e),m=t.last_reported||t.last_updated||t.last_changed,h=m?new Date(m):null,_=h&&!Number.isNaN(h.getTime())?h.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",v=(Array.isArray(this._config.overview_metrics)?this._config.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4),y={humidity:o,cloud_coverage:c,dew_point:d},k=v.map($=>{let g=y[$]||this._overviewMetricReading($,r,o);return this._overviewTile($,g,e)}).join("");return`
      <div
        class="overview-hero"
        data-more-info="${l(this._backend?t.entityId||this._backend.entity("snapshot"):this._config.weather_entity)}"
      >
        <ha-icon
          class="hero-icon"
          icon="${ge(p)}"
          style="color:${u.color}"
        ></ha-icon>

        <div class="overview-info">
          <div class="overview-big">${l(this._formatReading("temperature",r,e))}</div>
          <div class="overview-condition">
            ${l(a(e,p))}
          </div>
          <div class="overview-detail">
            ${n?`${l(a(e,"apparent_temperature"))} ${l(this._formatReading("apparent_temperature",n,e))}`:""}
            ${d?`<br>${l(a(e,"dew_point"))} ${l(this._formatReading("dew_point",d,e))}`:""}
            ${c?` \xB7 ${l(a(e,"cloud_coverage"))} ${l(this._formatReading("cloud_coverage",c,e))}`:""}
          </div>
        </div>

        <div class="provider">
          ${l(i.label)}
        </div>
      </div>

      ${f?.text?`
          <div class="overview-summary">
            ${l(f.text)}
            ${f.fallbackLevel>0?`
                <div class="meta" style="justify-content:flex-end">
                  ${this._config.show_freshness?`<span class="dot ${f.freshness?.status||"unknown"}"></span>`:""}
                  <span class="fallback">\u21B3</span>
                  ${this._config.show_sources?l(f.source):""}
                </div>
              `:""}
            <div class="overview-updated">
              \u21BB ${l(a(e,"updated"))} ${l(_)}
            </div>
          </div>
        `:""}

      <div class="overview-grid">
        ${k}
      </div>
    `}_seriesMeta(e,t){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}" title="${l(a(t,e.freshness?.status||"unknown"))}"></span>`:"",r=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",n=this._config.show_sources?l(e.source):"";return`<div class="series-meta">${i}${r}${n}</div>`}_hourlySeries(){let e=this._forecast.get("hourly");if(!e)return null;let t=Date.now()-45*6e4;return{...e,forecast:e.forecast.filter(i=>Date.parse(i.datetime)>=t).slice(0,12)}}_temperatureForecast(e){let t=this._hourlySeries(),i=(t?.forecast||[]).filter(x=>Number.isFinite(x.temperature));if(i.length<2)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let r=620,n=190,o=28,c=28,d=38,p=40,u=i.map(x=>x.temperature),f=Math.min(...u),m=Math.max(...u),h=Math.max(2,m-f),_=f-1,v=m+1,y=Math.max(2,v-_),k=r-o-c,$=n-d-p,g=i.map((x,b)=>{let A=o+b*k/Math.max(1,i.length-1),H=d+(v-x.temperature)/y*$,j=new Date(x.datetime);return{x:A,y:H,value:x.temperature,time:j.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"})}}),T=g.map(x=>`${x.x},${x.y}`).join(" "),E=g.map((x,b)=>b===0||b===g.length-1||b%2===0?`<circle cx="${x.x}" cy="${x.y}" r="3.7" fill="var(--primary-color)"/><text x="${x.x}" y="${x.y-9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary-text-color)">${Math.round(x.value)}\xB0</text><text x="${x.x}" y="${n-12}" text-anchor="middle" font-size="9.5" fill="var(--secondary-text-color)">${l(x.time)}</text>`:`<circle cx="${x.x}" cy="${x.y}" r="3.2" fill="var(--primary-color)"/>`).join("");return`<div class="forecast-head"><div class="section-title" style="margin:0"><ha-icon icon="mdi:thermometer"></ha-icon>${l(a(e,"view_temperature"))}</div><div class="forecast-sub">${l(a(e,"next_12_hours"))}</div></div><svg class="temp-chart" viewBox="0 0 ${r} ${n}"><line x1="${o}" y1="${n-p}" x2="${r-c}" y2="${n-p}" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${T}" fill="none" stroke="var(--primary-color)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${E}</svg>`+this._seriesMeta(t,e)}_precipitationTypeVisual(e,t){let i=Number(e),n={1:{key:"precip_type_snow",icon:"mdi:weather-snowy",color:"#0288d1"},2:{key:"precip_type_sleet",icon:"mdi:weather-snowy-rainy",color:"#039be5"},3:{key:"precip_type_rain",icon:"mdi:weather-rainy",color:"#0288d1"},4:{key:"precip_type_drizzle",icon:"mdi:weather-rainy",color:"#039be5"},5:{key:"precip_type_freezing_rain",icon:"mdi:snowflake-alert",color:"#5e35b1"},6:{key:"precip_type_freezing_drizzle",icon:"mdi:snowflake-alert",color:"#7e57c2"},7:{key:"precip_type_snow_showers",icon:"mdi:weather-snowy",color:"#0277bd"},8:{key:"precip_type_rain_showers",icon:"mdi:weather-rainy",color:"#0288d1"},9:{key:"precip_type_heavy_rain_showers",icon:"mdi:weather-pouring",color:"#1565c0"},10:{key:"precip_type_sleet_showers",icon:"mdi:weather-snowy-rainy",color:"#039be5"},11:{key:"precip_type_heavy_snow_showers",icon:"mdi:weather-snowy",color:"#1565c0"}}[i];return n?{...n,label:a(t,n.key)}:null}_hourForecastVisual(e){let t=String(e||"").toLowerCase();return{"clear-night":{color:"#5c6bc0",tint:"rgba(92,107,192,0.08)"},sunny:{color:"#f9a825",tint:"rgba(249,168,37,0.09)"},partlycloudy:{color:"#039be5",tint:"rgba(3,155,229,0.07)"},cloudy:{color:"#78909c",tint:"rgba(120,144,156,0.09)"},fog:{color:"#90a4ae",tint:"rgba(144,164,174,0.10)"},rainy:{color:"#0288d1",tint:"rgba(2,136,209,0.10)"},pouring:{color:"#1565c0",tint:"rgba(21,101,192,0.12)"},snowy:{color:"#0288d1",tint:"rgba(3,169,244,0.10)"},"snowy-rainy":{color:"#039be5",tint:"rgba(0,172,193,0.10)"},hail:{color:"#0277bd",tint:"rgba(2,119,189,0.11)"},lightning:{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"},"lightning-rainy":{color:"#7e57c2",tint:"rgba(126,87,194,0.11)"},windy:{color:"#00acc1",tint:"rgba(0,172,193,0.07)"},"windy-variant":{color:"#00acc1",tint:"rgba(0,172,193,0.07)"}}[t]||{color:"var(--primary-color)",tint:"rgba(120,144,156,0.04)"}}_precipitationForecast(e){let t=this._hourlySeries(),i=t?.forecast||[];if(!i.length)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let r=i.map(n=>{let c=new Date(n.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}),d=String(n.condition||""),p=this._hourForecastVisual(d),u=Number.isFinite(n.temperature)?`${Math.round(n.temperature)}\xB0`:"\u2013",f=Number.isFinite(n.precipitation_probability)?Math.round(n.precipitation_probability):null,m=Number.isFinite(n.precipitation)?n.precipitation:null,h=f!==null?`
            <div class="hour-precip">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              ${f} %
            </div>
          `:"",_=Number.isFinite(m)&&m>0?`
            <div class="hour-amount">
              ${F(m,1)} mm
            </div>
          `:"",v=this._precipitationTypeVisual(n.precipitation_category,e),y=v?`
          <div
            class="hour-type"
            style="color:${v.color}"
            title="${l(v.label)}"
          >
            <ha-icon icon="${v.icon}"></ha-icon>
            <span>${l(v.label)}</span>
          </div>
        `:"";return`
        <div
          class="hour"
          style="background:${this._tint(p.tint)}"
          title="${l(a(e,d))}"
        >
          <div class="hour-time">${l(c)}</div>
          <ha-icon
            class="hour-icon"
            icon="${ge(d)}"
            style="color:${p.color}"
          ></ha-icon>
          <div class="hour-temp">${l(u)}</div>
          ${h}
          ${_}
          ${y}
        </div>
      `}).join("");return`
      <div class="forecast-head">
        <div class="section-title" style="margin:0">
          ${l(a(e,"view_precipitation"))}
        </div>
        <div class="forecast-sub">
          ${l(a(e,"next_12_hours"))}
        </div>
      </div>
      <div class="hours">${r}</div>
      ${this._seriesMeta(t,e)}
    `}_dailyForecast(e){let t=this._forecast.get("daily"),i=(t?.forecast||[]).slice(0,7);if(!i.length)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let r=e==="sv"?"sv-SE":"en-GB",n=i.map((o,c)=>{let d=new Date(o.datetime),p=c===0?e==="sv"?"Idag":"Today":d.toLocaleDateString(r,{weekday:"short"}).replace(".",""),u=d.toLocaleDateString(r,{day:"numeric",month:"numeric"}),f=Number.isFinite(o.temperature)?`${Math.round(o.temperature)}\xB0`:"\u2013",m=Number.isFinite(o.templow)?`${Math.round(o.templow)}\xB0`:"",h=Number.isFinite(o.precipitation_probability)?`${Math.round(o.precipitation_probability)} %`:"\u2013",_=o.condition==="partlycloudy"?{color:"#f9a825",tint:"rgba(249,168,37,0.07)"}:this._hourForecastVisual(o.condition);return`<div class="day" style="background:${this._tint(_.tint)}"><div class="day-name">${l(p)}</div><div class="day-date">${l(u)}</div><ha-icon style="color:${_.color}" icon="${ge(o.condition)}"></ha-icon><div class="day-condition" style="color:${_.color}">${l(o.condition?a(e,o.condition):"\u2013")}</div><div class="day-temp">${l(f)}<span class="day-low">${l(m)}</span></div><div class="hour-sub">\u{1F4A7} ${l(h)}</div></div>`}).join("");return`<div class="forecast-head"><div class="section-title" style="margin:0"><ha-icon icon="mdi:calendar-week"></ha-icon>${l(a(e,"view_forecast"))}</div><div class="forecast-sub">${l(a(e,"today_plus_6"))}</div></div><div class="forecast-days">${n}</div>`+this._seriesMeta(t,e)}_windTile(e,t,i){let r=V[e]||{};return`
      <div class="tile wind-tile"${t?.entityId?` data-more-info="${l(t.entityId)}"`:""}>
        <div class="tile-head">
          <ha-icon
            icon="${r.icon||"mdi:information-outline"}"
          ></ha-icon>
          <span>${l(a(i,e))}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_wind(e){let t=this._resolver.resolve("wind_speed"),i=this._resolver.resolve("wind_gust"),r=this._resolver.resolve("wind_bearing"),n=this._resolver.resolve("pressure"),o=this._resolver.resolve("visibility"),c=this._resolver.resolve("humidity");return`
      <div class="section-title">
        <ha-icon icon="mdi:weather-windy"></ha-icon>
        ${l(a(e,"view_wind"))}
      </div>
      <div class="wind-grid">
        ${this._windTile("wind_speed",t,e)}
        ${this._windTile("wind_gust",i,e)}
        ${this._windTile("wind_bearing",r,e)}
        ${this._windTile("pressure",n,e)}
        ${this._windTile("visibility",o,e)}
        ${this._windTile("humidity",c,e)}
      </div>
    `}_pressure(e){let t=this._resolver.resolve("pressure"),i=this._hourlySeries(),r=(i?.forecast||[]).filter(o=>Number.isFinite(o.pressure)),n="";if(r.length>=2){let m=r.map(b=>b.pressure),h=Math.min(...m),_=Math.max(...m),v=h-1,y=_+1,k=Math.max(2,y-v),$=564,g=94,T=r.map((b,A)=>{let H=28+A*$/Math.max(1,r.length-1),j=22+(y-b.pressure)/k*g,le=new Date(b.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"});return{x:H,y:j,value:b.pressure,time:le}}),E=T.map(b=>`${b.x},${b.y}`).join(" "),x=T.map((b,A)=>A===0||A===T.length-1||A%3===0?`<circle cx="${b.x}" cy="${b.y}" r="3.5" fill="var(--primary-color)"/><text x="${b.x}" y="${b.y-8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--primary-text-color)">${Math.round(b.value)}</text><text x="${b.x}" y="140" text-anchor="middle" font-size="9" fill="var(--secondary-text-color)">${l(b.time)}</text>`:`<circle cx="${b.x}" cy="${b.y}" r="3" fill="var(--primary-color)"/>`).join("");n=`<div class="forecast-sub">${l(a(e,"next_12_hours"))} \xB7 ${Math.round(h)}\u2013${Math.round(_)} mbar</div><svg class="temp-chart" viewBox="0 0 620 150"><line x1="28" y1="116" x2="592" y2="116" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${E}" fill="none" stroke="var(--primary-color)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>${x}</svg>`+this._seriesMeta(i,e)}return`
      <div class="section-title">
        <ha-icon icon="mdi:gauge"></ha-icon>
        ${l(a(e,"view_pressure"))}
      </div>

      ${t?`<div class="main pressure-main"><div>
            <div class="big">${l(this._formatReading("pressure",t,e))}</div>
            ${this._meta(t,e)}
          </div></div>`:`<div class="empty">${l(a(e,"no_data"))}</div>`}

      ${n}

      <div class="footer">
        <span></span>
        <span>${He}</span>
      </div>
    `}_tint(e,t="var(--secondary-background-color)"){return this._config.dynamic_backgrounds===!1?t:Ve(e,t)}_extraMeta(e,t){if(!e)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}"></span>`:"",r=this._config.show_sources?l(e.source||""):"";return!i&&!r?"":`<div class="meta">${i}${r}</div>`}_sky(e){let t=Oe(this._hass,this._config),i=t.sun?.state==="above_horizon",r=i?t.sun?.nextSetting:t.sun?.nextRising,n=r?new Date(r).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",o=t.uv?.value,c=Number.isFinite(o)?o<3?a(e,"uv_low"):o<6?a(e,"uv_moderate"):o<8?a(e,"uv_high"):o<11?a(e,"uv_very_high"):a(e,"uv_extreme"):a(e,"missing"),d=t.aurora?.value,p=It(o),u=Tt(d),f=Number.isFinite(d)?d<5?a(e,"aurora_very_low"):d<20?a(e,"aurora_low"):d<40?a(e,"aurora_possible"):d<70?a(e,"aurora_good"):a(e,"aurora_very_good"):a(e,"missing"),h={new_moon:["mdi:moon-new","moon_new"],waxing_crescent:["mdi:moon-waxing-crescent","moon_waxing_crescent"],first_quarter:["mdi:moon-first-quarter","moon_first_quarter"],waxing_gibbous:["mdi:moon-waxing-gibbous","moon_waxing_gibbous"],full_moon:["mdi:moon-full","moon_full"],waning_gibbous:["mdi:moon-waning-gibbous","moon_waning_gibbous"],last_quarter:["mdi:moon-last-quarter","moon_last_quarter"],waning_crescent:["mdi:moon-waning-crescent","moon_waning_crescent"]}[t.moon?.phase]||["mdi:moon-waning-crescent","missing"];return`
      <div class="section-title">
        <ha-icon icon="mdi:weather-sunset"></ha-icon>
        ${l(a(e,"view_sky"))}
      </div>

      <div class="extra-grid">
        <div class="extra-tile" style="background:${this._tint(i?"rgba(249,168,37,0.08)":"rgba(126,87,194,0.08)")}"${t.sun?.entityId?` data-more-info="${l(t.sun.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="${i?"mdi:white-balance-sunny":"mdi:weather-night"}"></ha-icon>${l(a(e,"sun"))}</div>
          <div class="extra-value">${l(i?a(e,"sun_up"):a(e,"sun_down"))}</div>
          <div class="extra-sub">${l(i?a(e,"sunset"):a(e,"sunrise"))}: ${l(n)}${Number.isFinite(t.sun?.elevation)?` \xB7 ${t.sun.elevation.toFixed(1)}\xB0`:""}</div>
          ${this._extraMeta(t.sun,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint("rgba(92,107,192,0.08)")}"${t.moon?.entityId?` data-more-info="${l(t.moon.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="${h[0]}"></ha-icon>${l(a(e,"moon"))}</div>
          <div class="extra-value">${l(a(e,h[1]))}</div>
          <div class="extra-sub">${l(a(e,"moon_phase"))}</div>
          ${this._extraMeta(t.moon,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint(p.tint)}"${t.uv?.entityId?` data-more-info="${l(t.uv.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="mdi:weather-sunny-alert" style="color:${p.color}"></ha-icon>UV-index</div>
          <div class="extra-value">${Number.isFinite(o)?l(F(o,1)):"\u2013"}</div>
          <div class="extra-sub" style="color:${p.color};font-weight:600">${l(c)}</div>
          ${this._extraMeta(t.uv,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint(u.tint)}"${t.aurora?.entityId?` data-more-info="${l(t.aurora.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="mdi:aurora" style="color:${u.color}"></ha-icon>${l(a(e,"aurora"))}</div>
          <div class="extra-value">${Number.isFinite(d)?`${Math.round(d)} %`:"\u2013"}</div>
          <div class="extra-sub" style="color:${u.color};font-weight:600">${l(f)}</div>
          ${this._extraMeta(t.aurora,e)}
        </div>
      </div>
    `}_riskMetric(e,t,i,r){return`
      <div class="risk-metric">
        <ha-icon icon="${e}" style="color:${r}"></ha-icon>
        <div class="risk-metric-label">${l(t)}</div>
        <div class="risk-metric-value">${l(i)}</div>
      </div>
    `}_frostDetail(e,t){if(!e?.active||!e.timeline?.length)return"";let i=[{title:a(t,"risk_none"),text:a(t,"frost_none_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",icon:"mdi:shield-check-outline"},{title:a(t,"risk_low"),text:a(t,"frost_low_text"),color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:snowflake-thermometer"},{title:a(t,"risk_elevated"),text:a(t,"frost_elevated_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:snowflake-alert"},{title:a(t,"risk_high"),text:a(t,"frost_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.11)",icon:"mdi:car-brake-alert"},{title:a(t,"risk_very_high"),text:a(t,"frost_very_high_text"),color:"#8e24aa",tint:"rgba(142,36,170,0.13)",icon:"mdi:alert-octagon"}][Math.max(0,Math.min(4,e.level))],r=f=>f==null?["#78909c","rgba(120,144,156,0.10)"]:[["#43a047","rgba(67,160,71,0.07)"],["#039be5","rgba(3,155,229,0.09)"],["#fb8c00","rgba(251,140,0,0.11)"],["#e53935","rgba(229,57,53,0.12)"],["#8e24aa","rgba(142,36,170,0.14)"]][Math.max(0,Math.min(4,f||0))],n=t==="sv"?"sv-SE":"en-GB",o=e.first?.datetime?new Date(e.first.datetime).toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):null,c={ice_forecast:a(t,"frost_reason_ice"),precip_freezing:a(t,"frost_reason_precip"),below_zero:a(t,"frost_reason_below_zero"),cold_humid:a(t,"frost_reason_cold_humid"),near_dewpoint:a(t,"frost_reason_dewpoint"),freezing_rain:a(t,"frost_reason_freezing_rain"),freezing_drizzle:a(t,"frost_reason_freezing_drizzle"),road_surface_freezing:a(t,"frost_reason_road_surface"),rain_after_freeze:a(t,"frost_reason_rain_after_freeze")},d=e.timeline.slice(0,12).map(f=>{let[m,h]=r(f.risk),_=new Date(f.datetime).toLocaleTimeString(n,{hour:"2-digit"}),v=Number.isFinite(f.temp)?`${Math.round(f.temp)}\xB0`:"\u2013";return`
          <div class="risk-hour" style="background:${this._tint(h)}">
            <div class="risk-hour-time">${l(_)}</div>
            <div class="risk-hour-value" style="color:${m}">${l(v)}</div>
            <div class="risk-hour-dot" style="background:${m}"></div>
          </div>
        `}).join(""),p=Number.isFinite(e.minSpread)?e.minSpread<=.5?"#fb8c00":e.minSpread<=1.5?"#00acc1":"#039be5":"#78909c",u=["legacy_hourly","provider_hourly_sensors"].includes(e.forecastSourceKind)?"mm/h":"mm";return`
      <div class="risk-detail" style="background:${this._tint(i.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="${i.icon}" style="color:${i.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${i.color}">
              ${l(i.title)}
            </div>
            <div class="risk-detail-text">
              ${l(i.text)}
              ${o?`<br>${l(a(t,"first_signal"))} <b>${l(o)}</b>${e.first?.reason?` \xB7 ${l(c[e.first.reason]||e.first.reason)}`:""}`:""}
            </div>
          </div>
        </div>

        <div class="risk-timeline">${d}</div>

        <div class="risk-metrics">
          ${this._riskMetric("mdi:thermometer-low",a(t,"lowest"),Number.isFinite(e.minTemp)?`${F(e.minTemp,1)} \xB0C`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:water-thermometer-outline",a(t,"dew_margin"),Number.isFinite(e.minSpread)?`${F(e.minSpread,1)} \xB0C`:"\u2013",p)}
          ${this._riskMetric("mdi:weather-rainy",a(t,"max_rain"),Number.isFinite(e.maxRain)?`${F(e.maxRain,1)} ${u}`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:snowflake-alert",a(t,"ice_forecast"),Number.isFinite(e.maxIce)?`${F(e.maxIce,2)} ${e.iceUnit||"cm"}`:"\u2013",e.maxIce>0?"#e53935":"#43a047")}
          ${Number.isFinite(e.roadTemp)?this._riskMetric("mdi:road-variant",a(t,"road_temperature"),`${F(e.roadTemp,1)} \xB0C`,e.roadTemp<=.5?"#e53935":e.roadTemp<=2?"#fb8c00":"#43a047"):""}
        </div>

        <div class="risk-foot">
          ${l(a(t,Number.isFinite(e.roadTemp)?"frost_disclaimer_with_road":"frost_disclaimer"))}
          ${Number.isFinite(e.roadTemp)&&e.roadTempSource?` \xB7 ${l(e.roadTempSource)}`:""}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_fireInfo(e,t){return Number.isFinite(e)?e>=30?{level:a(t,"fire_extreme"),text:a(t,"fire_extreme_text"),color:"#c62828",tint:"rgba(198,40,40,0.13)",timelineTint:"rgba(198,40,40,0.15)"}:e>=20?{level:a(t,"fire_very_high"),text:a(t,"fire_very_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.12)",timelineTint:"rgba(229,57,53,0.13)"}:e>=10?{level:a(t,"fire_high"),text:a(t,"fire_high_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.12)",timelineTint:"rgba(251,140,0,0.12)"}:e>=5?{level:a(t,"fire_moderate"),text:a(t,"fire_moderate_text"),color:"#f9a825",tint:"rgba(249,168,37,0.11)",timelineTint:"rgba(249,168,37,0.10)"}:{level:a(t,"fire_low"),text:a(t,"fire_low_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",timelineTint:"rgba(67,160,71,0.07)"}:{level:a(t,"missing"),text:a(t,"fire_missing_text"),color:"#78909c",tint:"rgba(120,144,156,0.09)",timelineTint:"rgba(120,144,156,0.07)"}}_fireDetail(e,t){if(!e?.active)return"";let i=this._fireInfo(e.index,t),r=this._fireInfo(e.current,t),n=t==="sv"?"sv-SE":"en-GB",o=(e.timeline||[]).slice(0,12).map(d=>{let p=this._fireInfo(d.value,t),u=new Date(d.datetime).toLocaleTimeString(n,{hour:"2-digit"});return`
          <div class="risk-hour" style="background:${this._tint(p.timelineTint)}">
            <div class="risk-hour-time">${l(u)}</div>
            <div class="risk-hour-value" style="color:${p.color}">
              ${Number.isFinite(d.value)?Math.round(d.value):"\u2013"}
            </div>
            <div class="risk-hour-dot" style="background:${p.color}"></div>
          </div>
        `}).join(""),c=e.peak?.hour===0?a(t,"now"):e.peak?.datetime?new Date(e.peak.datetime).toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):"\u2013";return`
      <div class="risk-detail" style="background:${this._tint(i.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="mdi:fire-alert" style="color:${i.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${i.color}">
              ${l(i.level)}
            </div>
            <div class="risk-detail-text">
              ${l(i.text)}
            </div>
          </div>
        </div>

        ${o?`<div class="risk-timeline">${o}</div>`:""}

        <div class="risk-metrics" style="grid-template-columns:repeat(3,minmax(0,1fr))">
          ${this._riskMetric("mdi:fire",a(t,"now"),Number.isFinite(e.current)?F(e.current,1):"\u2013",r.color)}
          ${this._riskMetric("mdi:fire-alert",a(t,"max_12h"),Number.isFinite(e.index)?F(e.index,1):"\u2013",i.color)}
          ${this._riskMetric("mdi:clock-outline",a(t,"peak"),c,i.color)}
        </div>

        <div class="risk-foot">
          ${l(a(t,"fire_disclaimer"))}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_risks(e){let t=this._hourlySeries(),i=Pe(this._hass,this._config,t,this._backend?this._backend.frost():null),r=[["mdi:shield-check-outline","risk_none"],["mdi:snowflake-thermometer","risk_low"],["mdi:snowflake-alert","risk_elevated"],["mdi:car-brake-alert","risk_high"],["mdi:alert-octagon","risk_very_high"]],n=i.frost.available?r[i.frost.level]||r[0]:["mdi:help-circle-outline","missing"],o=i.frost.available===!0,c=i.fire.available===!0,d=i.thunder.available===!0,p=o?a(e,n[1]):a(e,"missing"),u=this._fireInfo(i.fire.index,e),f=c?u.level:a(e,"missing"),m=d?i.thunder.active?i.thunder.value>=70?a(e,"risk_high"):i.thunder.value>=40?a(e,"risk_elevated"):a(e,"risk_low"):a(e,"risk_not_relevant"):a(e,"missing");return`
      <div class="section-title">
        <ha-icon icon="mdi:shield-alert-outline"></ha-icon>
        ${l(a(e,"view_risks"))}
      </div>
      <div class="risk-grid">
        <div class="risk-card" style="background:${this._tint(Et(i.frost.level,o))}"${i.frost.entityId?` data-more-info="${l(i.frost.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="${n[0]}"></ha-icon>
          <div class="risk-name">${l(a(e,"frost_ice"))}</div>
          <div class="risk-state">${l(p)}</div>
          <div class="extra-sub">${Number.isFinite(i.frost.minTemp)?`${l(a(e,"minimum"))}: ${F(i.frost.minTemp,1)} \xB0C`:""}</div>
          ${this._extraMeta(i.frost,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(Ct(i.thunder.value,i.thunder.active,d))}"${i.thunder.entityId?` data-more-info="${l(i.thunder.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:weather-lightning"></ha-icon>
          <div class="risk-name">${l(a(e,"thunder"))}</div>
          <div class="risk-state">${l(m)}</div>
          <div class="extra-sub">${Number.isFinite(i.thunder.value)?`${Math.round(i.thunder.value)} %`:""}</div>
          ${this._extraMeta(i.thunder,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(At(i.fire.index,c))}"${i.fire.entityId?` data-more-info="${l(i.fire.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:fire-alert"></ha-icon>
          <div class="risk-name">${l(a(e,"fire_risk"))}</div>
          <div class="risk-state">${l(f)}</div>
          <div class="extra-sub">${Number.isFinite(i.fire.index)?`${l(a(e,"index"))}: ${F(i.fire.index,0)}`:""}</div>
          ${this._extraMeta(i.fire,e)}
        </div>
      </div>

      ${this._frostDetail(i.frost,e)}
      ${this._fireDetail(i.fire,e)}
    `}_alertPopupDate(e,t){let i=Date.parse(e||"");if(!Number.isFinite(i))return"";let r=new Date(i),c=t==="sv"?["Jan","Feb","Mar","Apr","Maj","Jun","Jul","Aug","Sep","Okt","Nov","Dec"]:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],d=new Date(r.toLocaleString("en-US",{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone})),p=d.getDate(),u=c[d.getMonth()],f=String(d.getHours()).padStart(2,"0"),m=String(d.getMinutes()).padStart(2,"0");return`${p} ${u} ${f}:${m}`}_alertPopupMarkdown(e,t){let i=e?.messages||[];if(!i.length)return t==="sv"?`## \u2705 Inga aktiva varningar

SMHI har inga aktiva v\xE4dervarningar eller informationsmeddelanden f\xF6r omr\xE5det.`:`## \u2705 No active warnings

SMHI has no active weather warnings or information messages for the area.`;let r=[];return i.forEach((n,o)=>{let c=t==="sv"?n.event_description_sv||n.descr||n.event_sv||n.event||a(t,"smhi_message"):n.event_description_en||n.event_en||n.descr||n.event||a(t,"smhi_message"),d=n.level||n.severity||n.code||"",p=t==="sv"?n.area_name_sv||n.area_name||n.area||"":n.area_name_en||n.area_name||n.area||"";r.push(`## ${c}`),(d||p)&&r.push(`**${[d,p].filter(Boolean).join(" \xB7 ")}**`);let u=n.start_local||n.start||n.start_raw;if(u&&r.push(`**${a(t,"from")}:** ${this._alertPopupDate(u,t)}`),n.end_is_open_ended)r.push(`**${a(t,"to")}:** ${a(t,"until_further_notice")}`);else{let m=n.end_local||n.end||n.end_raw;m&&r.push(`**${a(t,"to")}:** ${this._alertPopupDate(m,t)}`)}let f=Array.isArray(n.description_items)?n.description_items:[];for(let m of f){let h=t==="sv"?m.title_sv||m.title||"":m.title_en||m.title||"",_=t==="sv"?m.text_sv||m.text||"":m.text_en||m.text||"";h&&r.push(`### ${h}`),_&&r.push(String(_))}o<i.length-1&&r.push("---")}),r.join(`

`)}_openAlertsPopup(){let e=we(this._hass,this._config),t=U(this._hass),i=this._alertPopupMarkdown(e,t);if(this._hass?.services?.browser_mod?.popup&&typeof this._hass?.callService=="function"){this._hass.callService("browser_mod","popup",{title:a(t,"alerts_popup_title"),size:"wide",content:{type:"markdown",content:i}});return}e.alertsEntity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.alertsEntity},bubbles:!0,composed:!0}))}_alerts(e){let t=we(this._hass,this._config),i=c=>{let d=String(c?.code||c?.severity||c?.level||"").toUpperCase();return["RED","R\xD6D"].includes(d)?["#e53935","mdi:alert-octagon","R\xF6d"]:d==="ORANGE"?["#fb8c00","mdi:alert","Orange"]:["YELLOW","GUL"].includes(d)?["#ffb300","mdi:alert-outline","Gul"]:["#78909c","mdi:information-outline",a(e,"message")]},r={THUNDER:"mdi:weather-lightning",WIND:"mdi:weather-windy",SNOW:"mdi:weather-snowy",BLACK_ICE:"mdi:car-brake-alert",RAIN:"mdi:weather-pouring",FIRE:"mdi:fire-alert",HIGH_TEMPERATURES:"mdi:thermometer-high",FLOODING:"mdi:home-flood"},n=t.messages.slice(0,3).map(c=>{let d=i(c),p=c.event_description_sv||c.descr||c.event_sv||c.event||a(e,"smhi_message"),u=c.area_name_sv||c.area||"",f=r[c.event_code]||d[1],m=Array.isArray(c.description_items)?c.description_items:[],h=m.find(v=>v.code==="HAPPENS")||m.find(v=>v.code==="INCIDENT"),_=h?.text_sv||h?.text||"";return`
          <div
            class="alert-item"
            data-alert-popup
            role="button"
            tabindex="0"
            aria-label="${l(a(e,"open_full_alert"))}"
            style="border-left-color:${d[0]}"
          >
            <ha-icon icon="${f}" style="color:${d[0]}"></ha-icon>
            <div>
              <div class="alert-title">${l(p)}</div>
              <div class="alert-sub"><b style="color:${d[0]}">${l(d[2])}</b>${u?` \xB7 ${l(u)}`:""}</div>
              ${_?`<div class="alert-sub">${l(_)}</div>`:""}
            </div>
          </div>
        `}).join(""),o=t.available?`
          <div class="alert-item" style="border-left-color:var(--success-color,#43a047)">
            <ha-icon icon="mdi:check-circle-outline" style="color:var(--success-color,#43a047)"></ha-icon>
            <div><div class="alert-title">${l(a(e,"no_active_alerts"))}</div></div>
          </div>
        `:`
          <div class="alert-item">
            <ha-icon icon="mdi:help-circle-outline"></ha-icon>
            <div><div class="alert-title">${l(a(e,"missing"))}</div></div>
          </div>
        `;return`
      <div class="module-tint" style="background:${this._tint(Dt(t),"transparent")};border-radius:12px;padding:2px">
      <div class="section-title">
        <ha-icon icon="mdi:hazard-lights"></ha-icon>
        ${l(a(e,"view_alerts"))}
      </div>
      <div class="forecast-sub" style="margin-bottom:10px">
        ${t.warnings} ${l(a(e,"warnings"))} \xB7
        ${t.messagesCount} ${l(a(e,"messages"))}
        ${t.severity?` \xB7 ${l(t.severity)}`:""}
      </div>
      <div class="alert-list">
        ${n||o}
      </div>
      ${this._extraMeta(t,e)}
      </div>
    `}_airQuality(e){let t=qe(this._hass,this._config),i=t.aqi,r=Number.isFinite(i)?i<=50?[a(e,"aqi_good"),"#43a047"]:i<=100?[a(e,"aqi_moderate"),"#f9a825"]:i<=150?[a(e,"aqi_sensitive"),"#fb8c00"]:i<=200?[a(e,"aqi_unhealthy"),"#e53935"]:i<=300?[a(e,"aqi_very_unhealthy"),"#8e24aa"]:[a(e,"aqi_hazardous"),"#7f1d1d"]:[a(e,"missing"),"#78909c"],n=c=>{let d={o3:"O\u2083",no2:"NO\u2082",so2:"SO\u2082",co:"CO",pm10:"PM10",pm25:"PM2.5",neph:"NEPH"},p=String(c||"").toLowerCase().trim();return d[p]||c||"\u2013"},o=(c,d)=>`
      <div class="pollutant">
        <span class="extra-sub">${c}</span>
        <strong>${Number.isFinite(d)?l(F(d,Number.isInteger(d)?0:1)):"\u2013"}</strong>
      </div>
    `;return`
      <div class="module-tint" style="background:${this._tint(Lt(i),"transparent")};border-radius:12px;padding:2px">
      <div class="section-title">
        <ha-icon icon="mdi:air-filter"></ha-icon>
        ${l(a(e,"view_air_quality"))}
      </div>
      <div class="aqi-hero"${t.entities.aqi?` data-more-info="${l(t.entities.aqi)}"`:""}>
        <div>
          <div class="aqi-number" style="color:${r[1]}">${Number.isFinite(i)?Math.round(i):"\u2013"}</div>
          <div class="extra-sub" style="text-align:center">AQI</div>
        </div>
        <div>
          <div class="extra-value" style="color:${r[1]}">${l(r[0])}</div>
          <div class="extra-sub">${l(a(e,"dominant_pollutant"))}</div>
          <div style="font-size:15px;font-weight:650;margin-top:3px">${l(n(t.dominant))}</div>
        </div>
      </div>
      <div class="pollutants">
        ${o("O\u2083",t.o3)}
        ${o("NO\u2082",t.no2)}
        ${o("PM2.5",t.pm25)}
        ${o("PM10",t.pm10)}
      </div>
      ${t.station?`<div class="extra-sub" style="margin-top:8px">${l(t.station)}</div>`:""}
      ${this._extraMeta(t,e)}
      </div>
    `}_comparison(e){let t=this._backend?this._backend.comparison():We(this._hass,this._config),i=[];t.consensus.temperature&&i.push(`<div class="consensus-chip"><b>${l(a(e,"consensus_temperature"))}</b> ${F(t.consensus.temperature.value,1)} \xB0C</div>`),t.consensus.wind&&i.push(`<div class="consensus-chip"><b>${l(a(e,"consensus_wind"))}</b> ${F(t.consensus.wind.value,1)} m/s</div>`);let r=(o,c=1)=>Number.isFinite(o)?F(o,c):"\u2013",n=t.providers.map(o=>`
      <tr data-more-info="${l(o.entityId)}">
        <td>
          <span class="dot ${o.freshness?.status||"unknown"}"></span>
          ${l(o.source)}
          ${o.modelFamily?`<div class="diag-sub">${l(o.modelFamily)}${o.implementation?` \xB7 ${l(o.implementation)}`:""}</div>`:""}
        </td>
        <td>${r(o.values.temperature,1)}\xB0</td>
        <td>${r(o.values.wind_speed,1)}</td>
        <td>${r(o.values.pressure,0)}</td>
        <td>${r(o.values.cloud_coverage,0)}%</td>
      </tr>
    `).join("");return`
      <div class="section-title">
        <ha-icon icon="mdi:compare-horizontal"></ha-icon>
        ${l(a(e,"view_comparison"))}
      </div>
      ${i.length?`<div class="consensus-row">${i.join("")}</div>`:""}
      <div class="comparison-wrap">
      <table class="comparison">
        <thead>
          <tr>
            <th>${l(a(e,"source"))}</th>
            <th>\xB0C</th>
            <th>m/s</th>
            <th>mbar</th>
            <th>% \u2601</th>
          </tr>
        </thead>
        <tbody>
          ${n||`<tr><td colspan="5">${l(a(e,"no_data"))}</td></tr>`}
        </tbody>
      </table>
      </div>
    `}_diagnostics(e){let t=this._resolver.baseProvider(),i=de.map(o=>({param:o,reading:this._resolver.resolve(o)})),r=i.filter(o=>o.reading).length,n=i.map(({param:o,reading:c})=>{let d=c?l(this._formatReading(o,c,e)):`<span style="color:var(--secondary-text-color)">${l(a(e,"missing"))}</span>`,p=c?this._meta(c,e):'<div class="meta"><span class="dot unknown"></span></div>';return`
        <div class="diag-row">
          <div>
            <div class="diag-name">${l(a(e,o))}</div>
            <div class="diag-sub">${l(c?.entityId||"\u2014")}</div>
          </div>
          <div class="diag-value">
            ${d}
            ${p}
          </div>
        </div>
      `}).join("");return`
      <div class="section-title">
        <ha-icon icon="mdi:stethoscope"></ha-icon>
        ${l(a(e,"view_diagnostics"))}
      </div>
      <div class="secondary" style="margin-bottom:8px">
        ${l(a(e,"data_coverage"))}: <b>${r}/${de.length}</b>
        \xB7 ${l(t.label)} \xB7 ${He}
      </div>
      <div class="diag">${n}</div>
    `}_trafficWeather(e){let t=this._traffic,i=`<div class="section-title"><ha-icon icon="mdi:road-variant"></ha-icon>${l(a(e,"view_traffic_weather"))}</div>`;if(t.status!=="ready"||!t.stations.length){let c=t.status==="error"?"traffic_registry_error":t.status==="ready"?"traffic_no_stations":"traffic_loading";return i+`<div class="empty">${l(a(e,c))}</div>`}let r=e==="sv"?"sv-SE":"en-GB",n=c=>c===null||!Number.isFinite(c)?"\u2013":new Date(c).toLocaleString(r,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}),o=t.stations.map(c=>{let d=Ce(c,this._hass),p=[...me,...Object.keys(c.fields).filter(w=>w.startsWith("extra:")).map(w=>[w,null,"mdi:gauge"])],u=w=>{let z=c.fields[w],N=P(this._hass,z),S=N?.attributes?.unit_of_measurement||"",M=N&&String(N.state).trim()!==""?Number(N.state):NaN,O="\u2013";if(N&&w==="precipitation"){let ie="traffic_precip_"+N.state,be=a(e,ie);O=be===ie?N.state:be}else Number.isFinite(M)?O=w==="wind_direction"&&S==="\xB0"?he(M,S)===null?"\u2013":pe(M,e)+" "+Math.round(M)+"\xB0":F(M,["humidity","visible_distance"].includes(w)?0:w==="precipitation_amount"?2:1)+(S?" "+S:""):N&&w.startsWith("extra:")&&(O=N.state);return{id:z,n:M,unit:S,display:O}},f=w=>{let z=he(w.n,w.unit);return z===null?"":`<span class="traffic-compass" title="${l(a(e,"traffic_wind_from"))}"><ha-icon icon="mdi:arrow-up" style="transform:rotate(${z}deg)"></ha-icon></span>`},m=([w,z,N])=>{let S=u(w),M=["road_temp","air_temp","dew_point"].includes(w)?De(S.n,S.unit,w==="road_temp"):null,O=z?a(e,z):this._hass.states[S.id]?.attributes?.friendly_name||S.id,ie=M?.warning?`<div class="traffic-warning" style="color:var(--warning-color,#e5a000)"><ha-icon icon="mdi:alert-outline"></ha-icon>${l(a(e,"traffic_near_freezing"))}</div>`:"";return`<div class="tile traffic-tile" style="${M?"background:"+this._tint(M.tint):""}" data-more-info="${l(S.id)}"><div class="tile-head"><ha-icon icon="${N}" style="${M?"color:"+M.color:""}"></ha-icon>${l(O)}</div><div class="tile-value">${w==="wind_direction"?f(S):""}${l(S.display)}</div>${ie}</div>`},h=new Set(["precipitation","precipitation_amount","wind_speed","wind_direction"]),_=p.filter(([w])=>c.fields[w]&&!h.has(w)),v=_.filter(([w])=>["road_temp","air_temp","dew_point"].includes(w)).map(m),y=_.filter(([w])=>!["road_temp","air_temp","dew_point"].includes(w)).map(m),k=u("precipitation"),$=u("precipitation_amount"),g=u("wind_speed"),T=u("wind_direction"),E=(w,z,N,S,M="")=>{if(!w.id&&!z.id)return"";let O=w.id?w:z;return`<div class="tile traffic-tile traffic-combined"><div class="tile-head" data-more-info="${l(O.id)}"><ha-icon icon="${S}"></ha-icon>${l(a(e,N))}</div><div class="tile-value" data-more-info="${l(O.id)}">${w.id?"":M}${l(O.display)}</div>${w.id&&z.id?`<div class="traffic-subvalue" data-more-info="${l(z.id)}">${M}${l(z.display)}</div>`:""}</div>`},x=[...v,E($,k,"precipitation","mdi:weather-rainy"),E(g,T,"wind_speed","mdi:weather-windy",f(T)),...y].join(""),b=this._config.show_freshness!==!1?`<span class="dot ${d.status}"></span>`:"",A=d.basis==="measurement"?"traffic_measured":d.basis==="modified"?"traffic_modified":"traffic_ha_updated",H=d.basis==="measurement"?d.measured:d.basis==="modified"?d.modified:d.updated,j=d.basis==="measurement"?c.fields.measure_time:d.basis==="modified"?c.fields.modified_time:null,le=n(H),q=Le(c,t.cameras,this._config.traffic_cameras),X=!!(q&&this._trafficOpen.has(c.id)),Ge=q?`<button class="traffic-camera-toggle" data-traffic-camera="${l(c.id)}" aria-expanded="${X}" aria-label="${l(a(e,X?"traffic_camera_hide":"traffic_camera_show"))}" title="${l(a(e,X?"traffic_camera_hide":"traffic_camera_show"))}"><ha-icon icon="${X?"mdi:camera-off-outline":"mdi:camera-outline"}"></ha-icon></button>`:"",ye="";if(X){let w=Re(q,this._hass),z=P(this._hass,q.entityId),N=Date.parse(P(this._hass,q.fields.photo_time)?.state),S=P(this._hass,q.fields.direction),M=z?.attributes?.location||z?.attributes?.description||"";ye=`<div class="traffic-camera-panel"><div class="traffic-station-name">${l(q.name)}</div>${w?`<img data-traffic-image="${l(c.id)}" data-more-info="${l(q.entityId)}" data-src="${l(w)}" alt="${l(q.name)}"><div class="traffic-camera-error" hidden>${l(a(e,"traffic_camera_unavailable"))}</div>`:`<div class="traffic-camera-error">${l(a(e,"traffic_camera_unavailable"))}</div>`}<div class="traffic-meta">${l(a(e,"traffic_photo_time"))}: ${l(n(N))}${S?" \xB7 "+l(a(e,"traffic_camera_direction"))+": "+l(S.state)+"\xB0":""}</div>${M?`<div class="traffic-camera-description">${l(M)}</div>`:""}</div>`}let Je=d.basis==="measurement"&&c.fields.modified_time?`<div class="traffic-meta" data-more-info="${l(c.fields.modified_time)}">${l(a(e,"traffic_modified"))}: ${l(n(d.modified))}</div>`:"";return`<div class="traffic-station"><div class="traffic-station-name"><span>${l(c.name)}</span><div class="traffic-station-tools"><span class="traffic-meta" title="${l(a(e,A))}" ${j?`data-more-info="${l(j)}"`:""}>${b}${l(le)}</span>${Ge}</div></div><div class="traffic-grid">${x}</div>${Je}${ye}</div>`}).join("");return i+o+'<div class="traffic-attribution">Data provided by Trafikverket</div>'}_render(){let e=this._config?.view==="traffic_weather";if(!this._hass||!e&&(!G(this._config)&&!this._config?.weather_entity||!this._resolver))return;let t=U(this._hass),i=this._config.view||"overview",r;i==="traffic_weather"?r=this._trafficWeather(t):i==="temperature"?r=this._temperatureForecast(t):i==="precipitation"?r=this._precipitationForecast(t):i==="forecast"?r=this._dailyForecast(t):i==="wind"?r=this._wind(t):i==="pressure"?r=this._pressure(t):i==="sky"?r=this._sky(t):i==="risks"?r=this._risks(t):i==="alerts"?r=this._alerts(t):i==="air_quality"?r=this._airQuality(t):i==="comparison"?r=this._comparison(t):i==="diagnostics"?r=this._diagnostics(t):r=this._overview(t),this.style.removeProperty("display");let n="";if(i==="overview"&&this._config.dynamic_backgrounds!==!1){let c=this._resolver.resolve("temperature"),d=Ue(c?.value);n=`background:${Ve(d.tint,"var(--ha-card-background,var(--card-background-color))")}`}let o=new Map([...this.shadowRoot.querySelectorAll("img[data-traffic-image]")].map(c=>[c.dataset.trafficImage,c]));this.shadowRoot.innerHTML=`<style>${zt}</style><ha-card style="${n}">${r}</ha-card>`;for(let c of this.shadowRoot.querySelectorAll("img[data-traffic-image]")){let d=o.get(c.dataset.trafficImage),p=c.nextElementSibling,u=f=>{c.hidden=f,p&&(p.hidden=!f)};d&&d.getAttribute("src")===c.dataset.src?(c.replaceWith(d),d.onload=()=>{d.hidden=!1,p&&(p.hidden=!0)},d.onerror=()=>{d.hidden=!0,p&&(p.hidden=!1)},d.complete&&d.naturalWidth===0&&(d.hidden=!0,p&&(p.hidden=!1))):(c.onload=()=>u(!1),c.onerror=()=>u(!0),c.src=c.dataset.src)}}};var Ot=["temperature","apparent_temperature","humidity","cloud_coverage","wind_speed","wind_gust","pressure","visibility","dew_point","precipitation"],Pt=[["sun_entity","editor_sun"],["moon_entity","editor_moon"],["uv_entity","editor_uv"],["aurora_entity","editor_aurora"],["frost_risk_entity","editor_frost"],["road_temperature_entity","editor_road_temperature"],["fire_risk_entity","editor_fire"],["thunder_risk_entity","editor_thunder"],["alerts_status_entity","editor_alerts_status"],["alerts_entity","editor_alerts"],["aqi_entity","editor_aqi"],["dominant_pollutant_entity","editor_dominant"],["ozone_entity","editor_ozone"],["no2_entity","editor_no2"],["pm25_entity","editor_pm25"],["pm10_entity","editor_pm10"]],Be=`
  :host{display:block;padding:4px 0}
  .wrap{display:grid;gap:14px}
  .row{display:grid;gap:6px}
  label{font-size:12px;color:var(--secondary-text-color)}
  select{box-sizing:border-box;width:100%;min-height:44px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color);padding:8px 10px;font:inherit}
  .toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:42px}
  .toggle span{font-size:13px}
  details{border-top:1px solid var(--divider-color);padding-top:12px}
  summary{cursor:pointer;font-weight:650;font-size:13px}
  .hint{font-size:11px;color:var(--secondary-text-color);line-height:1.4;margin-top:6px}
  .param{padding:12px 0;border-top:1px solid var(--divider-color)}
  .param:first-of-type{border-top:0}
  .param-title{font-size:12px;font-weight:650;margin-bottom:8px}
  .cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  @media(max-width:520px){.cols{grid-template-columns:1fr}}
`,ae=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._config={},this._rendered=!1,this._regionalSignature="",this._traffic=new J(()=>{if(this._config?.view==="traffic_weather"){let e=JSON.stringify([this._traffic.stations,this._traffic.cameras,this._traffic.status]);e!==this._regionalSignature&&(this._regionalSignature=e,this._render())}else this._syncRegionalOptions()}),this.shadowRoot.addEventListener("change",e=>this._onChange(e)),this.shadowRoot.addEventListener("value-changed",e=>this._onValueChanged(e))}set hass(e){this._hass=e,this._traffic.refresh(e),this._rendered?(this._syncPickers(),this._syncRegionalOptions()):this._render()}get hass(){return this._hass}setConfig(e){this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],...e||{}},this._traffic.refresh(this._hass),this._render()}connectedCallback(){this._traffic.refresh(this._hass)}disconnectedCallback(){this._traffic.disconnect(),this._regionalSignature=""}_regionalOptions(){return Te(this._hass,this._traffic.modules,this._config?.view)}_regionalOptionMarkup(e){return this._regionalOptions().filter(t=>t.visible).map(t=>`<option data-regional-view="${t.id}" value="${t.view}" ${this._config.view===t.view?"selected":""}>${a(e,t.labelKey)}</option>`).join("")}_syncRegionalOptions(){let e=this.shadowRoot.querySelector('select[data-field="view"]');if(!e)return;let t=U(this._hass),i=this._regionalOptions(),r=i.filter(d=>d.visible),n=r.map(d=>d.view),o=[...e.querySelectorAll("option[data-regional-view]")];if(o.map(d=>d.value).join("|")!==n.join("|")){let d=this._config.view;o.forEach(u=>u.remove());let p=[...e.options].find(u=>u.value==="diagnostics");for(let u of r){let f=e.ownerDocument.createElement("option");f.dataset.regionalView=u.id,f.value=u.view,f.textContent=a(t,u.labelKey),e.insertBefore(f,p||null)}e.value=d}let c=this.shadowRoot.querySelector("[data-regional-hint]");if(c){let d=this._traffic.status==="ready"?i.filter(p=>p.local&&!p.available&&!p.visible):[];c.textContent=d.map(p=>a(t,p.setupHintKey)).join(" "),c.hidden=!d.length}}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...e}},bubbles:!0,composed:!0}))}_setField(e,t){let i={...this._config};t===""||t==null?delete i[e]:i[e]=t,this._emit(i)}_setOverviewMetric(e,t){let i=JSON.parse(JSON.stringify(this._config||{})),r=["humidity","cloud_coverage","dew_point","precipitation"],n=Array.isArray(i.overview_metrics)?[...i.overview_metrics]:[...r];n[e]=t,i.overview_metrics=n.slice(0,4),this._emit(i)}_setParam(e,t,i){var n;let r=JSON.parse(JSON.stringify(this._config||{}));r.parameters||(r.parameters={}),(n=r.parameters)[e]||(n[e]={}),t==="primary"?i?r.parameters[e].primary=i:delete r.parameters[e].primary:t==="fallback1"&&(r.parameters[e].fallbacks=i?[i]:[],i||delete r.parameters[e].fallbacks),!r.parameters[e].primary&&!(r.parameters[e].fallbacks||[]).length&&delete r.parameters[e],Object.keys(r.parameters).length||delete r.parameters,this._emit(r)}_onChange(e){let t=e.target,i=t?.dataset?.field;if(!(!i&&!t?.dataset?.trafficStation)){if(t?.dataset?.trafficStation){let r=t.dataset.trafficStation,n={...this._config.traffic_cameras||{}};t.value===""?delete n[r]:n[r]=t.value;let o={...this._config,traffic_cameras:n};Object.keys(n).length||delete o.traffic_cameras,this._emit(o);return}if(t?.dataset?.overviewIndex!=null){this._setOverviewMetric(Number(t.dataset.overviewIndex),t.value);return}if(!(t?.dataset?.param||t?.tagName?.toLowerCase()==="ha-entity-picker")){if(["show_sources","show_freshness","use_fallbacks","dynamic_backgrounds"].includes(i)){this._setField(i,!!t.checked);return}this._setField(i,t.value),(i==="data_mode"||i==="view")&&this._render()}}}_onValueChanged(e){let t=e.target,i=t?.dataset?.field,r=t?.dataset?.param,n=e.detail?.value||"";r&&i?this._setParam(r,i,n):i&&this._setField(i,n)}_picker(e,t,i=null){return`
      <ha-entity-picker
        data-field="${e}"
        ${i?`data-param="${i}"`:""}
        value="${t||""}"
      ></ha-entity-picker>
    `}_syncPickers(){this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this._hass;let t=e.dataset.field;t==="weather_entity"||t.startsWith("fallback_weather")?e.includeDomains=["weather"]:t.startsWith("backend_")&&(e.includeDomains=["sensor"])})}_render(){let e=U(this._hass),t=this._config||{},i=t.view==="traffic_weather",r=G(t),n=["humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","visibility","pressure"],c=(Array.isArray(t.overview_metrics)?t.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4).map((u,f)=>`
        <div class="row">
          <label>${a(e,"editor_overview_metric")} ${f+1}</label>
          <select
            data-field="overview_metric_${f}"
            data-overview-index="${f}"
          >
            ${n.map(m=>`
              <option
                value="${m}"
                ${u===m?"selected":""}
              >
                ${a(e,m)}
              </option>
            `).join("")}
          </select>
        </div>
      `).join(""),d=Pt.filter(([u])=>!r||!["frost_risk_entity","road_temperature_entity"].includes(u)).map(([u,f])=>{let m=t[u],h=ve[u],_=m||(h&&this._hass?.states?.[h]?h:"");return`
        <div class="param">
          <div class="param-title">${a(e,f)}</div>
          ${this._picker(u,_)}
        </div>
      `}).join(""),p=Ot.map(u=>{let f=t.parameters?.[u]||{};return`
        <div class="param">
          <div class="param-title">${a(e,u)}</div>
          <div class="cols">
            <div class="row">
              <label>${a(e,"editor_primary")}</label>
              ${this._picker("primary",f.primary,u)}
            </div>
            <div class="row">
              <label>${a(e,"editor_fallback1")}</label>
              ${this._picker("fallback1",f.fallbacks?.[0],u)}
            </div>
          </div>
        </div>
      `}).join("");if(i){this._traffic.refresh(this._hass);let u=m=>String(m??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),f=this._traffic.stations.map(m=>{let h=t.traffic_cameras?.[m.id]||"",_=this._traffic.cameras.map(y=>`<option value="${u(y.entityId)}" ${h===y.entityId?"selected":""}>${u(y.name)}</option>`).join(""),v=h&&h!=="none"&&!this._traffic.cameras.some(y=>y.entityId===h)?`<option value="${u(h)}" selected>${u(h)}</option>`:"";return`<div class="row"><label>${u(m.name)}</label><select data-traffic-station="${u(m.id)}"><option value="">${a(e,"traffic_camera_auto")}</option><option value="none" ${h==="none"?"selected":""}>${a(e,"traffic_camera_none")}</option>${_}${v}</select></div>`}).join("");this.shadowRoot.innerHTML=`<style>${Be}</style><div class="wrap">        <div class="row">
          <label>${a(e,"editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${t.view==="overview"?"selected":""}>
              ${a(e,"view_overview")}
            </option>
            <option value="temperature" ${t.view==="temperature"?"selected":""}>
              ${a(e,"view_temperature")}
            </option>
            <option value="precipitation" ${t.view==="precipitation"?"selected":""}>
              ${a(e,"view_precipitation")}
            </option>
            <option value="forecast" ${t.view==="forecast"?"selected":""}>
              ${a(e,"view_forecast")}
            </option>
            <option value="wind" ${t.view==="wind"?"selected":""}>
              ${a(e,"view_wind")}
            </option>
            <option value="pressure" ${t.view==="pressure"?"selected":""}>
              ${a(e,"view_pressure")}
            </option>
            <option value="sky" ${t.view==="sky"?"selected":""}>
              ${a(e,"view_sky")}
            </option>
            <option value="risks" ${t.view==="risks"?"selected":""}>
              ${a(e,"view_risks")}
            </option>
            <option value="alerts" ${t.view==="alerts"?"selected":""}>
              ${a(e,"view_alerts")}
            </option>
            <option value="air_quality" ${t.view==="air_quality"?"selected":""}>
              ${a(e,"view_air_quality")}
            </option>
            <option value="comparison" ${t.view==="comparison"?"selected":""}>
              ${a(e,"view_comparison")}
            </option>
            ${this._regionalOptionMarkup(e)}
            <option value="diagnostics" ${t.view==="diagnostics"?"selected":""}>
              ${a(e,"view_diagnostics")}
            </option>
          </select>
        </div>
      <div class="hint">${a(e,"traffic_editor_hint")}</div><div class="toggle"><span>${a(e,"editor_freshness")}</span><input data-field="show_freshness" type="checkbox" ${t.show_freshness!==!1?"checked":""}></div><div class="toggle"><span>${a(e,"editor_dynamic_backgrounds")}</span><input data-field="dynamic_backgrounds" type="checkbox" ${t.dynamic_backgrounds!==!1?"checked":""}></div><details><summary>${a(e,"traffic_camera_settings")}</summary>${f}</details></div>`,this._rendered=!0,this._syncRegionalOptions();return}this.shadowRoot.innerHTML=`
      <style>${Be}</style>
      <div class="wrap">
        <div class="row">
          <label>${e==="sv"?"Datak\xE4lla":"Data mode"}</label>
          <select data-field="data_mode">
            <option value="legacy" ${r?"":"selected"}>${e==="sv"?"Befintlig konfiguration":"Legacy configuration"}</option>
            <option value="backend" ${r?"selected":""}>WeatherCentral (Python)</option>
          </select>
        </div>
        ${r?`
          <div class="hint">${e==="sv"?"V\xE4lj v\xE4derk\xE4llor och v\xE4gtemperatur i integrationen. Entiteter identifieras automatiskt; v\xE4lj endast manuellt vid behov.":"Configure weather sources and road temperature in the integration. Entities are detected automatically; select manually only if needed."}</div>
          <details><summary>${e==="sv"?"Backend-entiteter (valfritt)":"Backend entities (optional)"}</summary>
          ${["snapshot","hourly","daily","frost"].map(u=>`<div class="row"><label>${u}</label>${this._picker("backend_"+u+"_entity",t["backend_"+u+"_entity"])}</div>`).join("")}
          </details>
        `:`<div class="row">
          <label>${a(e,"editor_weather")}</label>
          ${this._picker("weather_entity",t.weather_entity)}
        </div>`}

        <details>
          <summary>${a(e,"editor_overview")}</summary>
          <div class="hint">${a(e,"editor_overview_hint")}</div>
          <div class="cols">
            ${c}
          </div>
          <div class="row" style="margin-top:10px">
            <label>${a(e,"editor_summary_entity")}</label>
            ${this._picker("summary_entity",t.summary_entity)}
          </div>
        </details>

        <div class="row">
          <label>${a(e,"editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${t.view==="overview"?"selected":""}>
              ${a(e,"view_overview")}
            </option>
            <option value="temperature" ${t.view==="temperature"?"selected":""}>
              ${a(e,"view_temperature")}
            </option>
            <option value="precipitation" ${t.view==="precipitation"?"selected":""}>
              ${a(e,"view_precipitation")}
            </option>
            <option value="forecast" ${t.view==="forecast"?"selected":""}>
              ${a(e,"view_forecast")}
            </option>
            <option value="wind" ${t.view==="wind"?"selected":""}>
              ${a(e,"view_wind")}
            </option>
            <option value="pressure" ${t.view==="pressure"?"selected":""}>
              ${a(e,"view_pressure")}
            </option>
            <option value="sky" ${t.view==="sky"?"selected":""}>
              ${a(e,"view_sky")}
            </option>
            <option value="risks" ${t.view==="risks"?"selected":""}>
              ${a(e,"view_risks")}
            </option>
            <option value="alerts" ${t.view==="alerts"?"selected":""}>
              ${a(e,"view_alerts")}
            </option>
            <option value="air_quality" ${t.view==="air_quality"?"selected":""}>
              ${a(e,"view_air_quality")}
            </option>
            <option value="comparison" ${t.view==="comparison"?"selected":""}>
              ${a(e,"view_comparison")}
            </option>
            ${this._regionalOptionMarkup(e)}
            <option value="diagnostics" ${t.view==="diagnostics"?"selected":""}>
              ${a(e,"view_diagnostics")}
            </option>
          </select>
        </div>

        <div class="hint" data-regional-hint hidden></div>

        <div class="toggle">
          <span>${a(e,"editor_sources")}</span>
          <input
            data-field="show_sources"
            type="checkbox"
            ${t.show_sources!==!1?"checked":""}
          >
        </div>

        <div class="toggle">
          <span>${a(e,"editor_freshness")}</span>
          <input
            data-field="show_freshness"
            type="checkbox"
            ${t.show_freshness!==!1?"checked":""}
          >
        </div>

        ${r?"":`        <div class="toggle">
          <span>${a(e,"editor_fallbacks")}</span>
          <input
            data-field="use_fallbacks"
            type="checkbox"
            ${t.use_fallbacks!==!1?"checked":""}
          >
        </div>`}

        <div class="toggle">
          <span>${a(e,"editor_dynamic_backgrounds")}</span>
          <input
            data-field="dynamic_backgrounds"
            type="checkbox"
            ${t.dynamic_backgrounds!==!1?"checked":""}
          >
        </div>

        ${r?"":`        <div class="cols">
          <div class="row">
            <label>${a(e,"editor_fallback1")} \xB7 weather</label>
            ${this._picker("fallback_weather_1",t.fallback_weather_1)}
          </div>

          <div class="row">
            <label>${a(e,"editor_fallback2")} \xB7 weather</label>
            ${this._picker("fallback_weather_2",t.fallback_weather_2)}
          </div>
        </div>

        <details>
          <summary>${a(e,"editor_advanced")}</summary>
          <div class="hint">${a(e,"editor_hint")}</div>
          ${p}
        </details>`}

        <details>
          <summary>${a(e,"editor_extra_sources")}</summary>
          <div class="hint">${a(e,"editor_extra_hint")}</div>
          ${d}
        </details>
      </div>
    `,this._rendered=!0,this._syncPickers(),this._syncRegionalOptions()}};var ce="weather-central-card",Ke="weather-central-card-editor",qt="2026.12.0b5";customElements.get(Ke)||customElements.define(Ke,ae);customElements.get(ce)||customElements.define(ce,oe);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===ce)||window.customCards.push({type:ce,name:"Weather Central Card",description:"Provider-aware weather card with source provenance, fallback chains and freshness indicators.",preview:!0});console.info("%c WEATHER-CENTRAL-CARD %c "+qt+" ","color:white;background:#1976d2;font-weight:700","color:#1976d2;background:#fff");})();
