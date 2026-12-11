/* HA-WeatherCentral-Card · generated bundle · MIT */
(()=>{function xe(r,e=!0){return!e||!Number.isInteger(r)||r<0||r>4?{color:null,tint:"rgba(120,144,156,0.03)"}:[{color:"#43a047",tint:"rgba(67,160,71,0.05)"},{color:"#039be5",tint:"rgba(3,155,229,0.08)"},{color:"#fb8c00",tint:"rgba(251,140,0,0.17)"},{color:"#e53935",tint:"rgba(229,57,53,0.22)"},{color:"#8e24aa",tint:"rgba(142,36,170,0.24)"}][r]}function ke(r){if(Number.isFinite(r?.maxPrecipitationRate))return{key:"max_precipitation_rate",value:r.maxPrecipitationRate,unit:"mm/h"};let e=["legacy_hourly","provider_hourly_sensors"].includes(r?.forecastSourceKind);return{key:e?"max_precipitation_rate":"max_rain",value:Number.isFinite(r?.maxRain)?r.maxRain:null,unit:e?"mm/h":"mm"}}var Ze=new Set(["unknown","unavailable","none","null",""]),re=["temperature","apparent_temperature","humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","wind_bearing","pressure","visibility"],V={temperature:{icon:"mdi:thermometer",unit:"\xB0C",decimals:1},apparent_temperature:{icon:"mdi:thermometer-lines",unit:"\xB0C",decimals:1},humidity:{icon:"mdi:water-percent",unit:"%",decimals:0},cloud_coverage:{icon:"mdi:weather-cloudy",unit:"%",decimals:0},dew_point:{icon:"mdi:water-thermometer-outline",unit:"\xB0C",decimals:1},precipitation:{icon:"mdi:weather-rainy",unit:"mm",decimals:1},wind_speed:{icon:"mdi:weather-windy",unit:"m/s",decimals:1},wind_gust:{icon:"mdi:weather-windy-variant",unit:"m/s",decimals:1},wind_bearing:{icon:"mdi:compass-outline",unit:"\xB0",decimals:0},pressure:{icon:"mdi:gauge",unit:"mbar",decimals:0},visibility:{icon:"mdi:eye-outline",unit:"km",decimals:1}},$e={temperature:["temperature"],apparent_temperature:["apparent_temperature"],humidity:["humidity"],cloud_coverage:["cloud_coverage"],dew_point:["dew_point"],precipitation:["precipitation"],wind_speed:["wind_speed"],wind_gust:["wind_gust_speed","wind_gust"],wind_bearing:["wind_bearing"],pressure:["pressure"],visibility:["visibility"]};function ue(r){let e=Number(r);return Number.isFinite(e)?e:null}function C(r){return!!(r&&!Ze.has(String(r.state??"").toLowerCase()))}function Z(r){let e=r?.last_reported||r?.last_updated||r?.last_changed;if(!e)return null;let t=Date.parse(e);return Number.isFinite(t)?t:null}function I(r,e,t){let i=ue(e);if(i===null)return null;let s=String(t||"").trim().toLowerCase();return["temperature","apparent_temperature","dew_point"].includes(r)?["\xB0f","f","fahrenheit"].includes(s)?(i-32)*5/9:i:["wind_speed","wind_gust"].includes(r)?["km/h","kmh","kph"].includes(s)?i/3.6:s==="mph"?i*.44704:["kn","kt","knot","knots"].includes(s)?i*.514444:i:r==="pressure"?s==="pa"?i/100:s==="kpa"?i*10:i:r==="visibility"?s==="m"?i/1e3:["mi","mile","miles"].includes(s)?i*1.609344:i:r==="precipitation"&&["in","inch","inches"].includes(s)?i*25.4:i}function Y(r,e){let t=r?.attributes||{};return["temperature","apparent_temperature","dew_point"].includes(e)?t.temperature_unit||"\xB0C":["wind_speed","wind_gust"].includes(e)?t.wind_speed_unit||"m/s":e==="pressure"?t.pressure_unit||"hPa":e==="visibility"?t.visibility_unit||"km":["humidity","cloud_coverage"].includes(e)?"%":e==="wind_bearing"?"\xB0":e==="precipitation"?t.precipitation_unit||"mm":null}function S(r,e=1){return Number.isFinite(r)?r.toLocaleString("sv-SE",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013"}function pe(r,e="sv"){return Number.isFinite(r)?(e==="sv"?["N","N\xD6","\xD6","S\xD6","S","SV","V","NV"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round((r%360+360)%360/45)%8]:"\u2013"}var Se={subtitle:"V\xE4der\xF6versikt",temperature:"Temperatur",apparent_temperature:"K\xE4nns som",humidity:"Fukt",cloud_coverage:"Moln",dew_point:"Daggpunkt",precipitation:"Nederb\xF6rd",wind_speed:"Vind",wind_gust:"Vindby",wind_bearing:"Riktning",pressure:"Lufttryck",visibility:"Sikt",no_data:"Ingen anv\xE4ndbar data",view_overview:"\xD6versikt",view_temperature:"Temperatur 12 h",view_precipitation:"12h-prognos",view_forecast:"7-dygnsprognos",view_wind:"Vind & luft",view_pressure:"Lufttryck",view_diagnostics:"Diagnostik",next_12_hours:"Kommande 12 timmar",today_plus_6:"Idag + 6 dagar",precipitation_probability:"Nederb\xF6rdsrisk",high:"H\xF6gst",low:"L\xE4gst",editor_weather:"V\xE4derk\xE4lla",editor_view:"Vy",editor_sources:"Visa k\xE4llor",editor_freshness:"Visa freshness",editor_fallbacks:"Anv\xE4nd fallback",editor_advanced:"Avancerade datak\xE4llor",editor_primary:"Prim\xE4r entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Tomma f\xE4lt anv\xE4nder providerprofilen och d\xE4refter weather-entitetens kompatibla attribut.",fresh:"F\xE4rsk",aging:"\xC5ldrande",stale:"F\xF6r gammal",unknown:"Freshness ok\xE4nd","clear-night":"Klart",cloudy:"Mulet",fog:"Dimma",hail:"Hagel",lightning:"\xC5ska","lightning-rainy":"\xC5ska och regn",partlycloudy:"Delvis molnigt",pouring:"Skyfall",rainy:"Regn",snowy:"Sn\xF6","snowy-rainy":"Sn\xF6blandat regn",sunny:"Soligt",windy:"Bl\xE5sigt","windy-variant":"Bl\xE5sigt",data_coverage:"Datat\xE4ckning",missing:"Saknas",view_sky:"Himmel",view_risks:"Risker",view_alerts:"Varningar",view_air_quality:"Luftkvalitet",view_comparison:"J\xE4mf\xF6relse",sun:"Solen",sun_up:"Uppe",sun_down:"Nere",sunset:"Solnedg\xE5ng",sunrise:"Soluppg\xE5ng",moon:"M\xE5nen",moon_phase:"Aktuell m\xE5nfas",aurora:"Norrsken",uv_low:"L\xE5gt",uv_moderate:"M\xE5ttligt",uv_high:"H\xF6gt",uv_very_high:"Mycket h\xF6gt",uv_extreme:"Extremt",aurora_very_low:"Mycket l\xE5g chans",aurora_low:"L\xE5g chans",aurora_possible:"M\xF6jligt",aurora_good:"Bra chans",aurora_very_good:"Mycket bra chans",moon_new:"Nym\xE5ne",moon_waxing_crescent:"Tilltagande sk\xE4ra",moon_first_quarter:"F\xF6rsta kvarteret",moon_waxing_gibbous:"Tilltagande m\xE5ne",moon_full:"Fullm\xE5ne",moon_waning_gibbous:"Avtagande m\xE5ne",moon_last_quarter:"Sista kvarteret",moon_waning_crescent:"Avtagande sk\xE4ra",risk_none:"Ingen risk",risk_low:"L\xE5g risk",risk_elevated:"F\xF6rh\xF6jd risk",risk_high:"H\xF6g risk",frost_ice:"Frost & is",minimum:"Minimum",thunder:"\xC5ska",fire_risk:"Brandrisk",risk_relevant:"Relevant",risk_not_relevant:"Ej relevant",index:"Index",message:"Meddelande",smhi_message:"SMHI-meddelande",no_active_alerts:"Inga aktiva varningar eller meddelanden",warnings:"varningar",messages:"meddelanden",aqi_good:"Bra",aqi_moderate:"M\xE5ttlig",aqi_sensitive:"Oh\xE4lsosam f\xF6r k\xE4nsliga",aqi_unhealthy:"Oh\xE4lsosam",aqi_very_unhealthy:"Mycket oh\xE4lsosam",aqi_hazardous:"Farlig",dominant_pollutant:"Dominerande f\xF6rorening",consensus_temperature:"Consensus temperatur",consensus_wind:"Consensus vind",source:"K\xE4lla",editor_extra_sources:"Extra integrationer",editor_extra_hint:"Autodetekterade v\xE4rden anv\xE4nds om f\xE4ltet \xE4r tomt. V\xE4lj annan entity f\xF6r att ers\xE4tta en k\xE4lla.",editor_sun:"Sol",editor_moon:"M\xE5nfas",editor_uv:"UV-index",editor_aurora:"Norrsken",editor_frost:"Frost/isrisk",editor_fire:"Brandrisk",editor_thunder:"\xC5skrisk",editor_alerts_status:"SMHI varningsstatus",editor_alerts:"SMHI varningsmeddelanden",editor_aqi:"AQI",editor_dominant:"Dominerande f\xF6rorening",editor_ozone:"Ozon",editor_no2:"Kv\xE4vedioxid",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamisk bakgrund",calculated:"Ber\xE4knad",precipitation_hour:"Nederb\xF6rd 1 h",precipitation_now:"Regn nu",updated:"Uppdaterad",editor_overview:"\xD6versikt",editor_overview_hint:"V\xE4lj vilka fyra detaljrutor som ska visas i standardkortet. Daggpunkt kan ber\xE4knas fr\xE5n temperatur och fukt om direkt k\xE4lla saknas.",editor_overview_metric:"Detaljruta",editor_summary_entity:"Sammanfattning (valfri entity)",frost_none_text:"Inga tydliga tecken p\xE5 frost eller halka",frost_low_text:"Lokalt frost- eller halkl\xE4ge m\xF6jligt",frost_elevated_text:"Var uppm\xE4rksam p\xE5 frost och hala ytor",frost_high_text:"F\xF6ruts\xE4ttningar f\xF6r halka eller isbildning",first_signal:"F\xF6rsta signal",frost_reason_ice:"isbildning i prognosen",frost_reason_precip:"nederb\xF6rd n\xE4ra fryspunkten",frost_reason_below_zero:"temperatur under 0 \xB0C",frost_reason_cold_humid:"kallt och fuktigt",frost_reason_dewpoint:"temperatur n\xE4ra daggpunkten",lowest:"L\xE4gst",dew_margin:"Daggmarginal",max_rain:"Max nederb.",ice_forecast:"Isprognos",frost_disclaimer:"Indikativ prognos baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd och is \xB7 ej v\xE4gytetemperatur",fire_low:"L\xE5g",fire_moderate:"M\xE5ttlig",fire_high:"H\xF6g",fire_very_high:"Mycket h\xF6g",fire_extreme:"Extrem",fire_missing_text:"Brandv\xE4derindex saknas",fire_low_text:"Lugnt meteorologiskt brandv\xE4der",fire_moderate_text:"Viss meteorologisk brandrisk",fire_high_text:"Ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_very_high_text:"Mycket ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_extreme_text:"Extrema brandv\xE4derf\xF6rh\xE5llanden",now:"Nu",max_12h:"Max 12 h",peak:"Topp",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorologiskt brandv\xE4der \xB7 tar inte h\xE4nsyn till vegetationens eller markens torrhet",precip_type_snow:"Sn\xF6",precip_type_sleet:"Sn\xF6blandat",precip_type_rain:"Regn",precip_type_drizzle:"Duggregn",precip_type_freezing_rain:"Underkylt regn",precip_type_freezing_drizzle:"Underkylt dugg",precip_type_snow_showers:"Sn\xF6byar",precip_type_rain_showers:"Regnskurar",precip_type_heavy_rain_showers:"Kraftiga skurar",precip_type_sleet_showers:"Sn\xF6bl. skurar",precip_type_heavy_snow_showers:"Kraftiga sn\xF6byar",alerts_popup_title:"SMHI \u2013 aktuella varningar",open_full_alert:"\xD6ppna hela varningen",from:"Fr\xE5n",to:"Till",until_further_notice:"Tills vidare",risk_very_high:"Mycket h\xF6g risk",editor_road_temperature:"V\xE4gtemperatur (valfri)",frost_very_high_text:"Underkyld nederb\xF6rd eller mycket stor risk f\xF6r snabb isbildning",frost_reason_freezing_rain:"SMHI prognostiserar underkylt regn",frost_reason_freezing_drizzle:"SMHI prognostiserar underkylt duggregn",frost_reason_road_surface:"flytande nederb\xF6rd mot kall v\xE4gyta",frost_reason_rain_after_freeze:"regn efter flera timmar med minusgrader",road_temperature:"V\xE4gtemp",frost_disclaimer_with_road:"Indikativ isrisk baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd, nederb\xF6rdstyp och aktuell v\xE4gtemperatur",view_traffic_weather:"Trafikv\xE4der",traffic_road_temp:"V\xE4gtemperatur",traffic_precipitation_rate:"Nederb\xF6rdsintensitet",traffic_precipitation_type:"Nederb\xF6rdstyp",traffic_wind_max:"Maxvind",traffic_ice_depth:"Isdjup",traffic_snow_depth:"Sn\xF6djup",traffic_water_depth:"Vattendjup",traffic_water_equivalent:"Vattenekvivalent",traffic_wind_height:"Vindm\xE4tarh\xF6jd",traffic_measured:"M\xE4ttid",traffic_modified:"Senast \xE4ndrad",traffic_ha_updated:"HA uppdaterad",traffic_loading:"L\xE4ser v\xE4derstationer\u2026",traffic_registry_error:"Kunde inte l\xE4sa HA:s enhetsregister.",traffic_no_stations:"Inga aktiverade Trafikverket-v\xE4derstationer hittades.",traffic_editor_hint:"Alla aktiverade Trafikverket-v\xE4derstationer uppt\xE4cks automatiskt. Ingen v\xE4derk\xE4lla beh\xF6ver anges.",traffic_precip_no:"Ingen",traffic_precip_rain:"Regn",traffic_precip_freezing_rain:"Underkylt regn",traffic_precip_snow:"Sn\xF6",traffic_precip_sleet:"Sn\xF6blandat regn",traffic_precip_yes:"Nederb\xF6rd",traffic_air_temp:"Lufttemperatur",traffic_wind_from:"Riktning vinden kommer fr\xE5n",traffic_near_freezing:"N\xE4ra fryspunkten",traffic_camera_show:"Visa kamerabild",traffic_camera_hide:"D\xF6lj kamerabild",traffic_camera_unavailable:"Kamerabild saknas",traffic_photo_time:"Fotograferad",traffic_camera_direction:"Kamerariktning",traffic_camera_auto:"Automatiskt",traffic_camera_none:"Ingen kamera",traffic_camera_settings:"Kameror (valfritt)",traffic_regional_hint:"Valfritt: l\xE4gg till en Trafikverket-v\xE4derstation i Home Assistant f\xF6r att f\xE5 tillg\xE5ng till Trafikv\xE4der.",max_precipitation_rate:"Max intensitet",provider_data_status:"Datastatus hos leverant\xF6r",provider_last_success:"Senaste lyckade h\xE4mtning",provider_data_age:"\xC5lder",provider_status_current:"Aktuell",provider_status_stale:"Gammal data",provider_status_no_data:"Ingen data",provider_status_unknown:"Ok\xE4nd",diagnostics_usable:"Aktuella eller \xE5ldrande v\xE4rden"};var Me={subtitle:"Weather overview",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",cloud_coverage:"Clouds",dew_point:"Dew point",precipitation:"Precipitation",wind_speed:"Wind",wind_gust:"Wind gust",wind_bearing:"Direction",pressure:"Pressure",visibility:"Visibility",no_data:"No usable data",view_overview:"Overview",view_temperature:"Temperature 12 h",view_precipitation:"12-hour forecast",view_forecast:"7-day forecast",view_wind:"Wind & air",view_pressure:"Pressure",view_diagnostics:"Diagnostics",next_12_hours:"Next 12 hours",today_plus_6:"Today + 6 days",precipitation_probability:"Precipitation chance",high:"High",low:"Low",editor_weather:"Weather source",editor_view:"View",editor_sources:"Show sources",editor_freshness:"Show freshness",editor_fallbacks:"Use fallbacks",editor_advanced:"Advanced data sources",editor_primary:"Primary entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Empty fields use the provider profile and then compatible weather-entity attributes.",fresh:"Fresh",aging:"Aging",stale:"Stale",unknown:"Freshness unknown","clear-night":"Clear",cloudy:"Cloudy",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning and rain",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy",data_coverage:"Data coverage",missing:"Missing",view_sky:"Sky",view_risks:"Risks",view_alerts:"Alerts",view_air_quality:"Air quality",view_comparison:"Comparison",sun:"Sun",sun_up:"Up",sun_down:"Down",sunset:"Sunset",sunrise:"Sunrise",moon:"Moon",moon_phase:"Current moon phase",aurora:"Aurora",uv_low:"Low",uv_moderate:"Moderate",uv_high:"High",uv_very_high:"Very high",uv_extreme:"Extreme",aurora_very_low:"Very low chance",aurora_low:"Low chance",aurora_possible:"Possible",aurora_good:"Good chance",aurora_very_good:"Very good chance",moon_new:"New moon",moon_waxing_crescent:"Waxing crescent",moon_first_quarter:"First quarter",moon_waxing_gibbous:"Waxing gibbous",moon_full:"Full moon",moon_waning_gibbous:"Waning gibbous",moon_last_quarter:"Last quarter",moon_waning_crescent:"Waning crescent",risk_none:"No risk",risk_low:"Low risk",risk_elevated:"Elevated risk",risk_high:"High risk",frost_ice:"Frost & ice",minimum:"Minimum",thunder:"Thunder",fire_risk:"Fire risk",risk_relevant:"Relevant",risk_not_relevant:"Not relevant",index:"Index",message:"Message",smhi_message:"SMHI message",no_active_alerts:"No active warnings or messages",warnings:"warnings",messages:"messages",aqi_good:"Good",aqi_moderate:"Moderate",aqi_sensitive:"Unhealthy for sensitive groups",aqi_unhealthy:"Unhealthy",aqi_very_unhealthy:"Very unhealthy",aqi_hazardous:"Hazardous",dominant_pollutant:"Dominant pollutant",consensus_temperature:"Consensus temperature",consensus_wind:"Consensus wind",source:"Source",editor_extra_sources:"Extra integrations",editor_extra_hint:"Auto-detected values are used when a field is empty. Select another entity to override a source.",editor_sun:"Sun",editor_moon:"Moon phase",editor_uv:"UV index",editor_aurora:"Aurora",editor_frost:"Frost/ice risk",editor_fire:"Fire risk",editor_thunder:"Thunder risk",editor_alerts_status:"SMHI alert status",editor_alerts:"SMHI alert messages",editor_aqi:"AQI",editor_dominant:"Dominant pollutant",editor_ozone:"Ozone",editor_no2:"Nitrogen dioxide",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamic background",calculated:"Calculated",precipitation_hour:"Precipitation 1 h",precipitation_now:"Rain now",updated:"Updated",editor_overview:"Overview",editor_overview_hint:"Choose the four detail tiles shown in the standard card. Dew point can be calculated from temperature and humidity when no direct source exists.",editor_overview_metric:"Detail tile",editor_summary_entity:"Summary (optional entity)",frost_none_text:"No clear signs of frost or slippery conditions",frost_low_text:"Local frost or slippery conditions possible",frost_elevated_text:"Be alert for frost and slippery surfaces",frost_high_text:"Conditions support ice or slippery surfaces",first_signal:"First signal",frost_reason_ice:"ice accumulation in forecast",frost_reason_precip:"precipitation near freezing",frost_reason_below_zero:"temperature below 0 \xB0C",frost_reason_cold_humid:"cold and humid",frost_reason_dewpoint:"temperature close to dew point",lowest:"Lowest",dew_margin:"Dew margin",max_rain:"Max precip.",ice_forecast:"Ice forecast",frost_disclaimer:"Indicative forecast based on air temperature, dew point, precipitation and ice \xB7 not road-surface temperature",fire_low:"Low",fire_moderate:"Moderate",fire_high:"High",fire_very_high:"Very high",fire_extreme:"Extreme",fire_missing_text:"Fire weather index unavailable",fire_low_text:"Calm meteorological fire weather",fire_moderate_text:"Some meteorological fire risk",fire_high_text:"Unfavourable fire weather conditions",fire_very_high_text:"Very unfavourable fire weather conditions",fire_extreme_text:"Extreme fire weather conditions",now:"Now",max_12h:"Max 12 h",peak:"Peak",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorological fire weather \xB7 does not include vegetation or soil dryness",precip_type_snow:"Snow",precip_type_sleet:"Sleet",precip_type_rain:"Rain",precip_type_drizzle:"Drizzle",precip_type_freezing_rain:"Freezing rain",precip_type_freezing_drizzle:"Freezing drizzle",precip_type_snow_showers:"Snow showers",precip_type_rain_showers:"Rain showers",precip_type_heavy_rain_showers:"Heavy showers",precip_type_sleet_showers:"Sleet showers",precip_type_heavy_snow_showers:"Heavy snow showers",alerts_popup_title:"SMHI \u2013 current warnings",open_full_alert:"Open full warning",from:"From",to:"To",until_further_notice:"Until further notice",risk_very_high:"Very high risk",editor_road_temperature:"Road temperature (optional)",frost_very_high_text:"Freezing precipitation or very high risk of rapid ice formation",frost_reason_freezing_rain:"SMHI forecasts freezing rain",frost_reason_freezing_drizzle:"SMHI forecasts freezing drizzle",frost_reason_road_surface:"liquid precipitation on a cold road surface",frost_reason_rain_after_freeze:"rain after several hours below freezing",road_temperature:"Road temp",frost_disclaimer_with_road:"Indicative ice risk based on air temperature, dew point, precipitation, precipitation type and current road temperature",view_traffic_weather:"Road weather",traffic_road_temp:"Road temperature",traffic_precipitation_rate:"Precipitation rate",traffic_precipitation_type:"Precipitation type",traffic_wind_max:"Maximum wind",traffic_ice_depth:"Road ice depth",traffic_snow_depth:"Road snow depth",traffic_water_depth:"Road water depth",traffic_water_equivalent:"Road water equivalent",traffic_wind_height:"Wind measurement height",traffic_measured:"Measurement time",traffic_modified:"Last modified",traffic_ha_updated:"HA updated",traffic_loading:"Discovering weather stations\u2026",traffic_registry_error:"Could not read the HA entity registry.",traffic_no_stations:"No enabled Trafikverket weather stations found.",traffic_editor_hint:"All enabled Trafikverket weather stations are discovered automatically. No weather source is required.",traffic_precip_no:"None",traffic_precip_rain:"Rain",traffic_precip_freezing_rain:"Freezing rain",traffic_precip_snow:"Snow",traffic_precip_sleet:"Sleet",traffic_precip_yes:"Precipitation",traffic_air_temp:"Air temperature",traffic_wind_from:"Direction the wind comes from",traffic_near_freezing:"Near freezing",traffic_camera_show:"Show camera image",traffic_camera_hide:"Hide camera image",traffic_camera_unavailable:"Camera image unavailable",traffic_photo_time:"Photo taken",traffic_camera_direction:"Camera direction",traffic_camera_auto:"Automatic",traffic_camera_none:"No camera",traffic_camera_settings:"Cameras (optional)",traffic_regional_hint:"Optional: add a Trafikverket Weather Station in Home Assistant to enable the Road weather view.",max_precipitation_rate:"Max intensity",provider_data_status:"Provider data status",provider_last_success:"Last successful fetch",provider_data_age:"Age",provider_status_current:"Current",provider_status_stale:"Stale data",provider_status_no_data:"No data",provider_status_unknown:"Unknown",diagnostics_usable:"Fresh or aging values"};var Fe={sv:Se,en:Me};function U(r){return String(r?.language||r?.locale?.language||"en").toLowerCase().startsWith("sv")?"sv":"en"}function a(r,e){return Fe[r]?.[e]||Fe.en[e]||e}var ze=[{id:"smhi_local",label:"SMHI Local",matchWeather:r=>r==="weather.smhi_local"||String(r||"").includes("smhi_local"),entities:{temperature:"sensor.smhi_local_temperatur",apparent_temperature:"sensor.smhi_local_kanns_som",humidity:"sensor.smhi_local_luftfuktighet",cloud_coverage:"sensor.smhi_local_molnmangd",wind_speed:"sensor.smhi_local_vindhastighet",wind_gust:"sensor.smhi_local_vindby",pressure:"sensor.smhi_local_lufttryck",visibility:"sensor.smhi_local_sikt"},forecastFreshnessEntity:"sensor.smhi_local_prognos_skapad",freshness:{greenMinutes:20,yellowMinutes:90},forecastFreshness:{greenMinutes:180,yellowMinutes:360}},{id:"smhi_core",label:"SMHI Core",matchWeather:r=>r==="weather.smhi"||/weather\.smhi($|_)/i.test(String(r||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"pirateweather",label:"Pirate Weather",matchWeather:r=>r==="weather.pirateweather"||String(r||"").includes("pirateweather"),entities:{apparent_temperature:"sensor.pirateweather_apparent_temperature",humidity:"sensor.pirateweather_humidity",cloud_coverage:"sensor.pirateweather_cloud_coverage",dew_point:"sensor.pirateweather_dew_point",precipitation:"sensor.pirateweather_precip_intensity",wind_gust:"sensor.pirateweather_wind_gust",wind_bearing:"sensor.pirateweather_wind_bearing",pressure:"sensor.pirateweather_pressure",visibility:"sensor.pirateweather_visibility"},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"met",label:"MET Norway",matchWeather:r=>/forecast_home|met_no|met\.no|met_norway/i.test(String(r||"")),entities:{},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"open_meteo",label:"Open-Meteo",matchWeather:r=>/open.?meteo|weather\.garaget/i.test(String(r||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"owm",label:"OpenWeatherMap",matchWeather:r=>/openweathermap|owm/i.test(String(r||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}}];function ee(r){return ze.find(e=>e.matchWeather(r))||null}function K(r,e){if(!r)return{id:"unknown",label:"Unknown",entities:{}};if(/vaderkonsensus|weather_consensus|weather.*consensus/i.test(r))return{id:"consensus",label:"Weather Consensus",entities:{}};for(let i of ze)if(i.matchWeather(r)||Object.values(i.entities||{}).includes(r))return i;return{id:"custom",label:e?.states?.[r]?.attributes?.friendly_name||r,entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}function tt(r,e){let t=r?.states?.[e];if(!C(t))return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:Z(t)}function it(r,e,t,i=!1){let s=i?t?.forecastFreshness||{greenMinutes:180,yellowMinutes:360}:t?.freshness||{greenMinutes:45,yellowMinutes:120},n=null;if(i&&t?.forecastFreshnessEntity&&(n=tt(r,t.forecastFreshnessEntity)),!n&&e&&(n=Z(r?.states?.[e])),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let o=Math.max(0,(Date.now()-n)/6e4);return o<=s.greenMinutes?{status:"fresh",ageMinutes:o,timestamp:n}:o<=s.yellowMinutes?{status:"aging",ageMinutes:o,timestamp:n}:{status:"stale",ageMinutes:o,timestamp:n}}function rt(r,e,t){let i=r?.states?.[e];if(!C(i))return null;for(let s of $e[t]||[]){let n=i.attributes?.[s];if(n==null)continue;let o=I(t,n,Y(i,t));if(o!==null)return{value:o,entityId:e,weatherAttribute:s,sourceUnit:Y(i,t)}}return null}function st(r,e,t){if(!e)return null;if(e.startsWith("weather."))return rt(r,e,t);let i=r?.states?.[e];if(!C(i))return null;let s=I(t,i.state,i.attributes?.unit_of_measurement);return s===null?null:{value:s,entityId:e,sourceUnit:i.attributes?.unit_of_measurement||null}}var se=class{constructor(e,t){this.hass=e,this.config=t||{},this.selectedSources=new Map,this.freshSince=new Map}update(e,t){this.hass=e,this.config=t||{}}baseProvider(){return ee(this.config.weather_entity)||{id:"generic",label:this.hass?.states?.[this.config.weather_entity]?.attributes?.friendly_name||"Weather",entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}parameterConfig(e){let t=this.config.parameters?.[e]||{};return{primary:t.primary||null,fallbacks:Array.isArray(t.fallbacks)?t.fallbacks.filter(Boolean):[]}}candidates(e){let t=this.baseProvider(),i=this.parameterConfig(e),s=[],n=(o,c,d=!1)=>{o&&(s.some(p=>p.entityId===o)||s.push({entityId:o,role:c,useForecastClock:d}))};if(i.primary&&(n(i.primary,"manual-primary"),this.config.use_fallbacks!==!1))for(let o of i.fallbacks)n(o,"manual-fallback");if(n(t.entities?.[e],"provider",t.id==="smhi_local"),n(this.config.weather_entity,"base-weather",t.id==="smhi_local"),this.config.use_fallbacks!==!1){if(!i.primary)for(let o of i.fallbacks)n(o,"manual-fallback");n(this.config.fallback_weather_1,"fallback-weather"),n(this.config.fallback_weather_2,"fallback-weather")}return s}resolveCandidate(e,t,i){let s=st(this.hass,t.entityId,e);if(!s)return null;let n=K(t.entityId,this.hass);n.id==="custom"&&t.entityId===this.config.weather_entity&&(n=this.baseProvider());let o=it(this.hass,t.entityId,n,t.useForecastClock&&n.id==="smhi_local");return{param:e,value:s.value,entityId:t.entityId,source:n.label,sourceId:n.id,role:t.role,fallbackLevel:i,freshness:o,sourceUnit:s.sourceUnit||null,stale:o.status==="stale"}}trackFresh(e,t){if(!t)return;let i=`${e}:${t.entityId}`;t.freshness.status==="fresh"?this.freshSince.has(i)||this.freshSince.set(i,Date.now()):this.freshSince.delete(i)}resolve(e){let t=this.candidates(e).map((c,d)=>this.resolveCandidate(e,c,d)).filter(Boolean);for(let c of t)this.trackFresh(e,c);if(!t.length)return null;let s=t.filter(c=>!c.stale)[0]||t[0],n=this.selectedSources.get(e),o=t.find(c=>c.entityId===n);if(o&&!o.stale&&s.entityId!==o.entityId&&s.fallbackLevel<o.fallbackLevel){let c=`${e}:${s.entityId}`,d=this.freshSince.get(c)||Date.now(),p=Math.max(0,Number(this.config.recovery_grace_seconds??120))*1e3;Date.now()-d<p&&(s=o)}return this.selectedSources.set(e,s.entityId),s}};function nt(r,e){let t=r?.states?.[e];if(!t)return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:Z(t)}function ot(r,e,t,i){let s=t?.forecastFreshness||{greenMinutes:90,yellowMinutes:240},n=null;if(t?.forecastFreshnessEntity&&(n=nt(r,t.forecastFreshnessEntity)),n||(n=i||null),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let o=Math.max(0,(Date.now()-n)/6e4);return o<=s.greenMinutes?{status:"fresh",ageMinutes:o,timestamp:n}:o<=s.yellowMinutes?{status:"aging",ageMinutes:o,timestamp:n}:{status:"stale",ageMinutes:o,timestamp:n}}function at(r,e,t){if(!t||!t.datetime)return null;let s=r?.states?.[e]?.attributes||{},n=s.temperature_unit||"\xB0C",o=s.wind_speed_unit||"m/s",c=s.pressure_unit||"hPa",d=s.precipitation_unit||"mm",p=$=>{let w=ue(t[$]);return w===null?null:w},u=t.temperature==null?null:I("temperature",t.temperature,n),_=t.templow==null?null:I("temperature",t.templow,n),m=t.apparent_temperature==null?null:I("apparent_temperature",t.apparent_temperature,n),h=t.dew_point==null?null:I("dew_point",t.dew_point,n),f=t.precipitation==null?null:I("precipitation",t.precipitation,d),v=t.pressure==null?null:I("pressure",t.pressure,c),y=t.wind_speed==null?null:I("wind_speed",t.wind_speed,o),k=t.wind_gust_speed==null?null:I("wind_gust",t.wind_gust_speed,o);return{datetime:t.datetime,condition:t.condition||null,is_daytime:typeof t.is_daytime=="boolean"?t.is_daytime:null,temperature:u,templow:_,apparent_temperature:m,dew_point:h,precipitation:f,precipitation_probability:p("precipitation_probability"),precipitation_category:p("precipitation_category"),precipitation_frozen_part:p("precipitation_frozen_part"),probability_of_frozen_precipitation:p("probability_of_frozen_precipitation"),humidity:p("humidity"),cloud_coverage:p("cloud_coverage"),pressure:v,wind_bearing:t.wind_bearing??null,wind_speed:y,wind_gust_speed:k}}function ct(r){let e=r.filter(i=>Array.isArray(i?.forecast)&&i.forecast.length>0);return e.length?e.find(i=>i.freshness?.status!=="stale")||e[0]:null}var te=class{constructor(e){this.onChange=e,this.hass=null,this.config={},this.connection=null,this.subscriptions=new Map,this.series=new Map}update(e,t){this.connection&&e?.connection&&this.connection!==e.connection&&this.disconnect(),this.hass=e,this.config=t||{},this.connection=e?.connection||null}entities(){let e=[],t=i=>{i&&i.startsWith("weather.")&&!e.includes(i)&&e.push(i)};return t(this.config.weather_entity),this.config.use_fallbacks!==!1&&(t(this.config.fallback_weather_1),t(this.config.fallback_weather_2)),e}ensure(e){this._ensure(e).catch(t=>{console.warn("Weather Central forecast subscription failed",e,t)})}async _ensure(e){if(!this.connection)return;let t=new Set(this.entities().map(i=>`${i}|${e}`));for(let[i,s]of this.subscriptions)if(i.endsWith(`|${e}`)&&!t.has(i)){this.subscriptions.delete(i);try{(await s.unsubscribePromise)?.()}catch{}}for(let i of this.entities()){let s=`${i}|${e}`;if(this.subscriptions.has(s))continue;let n=this.connection.subscribeMessage(o=>{let c=Array.isArray(o?.forecast)?o.forecast.map(d=>at(this.hass,i,d)).filter(Boolean):[];this.series.set(s,{entityId:i,type:e,forecast:c,receivedAt:Date.now()}),this.onChange?.()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:i});this.subscriptions.set(s,{entityId:i,type:e,unsubscribePromise:n})}}get(e){let t=this.entities().map((i,s)=>{let n=`${i}|${e}`,o=this.series.get(n);if(!o)return null;let c=K(i,this.hass);return{...o,source:c.label,sourceId:c.id,fallbackLevel:s,freshness:ot(this.hass,i,c,o.receivedAt)}}).filter(Boolean);return ct(t)}disconnect(){let e=[...this.subscriptions.values()];this.subscriptions.clear(),this.series.clear();for(let t of e)Promise.resolve(t.unsubscribePromise).then(i=>i?.()).catch(()=>{})}};var Ie=r=>r&&!["unknown","unavailable"].includes(r.state),Ne=r=>Ie(r)&&r.attributes?.schema_version===1?r.attributes:null,lt=r=>["fresh","aging","stale","unknown"].includes(r)?r:"unknown",B=(r,e=null,t=null)=>({status:lt(r),ageMinutes:e,timestamp:t?Date.parse(t):null}),ne={snapshot:r=>Array.isArray(r?.source_order)&&r?.readings,hourly:r=>r?.type==="hourly"&&Array.isArray(r?.forecast),daily:r=>r?.type==="daily"&&Array.isArray(r?.forecast),frost:r=>r?.method==="heuristic_v1"&&Array.isArray(r?.timeline)},_e={snapshot:"sensor.weathercentral_snapshot",hourly:"sensor.weathercentral_hourly_forecast",daily:"sensor.weathercentral_daily_forecast",frost:"sensor.weathercentral_frost_risk"},G=r=>r?.data_mode==="backend";function fe(r,e,t){let i=r?.states||{},s=e?.["backend_"+t+"_entity"];if(s)return s;if(i[_e[t]])return _e[t];let n=Object.keys(i).filter(o=>o.startsWith("sensor.")&&ne[t](i[o]?.attributes)&&(t==="frost"||i[o]?.attributes?.schema_version===1));return n.length===1?n[0]:_e[t]}var oe=class{constructor(e,t){this.update(e,t)}update(e,t){this.hass=e,this.config=t}entity(e){return fe(this.hass,this.config,e)}state(e){return this.hass?.states?.[this.entity(e)]}snapshot(){let e=Ne(this.state("snapshot"));return ne.snapshot(e)?e:null}providerHealth(){let e=this.snapshot();return(e?.source_order||[]).flatMap(t=>{let i=e.provider_health?.[t];if(!i||typeof i!="object")return[];let s=["current","stale","no_data"].includes(i.state)?i.state:"unknown";return[{source:e.providers?.[t]?.label||t,entityId:i.entity_id||t,state:s,lastSuccess:typeof i.last_success_at=="string"?i.last_success_at:null,age:Number.isFinite(i.age_minutes)&&i.age_minutes>=0?i.age_minutes:null,ttl:Number.isFinite(i.ttl_minutes)&&i.ttl_minutes>0?i.ttl_minutes:null}]})}baseProvider(){let e=this.snapshot(),t=e?.source_order?.[0],i=e?.providers?.[t];return{id:i?.id||"backend",label:i?.label||t||"WeatherCentral"}}resolve(e){let t=this.snapshot()?.readings,i=t?.precipitation_rate,s=t?.precipitation,n=[i,s].filter(c=>Number.isFinite(c?.value)),o=e==="precipitation"?n.find(c=>c.freshness!=="stale")||n[0]:t?.[e];return Number.isFinite(o?.value)?{param:e,value:o.value,entityId:o.source_entity,source:["weather","provider","derived"].includes(o.role)&&o.provider_id&&Object.values(this.snapshot()?.providers||{}).find(c=>c.id===o.provider_id)?.label||o.source_label||o.source_entity||"WeatherCentral",sourceId:o.provider_id||"backend",role:o.role,fallbackLevel:o.fallback_level??0,freshness:B(o.freshness,o.age_minutes,o.updated),sourceUnit:o.unit,stale:o.freshness==="stale",derived:o.derived===!0}:null}conditionState(){let e=this.snapshot()?.condition;return e?.value?{state:e.value,last_updated:e.updated,entityId:e.source_entity}:null}get(e){let t=Ne(this.state(e)),i=ne[e](t)?t.selected:null;return!i||!Array.isArray(i.forecast)||!i.forecast.length?null:{entityId:i.source_entity,type:e,forecast:i.forecast,source:i.source_label||i.source_entity,sourceId:i.provider_id,fallbackLevel:i.fallback_level??0,freshness:B(i.freshness,i.age_minutes,i.timestamp),summaryFacts:t.summary_facts||null}}ensure(){}disconnect(){}frost(){let e=this.entity("frost"),t=this.state("frost"),i=t?.attributes;return!Ie(t)||!ne.frost(i)||i.available!==!0||!Number.isInteger(i.level)||i.level<0||i.level>4?{entityId:e,available:!1,active:!1,level:null,timeline:[],freshness:B("unknown")}:{...i,entityId:e,active:i.level>0,source:i.forecastSource||"WeatherCentral",freshness:B(i.forecast_freshness,null,i.forecast_timestamp),roadTempSource:i.roadTempEntity?this.hass?.states?.[i.roadTempEntity]?.attributes?.friendly_name||i.roadTempEntity:"",roadTempFreshness:B(i.road_freshness),iceUnit:"mm"}}comparison(){let e=this.snapshot(),t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=(e?.source_order||[]).map(n=>{let o=e.providers?.[n],c=e.per_source?.[n]||{},d=Object.values(c).map(u=>u.freshness),p=["stale","unknown","aging","fresh"].find(u=>d.includes(u))||"unknown";return{entityId:n,source:o?.label||n,sourceId:o?.id,modelFamily:o?.model_family,freshness:B(p),values:Object.fromEntries(t.map(u=>[u,Number.isFinite(c[u]?.value)?c[u].value:null]))}}),s=n=>{let o=e?.consensus?.enabled?e.consensus.readings?.[n]:null;return Number.isFinite(o?.value)?{value:o.value,freshness:B(o.freshness),entityId:this.entity("snapshot")}:null};return{providers:i,consensus:{temperature:s("temperature"),wind:s("wind_speed")}}}};var Ae=Object.freeze([Object.freeze({id:"se_trafikverket",country:"SE",view:"traffic_weather",labelKey:"view_traffic_weather",requiredPlatform:"trafikverket_weatherstation",entityDomain:"sensor",optionalPlatforms:Object.freeze(["trafikverket_camera"]),setupHintKey:"traffic_regional_hint"})]);function dt(r){let e=r?.config?.country;return typeof e=="string"&&/^[a-z]{2}$/i.test(e.trim())?e.trim().toUpperCase():null}function Te(r){let e=Array.isArray(r)?r:[];return Ae.filter(t=>e.some(i=>i.platform===t.requiredPlatform&&!i.disabled_by&&i.entity_id?.startsWith(t.entityDomain+".")&&(i.device_id||i.config_entry_id))).map(t=>t.id)}function Ee(r,e=[],t=null){let i=dt(r);return Ae.map(s=>{let n=e.includes(s.id),o=i===s.country;return{...s,available:n,local:o,visible:n||t===s.view}}).sort((s,n)=>Number(n.local)-Number(s.local)||s.id.localeCompare(n.id))}var ut="trafikverket_weatherstation",pt="trafikverket_camera",me=[["road_temp","traffic_road_temp","mdi:road-variant"],["air_temp","traffic_air_temp","mdi:thermometer"],["dew_point","dew_point","mdi:water-thermometer-outline"],["precipitation_amount","traffic_precipitation_rate","mdi:weather-rainy"],["precipitation","traffic_precipitation_type","mdi:weather-pouring"],["humidity","humidity","mdi:water-percent"],["wind_speed","wind_speed","mdi:weather-windy"],["wind_speed_max","traffic_wind_max","mdi:weather-windy-variant"],["wind_direction","wind_bearing","mdi:compass-outline"],["visible_distance","visibility","mdi:eye-outline"],["road_ice_depth","traffic_ice_depth","mdi:snowflake-alert"],["road_snow_depth","traffic_snow_depth","mdi:snowflake"],["road_water_depth","traffic_water_depth","mdi:water"],["road_water_equivalent_depth","traffic_water_equivalent","mdi:water-outline"],["wind_height","traffic_wind_height","mdi:arrow-expand-vertical"]],Ce=new Set([...me.map(([r])=>r),"measure_time","modified_time"]),_t={air_temperature:"air_temp",road_temperature:"road_temp"};function ft(r,e){let t=new Map(e.map(s=>[s.id,s.name_by_user||s.name])),i=new Map;for(let s of r){if(s.platform!==ut||s.disabled_by||!s.entity_id?.startsWith("sensor."))continue;let n=s.device_id||s.config_entry_id;if(!n)continue;let o=s.config_entry_id?s.config_entry_id+"_":null,c=o&&s.unique_id?.startsWith(o)?s.unique_id.slice(o.length):null,d=Ce.has(c)?c:_t[s.translation_key]||s.translation_key,p=i.get(n)||{id:n,name:t.get(n)||n,fields:{}},u=Ce.has(d)?d:"extra:"+s.entity_id;p.fields[u]=s.entity_id,i.set(n,p)}return[...i.values()].sort((s,n)=>s.name.localeCompare(n.name)||s.id.localeCompare(n.id))}function P(r,e){let t=r?.states?.[e];return t&&t.state!=null&&!["","unknown","unavailable"].includes(String(t.state).toLowerCase())?t:null}function Le(r,e,t=Date.now()){let i=_=>{let m=Date.parse(P(e,r.fields[_])?.state);return Number.isFinite(m)?m:null},s=i("measure_time"),n=i("modified_time"),o=["road_temp","air_temp"].map(_=>Date.parse(P(e,r.fields[_])?.last_updated)).filter(Number.isFinite),c=o.length?Math.min(...o):null,d=s!==null?"measurement":n!==null?"modified":c!==null?"ha_update":null,p=s??n??c,u=p===null||p>t+3e5?null:Math.max(0,(t-p)/6e4);return{measured:s,modified:n,updated:c,basis:d,status:u===null?"unknown":u<=20?"fresh":u<=60?"aging":"stale"}}var J=class{constructor(e){this.onChange=e,this.stations=[],this.cameras=[],this.modules=[],this.status="idle",this.lastAttempt=-1/0,this.pending=null,this.generation=0}refresh(e,t=Date.now()){if(!e||this.pending||t-this.lastAttempt<6e4)return;this.lastAttempt=t,this.status==="idle"&&(this.status="loading");let i=this.generation;return this.pending=Promise.resolve().then(()=>Promise.all([e.callWS({type:"config/entity_registry/list"}),e.callWS({type:"config/device_registry/list"})])).then(([s,n])=>{if(i===this.generation){if(!Array.isArray(s)||!Array.isArray(n))throw Error("Invalid registry");this.stations=ft(s,n),this.cameras=vt(s,n),this.modules=Te(s),this.status="ready"}}).catch(()=>{i===this.generation&&(this.status="error")}).finally(()=>{i===this.generation&&(this.pending=null,this.onChange())}),this.pending}disconnect(){this.generation++,this.pending=null,this.lastAttempt=-1/0,this.status="idle",this.stations=[],this.cameras=[],this.modules=[]}};function he(r,e){return Number.isFinite(r)&&e==="\xB0"&&r>=0&&r<=360?r%360:null}function mt(r,e){return Number.isFinite(r)?e==="\xB0C"?r:e==="\xB0F"?(r-32)*5/9:null:null}function Re(r,e,t=!1){let i=mt(r,e);return i===null?null:t&&i>=0&&i<=.5?{color:"#f9a825",tint:"rgba(255,193,7,0.23)",warning:!0}:i<=0?{color:"#2979ff",tint:"rgba(41,121,255,0.22)"}:i<=5?{color:"#039be5",tint:"rgba(3,169,244,0.15)"}:i<=15?{color:"#00838f",tint:"rgba(0,188,212,0.12)"}:i<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:i<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.15)"}:{color:"#e53935",tint:"rgba(244,67,54,0.16)"}}var ht=new Set(["photo_time","direction","status","active","camera_type","modified"]);function vt(r,e){let t=new Map(e.map(s=>[s.id,s.name_by_user||s.name])),i=r.filter(s=>s.platform===pt&&!s.disabled_by);return i.filter(s=>s.entity_id?.startsWith("camera.")).map(s=>{let n=s.device_id||s.config_entry_id,o={};for(let c of i){if(!n||(c.device_id||c.config_entry_id)!==n||!/^(sensor|binary_sensor)\./.test(c.entity_id||""))continue;let d=c.config_entry_id?c.config_entry_id+"_":"",p=c.translation_key||(d&&c.unique_id?.startsWith(d)?c.unique_id.slice(d.length):null);ht.has(p)&&(o[p]=c.entity_id)}return{entityId:s.entity_id,name:t.get(n)||s.name||s.original_name||s.entity_id.slice(7),fields:o}})}function De(r){return String(r||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[_-]+/g," ").trim().replace(/^(trafikplats|vaderstation)\s+/,"").replace(/\s+/g," ")}function je(r,e,t={}){if(Object.prototype.hasOwnProperty.call(t||{},r.id)){let n=t[r.id];return e.find(o=>o.entityId===n)||null}let i=De(r.name),s=e.filter(n=>i&&De(n.name)===i);return s.length===1?s[0]:null}function Oe(r,e){let t=P(e,r?.entityId);if(!t||P(e,r.fields.active)?.state==="off")return null;let i=t.attributes?.entity_picture;if(typeof i!="string"||!i.startsWith("/api/camera_proxy/"))return null;try{let s=new URL(i,"http://ha.invalid");if(s.origin!=="http://ha.invalid"||s.pathname!=="/api/camera_proxy/"+r.entityId)return null;let n=P(e,r.fields.photo_time)?.state;return n&&Number.isFinite(Date.parse(n))&&s.searchParams.set("wc_photo",n),s.pathname+s.search}catch{return null}}var ve={sun_entity:"sun.sun",moon_entity:"sensor.moon_phase",uv_entity:"sensor.openuv_aktuellt_uv_index",aurora_entity:"sensor.aurora_59_18",frost_risk_entity:"binary_sensor.frost_halka_relevant",fire_risk_entity:"binary_sensor.brandrisk_relevant",thunder_risk_entity:"sensor.smhi_local_askrisk_nu",road_temperature_entity:null,alerts_status_entity:"binary_sensor.smhi_alerts_active_stockholms_lan",alerts_entity:"sensor.smhi_alerts_stockholms_lan",aqi_entity:"sensor.stockholm_sodermalm_sweden_luftkvalitetsindex",dominant_pollutant_entity:"sensor.stockholm_sodermalm_sweden_dominerande_fororening",ozone_entity:"sensor.stockholm_sodermalm_sweden_ozon",no2_entity:"sensor.stockholm_sodermalm_sweden_kvavedioxid",pm25_entity:"sensor.stockholm_sodermalm_sweden_pm25",pm10_entity:"sensor.stockholm_sodermalm_sweden_pm10"},gt={sun_entity:"Home Assistant Sun",moon_entity:"Home Assistant Moon",uv_entity:"OpenUV",aurora_entity:"Aurora",frost_risk_entity:"Weather Central",fire_risk_entity:"Brandrisk",thunder_risk_entity:"SMHI Local",alerts_status_entity:"SMHI",alerts_entity:"SMHI",aqi_entity:"Luftkvalitet",dominant_pollutant_entity:"Luftkvalitet",ozone_entity:"Luftkvalitet",no2_entity:"Luftkvalitet",pm25_entity:"Luftkvalitet",pm10_entity:"Luftkvalitet"};function R(r,e,t){let i=e?.extras?.[t]||e?.[t];if(i)return i;let s=ve[t];return s&&r?.states?.[s]?s:null}function W(r,e,t){let i=R(r,e,t);if(!i)return"";let s=K(i,r);return s&&!["custom","unknown"].includes(s.id)?s.label:gt[t]||r?.states?.[i]?.attributes?.friendly_name||i}function D(r,e){let t=r?.states?.[e];if(!C(t))return null;let i=Number(t.state);return Number.isFinite(i)?i:null}function wt(r,e){let t=r?.states?.[e];return C(t)?String(t.state):null}function L(r,e,t=45,i=180){let s=r?.states?.[e];if(!s)return{status:"unknown",ageMinutes:null};let n=s.last_reported||s.last_updated||s.last_changed,o=Date.parse(n||"");if(!Number.isFinite(o))return{status:"unknown",ageMinutes:null};let c=Math.max(0,(Date.now()-o)/6e4);return c<=t?{status:"fresh",ageMinutes:c}:c<=i?{status:"aging",ageMinutes:c}:{status:"stale",ageMinutes:c}}function qe(r,e){let t=R(r,e,"sun_entity"),i=R(r,e,"moon_entity"),s=R(r,e,"uv_entity"),n=R(r,e,"aurora_entity"),o=r?.states?.[t]||null,c=r?.states?.[i]||null;return{sun:o?{entityId:t,state:o.state,elevation:Number.isFinite(Number(o.attributes?.elevation))?Number(o.attributes.elevation):null,nextRising:o.attributes?.next_rising||null,nextSetting:o.attributes?.next_setting||null,source:W(r,e,"sun_entity"),freshness:L(r,t,180,720)}:null,moon:c?{entityId:i,phase:c.state,source:W(r,e,"moon_entity"),freshness:L(r,i,720,2880)}:null,uv:s?{entityId:s,value:D(r,s),source:W(r,e,"uv_entity"),freshness:L(r,s,90,240)}:null,aurora:n?{entityId:n,value:D(r,n),source:W(r,e,"aurora_entity"),freshness:L(r,n,90,240)}:null}}function Q(r,e){let t=D(r,e);return Number.isFinite(t)?t:null}function yt(r){let e=[];for(let t=1;t<=12;t+=1){let i=`sensor.pirateweather_temperature_${t}h`;if(!r?.states?.[i])continue;let s=Q(r,i),n=Q(r,`sensor.pirateweather_dew_point_${t}h`),o=Q(r,`sensor.pirateweather_precip_intensity_${t}h`)??0,c=Q(r,`sensor.pirateweather_ice_accumulation_${t}h`)??0,d=String(r?.states?.[`sensor.pirateweather_precip_${t}h`]?.state||"").toLowerCase(),p=new Date(Date.now()+t*36e5).toISOString();e.push({datetime:p,temp:s,dew:n,precip:o,ice:c,precipType:d,source:"Pirate Weather",sourceKind:"legacy_hourly"})}return e}function bt(r){return(r?.forecast||[]).slice(0,12).map((e,t)=>({datetime:e.datetime,hourIndex:t,temp:Number.isFinite(e.temperature)?e.temperature:null,dew:Number.isFinite(e.dew_point)?e.dew_point:null,precip:Number.isFinite(e.precipitation)?e.precipitation:0,precipProbability:Number.isFinite(e.precipitation_probability)?e.precipitation_probability:null,precipCategory:Number.isFinite(e.precipitation_category)?e.precipitation_category:null,frozenPart:Number.isFinite(e.precipitation_frozen_part)?e.precipitation_frozen_part:null,frozenProbability:Number.isFinite(e.probability_of_frozen_precipitation)?e.probability_of_frozen_precipitation:null,ice:0,precipType:String(e.condition||"").toLowerCase(),source:r?.source||"",sourceKind:"weather_forecast"}))}function xt(r,e,t,i){let s=r.temp;if(!Number.isFinite(s))return{...r,spread:null,risk:0,reason:""};let n=Number.isFinite(r.dew)?s-r.dew:null,o=Number.isFinite(r.precipCategory)?Number(r.precipCategory):null,c=["rain","rainy","pouring","sleet","snow","snowy","snowy-rainy"].includes(r.precipType),d=o!==null&&[3,4,5,6,8,9].includes(o),p=o===5||o===6,u=r.precip>0||Number.isFinite(r.precipProbability)&&r.precipProbability>=20||c,_=r.precip>=.1||Number.isFinite(r.precipProbability)&&r.precipProbability>=50,m=t.slice(Math.max(0,e-4),e).filter(v=>Number.isFinite(v.temp)&&v.temp<=0).length,h=0,f="";return p?(h=_?4:u?3:2,f=o===5?"freezing_rain":"freezing_drizzle"):r.ice>0?(h=3,f="ice_forecast"):Number.isFinite(i)&&i<=.5&&d&&u&&e<=2?(h=3,f="road_surface_freezing"):m>=2&&d&&u&&s<=2.5?(h=3,f="rain_after_freeze"):s<=.5&&(r.precip>0||c)?(h=3,f="precip_freezing"):s<=0?(h=2,f="below_zero"):s<=1.5&&(r.precip>0||n!==null&&n<=1.5)?(h=2,f="cold_humid"):s<=3&&n!==null&&n<=1&&(h=1,f="near_dewpoint"),{...r,spread:n,risk:h,reason:f}}function kt(r,e=null,t={}){let i=e?yt(e):[],s=bt(r),o=s.some(w=>Number.isFinite(w.precipCategory)&&w.precipCategory>0)?s:i.length>=6?i:s,c=Number.isFinite(t.roadTemp)?t.roadTemp:null,d=o.map((w,A)=>xt(w,A,o,c)),p=d.some(w=>Number.isFinite(w.temp)),u=d.map(w=>w.risk),_=u.length?Math.max(...u):0,m=d.find(w=>w.risk>0)||null,h=w=>d.map(A=>A[w]).filter(Number.isFinite),f=h("temp"),v=h("spread"),y=h("precip"),k=h("ice"),$=d.filter(w=>w.precipCategory===5||w.precipCategory===6).length;return{available:p,level:_,first:m,minTemp:f.length?Math.min(...f):null,minSpread:v.length?Math.min(...v):null,maxRain:y.length?Math.max(...y):null,maxIce:k.length?Math.max(...k):null,freezingHours:$,roadTemp:c,timeline:d,forecastSource:d[0]?.source||r?.source||"",forecastSourceKind:d[0]?.sourceKind||null}}function $t(r){let e=Q(r,"sensor.pirateweather_fire_index"),t=[];for(let n=1;n<=12;n+=1){let o=Q(r,`sensor.pirateweather_fire_index_${n}h`);Number.isFinite(o)&&t.push({hour:n,value:o,datetime:new Date(Date.now()+n*36e5).toISOString()})}let i=[...Number.isFinite(e)?[{hour:0,value:e,datetime:new Date().toISOString()}]:[],...t],s=i.length?i.reduce((n,o)=>o.value>n.value?o:n,i[0]):null;return{current:e,timeline:t,peak:s}}function We(r,e,t,i=null){let s=R(r,e,"frost_risk_entity"),n=R(r,e,"fire_risk_entity"),o=R(r,e,"thunder_risk_entity"),c=R(r,e,"road_temperature_entity"),d=c?r?.states?.[c]:null,p=C(d)?I("temperature",d.state,d.attributes?.unit_of_measurement):null,u=i||kt(t,r,{roadTemp:p}),_=s?r.states[s]:null,m=C(_),h=Number(_?.attributes?.max_risk);i||(Number.isFinite(h)?(u.available=!0,u.level=Math.max(u.level,Math.max(0,Math.min(4,h)))):!u.available&&m?(u.available=!0,u.level=_.state==="on"?1:0):u.available&&m&&_.state==="on"&&u.level===0&&(u.level=1));let f=n?r.states[n]:null,v=$t(r),y=Number(f?.attributes?.max_index_12h),k=Number.isFinite(v.peak?.value)?v.peak.value:Number.isFinite(y)?y:D(r,n),$=Number.isFinite(v.current)?v.current:D(r,n),w=C(f)||Number.isFinite(k),A=w&&(f?.state==="on"||Number.isFinite(k)&&k>=5),T=D(r,o),x=(t?.forecast||[]).slice(0,12),b=x.some(j=>!!j.condition),E=x.some(j=>["lightning","lightning-rainy"].includes(j.condition));!Number.isFinite(T)&&E&&(T=100);let H=Number.isFinite(T)||b;return{frost:i||{...u,entityId:s,active:u.available&&u.level>0,source:u.forecastSource||(m?W(r,e,"frost_risk_entity"):""),freshness:u.forecastSource&&t?.freshness?t.freshness:m?L(r,s,45,180):{status:"unknown"},roadTempEntity:c,roadTempSource:c?W(r,e,"road_temperature_entity"):"",roadTempFreshness:c?L(r,c,30,120):{status:"unknown"}},fire:{entityId:n,available:w,active:A,index:Number.isFinite(k)?k:null,current:Number.isFinite($)?$:null,timeline:v.timeline,peak:v.peak,source:n?W(r,e,"fire_risk_entity"):v.timeline.length?"Pirate Weather":"",freshness:n?L(r,n,60,240):{status:"unknown"}},thunder:{entityId:o,available:H,value:Number.isFinite(T)?T:null,active:Number.isFinite(T)?T>=20:E,source:o?W(r,e,"thunder_risk_entity"):t?.source||"",freshness:o?L(r,o,60,240):t?.freshness||{status:"unknown"}}}}function ge(r,e){let t=R(r,e,"alerts_status_entity"),i=R(r,e,"alerts_entity"),s=r?.states?.[t]||null,n=r?.states?.[i]||null,o=Array.isArray(n?.attributes?.messages)?n.attributes.messages:[];return{available:C(s)||C(n),statusEntity:t,alertsEntity:i,warnings:Number(s?.attributes?.warnings_count)||0,messagesCount:Number(s?.attributes?.messages_count)||o.length||0,alertsCount:Number(s?.attributes?.alerts_count)||o.length||0,severity:String(s?.attributes?.highest_severity||"").toUpperCase(),lastUpdate:s?.attributes?.last_update_local||s?.attributes?.last_update||null,messages:o,source:"SMHI",freshness:t?L(r,t,60,240):{status:"unknown"}}}function He(r,e){let i=Object.fromEntries(Object.entries({aqi:"aqi_entity",dominant:"dominant_pollutant_entity",o3:"ozone_entity",no2:"no2_entity",pm25:"pm25_entity",pm10:"pm10_entity"}).map(([n,o])=>[n,R(r,e,o)])),s=i.aqi?String(r?.states?.[i.aqi]?.attributes?.friendly_name||"").replace(/luftkvalitetsindex/ig,"").replace(/s+/g," ").trim():"";return{entities:i,station:s,aqi:D(r,i.aqi),dominant:wt(r,i.dominant),o3:D(r,i.o3),no2:D(r,i.no2),pm25:D(r,i.pm25),pm10:D(r,i.pm10),source:i.aqi?W(r,e,"aqi_entity"):"",freshness:i.aqi?L(r,i.aqi,90,360):{status:"unknown"}}}function St(r){let e=String(r||"").toLowerCase();return{temperature:"temperature",humidity:"humidity",wind_speed:"wind_speed",wind_gust_speed:"wind_gust",wind_gust:"wind_gust",pressure:"pressure",cloud_coverage:"cloud_coverage"}[e]||null}function Mt(r){let e=new Map;for(let[t,i]of Object.entries(r?.states||{})){if(!t.startsWith("sensor."))continue;let s=i?.attributes||{},n=s.source,o=St(s.parameter);if(!n||!o)continue;let c=String(s.friendly_name||"").toLowerCase();if(!(c.includes("v\xE4derj\xE4mf\xF6relse v2")||c.includes("vaderjamforelse v2")||String(s.implementation||"").length>0||String(s.model_family||"").length>0))continue;let p=Number(i.state);if(!Number.isFinite(p))continue;let u=String(n);e.has(u)||e.set(u,{source:u,sourceId:u.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),modelFamily:s.model_family||null,implementation:s.implementation||null,entities:{},values:{},freshness:{status:"unknown",ageMinutes:null}});let _=e.get(u);_.entities[o]=t,_.values[o]=p;let m=s.sampled_at||s.source_last_updated||i.last_reported||i.last_updated||i.last_changed,h=Date.parse(m||"");if(Number.isFinite(h)){let f=Math.max(0,(Date.now()-h)/6e4),v=f<=30?"fresh":f<=120?"aging":"stale",y={unknown:0,fresh:1,aging:2,stale:3};y[v]>y[_.freshness.status]?_.freshness={status:v,ageMinutes:f}:(_.freshness.ageMinutes===null||f>_.freshness.ageMinutes)&&(_.freshness.ageMinutes=f)}}return[...e.values()]}function Ft(r,e,t){let i=r?.states?.[e];if(!C(i))return null;let s=t==="wind_gust"?i.attributes?.wind_gust_speed??i.attributes?.wind_gust:i.attributes?.[t];return s==null?null:I(t,s,Y(i,t))}function zt(r,e){let t=[],i=s=>{s&&r?.states?.[s]&&s.startsWith("weather.")&&!t.includes(s)&&t.push(s)};return i(e?.weather_entity),i(e?.fallback_weather_1),i(e?.fallback_weather_2),Object.keys(r?.states||{}).filter(s=>s.startsWith("weather.")).filter(s=>ee(s)).forEach(i),t.slice(0,6)}function Pe(r,e){let t=e==="temperature"?["vaderkonsensus_temperatur","weather_consensus_temperature"]:["vaderkonsensus_vind","weather_consensus_wind"];return Object.keys(r?.states||{}).find(i=>{let s=String(r.states[i]?.attributes?.friendly_name||"").toLowerCase().replaceAll("\xE4","a"),n=i.toLowerCase().replaceAll("\xE4","a");return t.some(o=>n.includes(o)||s.includes(o.replaceAll("_"," ")))})||null}function Ve(r,e){let t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=Mt(r).map(d=>({entityId:d.entities.temperature||d.entities.wind_speed||Object.values(d.entities)[0]||null,source:d.source,sourceId:d.sourceId,modelFamily:d.modelFamily,implementation:d.implementation,freshness:d.freshness,values:Object.fromEntries(t.map(p=>[p,Number.isFinite(d.values[p])?d.values[p]:null]))})),s=[...i],n=new Set(i.map(d=>d.source.toLowerCase()));for(let d of zt(r,e)){let p=ee(d)||{id:"generic",label:r.states[d]?.attributes?.friendly_name||d};n.has(String(p.label).toLowerCase())||s.push({entityId:d,source:p.label,sourceId:p.id,modelFamily:p.id==="smhi_local"||p.id==="smhi_core"?"SMHI snow1g":null,implementation:null,freshness:L(r,d,60,240),values:Object.fromEntries(t.map(u=>[u,Ft(r,d,u)]))})}let o=Pe(r,"temperature"),c=Pe(r,"wind");return{providers:s,consensus:{temperature:o?{entityId:o,value:D(r,o),freshness:L(r,o,30,120)}:null,wind:c?{entityId:c,value:D(r,c),freshness:L(r,c,30,120)}:null}}}var Ue="2026.12.0b6",Nt={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},It=`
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
`;function l(r){return String(r??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function At(r){return r?.freshness?.status||"unknown"}function we(r){return Nt[r]||"mdi:weather-partly-cloudy"}function Be(r,e="var(--secondary-background-color)"){return`linear-gradient(${r}, ${r}), ${e}`}function Tt(r){return Number.isFinite(r)?r<3?{color:"#43a047",tint:"rgba(67,160,71,0.10)"}:r<6?{color:"#f9a825",tint:"rgba(249,168,37,0.11)"}:r<8?{color:"#fb8c00",tint:"rgba(251,140,0,0.12)"}:r<11?{color:"#e53935",tint:"rgba(229,57,53,0.12)"}:{color:"#8e24aa",tint:"rgba(142,36,170,0.13)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function Et(r){return Number.isFinite(r)?r<5?{color:"#9575cd",tint:"rgba(149,117,205,0.08)"}:r<20?{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"}:r<40?{color:"#5e35b1",tint:"rgba(94,53,177,0.12)"}:r<70?{color:"#00897b",tint:"rgba(0,137,123,0.12)"}:{color:"#43a047",tint:"rgba(67,160,71,0.14)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function Ct(r,e=!0){return!e||!Number.isFinite(r)?"rgba(120,144,156,0.03)":r>=30?"rgba(198,40,40,0.060)":r>=20?"rgba(229,57,53,0.055)":r>=10?"rgba(251,140,0,0.050)":r>=5?"rgba(249,168,37,0.045)":"rgba(67,160,71,0.030)"}function Dt(r,e,t=!0){return t?e?Number.isFinite(r)?r>=70?"rgba(229,57,53,0.060)":r>=40?"rgba(251,140,0,0.055)":"rgba(249,168,37,0.045)":"rgba(251,140,0,0.050)":"rgba(67,160,71,0.030)":"rgba(120,144,156,0.03)"}function Lt(r){if(!r?.available)return"rgba(120,144,156,0.03)";if(r.warnings>0){let e=String(r.severity||"").toUpperCase();return["RED","R\xD6D"].includes(e)?"rgba(229,57,53,0.055)":e==="ORANGE"?"rgba(251,140,0,0.050)":"rgba(255,179,0,0.045)"}return r.messagesCount>0?"rgba(120,144,156,0.035)":"rgba(67,160,71,0.025)"}function Rt(r){return Number.isFinite(r)?r<=50?"rgba(67,160,71,0.045)":r<=100?"rgba(249,168,37,0.045)":r<=150?"rgba(251,140,0,0.050)":r<=200?"rgba(229,57,53,0.055)":r<=300?"rgba(142,36,170,0.055)":"rgba(127,29,29,0.060)":"rgba(120,144,156,0.03)"}function Ke(r){return Number.isFinite(r)?r<=-5?{color:"#2979ff",tint:"rgba(41,121,255,0.16)"}:r<=5?{color:"#039be5",tint:"rgba(3,169,244,0.14)"}:r<=15?{color:"#00acc1",tint:"rgba(0,188,212,0.12)"}:r<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:r<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.13)"}:{color:"#e53935",tint:"rgba(244,67,54,0.14)"}:{color:"#039be5",tint:"rgba(3,169,244,0.10)"}}function jt(r,e){let t={color:"#78909c",tint:"rgba(120,144,156,0.07)",icon:V[r]?.icon};return Number.isFinite(e)?r==="humidity"?e>=90?{color:"#0277bd",tint:"rgba(2,119,189,0.15)",icon:"mdi:water-percent"}:e>=75?{color:"#039be5",tint:"rgba(3,155,229,0.12)",icon:"mdi:water-percent"}:e>=50?{color:"#00acc1",tint:"rgba(0,172,193,0.09)",icon:"mdi:water-percent"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:water-percent"}:r==="cloud_coverage"?e>=80?{color:"#78909c",tint:"rgba(120,144,156,0.14)",icon:"mdi:weather-cloudy"}:e>=50?{color:"#90a4ae",tint:"rgba(144,164,174,0.11)",icon:"mdi:weather-partly-cloudy"}:e>=20?{color:"#42a5f5",tint:"rgba(66,165,245,0.08)",icon:"mdi:weather-partly-cloudy"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:weather-sunny"}:r==="dew_point"?e>=18?{color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:water-thermometer-outline"}:e>=12?{color:"#00acc1",tint:"rgba(0,172,193,0.11)",icon:"mdi:water-thermometer-outline"}:e>=5?{color:"#00b8d4",tint:"rgba(0,184,212,0.10)",icon:"mdi:water-thermometer-outline"}:{color:"#039be5",tint:"rgba(3,155,229,0.09)",icon:"mdi:water-thermometer-outline"}:r==="precipitation"?e>=7?{color:"#1565c0",tint:"rgba(21,101,192,0.18)",icon:"mdi:weather-pouring"}:e>=3?{color:"#1976d2",tint:"rgba(25,118,210,0.15)",icon:"mdi:weather-pouring"}:e>=1?{color:"#0288d1",tint:"rgba(2,136,209,0.13)",icon:"mdi:weather-rainy"}:e>0?{color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:weather-rainy"}:{color:"#90a4ae",tint:"rgba(144,164,174,0.06)",icon:"mdi:weather-partly-cloudy"}:{color:"var(--primary-color)",tint:"rgba(120,144,156,0.06)",icon:V[r]?.icon}:t}function Ot(r,e){if(!Number.isFinite(r)||!Number.isFinite(e)||e<=0||e>100)return null;let t=17.62,i=243.12,s=Math.log(e/100)+t*r/(i+r),n=i*s/(t-s);return Number.isFinite(n)?n:null}var ae=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._resolver=null,this._forecast=new te(()=>this._scheduleRender()),this._backend=null,this._traffic=new J(()=>this._scheduleRender()),this._trafficOpen=new Set,this._scheduled=!1,this.shadowRoot.addEventListener("click",e=>{let t=e.target.closest?.("[data-traffic-camera]");if(t){let o=t.dataset.trafficCamera;this._trafficOpen.has(o)?this._trafficOpen.delete(o):this._trafficOpen.add(o),this._scheduleRender();return}if(e.target.closest?.("[data-alert-popup]")){e.preventDefault(),e.stopPropagation(),this._openAlertsPopup();return}let n=e.target.closest?.("[data-more-info]")?.dataset?.moreInfo;n&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}),this.shadowRoot.addEventListener("keydown",e=>{!["Enter"," "].includes(e.key)||!e.target.closest?.("[data-alert-popup]")||(e.preventDefault(),this._openAlertsPopup())})}static async getConfigElement(){return document.createElement("weather-central-card-editor")}static getStubConfig(e){let t=Object.keys(e?.states||{}).find(n=>n==="weather.smhi_local")||Object.keys(e?.states||{}).find(n=>n.startsWith("weather."))||"",i=fe(e,{},"snapshot");return{type:"custom:weather-central-card",data_mode:!!e?.states?.[i]?.attributes?.source_order?"backend":"legacy",weather_entity:t,view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid card configuration");if(e.view!=="traffic_weather"&&!G(e)&&!e.weather_entity)throw new Error("weather_entity is required");this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],recovery_grace_seconds:120,...e},this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}set hass(e){this._hass=e,this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}_syncDataReaders(){if(this._config.view==="traffic_weather"){this._forecast.disconnect(),this._traffic.refresh(this._hass);return}if(this._traffic.status!=="idle"&&this._traffic.disconnect(),G(this._config)){this._backend?this._backend.update(this._hass,this._config):(this._forecast.disconnect(),this._backend=new oe(this._hass,this._config),this._resolver=this._forecast=this._backend);return}this._backend&&(this._backend=null,this._resolver=null,this._forecast=new te(()=>this._scheduleRender())),this._resolver?this._resolver.update(this._hass,this._config):this._resolver=new se(this._hass,this._config),this._forecast.update(this._hass,this._config)}get hass(){return this._hass}disconnectedCallback(){this._traffic.disconnect(),this._trafficOpen.clear(),this._forecast.disconnect()}_updateForecastSubscriptions(){if(this._backend||this._config.view==="traffic_weather")return;let e=this._config.view||"overview";["temperature","precipitation","pressure","risks"].includes(e)&&this._forecast.ensure("hourly"),["overview","forecast"].includes(e)&&this._forecast.ensure("daily"),e==="overview"&&this._forecast.ensure("hourly")}getCardSize(){return this._config.view==="diagnostics"?5:4}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_scheduleRender(){this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this._render()}))}_meta(e,t,i=!1){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let s=this._config.show_freshness?`<span class="dot ${At(e)}" title="${l(a(t,e.freshness.status))}"></span>`:"",n=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",o=this._resolver?.baseProvider()?.label,c=i&&e.fallbackLevel===0&&e.source===o,d=this._config.show_sources&&!c?l(e.source):"";return!s&&!n&&!d?"":`<div class="meta">${s}${n}${d}</div>`}_formatReading(e,t,i){if(!t)return"\u2013";let s=V[e];if(e==="wind_bearing")return`${pe(t.value,i)} ${Math.round(t.value)}\xB0`;let n=s?.unit||"";return e==="precipitation"&&/\/h|per.?hour/i.test(String(t.sourceUnit||""))&&(n="mm/h"),`${S(t.value,s?.decimals??1)} ${n}`.trim()}_derivedDewPoint(e,t){let i=Ot(e?.value,t?.value);if(!Number.isFinite(i))return null;let s=[e?.freshness?.status,t?.freshness?.status],n={unknown:3,stale:2,aging:1,fresh:0},o=s.filter(Boolean).sort((c,d)=>(n[d]??3)-(n[c]??3))[0]||"unknown";return{param:"dew_point",value:i,entityId:null,source:a(U(this._hass),"calculated"),sourceId:"calculated",role:"derived",fallbackLevel:1,freshness:{status:o},stale:o==="stale",derived:!0}}_overviewMetricReading(e,t,i){let s=this._resolver.resolve(e);if(s)return s;if(this._backend)return null;if(e==="dew_point")return this._derivedDewPoint(t,i);if(e==="precipitation"){let n=this._hourlySeries(),o=n?.forecast?.[0];if(o&&Number.isFinite(o.precipitation))return{param:e,value:o.precipitation,entityId:n.entityId,source:n.source,sourceId:n.sourceId,role:"forecast-current-hour",fallbackLevel:n.fallbackLevel,freshness:n.freshness,stale:n.freshness?.status==="stale",forecastFallback:!0}}return null}_overviewSummary(e){let t=this._resolver.baseProvider(),i=!this._backend&&t.id==="pirateweather"&&this._hass?.states?.["sensor.pirateweather_daily_summary"]?"sensor.pirateweather_daily_summary":null,s=this._config.summary_entity||i,n=s&&this._hass?.states?.[s];if(n&&!["unknown","unavailable",""].includes(String(n.state).toLowerCase()))return{text:String(n.state),source:n.attributes?.friendly_name||s,freshness:{status:"unknown"},fallbackLevel:0};let o=this._forecast.get("daily");if(this._backend){let f=o?.summaryFacts;if(!f)return null;let v=e==="sv"?"sv-SE":"en-GB",y=$=>new Date($).toLocaleDateString(v,{weekday:"long"}),k=[];if(f.wet_days?.length){let $=f.wet_days.map(y).join(", ");k.push(e==="sv"?"Nederb\xF6rd v\xE4ntas "+$+".":"Precipitation expected "+$+".")}else f.precipitation_known&&k.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");if(f.highest&&Number.isFinite(f.highest.value)){let $=Math.round(f.highest.value)+" \xB0C "+y(f.highest.datetime)+".";k.push(e==="sv"?"H\xF6gst omkring "+$:"High around "+$)}return k.length?{text:k.join(" "),source:o.source,freshness:o.freshness,fallbackLevel:o.fallbackLevel}:null}let c=(o?.forecast||[]).slice(0,7);if(!c.length)return null;let d=c.filter(f=>["rainy","pouring","lightning","lightning-rainy","snowy-rainy"].includes(f.condition)),u=c.map(f=>({datetime:f.datetime,value:f.temperature})).filter(f=>Number.isFinite(f.value)).sort((f,v)=>v.value-f.value)[0],_=e==="sv"?"sv-SE":"en-GB",m=f=>new Date(f).toLocaleDateString(_,{weekday:"long"}),h=[];if(d.length){let f=d.slice(0,3).map(v=>m(v.datetime));h.push(e==="sv"?`Nederb\xF6rd v\xE4ntas ${f.join(", ")}.`:`Precipitation expected ${f.join(", ")}.`)}else h.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");return u&&h.push(e==="sv"?`H\xF6gst omkring ${Math.round(u.value)} \xB0C ${m(u.datetime)}.`:`High around ${Math.round(u.value)} \xB0C on ${m(u.datetime)}.`),{text:h.join(" "),source:o.source,freshness:o.freshness,fallbackLevel:o.fallbackLevel}}_overviewTile(e,t,i){let s=jt(e,t?.value),n=t?.entityId?` data-more-info="${l(t.entityId)}"`:"",o=e==="precipitation"?t?.forecastFallback?a(i,"precipitation_hour"):a(i,"precipitation_now"):a(i,e);return`
      <div
        class="tile overview-tile"
        style="background:${this._tint(s.tint)}"
        ${n}
      >
        <div class="tile-head">
          <ha-icon
            icon="${s.icon||V[e]?.icon||"mdi:information-outline"}"
            style="color:${s.color}"
          ></ha-icon>
          <span>${l(o)}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_tile(e,t,i,s=!1){let n=V[e]||{},o=t?.entityId?` data-more-info="${l(t.entityId)}"`:"";return`
      <div class="${s?"tile overview-tile":"tile"}"${o}>
        <div class="tile-head">
          <ha-icon icon="${n.icon||"mdi:information-outline"}"></ha-icon>
          <span>${l(a(i,e))}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_overview(e){let t=this._backend?this._backend.conditionState():this._hass?.states?.[this._config.weather_entity];if(!t)return`<div class="empty">${l(a(e,"no_data"))}: ${l(this._backend?this._backend.entity("snapshot"):this._config.weather_entity)}</div>`;let i=this._resolver.baseProvider(),s=this._resolver.resolve("temperature"),n=this._resolver.resolve("apparent_temperature"),o=this._resolver.resolve("humidity"),c=this._resolver.resolve("cloud_coverage"),d=this._overviewMetricReading("dew_point",s,o),p=t.state,u=Ke(s?.value),_=this._overviewSummary(e),m=t.last_reported||t.last_updated||t.last_changed,h=m?new Date(m):null,f=h&&!Number.isNaN(h.getTime())?h.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",v=(Array.isArray(this._config.overview_metrics)?this._config.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4),y={humidity:o,cloud_coverage:c,dew_point:d},k=v.map($=>{let w=y[$]||this._overviewMetricReading($,s,o);return this._overviewTile($,w,e)}).join("");return`
      <div
        class="overview-hero"
        data-more-info="${l(this._backend?t.entityId||this._backend.entity("snapshot"):this._config.weather_entity)}"
      >
        <ha-icon
          class="hero-icon"
          icon="${we(p)}"
          style="color:${u.color}"
        ></ha-icon>

        <div class="overview-info">
          <div class="overview-big">${l(this._formatReading("temperature",s,e))}</div>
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

      ${_?.text?`
          <div class="overview-summary">
            ${l(_.text)}
            ${_.fallbackLevel>0?`
                <div class="meta" style="justify-content:flex-end">
                  ${this._config.show_freshness?`<span class="dot ${_.freshness?.status||"unknown"}"></span>`:""}
                  <span class="fallback">\u21B3</span>
                  ${this._config.show_sources?l(_.source):""}
                </div>
              `:""}
            <div class="overview-updated">
              \u21BB ${l(a(e,"updated"))} ${l(f)}
            </div>
          </div>
        `:""}

      <div class="overview-grid">
        ${k}
      </div>
    `}_seriesMeta(e,t){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}" title="${l(a(t,e.freshness?.status||"unknown"))}"></span>`:"",s=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",n=this._config.show_sources?l(e.source):"";return`<div class="series-meta">${i}${s}${n}</div>`}_hourlySeries(){let e=this._forecast.get("hourly");if(!e)return null;let t=Date.now()-45*6e4;return{...e,forecast:e.forecast.filter(i=>Date.parse(i.datetime)>=t).slice(0,12)}}_temperatureForecast(e){let t=this._hourlySeries(),i=(t?.forecast||[]).filter(x=>Number.isFinite(x.temperature));if(i.length<2)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let s=620,n=190,o=28,c=28,d=38,p=40,u=i.map(x=>x.temperature),_=Math.min(...u),m=Math.max(...u),h=Math.max(2,m-_),f=_-1,v=m+1,y=Math.max(2,v-f),k=s-o-c,$=n-d-p,w=i.map((x,b)=>{let E=o+b*k/Math.max(1,i.length-1),H=d+(v-x.temperature)/y*$,j=new Date(x.datetime);return{x:E,y:H,value:x.temperature,time:j.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"})}}),A=w.map(x=>`${x.x},${x.y}`).join(" "),T=w.map((x,b)=>b===0||b===w.length-1||b%2===0?`<circle cx="${x.x}" cy="${x.y}" r="3.7" fill="var(--primary-color)"/><text x="${x.x}" y="${x.y-9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary-text-color)">${Math.round(x.value)}\xB0</text><text x="${x.x}" y="${n-12}" text-anchor="middle" font-size="9.5" fill="var(--secondary-text-color)">${l(x.time)}</text>`:`<circle cx="${x.x}" cy="${x.y}" r="3.2" fill="var(--primary-color)"/>`).join("");return`<div class="forecast-head"><div class="section-title" style="margin:0"><ha-icon icon="mdi:thermometer"></ha-icon>${l(a(e,"view_temperature"))}</div><div class="forecast-sub">${l(a(e,"next_12_hours"))}</div></div><svg class="temp-chart" viewBox="0 0 ${s} ${n}"><line x1="${o}" y1="${n-p}" x2="${s-c}" y2="${n-p}" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${A}" fill="none" stroke="var(--primary-color)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${T}</svg>`+this._seriesMeta(t,e)}_precipitationTypeVisual(e,t){let i=Number(e),n={1:{key:"precip_type_snow",icon:"mdi:weather-snowy",color:"#0288d1"},2:{key:"precip_type_sleet",icon:"mdi:weather-snowy-rainy",color:"#039be5"},3:{key:"precip_type_rain",icon:"mdi:weather-rainy",color:"#0288d1"},4:{key:"precip_type_drizzle",icon:"mdi:weather-rainy",color:"#039be5"},5:{key:"precip_type_freezing_rain",icon:"mdi:snowflake-alert",color:"#5e35b1"},6:{key:"precip_type_freezing_drizzle",icon:"mdi:snowflake-alert",color:"#7e57c2"},7:{key:"precip_type_snow_showers",icon:"mdi:weather-snowy",color:"#0277bd"},8:{key:"precip_type_rain_showers",icon:"mdi:weather-rainy",color:"#0288d1"},9:{key:"precip_type_heavy_rain_showers",icon:"mdi:weather-pouring",color:"#1565c0"},10:{key:"precip_type_sleet_showers",icon:"mdi:weather-snowy-rainy",color:"#039be5"},11:{key:"precip_type_heavy_snow_showers",icon:"mdi:weather-snowy",color:"#1565c0"}}[i];return n?{...n,label:a(t,n.key)}:null}_hourForecastVisual(e){let t=String(e||"").toLowerCase();return{"clear-night":{color:"#5c6bc0",tint:"rgba(92,107,192,0.08)"},sunny:{color:"#f9a825",tint:"rgba(249,168,37,0.09)"},partlycloudy:{color:"#039be5",tint:"rgba(3,155,229,0.07)"},cloudy:{color:"#78909c",tint:"rgba(120,144,156,0.09)"},fog:{color:"#90a4ae",tint:"rgba(144,164,174,0.10)"},rainy:{color:"#0288d1",tint:"rgba(2,136,209,0.10)"},pouring:{color:"#1565c0",tint:"rgba(21,101,192,0.12)"},snowy:{color:"#0288d1",tint:"rgba(3,169,244,0.10)"},"snowy-rainy":{color:"#039be5",tint:"rgba(0,172,193,0.10)"},hail:{color:"#0277bd",tint:"rgba(2,119,189,0.11)"},lightning:{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"},"lightning-rainy":{color:"#7e57c2",tint:"rgba(126,87,194,0.11)"},windy:{color:"#00acc1",tint:"rgba(0,172,193,0.07)"},"windy-variant":{color:"#00acc1",tint:"rgba(0,172,193,0.07)"}}[t]||{color:"var(--primary-color)",tint:"rgba(120,144,156,0.04)"}}_precipitationForecast(e){let t=this._hourlySeries(),i=t?.forecast||[];if(!i.length)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let s=i.map(n=>{let c=new Date(n.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}),d=String(n.condition||""),p=this._hourForecastVisual(d),u=Number.isFinite(n.temperature)?`${Math.round(n.temperature)}\xB0`:"\u2013",_=Number.isFinite(n.precipitation_probability)?Math.round(n.precipitation_probability):null,m=Number.isFinite(n.precipitation)?n.precipitation:null,h=_!==null?`
            <div class="hour-precip">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              ${_} %
            </div>
          `:"",f=Number.isFinite(m)&&m>0?`
            <div class="hour-amount">
              ${S(m,1)} mm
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
            icon="${we(d)}"
            style="color:${p.color}"
          ></ha-icon>
          <div class="hour-temp">${l(u)}</div>
          ${h}
          ${f}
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
      <div class="hours">${s}</div>
      ${this._seriesMeta(t,e)}
    `}_dailyForecast(e){let t=this._forecast.get("daily"),i=(t?.forecast||[]).slice(0,7);if(!i.length)return`<div class="empty">${l(a(e,"no_data"))}</div>`;let s=e==="sv"?"sv-SE":"en-GB",n=i.map((o,c)=>{let d=new Date(o.datetime),p=c===0?e==="sv"?"Idag":"Today":d.toLocaleDateString(s,{weekday:"short"}).replace(".",""),u=d.toLocaleDateString(s,{day:"numeric",month:"numeric"}),_=Number.isFinite(o.temperature)?`${Math.round(o.temperature)}\xB0`:"\u2013",m=Number.isFinite(o.templow)?`${Math.round(o.templow)}\xB0`:"",h=Number.isFinite(o.precipitation_probability)?`${Math.round(o.precipitation_probability)} %`:"\u2013",f=o.condition==="partlycloudy"?{color:"#f9a825",tint:"rgba(249,168,37,0.07)"}:this._hourForecastVisual(o.condition);return`<div class="day" style="background:${this._tint(f.tint)}"><div class="day-name">${l(p)}</div><div class="day-date">${l(u)}</div><ha-icon style="color:${f.color}" icon="${we(o.condition)}"></ha-icon><div class="day-condition" style="color:${f.color}">${l(o.condition?a(e,o.condition):"\u2013")}</div><div class="day-temp">${l(_)}<span class="day-low">${l(m)}</span></div><div class="hour-sub">\u{1F4A7} ${l(h)}</div></div>`}).join("");return`<div class="forecast-head"><div class="section-title" style="margin:0"><ha-icon icon="mdi:calendar-week"></ha-icon>${l(a(e,"view_forecast"))}</div><div class="forecast-sub">${l(a(e,"today_plus_6"))}</div></div><div class="forecast-days">${n}</div>`+this._seriesMeta(t,e)}_windTile(e,t,i){let s=V[e]||{};return`
      <div class="tile wind-tile"${t?.entityId?` data-more-info="${l(t.entityId)}"`:""}>
        <div class="tile-head">
          <ha-icon
            icon="${s.icon||"mdi:information-outline"}"
          ></ha-icon>
          <span>${l(a(i,e))}</span>
        </div>
        <div class="tile-value">${l(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_wind(e){let t=this._resolver.resolve("wind_speed"),i=this._resolver.resolve("wind_gust"),s=this._resolver.resolve("wind_bearing"),n=this._resolver.resolve("pressure"),o=this._resolver.resolve("visibility"),c=this._resolver.resolve("humidity");return`
      <div class="section-title">
        <ha-icon icon="mdi:weather-windy"></ha-icon>
        ${l(a(e,"view_wind"))}
      </div>
      <div class="wind-grid">
        ${this._windTile("wind_speed",t,e)}
        ${this._windTile("wind_gust",i,e)}
        ${this._windTile("wind_bearing",s,e)}
        ${this._windTile("pressure",n,e)}
        ${this._windTile("visibility",o,e)}
        ${this._windTile("humidity",c,e)}
      </div>
    `}_pressure(e){let t=this._resolver.resolve("pressure"),i=this._hourlySeries(),s=(i?.forecast||[]).filter(o=>Number.isFinite(o.pressure)),n="";if(s.length>=2){let m=s.map(b=>b.pressure),h=Math.min(...m),f=Math.max(...m),v=h-1,y=f+1,k=Math.max(2,y-v),$=564,w=94,A=s.map((b,E)=>{let H=28+E*$/Math.max(1,s.length-1),j=22+(y-b.pressure)/k*w,de=new Date(b.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"});return{x:H,y:j,value:b.pressure,time:de}}),T=A.map(b=>`${b.x},${b.y}`).join(" "),x=A.map((b,E)=>E===0||E===A.length-1||E%3===0?`<circle cx="${b.x}" cy="${b.y}" r="3.5" fill="var(--primary-color)"/><text x="${b.x}" y="${b.y-8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--primary-text-color)">${Math.round(b.value)}</text><text x="${b.x}" y="140" text-anchor="middle" font-size="9" fill="var(--secondary-text-color)">${l(b.time)}</text>`:`<circle cx="${b.x}" cy="${b.y}" r="3" fill="var(--primary-color)"/>`).join("");n=`<div class="forecast-sub">${l(a(e,"next_12_hours"))} \xB7 ${Math.round(h)}\u2013${Math.round(f)} mbar</div><svg class="temp-chart" viewBox="0 0 620 150"><line x1="28" y1="116" x2="592" y2="116" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${T}" fill="none" stroke="var(--primary-color)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>${x}</svg>`+this._seriesMeta(i,e)}return`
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
        <span>${Ue}</span>
      </div>
    `}_tint(e,t="var(--secondary-background-color)"){return this._config.dynamic_backgrounds===!1?t:Be(e,t)}_extraMeta(e,t){if(!e)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}"></span>`:"",s=this._config.show_sources?l(e.source||""):"";return!i&&!s?"":`<div class="meta">${i}${s}</div>`}_sky(e){let t=qe(this._hass,this._config),i=t.sun?.state==="above_horizon",s=i?t.sun?.nextSetting:t.sun?.nextRising,n=s?new Date(s).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",o=t.uv?.value,c=Number.isFinite(o)?o<3?a(e,"uv_low"):o<6?a(e,"uv_moderate"):o<8?a(e,"uv_high"):o<11?a(e,"uv_very_high"):a(e,"uv_extreme"):a(e,"missing"),d=t.aurora?.value,p=Tt(o),u=Et(d),_=Number.isFinite(d)?d<5?a(e,"aurora_very_low"):d<20?a(e,"aurora_low"):d<40?a(e,"aurora_possible"):d<70?a(e,"aurora_good"):a(e,"aurora_very_good"):a(e,"missing"),h={new_moon:["mdi:moon-new","moon_new"],waxing_crescent:["mdi:moon-waxing-crescent","moon_waxing_crescent"],first_quarter:["mdi:moon-first-quarter","moon_first_quarter"],waxing_gibbous:["mdi:moon-waxing-gibbous","moon_waxing_gibbous"],full_moon:["mdi:moon-full","moon_full"],waning_gibbous:["mdi:moon-waning-gibbous","moon_waning_gibbous"],last_quarter:["mdi:moon-last-quarter","moon_last_quarter"],waning_crescent:["mdi:moon-waning-crescent","moon_waning_crescent"]}[t.moon?.phase]||["mdi:moon-waning-crescent","missing"];return`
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
          <div class="extra-value">${Number.isFinite(o)?l(S(o,1)):"\u2013"}</div>
          <div class="extra-sub" style="color:${p.color};font-weight:600">${l(c)}</div>
          ${this._extraMeta(t.uv,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint(u.tint)}"${t.aurora?.entityId?` data-more-info="${l(t.aurora.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="mdi:aurora" style="color:${u.color}"></ha-icon>${l(a(e,"aurora"))}</div>
          <div class="extra-value">${Number.isFinite(d)?`${Math.round(d)} %`:"\u2013"}</div>
          <div class="extra-sub" style="color:${u.color};font-weight:600">${l(_)}</div>
          ${this._extraMeta(t.aurora,e)}
        </div>
      </div>
    `}_riskMetric(e,t,i,s){return`
      <div class="risk-metric">
        <ha-icon icon="${e}" style="color:${s}"></ha-icon>
        <div class="risk-metric-label">${l(t)}</div>
        <div class="risk-metric-value">${l(i)}</div>
      </div>
    `}_frostDetail(e,t){if(!e?.active||!e.timeline?.length)return"";let i=[{title:a(t,"risk_none"),text:a(t,"frost_none_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",icon:"mdi:shield-check-outline"},{title:a(t,"risk_low"),text:a(t,"frost_low_text"),color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:snowflake-thermometer"},{title:a(t,"risk_elevated"),text:a(t,"frost_elevated_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:snowflake-alert"},{title:a(t,"risk_high"),text:a(t,"frost_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.11)",icon:"mdi:car-brake-alert"},{title:a(t,"risk_very_high"),text:a(t,"frost_very_high_text"),color:"#8e24aa",tint:"rgba(142,36,170,0.13)",icon:"mdi:alert-octagon"}][Math.max(0,Math.min(4,e.level))],s=_=>_==null?["#78909c","rgba(120,144,156,0.10)"]:[["#43a047","rgba(67,160,71,0.07)"],["#039be5","rgba(3,155,229,0.09)"],["#fb8c00","rgba(251,140,0,0.11)"],["#e53935","rgba(229,57,53,0.12)"],["#8e24aa","rgba(142,36,170,0.14)"]][Math.max(0,Math.min(4,_||0))],n=t==="sv"?"sv-SE":"en-GB",o=e.first?.datetime?new Date(e.first.datetime).toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):null,c={ice_forecast:a(t,"frost_reason_ice"),precip_freezing:a(t,"frost_reason_precip"),below_zero:a(t,"frost_reason_below_zero"),cold_humid:a(t,"frost_reason_cold_humid"),near_dewpoint:a(t,"frost_reason_dewpoint"),freezing_rain:a(t,"frost_reason_freezing_rain"),freezing_drizzle:a(t,"frost_reason_freezing_drizzle"),road_surface_freezing:a(t,"frost_reason_road_surface"),rain_after_freeze:a(t,"frost_reason_rain_after_freeze")},d=e.timeline.slice(0,12).map(_=>{let[m,h]=s(_.risk),f=new Date(_.datetime).toLocaleTimeString(n,{hour:"2-digit"}),v=Number.isFinite(_.temp)?`${Math.round(_.temp)}\xB0`:"\u2013";return`
          <div class="risk-hour" style="background:${this._tint(h)}">
            <div class="risk-hour-time">${l(f)}</div>
            <div class="risk-hour-value" style="color:${m}">${l(v)}</div>
            <div class="risk-hour-dot" style="background:${m}"></div>
          </div>
        `}).join(""),p=Number.isFinite(e.minSpread)?e.minSpread<=.5?"#fb8c00":e.minSpread<=1.5?"#00acc1":"#039be5":"#78909c",u=ke(e);return`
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
          ${this._riskMetric("mdi:thermometer-low",a(t,"lowest"),Number.isFinite(e.minTemp)?`${S(e.minTemp,1)} \xB0C`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:water-thermometer-outline",a(t,"dew_margin"),Number.isFinite(e.minSpread)?`${S(e.minSpread,1)} \xB0C`:"\u2013",p)}
          ${this._riskMetric("mdi:weather-rainy",a(t,u.key),Number.isFinite(u.value)?`${S(u.value,1)} ${u.unit}`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:snowflake-alert",a(t,"ice_forecast"),Number.isFinite(e.maxIce)?`${S(e.maxIce,2)} ${e.iceUnit||"cm"}`:"\u2013",e.maxIce>0?"#e53935":"#43a047")}
          ${Number.isFinite(e.roadTemp)?this._riskMetric("mdi:road-variant",a(t,"road_temperature"),`${S(e.roadTemp,1)} \xB0C`,e.roadTemp<=.5?"#e53935":e.roadTemp<=2?"#fb8c00":"#43a047"):""}
        </div>

        <div class="risk-foot">
          ${l(a(t,Number.isFinite(e.roadTemp)?"frost_disclaimer_with_road":"frost_disclaimer"))}
          ${Number.isFinite(e.roadTemp)&&e.roadTempSource?` \xB7 ${l(e.roadTempSource)}`:""}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_fireInfo(e,t){return Number.isFinite(e)?e>=30?{level:a(t,"fire_extreme"),text:a(t,"fire_extreme_text"),color:"#c62828",tint:"rgba(198,40,40,0.13)",timelineTint:"rgba(198,40,40,0.15)"}:e>=20?{level:a(t,"fire_very_high"),text:a(t,"fire_very_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.12)",timelineTint:"rgba(229,57,53,0.13)"}:e>=10?{level:a(t,"fire_high"),text:a(t,"fire_high_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.12)",timelineTint:"rgba(251,140,0,0.12)"}:e>=5?{level:a(t,"fire_moderate"),text:a(t,"fire_moderate_text"),color:"#f9a825",tint:"rgba(249,168,37,0.11)",timelineTint:"rgba(249,168,37,0.10)"}:{level:a(t,"fire_low"),text:a(t,"fire_low_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",timelineTint:"rgba(67,160,71,0.07)"}:{level:a(t,"missing"),text:a(t,"fire_missing_text"),color:"#78909c",tint:"rgba(120,144,156,0.09)",timelineTint:"rgba(120,144,156,0.07)"}}_fireDetail(e,t){if(!e?.active)return"";let i=this._fireInfo(e.index,t),s=this._fireInfo(e.current,t),n=t==="sv"?"sv-SE":"en-GB",o=(e.timeline||[]).slice(0,12).map(d=>{let p=this._fireInfo(d.value,t),u=new Date(d.datetime).toLocaleTimeString(n,{hour:"2-digit"});return`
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
          ${this._riskMetric("mdi:fire",a(t,"now"),Number.isFinite(e.current)?S(e.current,1):"\u2013",s.color)}
          ${this._riskMetric("mdi:fire-alert",a(t,"max_12h"),Number.isFinite(e.index)?S(e.index,1):"\u2013",i.color)}
          ${this._riskMetric("mdi:clock-outline",a(t,"peak"),c,i.color)}
        </div>

        <div class="risk-foot">
          ${l(a(t,"fire_disclaimer"))}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_risks(e){let t=this._hourlySeries(),i=We(this._hass,this._config,t,this._backend?this._backend.frost():null),s=[["mdi:shield-check-outline","risk_none"],["mdi:snowflake-thermometer","risk_low"],["mdi:snowflake-alert","risk_elevated"],["mdi:car-brake-alert","risk_high"],["mdi:alert-octagon","risk_very_high"]],n=i.frost.available?s[i.frost.level]||s[0]:["mdi:help-circle-outline","missing"],o=i.frost.available===!0,c=xe(i.frost.level,o),d=c.color?`color:${c.color}`:"",p=i.fire.available===!0,u=i.thunder.available===!0,_=o?a(e,n[1]):a(e,"missing"),m=this._fireInfo(i.fire.index,e),h=p?m.level:a(e,"missing"),f=u?i.thunder.active?i.thunder.value>=70?a(e,"risk_high"):i.thunder.value>=40?a(e,"risk_elevated"):a(e,"risk_low"):a(e,"risk_not_relevant"):a(e,"missing");return`
      <div class="section-title">
        <ha-icon icon="mdi:shield-alert-outline"></ha-icon>
        ${l(a(e,"view_risks"))}
      </div>
      <div class="risk-grid">
        <div class="risk-card" style="background:${this._tint(c.tint)}"${i.frost.entityId?` data-more-info="${l(i.frost.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="${n[0]}" style="${d}"></ha-icon>
          <div class="risk-name">${l(a(e,"frost_ice"))}</div>
          <div class="risk-state" style="${d}">${l(_)}</div>
          <div class="extra-sub">${Number.isFinite(i.frost.minTemp)?`${l(a(e,"minimum"))}: ${S(i.frost.minTemp,1)} \xB0C`:""}</div>
          ${this._extraMeta(i.frost,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(Dt(i.thunder.value,i.thunder.active,u))}"${i.thunder.entityId?` data-more-info="${l(i.thunder.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:weather-lightning"></ha-icon>
          <div class="risk-name">${l(a(e,"thunder"))}</div>
          <div class="risk-state">${l(f)}</div>
          <div class="extra-sub">${Number.isFinite(i.thunder.value)?`${Math.round(i.thunder.value)} %`:""}</div>
          ${this._extraMeta(i.thunder,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(Ct(i.fire.index,p))}"${i.fire.entityId?` data-more-info="${l(i.fire.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:fire-alert"></ha-icon>
          <div class="risk-name">${l(a(e,"fire_risk"))}</div>
          <div class="risk-state">${l(h)}</div>
          <div class="extra-sub">${Number.isFinite(i.fire.index)?`${l(a(e,"index"))}: ${S(i.fire.index,0)}`:""}</div>
          ${this._extraMeta(i.fire,e)}
        </div>
      </div>

      ${this._frostDetail(i.frost,e)}
      ${this._fireDetail(i.fire,e)}
    `}_alertPopupDate(e,t){let i=Date.parse(e||"");if(!Number.isFinite(i))return"";let s=new Date(i),c=t==="sv"?["Jan","Feb","Mar","Apr","Maj","Jun","Jul","Aug","Sep","Okt","Nov","Dec"]:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],d=new Date(s.toLocaleString("en-US",{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone})),p=d.getDate(),u=c[d.getMonth()],_=String(d.getHours()).padStart(2,"0"),m=String(d.getMinutes()).padStart(2,"0");return`${p} ${u} ${_}:${m}`}_alertPopupMarkdown(e,t){let i=e?.messages||[];if(!i.length)return t==="sv"?`## \u2705 Inga aktiva varningar

SMHI har inga aktiva v\xE4dervarningar eller informationsmeddelanden f\xF6r omr\xE5det.`:`## \u2705 No active warnings

SMHI has no active weather warnings or information messages for the area.`;let s=[];return i.forEach((n,o)=>{let c=t==="sv"?n.event_description_sv||n.descr||n.event_sv||n.event||a(t,"smhi_message"):n.event_description_en||n.event_en||n.descr||n.event||a(t,"smhi_message"),d=n.level||n.severity||n.code||"",p=t==="sv"?n.area_name_sv||n.area_name||n.area||"":n.area_name_en||n.area_name||n.area||"";s.push(`## ${c}`),(d||p)&&s.push(`**${[d,p].filter(Boolean).join(" \xB7 ")}**`);let u=n.start_local||n.start||n.start_raw;if(u&&s.push(`**${a(t,"from")}:** ${this._alertPopupDate(u,t)}`),n.end_is_open_ended)s.push(`**${a(t,"to")}:** ${a(t,"until_further_notice")}`);else{let m=n.end_local||n.end||n.end_raw;m&&s.push(`**${a(t,"to")}:** ${this._alertPopupDate(m,t)}`)}let _=Array.isArray(n.description_items)?n.description_items:[];for(let m of _){let h=t==="sv"?m.title_sv||m.title||"":m.title_en||m.title||"",f=t==="sv"?m.text_sv||m.text||"":m.text_en||m.text||"";h&&s.push(`### ${h}`),f&&s.push(String(f))}o<i.length-1&&s.push("---")}),s.join(`

`)}_openAlertsPopup(){let e=ge(this._hass,this._config),t=U(this._hass),i=this._alertPopupMarkdown(e,t);if(this._hass?.services?.browser_mod?.popup&&typeof this._hass?.callService=="function"){this._hass.callService("browser_mod","popup",{title:a(t,"alerts_popup_title"),size:"wide",content:{type:"markdown",content:i}});return}e.alertsEntity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.alertsEntity},bubbles:!0,composed:!0}))}_alerts(e){let t=ge(this._hass,this._config),i=c=>{let d=String(c?.code||c?.severity||c?.level||"").toUpperCase();return["RED","R\xD6D"].includes(d)?["#e53935","mdi:alert-octagon","R\xF6d"]:d==="ORANGE"?["#fb8c00","mdi:alert","Orange"]:["YELLOW","GUL"].includes(d)?["#ffb300","mdi:alert-outline","Gul"]:["#78909c","mdi:information-outline",a(e,"message")]},s={THUNDER:"mdi:weather-lightning",WIND:"mdi:weather-windy",SNOW:"mdi:weather-snowy",BLACK_ICE:"mdi:car-brake-alert",RAIN:"mdi:weather-pouring",FIRE:"mdi:fire-alert",HIGH_TEMPERATURES:"mdi:thermometer-high",FLOODING:"mdi:home-flood"},n=t.messages.slice(0,3).map(c=>{let d=i(c),p=c.event_description_sv||c.descr||c.event_sv||c.event||a(e,"smhi_message"),u=c.area_name_sv||c.area||"",_=s[c.event_code]||d[1],m=Array.isArray(c.description_items)?c.description_items:[],h=m.find(v=>v.code==="HAPPENS")||m.find(v=>v.code==="INCIDENT"),f=h?.text_sv||h?.text||"";return`
          <div
            class="alert-item"
            data-alert-popup
            role="button"
            tabindex="0"
            aria-label="${l(a(e,"open_full_alert"))}"
            style="border-left-color:${d[0]}"
          >
            <ha-icon icon="${_}" style="color:${d[0]}"></ha-icon>
            <div>
              <div class="alert-title">${l(p)}</div>
              <div class="alert-sub"><b style="color:${d[0]}">${l(d[2])}</b>${u?` \xB7 ${l(u)}`:""}</div>
              ${f?`<div class="alert-sub">${l(f)}</div>`:""}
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
      <div class="module-tint" style="background:${this._tint(Lt(t),"transparent")};border-radius:12px;padding:2px">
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
    `}_airQuality(e){let t=He(this._hass,this._config),i=t.aqi,s=Number.isFinite(i)?i<=50?[a(e,"aqi_good"),"#43a047"]:i<=100?[a(e,"aqi_moderate"),"#f9a825"]:i<=150?[a(e,"aqi_sensitive"),"#fb8c00"]:i<=200?[a(e,"aqi_unhealthy"),"#e53935"]:i<=300?[a(e,"aqi_very_unhealthy"),"#8e24aa"]:[a(e,"aqi_hazardous"),"#7f1d1d"]:[a(e,"missing"),"#78909c"],n=c=>{let d={o3:"O\u2083",no2:"NO\u2082",so2:"SO\u2082",co:"CO",pm10:"PM10",pm25:"PM2.5",neph:"NEPH"},p=String(c||"").toLowerCase().trim();return d[p]||c||"\u2013"},o=(c,d)=>`
      <div class="pollutant">
        <span class="extra-sub">${c}</span>
        <strong>${Number.isFinite(d)?l(S(d,Number.isInteger(d)?0:1)):"\u2013"}</strong>
      </div>
    `;return`
      <div class="module-tint" style="background:${this._tint(Rt(i),"transparent")};border-radius:12px;padding:2px">
      <div class="section-title">
        <ha-icon icon="mdi:air-filter"></ha-icon>
        ${l(a(e,"view_air_quality"))}
      </div>
      <div class="aqi-hero"${t.entities.aqi?` data-more-info="${l(t.entities.aqi)}"`:""}>
        <div>
          <div class="aqi-number" style="color:${s[1]}">${Number.isFinite(i)?Math.round(i):"\u2013"}</div>
          <div class="extra-sub" style="text-align:center">AQI</div>
        </div>
        <div>
          <div class="extra-value" style="color:${s[1]}">${l(s[0])}</div>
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
    `}_comparison(e){let t=this._backend?this._backend.comparison():Ve(this._hass,this._config),i=[];t.consensus.temperature&&i.push(`<div class="consensus-chip"><b>${l(a(e,"consensus_temperature"))}</b> ${S(t.consensus.temperature.value,1)} \xB0C</div>`),t.consensus.wind&&i.push(`<div class="consensus-chip"><b>${l(a(e,"consensus_wind"))}</b> ${S(t.consensus.wind.value,1)} m/s</div>`);let s=(o,c=1)=>Number.isFinite(o)?S(o,c):"\u2013",n=t.providers.map(o=>`
      <tr data-more-info="${l(o.entityId)}">
        <td>
          <span class="dot ${o.freshness?.status||"unknown"}"></span>
          ${l(o.source)}
          ${o.modelFamily?`<div class="diag-sub">${l(o.modelFamily)}${o.implementation?` \xB7 ${l(o.implementation)}`:""}</div>`:""}
        </td>
        <td>${s(o.values.temperature,1)}\xB0</td>
        <td>${s(o.values.wind_speed,1)}</td>
        <td>${s(o.values.pressure,0)}</td>
        <td>${s(o.values.cloud_coverage,0)}%</td>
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
    `}_diagnostics(e){let t=this._resolver.baseProvider(),i=re.map(p=>({param:p,reading:this._resolver.resolve(p)})),s=i.filter(p=>p.reading).length,n=i.filter(({reading:p})=>p&&["fresh","aging"].includes(p.freshness?.status)).length,c=(this._backend?.providerHealth()||[]).map(p=>{let u={current:"fresh",stale:"stale",no_data:"stale",unknown:"unknown"}[p.state],_=p.lastSuccess?Date.parse(p.lastSuccess):NaN,m=Number.isFinite(_)?new Date(_).toLocaleString(e==="sv"?"sv-SE":"en-GB",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"\u2013",h=p.age===null?"\u2013":S(p.age,0)+" min",f=p.ttl===null?"\u2013":S(p.ttl,0)+" min";return`<div class="diag-row" data-more-info="${l(p.entityId)}"><div><div class="diag-name">${l(p.source)}</div><div class="diag-sub">${l(a(e,"provider_last_success"))}: ${l(m)}</div><div class="diag-sub">${l(p.entityId)}</div></div><div class="diag-value"><div class="meta"><span class="dot ${u}"></span>${l(a(e,"provider_status_"+p.state))}</div><div class="diag-sub">${l(a(e,"provider_data_age"))}: ${l(h)}</div><div class="diag-sub">TTL: ${l(f)}</div></div></div>`}).join(""),d=i.map(({param:p,reading:u})=>{let _=u?l(this._formatReading(p,u,e)):`<span style="color:var(--secondary-text-color)">${l(a(e,"missing"))}</span>`,m=u?this._meta(u,e):'<div class="meta"><span class="dot unknown"></span></div>';return`
        <div class="diag-row">
          <div>
            <div class="diag-name">${l(a(e,p))}</div>
            <div class="diag-sub">${l(u?.entityId||"\u2014")}</div>
          </div>
          <div class="diag-value">
            ${_}
            ${m}
          </div>
        </div>
      `}).join("");return`
      <div class="section-title">
        <ha-icon icon="mdi:stethoscope"></ha-icon>
        ${l(a(e,"view_diagnostics"))}
      </div>
      <div class="secondary" style="margin-bottom:8px">
        ${l(a(e,"data_coverage"))}: <b>${s}/${re.length}</b>
        \xB7 ${l(t.label)} \xB7 ${Ue}<br>${l(a(e,"diagnostics_usable"))}: <b>${n}/${re.length}</b>
      </div>
      ${c?`<div class="diag" style="margin-bottom:10px"><div class="diag-name">${l(a(e,"provider_data_status"))}</div>${c}</div>`:""}
      <div class="diag">${d}</div>
    `}_trafficWeather(e){let t=this._traffic,i=`<div class="section-title"><ha-icon icon="mdi:road-variant"></ha-icon>${l(a(e,"view_traffic_weather"))}</div>`;if(t.status!=="ready"||!t.stations.length){let c=t.status==="error"?"traffic_registry_error":t.status==="ready"?"traffic_no_stations":"traffic_loading";return i+`<div class="empty">${l(a(e,c))}</div>`}let s=e==="sv"?"sv-SE":"en-GB",n=c=>c===null||!Number.isFinite(c)?"\u2013":new Date(c).toLocaleString(s,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}),o=t.stations.map(c=>{let d=Le(c,this._hass),p=[...me,...Object.keys(c.fields).filter(g=>g.startsWith("extra:")).map(g=>[g,null,"mdi:gauge"])],u=g=>{let z=c.fields[g],N=P(this._hass,z),M=N?.attributes?.unit_of_measurement||"",F=N&&String(N.state).trim()!==""?Number(N.state):NaN,O="\u2013";if(N&&g==="precipitation"){let ie="traffic_precip_"+N.state,be=a(e,ie);O=be===ie?N.state:be}else Number.isFinite(F)?O=g==="wind_direction"&&M==="\xB0"?he(F,M)===null?"\u2013":pe(F,e)+" "+Math.round(F)+"\xB0":S(F,["humidity","visible_distance"].includes(g)?0:g==="precipitation_amount"?2:1)+(M?" "+M:""):N&&g.startsWith("extra:")&&(O=N.state);return{id:z,n:F,unit:M,display:O}},_=g=>{let z=he(g.n,g.unit);return z===null?"":`<span class="traffic-compass" title="${l(a(e,"traffic_wind_from"))}"><ha-icon icon="mdi:arrow-up" style="transform:rotate(${z}deg)"></ha-icon></span>`},m=([g,z,N])=>{let M=u(g),F=["road_temp","air_temp","dew_point"].includes(g)?Re(M.n,M.unit,g==="road_temp"):null,O=z?a(e,z):this._hass.states[M.id]?.attributes?.friendly_name||M.id,ie=F?.warning?`<div class="traffic-warning" style="color:var(--warning-color,#e5a000)"><ha-icon icon="mdi:alert-outline"></ha-icon>${l(a(e,"traffic_near_freezing"))}</div>`:"";return`<div class="tile traffic-tile" style="${F?"background:"+this._tint(F.tint):""}" data-more-info="${l(M.id)}"><div class="tile-head"><ha-icon icon="${N}" style="${F?"color:"+F.color:""}"></ha-icon>${l(O)}</div><div class="tile-value">${g==="wind_direction"?_(M):""}${l(M.display)}</div>${ie}</div>`},h=new Set(["precipitation","precipitation_amount","wind_speed","wind_direction"]),f=p.filter(([g])=>c.fields[g]&&!h.has(g)),v=f.filter(([g])=>["road_temp","air_temp","dew_point"].includes(g)).map(m),y=f.filter(([g])=>!["road_temp","air_temp","dew_point"].includes(g)).map(m),k=u("precipitation"),$=u("precipitation_amount"),w=u("wind_speed"),A=u("wind_direction"),T=(g,z,N,M,F="")=>{if(!g.id&&!z.id)return"";let O=g.id?g:z;return`<div class="tile traffic-tile traffic-combined"><div class="tile-head" data-more-info="${l(O.id)}"><ha-icon icon="${M}"></ha-icon>${l(a(e,N))}</div><div class="tile-value" data-more-info="${l(O.id)}">${g.id?"":F}${l(O.display)}</div>${g.id&&z.id?`<div class="traffic-subvalue" data-more-info="${l(z.id)}">${F}${l(z.display)}</div>`:""}</div>`},x=[...v,T($,k,"precipitation","mdi:weather-rainy"),T(w,A,"wind_speed","mdi:weather-windy",_(A)),...y].join(""),b=this._config.show_freshness!==!1?`<span class="dot ${d.status}"></span>`:"",E=d.basis==="measurement"?"traffic_measured":d.basis==="modified"?"traffic_modified":"traffic_ha_updated",H=d.basis==="measurement"?d.measured:d.basis==="modified"?d.modified:d.updated,j=d.basis==="measurement"?c.fields.measure_time:d.basis==="modified"?c.fields.modified_time:null,de=n(H),q=je(c,t.cameras,this._config.traffic_cameras),X=!!(q&&this._trafficOpen.has(c.id)),Qe=q?`<button class="traffic-camera-toggle" data-traffic-camera="${l(c.id)}" aria-expanded="${X}" aria-label="${l(a(e,X?"traffic_camera_hide":"traffic_camera_show"))}" title="${l(a(e,X?"traffic_camera_hide":"traffic_camera_show"))}"><ha-icon icon="${X?"mdi:camera-off-outline":"mdi:camera-outline"}"></ha-icon></button>`:"",ye="";if(X){let g=Oe(q,this._hass),z=P(this._hass,q.entityId),N=Date.parse(P(this._hass,q.fields.photo_time)?.state),M=P(this._hass,q.fields.direction),F=z?.attributes?.location||z?.attributes?.description||"";ye=`<div class="traffic-camera-panel"><div class="traffic-station-name">${l(q.name)}</div>${g?`<img data-traffic-image="${l(c.id)}" data-more-info="${l(q.entityId)}" data-src="${l(g)}" alt="${l(q.name)}"><div class="traffic-camera-error" hidden>${l(a(e,"traffic_camera_unavailable"))}</div>`:`<div class="traffic-camera-error">${l(a(e,"traffic_camera_unavailable"))}</div>`}<div class="traffic-meta">${l(a(e,"traffic_photo_time"))}: ${l(n(N))}${M?" \xB7 "+l(a(e,"traffic_camera_direction"))+": "+l(M.state)+"\xB0":""}</div>${F?`<div class="traffic-camera-description">${l(F)}</div>`:""}</div>`}let Xe=d.basis==="measurement"&&c.fields.modified_time?`<div class="traffic-meta" data-more-info="${l(c.fields.modified_time)}">${l(a(e,"traffic_modified"))}: ${l(n(d.modified))}</div>`:"";return`<div class="traffic-station"><div class="traffic-station-name"><span>${l(c.name)}</span><div class="traffic-station-tools"><span class="traffic-meta" title="${l(a(e,E))}" ${j?`data-more-info="${l(j)}"`:""}>${b}${l(de)}</span>${Qe}</div></div><div class="traffic-grid">${x}</div>${Xe}${ye}</div>`}).join("");return i+o+'<div class="traffic-attribution">Data provided by Trafikverket</div>'}_render(){let e=this._config?.view==="traffic_weather";if(!this._hass||!e&&(!G(this._config)&&!this._config?.weather_entity||!this._resolver))return;let t=U(this._hass),i=this._config.view||"overview",s;i==="traffic_weather"?s=this._trafficWeather(t):i==="temperature"?s=this._temperatureForecast(t):i==="precipitation"?s=this._precipitationForecast(t):i==="forecast"?s=this._dailyForecast(t):i==="wind"?s=this._wind(t):i==="pressure"?s=this._pressure(t):i==="sky"?s=this._sky(t):i==="risks"?s=this._risks(t):i==="alerts"?s=this._alerts(t):i==="air_quality"?s=this._airQuality(t):i==="comparison"?s=this._comparison(t):i==="diagnostics"?s=this._diagnostics(t):s=this._overview(t),this.style.removeProperty("display");let n="";if(i==="overview"&&this._config.dynamic_backgrounds!==!1){let c=this._resolver.resolve("temperature"),d=Ke(c?.value);n=`background:${Be(d.tint,"var(--ha-card-background,var(--card-background-color))")}`}let o=new Map([...this.shadowRoot.querySelectorAll("img[data-traffic-image]")].map(c=>[c.dataset.trafficImage,c]));this.shadowRoot.innerHTML=`<style>${It}</style><ha-card style="${n}">${s}</ha-card>`;for(let c of this.shadowRoot.querySelectorAll("img[data-traffic-image]")){let d=o.get(c.dataset.trafficImage),p=c.nextElementSibling,u=_=>{c.hidden=_,p&&(p.hidden=!_)};d&&d.getAttribute("src")===c.dataset.src?(c.replaceWith(d),d.onload=()=>{d.hidden=!1,p&&(p.hidden=!0)},d.onerror=()=>{d.hidden=!0,p&&(p.hidden=!1)},d.complete&&d.naturalWidth===0&&(d.hidden=!0,p&&(p.hidden=!1))):(c.onload=()=>u(!1),c.onerror=()=>u(!0),c.src=c.dataset.src)}}};var Pt=["temperature","apparent_temperature","humidity","cloud_coverage","wind_speed","wind_gust","pressure","visibility","dew_point","precipitation"],qt=[["sun_entity","editor_sun"],["moon_entity","editor_moon"],["uv_entity","editor_uv"],["aurora_entity","editor_aurora"],["frost_risk_entity","editor_frost"],["road_temperature_entity","editor_road_temperature"],["fire_risk_entity","editor_fire"],["thunder_risk_entity","editor_thunder"],["alerts_status_entity","editor_alerts_status"],["alerts_entity","editor_alerts"],["aqi_entity","editor_aqi"],["dominant_pollutant_entity","editor_dominant"],["ozone_entity","editor_ozone"],["no2_entity","editor_no2"],["pm25_entity","editor_pm25"],["pm10_entity","editor_pm10"]],Ge=`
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
`,ce=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._config={},this._rendered=!1,this._regionalSignature="",this._traffic=new J(()=>{if(this._config?.view==="traffic_weather"){let e=JSON.stringify([this._traffic.stations,this._traffic.cameras,this._traffic.status]);e!==this._regionalSignature&&(this._regionalSignature=e,this._render())}else this._syncRegionalOptions()}),this.shadowRoot.addEventListener("change",e=>this._onChange(e)),this.shadowRoot.addEventListener("value-changed",e=>this._onValueChanged(e))}set hass(e){this._hass=e,this._traffic.refresh(e),this._rendered?(this._syncPickers(),this._syncRegionalOptions()):this._render()}get hass(){return this._hass}setConfig(e){this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],...e||{}},this._traffic.refresh(this._hass),this._render()}connectedCallback(){this._traffic.refresh(this._hass)}disconnectedCallback(){this._traffic.disconnect(),this._regionalSignature=""}_regionalOptions(){return Ee(this._hass,this._traffic.modules,this._config?.view)}_regionalOptionMarkup(e){return this._regionalOptions().filter(t=>t.visible).map(t=>`<option data-regional-view="${t.id}" value="${t.view}" ${this._config.view===t.view?"selected":""}>${a(e,t.labelKey)}</option>`).join("")}_syncRegionalOptions(){let e=this.shadowRoot.querySelector('select[data-field="view"]');if(!e)return;let t=U(this._hass),i=this._regionalOptions(),s=i.filter(d=>d.visible),n=s.map(d=>d.view),o=[...e.querySelectorAll("option[data-regional-view]")];if(o.map(d=>d.value).join("|")!==n.join("|")){let d=this._config.view;o.forEach(u=>u.remove());let p=[...e.options].find(u=>u.value==="diagnostics");for(let u of s){let _=e.ownerDocument.createElement("option");_.dataset.regionalView=u.id,_.value=u.view,_.textContent=a(t,u.labelKey),e.insertBefore(_,p||null)}e.value=d}let c=this.shadowRoot.querySelector("[data-regional-hint]");if(c){let d=this._traffic.status==="ready"?i.filter(p=>p.local&&!p.available&&!p.visible):[];c.textContent=d.map(p=>a(t,p.setupHintKey)).join(" "),c.hidden=!d.length}}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...e}},bubbles:!0,composed:!0}))}_setField(e,t){let i={...this._config};t===""||t==null?delete i[e]:i[e]=t,this._emit(i)}_setOverviewMetric(e,t){let i=JSON.parse(JSON.stringify(this._config||{})),s=["humidity","cloud_coverage","dew_point","precipitation"],n=Array.isArray(i.overview_metrics)?[...i.overview_metrics]:[...s];n[e]=t,i.overview_metrics=n.slice(0,4),this._emit(i)}_setParam(e,t,i){var n;let s=JSON.parse(JSON.stringify(this._config||{}));s.parameters||(s.parameters={}),(n=s.parameters)[e]||(n[e]={}),t==="primary"?i?s.parameters[e].primary=i:delete s.parameters[e].primary:t==="fallback1"&&(s.parameters[e].fallbacks=i?[i]:[],i||delete s.parameters[e].fallbacks),!s.parameters[e].primary&&!(s.parameters[e].fallbacks||[]).length&&delete s.parameters[e],Object.keys(s.parameters).length||delete s.parameters,this._emit(s)}_onChange(e){let t=e.target,i=t?.dataset?.field;if(!(!i&&!t?.dataset?.trafficStation)){if(t?.dataset?.trafficStation){let s=t.dataset.trafficStation,n={...this._config.traffic_cameras||{}};t.value===""?delete n[s]:n[s]=t.value;let o={...this._config,traffic_cameras:n};Object.keys(n).length||delete o.traffic_cameras,this._emit(o);return}if(t?.dataset?.overviewIndex!=null){this._setOverviewMetric(Number(t.dataset.overviewIndex),t.value);return}if(!(t?.dataset?.param||t?.tagName?.toLowerCase()==="ha-entity-picker")){if(["show_sources","show_freshness","use_fallbacks","dynamic_backgrounds"].includes(i)){this._setField(i,!!t.checked);return}this._setField(i,t.value),(i==="data_mode"||i==="view")&&this._render()}}}_onValueChanged(e){let t=e.target,i=t?.dataset?.field,s=t?.dataset?.param,n=e.detail?.value||"";s&&i?this._setParam(s,i,n):i&&this._setField(i,n)}_picker(e,t,i=null){return`
      <ha-entity-picker
        data-field="${e}"
        ${i?`data-param="${i}"`:""}
        value="${t||""}"
      ></ha-entity-picker>
    `}_syncPickers(){this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this._hass;let t=e.dataset.field;t==="weather_entity"||t.startsWith("fallback_weather")?e.includeDomains=["weather"]:t.startsWith("backend_")&&(e.includeDomains=["sensor"])})}_render(){let e=U(this._hass),t=this._config||{},i=t.view==="traffic_weather",s=G(t),n=["humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","visibility","pressure"],c=(Array.isArray(t.overview_metrics)?t.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4).map((u,_)=>`
        <div class="row">
          <label>${a(e,"editor_overview_metric")} ${_+1}</label>
          <select
            data-field="overview_metric_${_}"
            data-overview-index="${_}"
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
      `).join(""),d=qt.filter(([u])=>!s||!["frost_risk_entity","road_temperature_entity"].includes(u)).map(([u,_])=>{let m=t[u],h=ve[u],f=m||(h&&this._hass?.states?.[h]?h:"");return`
        <div class="param">
          <div class="param-title">${a(e,_)}</div>
          ${this._picker(u,f)}
        </div>
      `}).join(""),p=Pt.map(u=>{let _=t.parameters?.[u]||{};return`
        <div class="param">
          <div class="param-title">${a(e,u)}</div>
          <div class="cols">
            <div class="row">
              <label>${a(e,"editor_primary")}</label>
              ${this._picker("primary",_.primary,u)}
            </div>
            <div class="row">
              <label>${a(e,"editor_fallback1")}</label>
              ${this._picker("fallback1",_.fallbacks?.[0],u)}
            </div>
          </div>
        </div>
      `}).join("");if(i){this._traffic.refresh(this._hass);let u=m=>String(m??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),_=this._traffic.stations.map(m=>{let h=t.traffic_cameras?.[m.id]||"",f=this._traffic.cameras.map(y=>`<option value="${u(y.entityId)}" ${h===y.entityId?"selected":""}>${u(y.name)}</option>`).join(""),v=h&&h!=="none"&&!this._traffic.cameras.some(y=>y.entityId===h)?`<option value="${u(h)}" selected>${u(h)}</option>`:"";return`<div class="row"><label>${u(m.name)}</label><select data-traffic-station="${u(m.id)}"><option value="">${a(e,"traffic_camera_auto")}</option><option value="none" ${h==="none"?"selected":""}>${a(e,"traffic_camera_none")}</option>${f}${v}</select></div>`}).join("");this.shadowRoot.innerHTML=`<style>${Ge}</style><div class="wrap">        <div class="row">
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
      <div class="hint">${a(e,"traffic_editor_hint")}</div><div class="toggle"><span>${a(e,"editor_freshness")}</span><input data-field="show_freshness" type="checkbox" ${t.show_freshness!==!1?"checked":""}></div><div class="toggle"><span>${a(e,"editor_dynamic_backgrounds")}</span><input data-field="dynamic_backgrounds" type="checkbox" ${t.dynamic_backgrounds!==!1?"checked":""}></div><details><summary>${a(e,"traffic_camera_settings")}</summary>${_}</details></div>`,this._rendered=!0,this._syncRegionalOptions();return}this.shadowRoot.innerHTML=`
      <style>${Ge}</style>
      <div class="wrap">
        <div class="row">
          <label>${e==="sv"?"Datak\xE4lla":"Data mode"}</label>
          <select data-field="data_mode">
            <option value="legacy" ${s?"":"selected"}>${e==="sv"?"Befintlig konfiguration":"Legacy configuration"}</option>
            <option value="backend" ${s?"selected":""}>WeatherCentral (Python)</option>
          </select>
        </div>
        ${s?`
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

        ${s?"":`        <div class="toggle">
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

        ${s?"":`        <div class="cols">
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
    `,this._rendered=!0,this._syncPickers(),this._syncRegionalOptions()}};var le="weather-central-card",Je="weather-central-card-editor",Wt="2026.12.0b6";customElements.get(Je)||customElements.define(Je,ce);customElements.get(le)||customElements.define(le,ae);window.customCards=window.customCards||[];window.customCards.some(r=>r.type===le)||window.customCards.push({type:le,name:"Weather Central Card",description:"Provider-aware weather card with source provenance, fallback chains and freshness indicators.",preview:!0});console.info("%c WEATHER-CENTRAL-CARD %c "+Wt+" ","color:white;background:#1976d2;font-weight:700","color:#1976d2;background:#fff");})();
