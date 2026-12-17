/* HA-WeatherCentral-Card · generated bundle · MIT */
(()=>{var ot=new Set(["unknown","unavailable","none","null",""]),V=["temperature","apparent_temperature","humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","wind_bearing","pressure","visibility"],U={temperature:{icon:"mdi:thermometer",unit:"\xB0C",decimals:1},apparent_temperature:{icon:"mdi:thermometer-lines",unit:"\xB0C",decimals:1},humidity:{icon:"mdi:water-percent",unit:"%",decimals:0},cloud_coverage:{icon:"mdi:weather-cloudy",unit:"%",decimals:0},dew_point:{icon:"mdi:water-thermometer-outline",unit:"\xB0C",decimals:1},precipitation:{icon:"mdi:weather-rainy",unit:"mm",decimals:1},wind_speed:{icon:"mdi:weather-windy",unit:"m/s",decimals:1},wind_gust:{icon:"mdi:weather-windy-variant",unit:"m/s",decimals:1},wind_bearing:{icon:"mdi:compass-outline",unit:"\xB0",decimals:0},pressure:{icon:"mdi:gauge",unit:"mbar",decimals:0},visibility:{icon:"mdi:eye-outline",unit:"km",decimals:1}},Ee={temperature:["temperature"],apparent_temperature:["apparent_temperature"],humidity:["humidity"],cloud_coverage:["cloud_coverage"],dew_point:["dew_point"],precipitation:["precipitation"],wind_speed:["wind_speed"],wind_gust:["wind_gust_speed","wind_gust"],wind_bearing:["wind_bearing"],pressure:["pressure"],visibility:["visibility"]};function _e(s){let e=Number(s);return Number.isFinite(e)?e:null}function C(s){return!!(s&&!ot.has(String(s.state??"").toLowerCase()))}function ee(s){let e=s?.last_reported||s?.last_updated||s?.last_changed;if(!e)return null;let t=Date.parse(e);return Number.isFinite(t)?t:null}function I(s,e,t){let i=_e(e);if(i===null)return null;let r=String(t||"").trim().toLowerCase();return["temperature","apparent_temperature","dew_point"].includes(s)?["\xB0f","f","fahrenheit"].includes(r)?(i-32)*5/9:i:["wind_speed","wind_gust"].includes(s)?["km/h","kmh","kph"].includes(r)?i/3.6:r==="mph"?i*.44704:["kn","kt","knot","knots"].includes(r)?i*.514444:i:s==="pressure"?r==="pa"?i/100:r==="kpa"?i*10:i:s==="visibility"?r==="m"?i/1e3:["mi","mile","miles"].includes(r)?i*1.609344:i:s==="precipitation"&&["in","inch","inches"].includes(r)?i*25.4:i}function te(s,e){let t=s?.attributes||{};return["temperature","apparent_temperature","dew_point"].includes(e)?t.temperature_unit||"\xB0C":["wind_speed","wind_gust"].includes(e)?t.wind_speed_unit||"m/s":e==="pressure"?t.pressure_unit||"hPa":e==="visibility"?t.visibility_unit||"km":["humidity","cloud_coverage"].includes(e)?"%":e==="wind_bearing"?"\xB0":e==="precipitation"?t.precipitation_unit||"mm":null}function k(s,e=1){return Number.isFinite(s)?s.toLocaleString("sv-SE",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013"}function ne(s,e="sv"){return Number.isFinite(s)?(e==="sv"?["N","N\xD6","\xD6","S\xD6","S","SV","V","NV"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round((s%360+360)%360/45)%8]:"\u2013"}var he=Object.freeze({temperature:"mdi:thermometer",precipitation:"mdi:weather-partly-rainy",forecast:"mdi:calendar-week",wind:"mdi:weather-windy",pressure:"mdi:gauge",sky:"mdi:weather-sunset",risks:"mdi:shield-alert-outline",alerts:"mdi:hazard-lights",air_quality:"mdi:air-filter",comparison:"mdi:compare-horizontal",diagnostics:"mdi:stethoscope",traffic_weather:"mdi:road-variant"});function B(s){return Object.hasOwn(he,s)}function me(s){return Array.isArray(s)?s.map(me):s&&typeof s=="object"?Object.fromEntries(Object.keys(s).sort().map(e=>[e,me(s[e])])):s}function Ae(s,e=""){let t=s.expansion_id?[s.view,s.expansion_id,s.start_expanded===!0,s.remember_expanded===!0]:me(s);return"weathercentral:expanded:v1:"+JSON.stringify([e,t])}function Te(s,e,t){if(!B(s.view))return!0;if(s.remember_expanded===!0)try{let i=t?.getItem(e);if(i==="true"||i==="false")return i==="true"}catch{}return s.start_expanded===!0}function Ce(s,e,t,i){if(!(!B(s.view)||s.remember_expanded!==!0))try{i?.setItem(e,String(t))}catch{}}function ve(s,e,t=0){let i=s.filter(Number.isFinite);if(!i.length)return"";let r=k(Math.min(...i),t),n=k(Math.max(...i),t);return(r===n?r:r+"\u2013"+n)+" "+e}function ae(s,e=!0){return!e||!Number.isInteger(s)||s<0||s>4?{color:null,tint:"rgba(120,144,156,0.03)"}:[{color:"#43a047",tint:"rgba(67,160,71,0.05)"},{color:"#039be5",tint:"rgba(3,155,229,0.08)"},{color:"#fb8c00",tint:"rgba(251,140,0,0.17)"},{color:"#e53935",tint:"rgba(229,57,53,0.22)"},{color:"#8e24aa",tint:"rgba(142,36,170,0.24)"}][s]}function De(s){if(Number.isFinite(s?.maxPrecipitationRate))return{key:"max_precipitation_rate",value:s.maxPrecipitationRate,unit:"mm/h"};let e=["legacy_hourly","provider_hourly_sensors"].includes(s?.forecastSourceKind);return{key:e?"max_precipitation_rate":"max_rain",value:Number.isFinite(s?.maxRain)?s.maxRain:null,unit:e?"mm/h":"mm"}}var Re={subtitle:"V\xE4der\xF6versikt",temperature:"Temperatur",apparent_temperature:"K\xE4nns som",humidity:"Fukt",cloud_coverage:"Moln",dew_point:"Daggpunkt",precipitation:"Nederb\xF6rd",wind_speed:"Vind",wind_gust:"Vindby",wind_bearing:"Riktning",pressure:"Lufttryck",visibility:"Sikt",no_data:"Ingen anv\xE4ndbar data",view_overview:"\xD6versikt",view_temperature:"Temperatur 12 h",view_precipitation:"12h-prognos",view_forecast:"7-dygnsprognos",view_wind:"Vind & luft",view_pressure:"Lufttryck",view_diagnostics:"Diagnostik",next_12_hours:"Kommande 12 timmar",today_plus_6:"Idag + 6 dagar",precipitation_probability:"Nederb\xF6rdsrisk",high:"H\xF6gst",low:"L\xE4gst",editor_weather:"V\xE4derk\xE4lla",editor_view:"Vy",editor_sources:"Visa k\xE4llor",editor_freshness:"Visa freshness",editor_fallbacks:"Anv\xE4nd fallback",editor_advanced:"Avancerade datak\xE4llor",editor_primary:"Prim\xE4r entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Tomma f\xE4lt anv\xE4nder providerprofilen och d\xE4refter weather-entitetens kompatibla attribut.",fresh:"F\xE4rsk",aging:"\xC5ldrande",stale:"F\xF6r gammal",unknown:"Freshness ok\xE4nd","clear-night":"Klart",cloudy:"Mulet",fog:"Dimma",hail:"Hagel",lightning:"\xC5ska","lightning-rainy":"\xC5ska och regn",partlycloudy:"Delvis molnigt",pouring:"Skyfall",rainy:"Regn",snowy:"Sn\xF6","snowy-rainy":"Sn\xF6blandat regn",sunny:"Soligt",windy:"Bl\xE5sigt","windy-variant":"Bl\xE5sigt",data_coverage:"Datat\xE4ckning",missing:"Saknas",view_sky:"Himmel",view_risks:"Risker",view_alerts:"Varningar",view_air_quality:"Luftkvalitet",view_comparison:"J\xE4mf\xF6relse",sun:"Solen",sun_up:"Uppe",sun_down:"Nere",sunset:"Solnedg\xE5ng",sunrise:"Soluppg\xE5ng",moon:"M\xE5nen",moon_phase:"Aktuell m\xE5nfas",aurora:"Norrsken",uv_low:"L\xE5gt",uv_moderate:"M\xE5ttligt",uv_high:"H\xF6gt",uv_very_high:"Mycket h\xF6gt",uv_extreme:"Extremt",aurora_very_low:"Mycket l\xE5g chans",aurora_low:"L\xE5g chans",aurora_possible:"M\xF6jligt",aurora_good:"Bra chans",aurora_very_good:"Mycket bra chans",moon_new:"Nym\xE5ne",moon_waxing_crescent:"Tilltagande sk\xE4ra",moon_first_quarter:"F\xF6rsta kvarteret",moon_waxing_gibbous:"Tilltagande m\xE5ne",moon_full:"Fullm\xE5ne",moon_waning_gibbous:"Avtagande m\xE5ne",moon_last_quarter:"Sista kvarteret",moon_waning_crescent:"Avtagande sk\xE4ra",risk_none:"Ingen risk",risk_low:"L\xE5g risk",risk_elevated:"F\xF6rh\xF6jd risk",risk_high:"H\xF6g risk",frost_ice:"Frost & is",minimum:"Minimum",thunder:"\xC5ska",fire_risk:"Brandrisk",risk_relevant:"Relevant",risk_not_relevant:"Ej relevant",index:"Index",message:"Meddelande",smhi_message:"SMHI-meddelande",no_active_alerts:"Inga aktiva varningar eller meddelanden",warnings:"varningar",messages:"meddelanden",aqi_good:"Bra",aqi_moderate:"M\xE5ttlig",aqi_sensitive:"Oh\xE4lsosam f\xF6r k\xE4nsliga",aqi_unhealthy:"Oh\xE4lsosam",aqi_very_unhealthy:"Mycket oh\xE4lsosam",aqi_hazardous:"Farlig",dominant_pollutant:"Dominerande f\xF6rorening",consensus_temperature:"Consensus temperatur",consensus_wind:"Consensus vind",source:"K\xE4lla",editor_extra_sources:"Extra integrationer",editor_extra_hint:"Autodetekterade v\xE4rden anv\xE4nds om f\xE4ltet \xE4r tomt. V\xE4lj annan entity f\xF6r att ers\xE4tta en k\xE4lla.",editor_sun:"Sol",editor_moon:"M\xE5nfas",editor_uv:"UV-index",editor_aurora:"Norrsken",editor_frost:"Frost/isrisk",editor_fire:"Brandrisk",editor_thunder:"\xC5skrisk",editor_alerts_status:"SMHI varningsstatus",editor_alerts:"SMHI varningsmeddelanden",editor_aqi:"AQI",editor_dominant:"Dominerande f\xF6rorening",editor_ozone:"Ozon",editor_no2:"Kv\xE4vedioxid",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamisk bakgrund",calculated:"Ber\xE4knad",precipitation_hour:"Nederb\xF6rd 1 h",precipitation_now:"Regn nu",updated:"Uppdaterad",editor_overview:"\xD6versikt",editor_overview_hint:"V\xE4lj vilka fyra detaljrutor som ska visas i standardkortet. Daggpunkt kan ber\xE4knas fr\xE5n temperatur och fukt om direkt k\xE4lla saknas.",editor_overview_metric:"Detaljruta",editor_summary_entity:"Sammanfattning (valfri entity)",frost_none_text:"Inga tydliga tecken p\xE5 frost eller halka",frost_low_text:"Lokalt frost- eller halkl\xE4ge m\xF6jligt",frost_elevated_text:"Var uppm\xE4rksam p\xE5 frost och hala ytor",frost_high_text:"F\xF6ruts\xE4ttningar f\xF6r halka eller isbildning",first_signal:"F\xF6rsta signal",frost_reason_ice:"isbildning i prognosen",frost_reason_precip:"nederb\xF6rd n\xE4ra fryspunkten",frost_reason_below_zero:"temperatur under 0 \xB0C",frost_reason_cold_humid:"kallt och fuktigt",frost_reason_dewpoint:"temperatur n\xE4ra daggpunkten",lowest:"L\xE4gst",dew_margin:"Daggmarginal",max_rain:"Max nederb.",ice_forecast:"Isprognos",frost_disclaimer:"Indikativ prognos baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd och is \xB7 ej v\xE4gytetemperatur",fire_low:"L\xE5g",fire_moderate:"M\xE5ttlig",fire_high:"H\xF6g",fire_very_high:"Mycket h\xF6g",fire_extreme:"Extrem",fire_missing_text:"Brandv\xE4derindex saknas",fire_low_text:"Lugnt meteorologiskt brandv\xE4der",fire_moderate_text:"Viss meteorologisk brandrisk",fire_high_text:"Ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_very_high_text:"Mycket ogynnsamma brandv\xE4derf\xF6rh\xE5llanden",fire_extreme_text:"Extrema brandv\xE4derf\xF6rh\xE5llanden",now:"Nu",max_12h:"Max 12 h",peak:"Topp",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorologiskt brandv\xE4der \xB7 tar inte h\xE4nsyn till vegetationens eller markens torrhet",precip_type_snow:"Sn\xF6",precip_type_sleet:"Sn\xF6blandat",precip_type_rain:"Regn",precip_type_drizzle:"Duggregn",precip_type_freezing_rain:"Underkylt regn",precip_type_freezing_drizzle:"Underkylt dugg",precip_type_snow_showers:"Sn\xF6byar",precip_type_rain_showers:"Regnskurar",precip_type_heavy_rain_showers:"Kraftiga skurar",precip_type_sleet_showers:"Sn\xF6bl. skurar",precip_type_heavy_snow_showers:"Kraftiga sn\xF6byar",alerts_popup_title:"SMHI \u2013 aktuella varningar",open_full_alert:"\xD6ppna hela varningen",from:"Fr\xE5n",to:"Till",until_further_notice:"Tills vidare",risk_very_high:"Mycket h\xF6g risk",editor_road_temperature:"V\xE4gtemperatur (valfri)",frost_very_high_text:"Underkyld nederb\xF6rd eller mycket stor risk f\xF6r snabb isbildning",frost_reason_freezing_rain:"SMHI prognostiserar underkylt regn",frost_reason_freezing_drizzle:"SMHI prognostiserar underkylt duggregn",frost_reason_road_surface:"flytande nederb\xF6rd mot kall v\xE4gyta",frost_reason_rain_after_freeze:"regn efter flera timmar med minusgrader",road_temperature:"V\xE4gtemp",frost_disclaimer_with_road:"Indikativ isrisk baserad p\xE5 lufttemperatur, daggpunkt, nederb\xF6rd, nederb\xF6rdstyp och aktuell v\xE4gtemperatur",view_traffic_weather:"Trafikv\xE4der",traffic_road_temp:"V\xE4gtemperatur",traffic_precipitation_rate:"Nederb\xF6rdsintensitet",traffic_precipitation_type:"Nederb\xF6rdstyp",traffic_wind_max:"Maxvind",traffic_ice_depth:"Isdjup",traffic_snow_depth:"Sn\xF6djup",traffic_water_depth:"Vattendjup",traffic_water_equivalent:"Vattenekvivalent",traffic_wind_height:"Vindm\xE4tarh\xF6jd",traffic_measured:"M\xE4ttid",traffic_modified:"Senast \xE4ndrad",traffic_ha_updated:"HA uppdaterad",traffic_loading:"L\xE4ser v\xE4derstationer\u2026",traffic_registry_error:"Kunde inte l\xE4sa HA:s enhetsregister.",traffic_no_stations:"Inga aktiverade Trafikverket-v\xE4derstationer hittades.",traffic_editor_hint:"Alla aktiverade Trafikverket-v\xE4derstationer uppt\xE4cks automatiskt. Ingen v\xE4derk\xE4lla beh\xF6ver anges.",traffic_precip_no:"Ingen",traffic_precip_rain:"Regn",traffic_precip_freezing_rain:"Underkylt regn",traffic_precip_snow:"Sn\xF6",traffic_precip_sleet:"Sn\xF6blandat regn",traffic_precip_yes:"Nederb\xF6rd",traffic_air_temp:"Lufttemperatur",traffic_wind_from:"Riktning vinden kommer fr\xE5n",traffic_near_freezing:"N\xE4ra fryspunkten",traffic_camera_show:"Visa kamerabild",traffic_camera_hide:"D\xF6lj kamerabild",traffic_camera_unavailable:"Kamerabild saknas",traffic_photo_time:"Fotograferad",traffic_camera_direction:"Kamerariktning",traffic_camera_auto:"Automatiskt",traffic_camera_none:"Ingen kamera",traffic_camera_settings:"Kameror (valfritt)",traffic_regional_hint:"Valfritt: l\xE4gg till en Trafikverket-v\xE4derstation i Home Assistant f\xF6r att f\xE5 tillg\xE5ng till Trafikv\xE4der.",max_precipitation_rate:"Max intensitet",provider_data_status:"Datastatus hos leverant\xF6r",provider_last_success:"Senaste lyckade h\xE4mtning",provider_data_age:"\xC5lder",provider_status_current:"Aktuell",provider_status_stale:"Gammal data",provider_status_no_data:"Ingen data",provider_status_unknown:"Ok\xE4nd",diagnostics_usable:"Aktuella eller \xE5ldrande v\xE4rden",editor_start_expanded:"Starta expanderat",editor_remember_expanded:"Kom ih\xE5g \xF6ppet/st\xE4ngt l\xE4ge",editor_expansion_hint:"Kollapsat som standard. Om l\xE4get sparas har det f\xF6retr\xE4de framf\xF6r valt startl\xE4ge i den h\xE4r webbl\xE4saren.",header_low_risk:"L\xE5g risk",header_sources:"k\xE4llor",header_stations:"stationer",header_usable:"anv\xE4ndbara"};var Le={subtitle:"Weather overview",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",cloud_coverage:"Clouds",dew_point:"Dew point",precipitation:"Precipitation",wind_speed:"Wind",wind_gust:"Wind gust",wind_bearing:"Direction",pressure:"Pressure",visibility:"Visibility",no_data:"No usable data",view_overview:"Overview",view_temperature:"Temperature 12 h",view_precipitation:"12-hour forecast",view_forecast:"7-day forecast",view_wind:"Wind & air",view_pressure:"Pressure",view_diagnostics:"Diagnostics",next_12_hours:"Next 12 hours",today_plus_6:"Today + 6 days",precipitation_probability:"Precipitation chance",high:"High",low:"Low",editor_weather:"Weather source",editor_view:"View",editor_sources:"Show sources",editor_freshness:"Show freshness",editor_fallbacks:"Use fallbacks",editor_advanced:"Advanced data sources",editor_primary:"Primary entity",editor_fallback1:"Fallback 1",editor_fallback2:"Fallback 2",editor_hint:"Empty fields use the provider profile and then compatible weather-entity attributes.",fresh:"Fresh",aging:"Aging",stale:"Stale",unknown:"Freshness unknown","clear-night":"Clear",cloudy:"Cloudy",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning and rain",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy",data_coverage:"Data coverage",missing:"Missing",view_sky:"Sky",view_risks:"Risks",view_alerts:"Alerts",view_air_quality:"Air quality",view_comparison:"Comparison",sun:"Sun",sun_up:"Up",sun_down:"Down",sunset:"Sunset",sunrise:"Sunrise",moon:"Moon",moon_phase:"Current moon phase",aurora:"Aurora",uv_low:"Low",uv_moderate:"Moderate",uv_high:"High",uv_very_high:"Very high",uv_extreme:"Extreme",aurora_very_low:"Very low chance",aurora_low:"Low chance",aurora_possible:"Possible",aurora_good:"Good chance",aurora_very_good:"Very good chance",moon_new:"New moon",moon_waxing_crescent:"Waxing crescent",moon_first_quarter:"First quarter",moon_waxing_gibbous:"Waxing gibbous",moon_full:"Full moon",moon_waning_gibbous:"Waning gibbous",moon_last_quarter:"Last quarter",moon_waning_crescent:"Waning crescent",risk_none:"No risk",risk_low:"Low risk",risk_elevated:"Elevated risk",risk_high:"High risk",frost_ice:"Frost & ice",minimum:"Minimum",thunder:"Thunder",fire_risk:"Fire risk",risk_relevant:"Relevant",risk_not_relevant:"Not relevant",index:"Index",message:"Message",smhi_message:"SMHI message",no_active_alerts:"No active warnings or messages",warnings:"warnings",messages:"messages",aqi_good:"Good",aqi_moderate:"Moderate",aqi_sensitive:"Unhealthy for sensitive groups",aqi_unhealthy:"Unhealthy",aqi_very_unhealthy:"Very unhealthy",aqi_hazardous:"Hazardous",dominant_pollutant:"Dominant pollutant",consensus_temperature:"Consensus temperature",consensus_wind:"Consensus wind",source:"Source",editor_extra_sources:"Extra integrations",editor_extra_hint:"Auto-detected values are used when a field is empty. Select another entity to override a source.",editor_sun:"Sun",editor_moon:"Moon phase",editor_uv:"UV index",editor_aurora:"Aurora",editor_frost:"Frost/ice risk",editor_fire:"Fire risk",editor_thunder:"Thunder risk",editor_alerts_status:"SMHI alert status",editor_alerts:"SMHI alert messages",editor_aqi:"AQI",editor_dominant:"Dominant pollutant",editor_ozone:"Ozone",editor_no2:"Nitrogen dioxide",editor_pm25:"PM2.5",editor_pm10:"PM10",editor_dynamic_backgrounds:"Dynamic background",calculated:"Calculated",precipitation_hour:"Precipitation 1 h",precipitation_now:"Rain now",updated:"Updated",editor_overview:"Overview",editor_overview_hint:"Choose the four detail tiles shown in the standard card. Dew point can be calculated from temperature and humidity when no direct source exists.",editor_overview_metric:"Detail tile",editor_summary_entity:"Summary (optional entity)",frost_none_text:"No clear signs of frost or slippery conditions",frost_low_text:"Local frost or slippery conditions possible",frost_elevated_text:"Be alert for frost and slippery surfaces",frost_high_text:"Conditions support ice or slippery surfaces",first_signal:"First signal",frost_reason_ice:"ice accumulation in forecast",frost_reason_precip:"precipitation near freezing",frost_reason_below_zero:"temperature below 0 \xB0C",frost_reason_cold_humid:"cold and humid",frost_reason_dewpoint:"temperature close to dew point",lowest:"Lowest",dew_margin:"Dew margin",max_rain:"Max precip.",ice_forecast:"Ice forecast",frost_disclaimer:"Indicative forecast based on air temperature, dew point, precipitation and ice \xB7 not road-surface temperature",fire_low:"Low",fire_moderate:"Moderate",fire_high:"High",fire_very_high:"Very high",fire_extreme:"Extreme",fire_missing_text:"Fire weather index unavailable",fire_low_text:"Calm meteorological fire weather",fire_moderate_text:"Some meteorological fire risk",fire_high_text:"Unfavourable fire weather conditions",fire_very_high_text:"Very unfavourable fire weather conditions",fire_extreme_text:"Extreme fire weather conditions",now:"Now",max_12h:"Max 12 h",peak:"Peak",fire_disclaimer:"Fosberg Fire Weather Index \xB7 meteorological fire weather \xB7 does not include vegetation or soil dryness",precip_type_snow:"Snow",precip_type_sleet:"Sleet",precip_type_rain:"Rain",precip_type_drizzle:"Drizzle",precip_type_freezing_rain:"Freezing rain",precip_type_freezing_drizzle:"Freezing drizzle",precip_type_snow_showers:"Snow showers",precip_type_rain_showers:"Rain showers",precip_type_heavy_rain_showers:"Heavy showers",precip_type_sleet_showers:"Sleet showers",precip_type_heavy_snow_showers:"Heavy snow showers",alerts_popup_title:"SMHI \u2013 current warnings",open_full_alert:"Open full warning",from:"From",to:"To",until_further_notice:"Until further notice",risk_very_high:"Very high risk",editor_road_temperature:"Road temperature (optional)",frost_very_high_text:"Freezing precipitation or very high risk of rapid ice formation",frost_reason_freezing_rain:"SMHI forecasts freezing rain",frost_reason_freezing_drizzle:"SMHI forecasts freezing drizzle",frost_reason_road_surface:"liquid precipitation on a cold road surface",frost_reason_rain_after_freeze:"rain after several hours below freezing",road_temperature:"Road temp",frost_disclaimer_with_road:"Indicative ice risk based on air temperature, dew point, precipitation, precipitation type and current road temperature",view_traffic_weather:"Road weather",traffic_road_temp:"Road temperature",traffic_precipitation_rate:"Precipitation rate",traffic_precipitation_type:"Precipitation type",traffic_wind_max:"Maximum wind",traffic_ice_depth:"Road ice depth",traffic_snow_depth:"Road snow depth",traffic_water_depth:"Road water depth",traffic_water_equivalent:"Road water equivalent",traffic_wind_height:"Wind measurement height",traffic_measured:"Measurement time",traffic_modified:"Last modified",traffic_ha_updated:"HA updated",traffic_loading:"Discovering weather stations\u2026",traffic_registry_error:"Could not read the HA entity registry.",traffic_no_stations:"No enabled Trafikverket weather stations found.",traffic_editor_hint:"All enabled Trafikverket weather stations are discovered automatically. No weather source is required.",traffic_precip_no:"None",traffic_precip_rain:"Rain",traffic_precip_freezing_rain:"Freezing rain",traffic_precip_snow:"Snow",traffic_precip_sleet:"Sleet",traffic_precip_yes:"Precipitation",traffic_air_temp:"Air temperature",traffic_wind_from:"Direction the wind comes from",traffic_near_freezing:"Near freezing",traffic_camera_show:"Show camera image",traffic_camera_hide:"Hide camera image",traffic_camera_unavailable:"Camera image unavailable",traffic_photo_time:"Photo taken",traffic_camera_direction:"Camera direction",traffic_camera_auto:"Automatic",traffic_camera_none:"No camera",traffic_camera_settings:"Cameras (optional)",traffic_regional_hint:"Optional: add a Trafikverket Weather Station in Home Assistant to enable the Road weather view.",max_precipitation_rate:"Max intensity",provider_data_status:"Provider data status",provider_last_success:"Last successful fetch",provider_data_age:"Age",provider_status_current:"Current",provider_status_stale:"Stale data",provider_status_no_data:"No data",provider_status_unknown:"Unknown",diagnostics_usable:"Fresh or aging values",editor_start_expanded:"Start expanded",editor_remember_expanded:"Remember open/closed state",editor_expansion_hint:"Collapsed by default. Remembering the state overrides the selected start position in this browser.",header_low_risk:"Low risk",header_sources:"sources",header_stations:"stations",header_usable:"usable"};var je={sv:Re,en:Le};function K(s){return String(s?.language||s?.locale?.language||"en").toLowerCase().startsWith("sv")?"sv":"en"}function o(s,e){return je[s]?.[e]||je.en[e]||e}var Oe=[{id:"smhi_local",label:"SMHI Local",matchWeather:s=>s==="weather.smhi_local"||String(s||"").includes("smhi_local"),entities:{temperature:"sensor.smhi_local_temperatur",apparent_temperature:"sensor.smhi_local_kanns_som",humidity:"sensor.smhi_local_luftfuktighet",cloud_coverage:"sensor.smhi_local_molnmangd",wind_speed:"sensor.smhi_local_vindhastighet",wind_gust:"sensor.smhi_local_vindby",pressure:"sensor.smhi_local_lufttryck",visibility:"sensor.smhi_local_sikt"},forecastFreshnessEntity:"sensor.smhi_local_prognos_skapad",freshness:{greenMinutes:20,yellowMinutes:90},forecastFreshness:{greenMinutes:180,yellowMinutes:360}},{id:"smhi_core",label:"SMHI Core",matchWeather:s=>s==="weather.smhi"||/weather\.smhi($|_)/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"pirateweather",label:"Pirate Weather",matchWeather:s=>s==="weather.pirateweather"||String(s||"").includes("pirateweather"),entities:{apparent_temperature:"sensor.pirateweather_apparent_temperature",humidity:"sensor.pirateweather_humidity",cloud_coverage:"sensor.pirateweather_cloud_coverage",dew_point:"sensor.pirateweather_dew_point",precipitation:"sensor.pirateweather_precip_intensity",wind_gust:"sensor.pirateweather_wind_gust",wind_bearing:"sensor.pirateweather_wind_bearing",pressure:"sensor.pirateweather_pressure",visibility:"sensor.pirateweather_visibility"},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"met",label:"MET Norway",matchWeather:s=>/forecast_home|met_no|met\.no|met_norway/i.test(String(s||"")),entities:{},freshness:{greenMinutes:35,yellowMinutes:120}},{id:"open_meteo",label:"Open-Meteo",matchWeather:s=>/open.?meteo|weather\.garaget/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}},{id:"owm",label:"OpenWeatherMap",matchWeather:s=>/openweathermap|owm/i.test(String(s||"")),entities:{},freshness:{greenMinutes:45,yellowMinutes:150}}];function ie(s){return Oe.find(e=>e.matchWeather(s))||null}function J(s,e){if(!s)return{id:"unknown",label:"Unknown",entities:{}};if(/vaderkonsensus|weather_consensus|weather.*consensus/i.test(s))return{id:"consensus",label:"Weather Consensus",entities:{}};for(let i of Oe)if(i.matchWeather(s)||Object.values(i.entities||{}).includes(s))return i;return{id:"custom",label:e?.states?.[s]?.attributes?.friendly_name||s,entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}function dt(s,e){let t=s?.states?.[e];if(!C(t))return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:ee(t)}function ut(s,e,t,i=!1){let r=i?t?.forecastFreshness||{greenMinutes:180,yellowMinutes:360}:t?.freshness||{greenMinutes:45,yellowMinutes:120},n=null;if(i&&t?.forecastFreshnessEntity&&(n=dt(s,t.forecastFreshnessEntity)),!n&&e&&(n=ee(s?.states?.[e])),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let a=Math.max(0,(Date.now()-n)/6e4);return a<=r.greenMinutes?{status:"fresh",ageMinutes:a,timestamp:n}:a<=r.yellowMinutes?{status:"aging",ageMinutes:a,timestamp:n}:{status:"stale",ageMinutes:a,timestamp:n}}function pt(s,e,t){let i=s?.states?.[e];if(!C(i))return null;for(let r of Ee[t]||[]){let n=i.attributes?.[r];if(n==null)continue;let a=I(t,n,te(i,t));if(a!==null)return{value:a,entityId:e,weatherAttribute:r,sourceUnit:te(i,t)}}return null}function ft(s,e,t){if(!e)return null;if(e.startsWith("weather."))return pt(s,e,t);let i=s?.states?.[e];if(!C(i))return null;let r=I(t,i.state,i.attributes?.unit_of_measurement);return r===null?null:{value:r,entityId:e,sourceUnit:i.attributes?.unit_of_measurement||null}}var oe=class{constructor(e,t){this.hass=e,this.config=t||{},this.selectedSources=new Map,this.freshSince=new Map}update(e,t){this.hass=e,this.config=t||{}}baseProvider(){return ie(this.config.weather_entity)||{id:"generic",label:this.hass?.states?.[this.config.weather_entity]?.attributes?.friendly_name||"Weather",entities:{},freshness:{greenMinutes:45,yellowMinutes:120}}}parameterConfig(e){let t=this.config.parameters?.[e]||{};return{primary:t.primary||null,fallbacks:Array.isArray(t.fallbacks)?t.fallbacks.filter(Boolean):[]}}candidates(e){let t=this.baseProvider(),i=this.parameterConfig(e),r=[],n=(a,u,p=!1)=>{a&&(r.some(c=>c.entityId===a)||r.push({entityId:a,role:u,useForecastClock:p}))};if(i.primary&&(n(i.primary,"manual-primary"),this.config.use_fallbacks!==!1))for(let a of i.fallbacks)n(a,"manual-fallback");if(n(t.entities?.[e],"provider",t.id==="smhi_local"),n(this.config.weather_entity,"base-weather",t.id==="smhi_local"),this.config.use_fallbacks!==!1){if(!i.primary)for(let a of i.fallbacks)n(a,"manual-fallback");n(this.config.fallback_weather_1,"fallback-weather"),n(this.config.fallback_weather_2,"fallback-weather")}return r}resolveCandidate(e,t,i){let r=ft(this.hass,t.entityId,e);if(!r)return null;let n=J(t.entityId,this.hass);n.id==="custom"&&t.entityId===this.config.weather_entity&&(n=this.baseProvider());let a=ut(this.hass,t.entityId,n,t.useForecastClock&&n.id==="smhi_local");return{param:e,value:r.value,entityId:t.entityId,source:n.label,sourceId:n.id,role:t.role,fallbackLevel:i,freshness:a,sourceUnit:r.sourceUnit||null,stale:a.status==="stale"}}trackFresh(e,t){if(!t)return;let i=`${e}:${t.entityId}`;t.freshness.status==="fresh"?this.freshSince.has(i)||this.freshSince.set(i,Date.now()):this.freshSince.delete(i)}resolve(e){let t=this.candidates(e).map((u,p)=>this.resolveCandidate(e,u,p)).filter(Boolean);for(let u of t)this.trackFresh(e,u);if(!t.length)return null;let r=t.filter(u=>!u.stale)[0]||t[0],n=this.selectedSources.get(e),a=t.find(u=>u.entityId===n);if(a&&!a.stale&&r.entityId!==a.entityId&&r.fallbackLevel<a.fallbackLevel){let u=`${e}:${r.entityId}`,p=this.freshSince.get(u)||Date.now(),c=Math.max(0,Number(this.config.recovery_grace_seconds??120))*1e3;Date.now()-p<c&&(r=a)}return this.selectedSources.set(e,r.entityId),r}};function _t(s,e){let t=s?.states?.[e];if(!t)return null;let i=Date.parse(t.state);return Number.isFinite(i)?i:ee(t)}function mt(s,e,t,i){let r=t?.forecastFreshness||{greenMinutes:90,yellowMinutes:240},n=null;if(t?.forecastFreshnessEntity&&(n=_t(s,t.forecastFreshnessEntity)),n||(n=i||null),!n)return{status:"unknown",ageMinutes:null,timestamp:null};let a=Math.max(0,(Date.now()-n)/6e4);return a<=r.greenMinutes?{status:"fresh",ageMinutes:a,timestamp:n}:a<=r.yellowMinutes?{status:"aging",ageMinutes:a,timestamp:n}:{status:"stale",ageMinutes:a,timestamp:n}}function ht(s,e,t){if(!t||!t.datetime)return null;let r=s?.states?.[e]?.attributes||{},n=r.temperature_unit||"\xB0C",a=r.wind_speed_unit||"m/s",u=r.pressure_unit||"hPa",p=r.precipitation_unit||"mm",c=S=>{let y=_e(t[S]);return y===null?null:y},l=t.temperature==null?null:I("temperature",t.temperature,n),f=t.templow==null?null:I("temperature",t.templow,n),m=t.apparent_temperature==null?null:I("apparent_temperature",t.apparent_temperature,n),h=t.dew_point==null?null:I("dew_point",t.dew_point,n),_=t.precipitation==null?null:I("precipitation",t.precipitation,p),v=t.pressure==null?null:I("pressure",t.pressure,u),w=t.wind_speed==null?null:I("wind_speed",t.wind_speed,a),$=t.wind_gust_speed==null?null:I("wind_gust",t.wind_gust_speed,a);return{datetime:t.datetime,condition:t.condition||null,is_daytime:typeof t.is_daytime=="boolean"?t.is_daytime:null,temperature:l,templow:f,apparent_temperature:m,dew_point:h,precipitation:_,precipitation_probability:c("precipitation_probability"),precipitation_category:c("precipitation_category"),precipitation_frozen_part:c("precipitation_frozen_part"),probability_of_frozen_precipitation:c("probability_of_frozen_precipitation"),humidity:c("humidity"),cloud_coverage:c("cloud_coverage"),pressure:v,wind_bearing:t.wind_bearing??null,wind_speed:w,wind_gust_speed:$}}function vt(s){let e=s.filter(i=>Array.isArray(i?.forecast)&&i.forecast.length>0);return e.length?e.find(i=>i.freshness?.status!=="stale")||e[0]:null}var re=class{constructor(e){this.onChange=e,this.hass=null,this.config={},this.connection=null,this.subscriptions=new Map,this.series=new Map}update(e,t){this.connection&&e?.connection&&this.connection!==e.connection&&this.disconnect(),this.hass=e,this.config=t||{},this.connection=e?.connection||null}entities(){let e=[],t=i=>{i&&i.startsWith("weather.")&&!e.includes(i)&&e.push(i)};return t(this.config.weather_entity),this.config.use_fallbacks!==!1&&(t(this.config.fallback_weather_1),t(this.config.fallback_weather_2)),e}ensure(e){this._ensure(e).catch(t=>{console.warn("Weather Central forecast subscription failed",e,t)})}async _ensure(e){if(!this.connection)return;let t=new Set(this.entities().map(i=>`${i}|${e}`));for(let[i,r]of this.subscriptions)if(i.endsWith(`|${e}`)&&!t.has(i)){this.subscriptions.delete(i);try{(await r.unsubscribePromise)?.()}catch{}}for(let i of this.entities()){let r=`${i}|${e}`;if(this.subscriptions.has(r))continue;let n=this.connection.subscribeMessage(a=>{let u=Array.isArray(a?.forecast)?a.forecast.map(p=>ht(this.hass,i,p)).filter(Boolean):[];this.series.set(r,{entityId:i,type:e,forecast:u,receivedAt:Date.now()}),this.onChange?.()},{type:"weather/subscribe_forecast",forecast_type:e,entity_id:i});this.subscriptions.set(r,{entityId:i,type:e,unsubscribePromise:n})}}get(e){let t=this.entities().map((i,r)=>{let n=`${i}|${e}`,a=this.series.get(n);if(!a)return null;let u=J(i,this.hass);return{...a,source:u.label,sourceId:u.id,fallbackLevel:r,freshness:mt(this.hass,i,u,a.receivedAt)}}).filter(Boolean);return vt(t)}disconnect(){let e=[...this.subscriptions.values()];this.subscriptions.clear(),this.series.clear();for(let t of e)Promise.resolve(t.unsubscribePromise).then(i=>i?.()).catch(()=>{})}};var qe=s=>s&&!["unknown","unavailable"].includes(s.state),Pe=s=>qe(s)&&s.attributes?.schema_version===1?s.attributes:null,gt=s=>["fresh","aging","stale","unknown"].includes(s)?s:"unknown",G=(s,e=null,t=null)=>({status:gt(s),ageMinutes:e,timestamp:t?Date.parse(t):null}),ce={snapshot:s=>Array.isArray(s?.source_order)&&s?.readings,hourly:s=>s?.type==="hourly"&&Array.isArray(s?.forecast),daily:s=>s?.type==="daily"&&Array.isArray(s?.forecast),frost:s=>s?.method==="heuristic_v1"&&Array.isArray(s?.timeline)},ge={snapshot:"sensor.weathercentral_snapshot",hourly:"sensor.weathercentral_hourly_forecast",daily:"sensor.weathercentral_daily_forecast",frost:"sensor.weathercentral_frost_risk"},Q=s=>s?.data_mode==="backend";function we(s,e,t){let i=s?.states||{},r=e?.["backend_"+t+"_entity"];if(r)return r;if(i[ge[t]])return ge[t];let n=Object.keys(i).filter(a=>a.startsWith("sensor.")&&ce[t](i[a]?.attributes)&&(t==="frost"||i[a]?.attributes?.schema_version===1));return n.length===1?n[0]:ge[t]}var le=class{constructor(e,t){this.update(e,t)}update(e,t){this.hass=e,this.config=t}entity(e){return we(this.hass,this.config,e)}state(e){return this.hass?.states?.[this.entity(e)]}snapshot(){let e=Pe(this.state("snapshot"));return ce.snapshot(e)?e:null}providerHealth(){let e=this.snapshot();return(e?.source_order||[]).flatMap(t=>{let i=e.provider_health?.[t];if(!i||typeof i!="object")return[];let r=["current","stale","no_data"].includes(i.state)?i.state:"unknown";return[{source:e.providers?.[t]?.label||t,entityId:i.entity_id||t,state:r,lastSuccess:typeof i.last_success_at=="string"?i.last_success_at:null,age:Number.isFinite(i.age_minutes)&&i.age_minutes>=0?i.age_minutes:null,ttl:Number.isFinite(i.ttl_minutes)&&i.ttl_minutes>0?i.ttl_minutes:null}]})}baseProvider(){let e=this.snapshot(),t=e?.source_order?.[0],i=e?.providers?.[t];return{id:i?.id||"backend",label:i?.label||t||"WeatherCentral"}}resolve(e){let t=this.snapshot()?.readings,i=t?.precipitation_rate,r=t?.precipitation,n=[i,r].filter(u=>Number.isFinite(u?.value)),a=e==="precipitation"?n.find(u=>u.freshness!=="stale")||n[0]:t?.[e];return Number.isFinite(a?.value)?{param:e,value:a.value,entityId:a.source_entity,source:["weather","provider","derived"].includes(a.role)&&a.provider_id&&Object.values(this.snapshot()?.providers||{}).find(u=>u.id===a.provider_id)?.label||a.source_label||a.source_entity||"WeatherCentral",sourceId:a.provider_id||"backend",role:a.role,fallbackLevel:a.fallback_level??0,freshness:G(a.freshness,a.age_minutes,a.updated),sourceUnit:a.unit,stale:a.freshness==="stale",derived:a.derived===!0}:null}conditionState(){let e=this.snapshot()?.condition;return e?.value?{state:e.value,last_updated:e.updated,entityId:e.source_entity}:null}get(e){let t=Pe(this.state(e)),i=ce[e](t)?t.selected:null;return!i||!Array.isArray(i.forecast)||!i.forecast.length?null:{entityId:i.source_entity,type:e,forecast:i.forecast,source:i.source_label||i.source_entity,sourceId:i.provider_id,fallbackLevel:i.fallback_level??0,freshness:G(i.freshness,i.age_minutes,i.timestamp),summaryFacts:t.summary_facts||null}}ensure(){}disconnect(){}frost(){let e=this.entity("frost"),t=this.state("frost"),i=t?.attributes;return!qe(t)||!ce.frost(i)||i.available!==!0||!Number.isInteger(i.level)||i.level<0||i.level>4?{entityId:e,available:!1,active:!1,level:null,timeline:[],freshness:G("unknown")}:{...i,entityId:e,active:i.level>0,source:i.forecastSource||"WeatherCentral",freshness:G(i.forecast_freshness,null,i.forecast_timestamp),roadTempSource:i.roadTempEntity?this.hass?.states?.[i.roadTempEntity]?.attributes?.friendly_name||i.roadTempEntity:"",roadTempFreshness:G(i.road_freshness),iceUnit:"mm"}}comparison(){let e=this.snapshot(),t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=(e?.source_order||[]).map(n=>{let a=e.providers?.[n],u=e.per_source?.[n]||{},p=Object.values(u).map(l=>l.freshness),c=["stale","unknown","aging","fresh"].find(l=>p.includes(l))||"unknown";return{entityId:n,source:a?.label||n,sourceId:a?.id,modelFamily:a?.model_family,freshness:G(c),values:Object.fromEntries(t.map(l=>[l,Number.isFinite(u[l]?.value)?u[l].value:null]))}}),r=n=>{let a=e?.consensus?.enabled?e.consensus.readings?.[n]:null;return Number.isFinite(a?.value)?{value:a.value,freshness:G(a.freshness),entityId:this.entity("snapshot")}:null};return{providers:i,consensus:{temperature:r("temperature"),wind:r("wind_speed")}}}};var We=Object.freeze([Object.freeze({id:"se_trafikverket",country:"SE",view:"traffic_weather",labelKey:"view_traffic_weather",requiredPlatform:"trafikverket_weatherstation",entityDomain:"sensor",optionalPlatforms:Object.freeze(["trafikverket_camera"]),setupHintKey:"traffic_regional_hint"})]);function wt(s){let e=s?.config?.country;return typeof e=="string"&&/^[a-z]{2}$/i.test(e.trim())?e.trim().toUpperCase():null}function He(s){let e=Array.isArray(s)?s:[];return We.filter(t=>e.some(i=>i.platform===t.requiredPlatform&&!i.disabled_by&&i.entity_id?.startsWith(t.entityDomain+".")&&(i.device_id||i.config_entry_id))).map(t=>t.id)}function Ve(s,e=[],t=null){let i=wt(s);return We.map(r=>{let n=e.includes(r.id),a=i===r.country;return{...r,available:n,local:a,visible:n||t===r.view}}).sort((r,n)=>Number(n.local)-Number(r.local)||r.id.localeCompare(n.id))}var yt="trafikverket_weatherstation",bt="trafikverket_camera",ye=[["road_temp","traffic_road_temp","mdi:road-variant"],["air_temp","traffic_air_temp","mdi:thermometer"],["dew_point","dew_point","mdi:water-thermometer-outline"],["precipitation_amount","traffic_precipitation_rate","mdi:weather-rainy"],["precipitation","traffic_precipitation_type","mdi:weather-pouring"],["humidity","humidity","mdi:water-percent"],["wind_speed","wind_speed","mdi:weather-windy"],["wind_speed_max","traffic_wind_max","mdi:weather-windy-variant"],["wind_direction","wind_bearing","mdi:compass-outline"],["visible_distance","visibility","mdi:eye-outline"],["road_ice_depth","traffic_ice_depth","mdi:snowflake-alert"],["road_snow_depth","traffic_snow_depth","mdi:snowflake"],["road_water_depth","traffic_water_depth","mdi:water"],["road_water_equivalent_depth","traffic_water_equivalent","mdi:water-outline"],["wind_height","traffic_wind_height","mdi:arrow-expand-vertical"]],Ue=new Set([...ye.map(([s])=>s),"measure_time","modified_time"]),xt={air_temperature:"air_temp",road_temperature:"road_temp"};function kt(s,e){let t=new Map(e.map(r=>[r.id,r.name_by_user||r.name])),i=new Map;for(let r of s){if(r.platform!==yt||r.disabled_by||!r.entity_id?.startsWith("sensor."))continue;let n=r.device_id||r.config_entry_id;if(!n)continue;let a=r.config_entry_id?r.config_entry_id+"_":null,u=a&&r.unique_id?.startsWith(a)?r.unique_id.slice(a.length):null,p=Ue.has(u)?u:xt[r.translation_key]||r.translation_key,c=i.get(n)||{id:n,name:t.get(n)||n,fields:{}},l=Ue.has(p)?p:"extra:"+r.entity_id;c.fields[l]=r.entity_id,i.set(n,c)}return[...i.values()].sort((r,n)=>r.name.localeCompare(n.name)||r.id.localeCompare(n.id))}function O(s,e){let t=s?.states?.[e];return t&&t.state!=null&&!["","unknown","unavailable"].includes(String(t.state).toLowerCase())?t:null}function be(s,e,t=Date.now()){let i=f=>{let m=Date.parse(O(e,s.fields[f])?.state);return Number.isFinite(m)?m:null},r=i("measure_time"),n=i("modified_time"),a=["road_temp","air_temp"].map(f=>Date.parse(O(e,s.fields[f])?.last_updated)).filter(Number.isFinite),u=a.length?Math.min(...a):null,p=r!==null?"measurement":n!==null?"modified":u!==null?"ha_update":null,c=r??n??u,l=c===null||c>t+3e5?null:Math.max(0,(t-c)/6e4);return{measured:r,modified:n,updated:u,basis:p,status:l===null?"unknown":l<=20?"fresh":l<=60?"aging":"stale"}}var X=class{constructor(e){this.onChange=e,this.stations=[],this.cameras=[],this.modules=[],this.status="idle",this.lastAttempt=-1/0,this.pending=null,this.generation=0}refresh(e,t=Date.now()){if(!e||this.pending||t-this.lastAttempt<6e4)return;this.lastAttempt=t,this.status==="idle"&&(this.status="loading");let i=this.generation;return this.pending=Promise.resolve().then(()=>Promise.all([e.callWS({type:"config/entity_registry/list"}),e.callWS({type:"config/device_registry/list"})])).then(([r,n])=>{if(i===this.generation){if(!Array.isArray(r)||!Array.isArray(n))throw Error("Invalid registry");this.stations=kt(r,n),this.cameras=St(r,n),this.modules=He(r),this.status="ready"}}).catch(()=>{i===this.generation&&(this.status="error")}).finally(()=>{i===this.generation&&(this.pending=null,this.onChange())}),this.pending}disconnect(){this.generation++,this.pending=null,this.lastAttempt=-1/0,this.status="idle",this.stations=[],this.cameras=[],this.modules=[]}};function xe(s,e){return Number.isFinite(s)&&e==="\xB0"&&s>=0&&s<=360?s%360:null}function ke(s,e){return Number.isFinite(s)?e==="\xB0C"?s:e==="\xB0F"?(s-32)*5/9:null:null}function Ke(s,e,t=!1){let i=ke(s,e);return i===null?null:t&&i>=0&&i<=.5?{color:"#f9a825",tint:"rgba(255,193,7,0.23)",warning:!0}:i<=0?{color:"#2979ff",tint:"rgba(41,121,255,0.22)"}:i<=5?{color:"#039be5",tint:"rgba(3,169,244,0.15)"}:i<=15?{color:"#00838f",tint:"rgba(0,188,212,0.12)"}:i<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:i<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.15)"}:{color:"#e53935",tint:"rgba(244,67,54,0.16)"}}var $t=new Set(["photo_time","direction","status","active","camera_type","modified"]);function St(s,e){let t=new Map(e.map(r=>[r.id,r.name_by_user||r.name])),i=s.filter(r=>r.platform===bt&&!r.disabled_by);return i.filter(r=>r.entity_id?.startsWith("camera.")).map(r=>{let n=r.device_id||r.config_entry_id,a={};for(let u of i){if(!n||(u.device_id||u.config_entry_id)!==n||!/^(sensor|binary_sensor)\./.test(u.entity_id||""))continue;let p=u.config_entry_id?u.config_entry_id+"_":"",c=u.translation_key||(p&&u.unique_id?.startsWith(p)?u.unique_id.slice(p.length):null);$t.has(c)&&(a[c]=u.entity_id)}return{entityId:r.entity_id,name:t.get(n)||r.name||r.original_name||r.entity_id.slice(7),fields:a}})}function Be(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[_-]+/g," ").trim().replace(/^(trafikplats|vaderstation)\s+/,"").replace(/\s+/g," ")}function Ge(s,e,t={}){if(Object.prototype.hasOwnProperty.call(t||{},s.id)){let n=t[s.id];return e.find(a=>a.entityId===n)||null}let i=Be(s.name),r=e.filter(n=>i&&Be(n.name)===i);return r.length===1?r[0]:null}function Je(s,e){let t=O(e,s?.entityId);if(!t||O(e,s.fields.active)?.state==="off")return null;let i=t.attributes?.entity_picture;if(typeof i!="string"||!i.startsWith("/api/camera_proxy/"))return null;try{let r=new URL(i,"http://ha.invalid");if(r.origin!=="http://ha.invalid"||r.pathname!=="/api/camera_proxy/"+s.entityId)return null;let n=O(e,s.fields.photo_time)?.state;return n&&Number.isFinite(Date.parse(n))&&r.searchParams.set("wc_photo",n),r.pathname+r.search}catch{return null}}var $e={sun_entity:"sun.sun",moon_entity:"sensor.moon_phase",uv_entity:"sensor.openuv_aktuellt_uv_index",aurora_entity:"sensor.aurora_59_18",frost_risk_entity:"binary_sensor.frost_halka_relevant",fire_risk_entity:"binary_sensor.brandrisk_relevant",thunder_risk_entity:"sensor.smhi_local_askrisk_nu",road_temperature_entity:null,alerts_status_entity:"binary_sensor.smhi_alerts_active_stockholms_lan",alerts_entity:"sensor.smhi_alerts_stockholms_lan",aqi_entity:"sensor.stockholm_sodermalm_sweden_luftkvalitetsindex",dominant_pollutant_entity:"sensor.stockholm_sodermalm_sweden_dominerande_fororening",ozone_entity:"sensor.stockholm_sodermalm_sweden_ozon",no2_entity:"sensor.stockholm_sodermalm_sweden_kvavedioxid",pm25_entity:"sensor.stockholm_sodermalm_sweden_pm25",pm10_entity:"sensor.stockholm_sodermalm_sweden_pm10"},Mt={sun_entity:"Home Assistant Sun",moon_entity:"Home Assistant Moon",uv_entity:"OpenUV",aurora_entity:"Aurora",frost_risk_entity:"Weather Central",fire_risk_entity:"Brandrisk",thunder_risk_entity:"SMHI Local",alerts_status_entity:"SMHI",alerts_entity:"SMHI",aqi_entity:"Luftkvalitet",dominant_pollutant_entity:"Luftkvalitet",ozone_entity:"Luftkvalitet",no2_entity:"Luftkvalitet",pm25_entity:"Luftkvalitet",pm10_entity:"Luftkvalitet"};function L(s,e,t){let i=e?.extras?.[t]||e?.[t];if(i)return i;let r=$e[t];return r&&s?.states?.[r]?r:null}function H(s,e,t){let i=L(s,e,t);if(!i)return"";let r=J(i,s);return r&&!["custom","unknown"].includes(r.id)?r.label:Mt[t]||s?.states?.[i]?.attributes?.friendly_name||i}function D(s,e){let t=s?.states?.[e];if(!C(t))return null;let i=Number(t.state);return Number.isFinite(i)?i:null}function Ft(s,e){let t=s?.states?.[e];return C(t)?String(t.state):null}function R(s,e,t=45,i=180){let r=s?.states?.[e];if(!r)return{status:"unknown",ageMinutes:null};let n=r.last_reported||r.last_updated||r.last_changed,a=Date.parse(n||"");if(!Number.isFinite(a))return{status:"unknown",ageMinutes:null};let u=Math.max(0,(Date.now()-a)/6e4);return u<=t?{status:"fresh",ageMinutes:u}:u<=i?{status:"aging",ageMinutes:u}:{status:"stale",ageMinutes:u}}function Se(s,e){let t=L(s,e,"sun_entity"),i=L(s,e,"moon_entity"),r=L(s,e,"uv_entity"),n=L(s,e,"aurora_entity"),a=s?.states?.[t]||null,u=s?.states?.[i]||null;return{sun:a?{entityId:t,state:a.state,elevation:Number.isFinite(Number(a.attributes?.elevation))?Number(a.attributes.elevation):null,nextRising:a.attributes?.next_rising||null,nextSetting:a.attributes?.next_setting||null,source:H(s,e,"sun_entity"),freshness:R(s,t,180,720)}:null,moon:u?{entityId:i,phase:u.state,source:H(s,e,"moon_entity"),freshness:R(s,i,720,2880)}:null,uv:r?{entityId:r,value:D(s,r),source:H(s,e,"uv_entity"),freshness:R(s,r,90,240)}:null,aurora:n?{entityId:n,value:D(s,n),source:H(s,e,"aurora_entity"),freshness:R(s,n,90,240)}:null}}function Z(s,e){let t=D(s,e);return Number.isFinite(t)?t:null}function Nt(s){let e=[];for(let t=1;t<=12;t+=1){let i=`sensor.pirateweather_temperature_${t}h`;if(!s?.states?.[i])continue;let r=Z(s,i),n=Z(s,`sensor.pirateweather_dew_point_${t}h`),a=Z(s,`sensor.pirateweather_precip_intensity_${t}h`)??0,u=Z(s,`sensor.pirateweather_ice_accumulation_${t}h`)??0,p=String(s?.states?.[`sensor.pirateweather_precip_${t}h`]?.state||"").toLowerCase(),c=new Date(Date.now()+t*36e5).toISOString();e.push({datetime:c,temp:r,dew:n,precip:a,ice:u,precipType:p,source:"Pirate Weather",sourceKind:"legacy_hourly"})}return e}function zt(s){return(s?.forecast||[]).slice(0,12).map((e,t)=>({datetime:e.datetime,hourIndex:t,temp:Number.isFinite(e.temperature)?e.temperature:null,dew:Number.isFinite(e.dew_point)?e.dew_point:null,precip:Number.isFinite(e.precipitation)?e.precipitation:0,precipProbability:Number.isFinite(e.precipitation_probability)?e.precipitation_probability:null,precipCategory:Number.isFinite(e.precipitation_category)?e.precipitation_category:null,frozenPart:Number.isFinite(e.precipitation_frozen_part)?e.precipitation_frozen_part:null,frozenProbability:Number.isFinite(e.probability_of_frozen_precipitation)?e.probability_of_frozen_precipitation:null,ice:0,precipType:String(e.condition||"").toLowerCase(),source:s?.source||"",sourceKind:"weather_forecast"}))}function It(s,e,t,i){let r=s.temp;if(!Number.isFinite(r))return{...s,spread:null,risk:0,reason:""};let n=Number.isFinite(s.dew)?r-s.dew:null,a=Number.isFinite(s.precipCategory)?Number(s.precipCategory):null,u=["rain","rainy","pouring","sleet","snow","snowy","snowy-rainy"].includes(s.precipType),p=a!==null&&[3,4,5,6,8,9].includes(a),c=a===5||a===6,l=s.precip>0||Number.isFinite(s.precipProbability)&&s.precipProbability>=20||u,f=s.precip>=.1||Number.isFinite(s.precipProbability)&&s.precipProbability>=50,m=t.slice(Math.max(0,e-4),e).filter(v=>Number.isFinite(v.temp)&&v.temp<=0).length,h=0,_="";return c?(h=f?4:l?3:2,_=a===5?"freezing_rain":"freezing_drizzle"):s.ice>0?(h=3,_="ice_forecast"):Number.isFinite(i)&&i<=.5&&p&&l&&e<=2?(h=3,_="road_surface_freezing"):m>=2&&p&&l&&r<=2.5?(h=3,_="rain_after_freeze"):r<=.5&&(s.precip>0||u)?(h=3,_="precip_freezing"):r<=0?(h=2,_="below_zero"):r<=1.5&&(s.precip>0||n!==null&&n<=1.5)?(h=2,_="cold_humid"):r<=3&&n!==null&&n<=1&&(h=1,_="near_dewpoint"),{...s,spread:n,risk:h,reason:_}}function Et(s,e=null,t={}){let i=e?Nt(e):[],r=zt(s),a=r.some(y=>Number.isFinite(y.precipCategory)&&y.precipCategory>0)?r:i.length>=6?i:r,u=Number.isFinite(t.roadTemp)?t.roadTemp:null,p=a.map((y,E)=>It(y,E,a,u)),c=p.some(y=>Number.isFinite(y.temp)),l=p.map(y=>y.risk),f=l.length?Math.max(...l):0,m=p.find(y=>y.risk>0)||null,h=y=>p.map(E=>E[y]).filter(Number.isFinite),_=h("temp"),v=h("spread"),w=h("precip"),$=h("ice"),S=p.filter(y=>y.precipCategory===5||y.precipCategory===6).length;return{available:c,level:f,first:m,minTemp:_.length?Math.min(..._):null,minSpread:v.length?Math.min(...v):null,maxRain:w.length?Math.max(...w):null,maxIce:$.length?Math.max(...$):null,freezingHours:S,roadTemp:u,timeline:p,forecastSource:p[0]?.source||s?.source||"",forecastSourceKind:p[0]?.sourceKind||null}}function At(s){let e=Z(s,"sensor.pirateweather_fire_index"),t=[];for(let n=1;n<=12;n+=1){let a=Z(s,`sensor.pirateweather_fire_index_${n}h`);Number.isFinite(a)&&t.push({hour:n,value:a,datetime:new Date(Date.now()+n*36e5).toISOString()})}let i=[...Number.isFinite(e)?[{hour:0,value:e,datetime:new Date().toISOString()}]:[],...t],r=i.length?i.reduce((n,a)=>a.value>n.value?a:n,i[0]):null;return{current:e,timeline:t,peak:r}}function Xe(s,e,t,i=null){let r=L(s,e,"frost_risk_entity"),n=L(s,e,"fire_risk_entity"),a=L(s,e,"thunder_risk_entity"),u=L(s,e,"road_temperature_entity"),p=u?s?.states?.[u]:null,c=C(p)?I("temperature",p.state,p.attributes?.unit_of_measurement):null,l=i||Et(t,s,{roadTemp:c}),f=r?s.states[r]:null,m=C(f),h=Number(f?.attributes?.max_risk);i||(Number.isFinite(h)?(l.available=!0,l.level=Math.max(l.level,Math.max(0,Math.min(4,h)))):!l.available&&m?(l.available=!0,l.level=f.state==="on"?1:0):l.available&&m&&f.state==="on"&&l.level===0&&(l.level=1));let _=n?s.states[n]:null,v=At(s),w=Number(_?.attributes?.max_index_12h),$=Number.isFinite(v.peak?.value)?v.peak.value:Number.isFinite(w)?w:D(s,n),S=Number.isFinite(v.current)?v.current:D(s,n),y=C(_)||Number.isFinite($),E=y&&(_?.state==="on"||Number.isFinite($)&&$>=5),A=D(s,a),x=(t?.forecast||[]).slice(0,12),b=x.some(W=>!!W.condition),T=x.some(W=>["lightning","lightning-rainy"].includes(W.condition));!Number.isFinite(A)&&T&&(A=100);let q=Number.isFinite(A)||b;return{frost:i||{...l,entityId:r,active:l.available&&l.level>0,source:l.forecastSource||(m?H(s,e,"frost_risk_entity"):""),freshness:l.forecastSource&&t?.freshness?t.freshness:m?R(s,r,45,180):{status:"unknown"},roadTempEntity:u,roadTempSource:u?H(s,e,"road_temperature_entity"):"",roadTempFreshness:u?R(s,u,30,120):{status:"unknown"}},fire:{entityId:n,available:y,active:E,index:Number.isFinite($)?$:null,current:Number.isFinite(S)?S:null,timeline:v.timeline,peak:v.peak,source:n?H(s,e,"fire_risk_entity"):v.timeline.length?"Pirate Weather":"",freshness:n?R(s,n,60,240):{status:"unknown"}},thunder:{entityId:a,available:q,value:Number.isFinite(A)?A:null,active:Number.isFinite(A)?A>=20:T,source:a?H(s,e,"thunder_risk_entity"):t?.source||"",freshness:a?R(s,a,60,240):t?.freshness||{status:"unknown"}}}}function de(s,e){let t=L(s,e,"alerts_status_entity"),i=L(s,e,"alerts_entity"),r=s?.states?.[t]||null,n=s?.states?.[i]||null,a=Array.isArray(n?.attributes?.messages)?n.attributes.messages:[];return{available:C(r)||C(n),statusEntity:t,alertsEntity:i,warnings:Number(r?.attributes?.warnings_count)||0,messagesCount:Number(r?.attributes?.messages_count)||a.length||0,alertsCount:Number(r?.attributes?.alerts_count)||a.length||0,severity:String(r?.attributes?.highest_severity||"").toUpperCase(),lastUpdate:r?.attributes?.last_update_local||r?.attributes?.last_update||null,messages:a,source:"SMHI",freshness:t?R(s,t,60,240):{status:"unknown"}}}function Me(s,e){let i=Object.fromEntries(Object.entries({aqi:"aqi_entity",dominant:"dominant_pollutant_entity",o3:"ozone_entity",no2:"no2_entity",pm25:"pm25_entity",pm10:"pm10_entity"}).map(([n,a])=>[n,L(s,e,a)])),r=i.aqi?String(s?.states?.[i.aqi]?.attributes?.friendly_name||"").replace(/luftkvalitetsindex/ig,"").replace(/s+/g," ").trim():"";return{entities:i,station:r,aqi:D(s,i.aqi),dominant:Ft(s,i.dominant),o3:D(s,i.o3),no2:D(s,i.no2),pm25:D(s,i.pm25),pm10:D(s,i.pm10),source:i.aqi?H(s,e,"aqi_entity"):"",freshness:i.aqi?R(s,i.aqi,90,360):{status:"unknown"}}}function Tt(s){let e=String(s||"").toLowerCase();return{temperature:"temperature",humidity:"humidity",wind_speed:"wind_speed",wind_gust_speed:"wind_gust",wind_gust:"wind_gust",pressure:"pressure",cloud_coverage:"cloud_coverage"}[e]||null}function Ct(s){let e=new Map;for(let[t,i]of Object.entries(s?.states||{})){if(!t.startsWith("sensor."))continue;let r=i?.attributes||{},n=r.source,a=Tt(r.parameter);if(!n||!a)continue;let u=String(r.friendly_name||"").toLowerCase();if(!(u.includes("v\xE4derj\xE4mf\xF6relse v2")||u.includes("vaderjamforelse v2")||String(r.implementation||"").length>0||String(r.model_family||"").length>0))continue;let c=Number(i.state);if(!Number.isFinite(c))continue;let l=String(n);e.has(l)||e.set(l,{source:l,sourceId:l.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),modelFamily:r.model_family||null,implementation:r.implementation||null,entities:{},values:{},freshness:{status:"unknown",ageMinutes:null}});let f=e.get(l);f.entities[a]=t,f.values[a]=c;let m=r.sampled_at||r.source_last_updated||i.last_reported||i.last_updated||i.last_changed,h=Date.parse(m||"");if(Number.isFinite(h)){let _=Math.max(0,(Date.now()-h)/6e4),v=_<=30?"fresh":_<=120?"aging":"stale",w={unknown:0,fresh:1,aging:2,stale:3};w[v]>w[f.freshness.status]?f.freshness={status:v,ageMinutes:_}:(f.freshness.ageMinutes===null||_>f.freshness.ageMinutes)&&(f.freshness.ageMinutes=_)}}return[...e.values()]}function Dt(s,e,t){let i=s?.states?.[e];if(!C(i))return null;let r=t==="wind_gust"?i.attributes?.wind_gust_speed??i.attributes?.wind_gust:i.attributes?.[t];return r==null?null:I(t,r,te(i,t))}function Rt(s,e){let t=[],i=r=>{r&&s?.states?.[r]&&r.startsWith("weather.")&&!t.includes(r)&&t.push(r)};return i(e?.weather_entity),i(e?.fallback_weather_1),i(e?.fallback_weather_2),Object.keys(s?.states||{}).filter(r=>r.startsWith("weather.")).filter(r=>ie(r)).forEach(i),t.slice(0,6)}function Qe(s,e){let t=e==="temperature"?["vaderkonsensus_temperatur","weather_consensus_temperature"]:["vaderkonsensus_vind","weather_consensus_wind"];return Object.keys(s?.states||{}).find(i=>{let r=String(s.states[i]?.attributes?.friendly_name||"").toLowerCase().replaceAll("\xE4","a"),n=i.toLowerCase().replaceAll("\xE4","a");return t.some(a=>n.includes(a)||r.includes(a.replaceAll("_"," ")))})||null}function Fe(s,e){let t=["temperature","humidity","wind_speed","wind_gust","pressure","cloud_coverage"],i=Ct(s).map(p=>({entityId:p.entities.temperature||p.entities.wind_speed||Object.values(p.entities)[0]||null,source:p.source,sourceId:p.sourceId,modelFamily:p.modelFamily,implementation:p.implementation,freshness:p.freshness,values:Object.fromEntries(t.map(c=>[c,Number.isFinite(p.values[c])?p.values[c]:null]))})),r=[...i],n=new Set(i.map(p=>p.source.toLowerCase()));for(let p of Rt(s,e)){let c=ie(p)||{id:"generic",label:s.states[p]?.attributes?.friendly_name||p};n.has(String(c.label).toLowerCase())||r.push({entityId:p,source:c.label,sourceId:c.id,modelFamily:c.id==="smhi_local"||c.id==="smhi_core"?"SMHI snow1g":null,implementation:null,freshness:R(s,p,60,240),values:Object.fromEntries(t.map(l=>[l,Dt(s,p,l)]))})}let a=Qe(s,"temperature"),u=Qe(s,"wind");return{providers:r,consensus:{temperature:a?{entityId:a,value:D(s,a),freshness:R(s,a,30,120)}:null,wind:u?{entityId:u,value:D(s,u),freshness:R(s,u,30,120)}:null}}}var Ze="2026.12.0b7",Lt={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},jt=`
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
  ha-card.expandable{padding:0}
  .card-toggle{box-sizing:border-box;width:100%;min-height:54px;padding:12px 14px;display:flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer}
  .card-toggle:focus-visible{outline:2px solid var(--primary-color);outline-offset:-3px;border-radius:var(--ha-card-border-radius,12px)}
  .card-toggle-icon{--mdc-icon-size:22px;color:var(--primary-color);flex:none}
  .card-toggle-label{font-size:15px;font-weight:650;line-height:1.25;min-width:0;overflow-wrap:anywhere}
  .card-toggle-values{display:flex;flex:1;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:4px 8px;min-width:0;text-align:right;font-size:12px;font-weight:600;line-height:1.3}
  .card-toggle-value{display:inline-flex;align-items:center;gap:4px;max-width:100%;overflow-wrap:anywhere}
  .card-chevron{--mdc-icon-size:20px;flex:none;color:var(--secondary-text-color);transition:transform .15s ease}
  .card-toggle[aria-expanded="true"] .card-chevron{transform:rotate(180deg)}
  .card-details{padding:12px 14px 14px;border-top:1px solid var(--divider-color)}
  .card-details[hidden]{display:none}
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
`;function d(s){return String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ot(s){return s?.freshness?.status||"unknown"}function Ne(s){return Lt[s]||"mdi:weather-partly-cloudy"}function Ye(s,e="var(--secondary-background-color)"){return`linear-gradient(${s}, ${s}), ${e}`}function et(s){return Number.isFinite(s)?s<3?{color:"#43a047",tint:"rgba(67,160,71,0.10)"}:s<6?{color:"#f9a825",tint:"rgba(249,168,37,0.11)"}:s<8?{color:"#fb8c00",tint:"rgba(251,140,0,0.12)"}:s<11?{color:"#e53935",tint:"rgba(229,57,53,0.12)"}:{color:"#8e24aa",tint:"rgba(142,36,170,0.13)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function tt(s){return Number.isFinite(s)?s<5?{color:"#9575cd",tint:"rgba(149,117,205,0.08)"}:s<20?{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"}:s<40?{color:"#5e35b1",tint:"rgba(94,53,177,0.12)"}:s<70?{color:"#00897b",tint:"rgba(0,137,123,0.12)"}:{color:"#43a047",tint:"rgba(67,160,71,0.14)"}:{color:"#78909c",tint:"rgba(120,144,156,0.08)"}}function Pt(s,e=!0){return!e||!Number.isFinite(s)?"rgba(120,144,156,0.03)":s>=30?"rgba(198,40,40,0.060)":s>=20?"rgba(229,57,53,0.055)":s>=10?"rgba(251,140,0,0.050)":s>=5?"rgba(249,168,37,0.045)":"rgba(67,160,71,0.030)"}function qt(s,e,t=!0){return t?e?Number.isFinite(s)?s>=70?"rgba(229,57,53,0.060)":s>=40?"rgba(251,140,0,0.055)":"rgba(249,168,37,0.045)":"rgba(251,140,0,0.050)":"rgba(67,160,71,0.030)":"rgba(120,144,156,0.03)"}function Wt(s){if(!s?.available)return"rgba(120,144,156,0.03)";if(s.warnings>0){let e=String(s.severity||"").toUpperCase();return["RED","R\xD6D"].includes(e)?"rgba(229,57,53,0.055)":e==="ORANGE"?"rgba(251,140,0,0.050)":"rgba(255,179,0,0.045)"}return s.messagesCount>0?"rgba(120,144,156,0.035)":"rgba(67,160,71,0.025)"}function Ht(s){return Number.isFinite(s)?s<=50?"rgba(67,160,71,0.045)":s<=100?"rgba(249,168,37,0.045)":s<=150?"rgba(251,140,0,0.050)":s<=200?"rgba(229,57,53,0.055)":s<=300?"rgba(142,36,170,0.055)":"rgba(127,29,29,0.060)":"rgba(120,144,156,0.03)"}function it(s){return Number.isFinite(s)?s<=-5?{color:"#2979ff",tint:"rgba(41,121,255,0.16)"}:s<=5?{color:"#039be5",tint:"rgba(3,169,244,0.14)"}:s<=15?{color:"#00acc1",tint:"rgba(0,188,212,0.12)"}:s<=22?{color:"#f9a825",tint:"rgba(255,193,7,0.12)"}:s<=28?{color:"#fb8c00",tint:"rgba(255,152,0,0.13)"}:{color:"#e53935",tint:"rgba(244,67,54,0.14)"}:{color:"#039be5",tint:"rgba(3,169,244,0.10)"}}function Vt(s,e){let t={color:"#78909c",tint:"rgba(120,144,156,0.07)",icon:U[s]?.icon};return Number.isFinite(e)?s==="humidity"?e>=90?{color:"#0277bd",tint:"rgba(2,119,189,0.15)",icon:"mdi:water-percent"}:e>=75?{color:"#039be5",tint:"rgba(3,155,229,0.12)",icon:"mdi:water-percent"}:e>=50?{color:"#00acc1",tint:"rgba(0,172,193,0.09)",icon:"mdi:water-percent"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:water-percent"}:s==="cloud_coverage"?e>=80?{color:"#78909c",tint:"rgba(120,144,156,0.14)",icon:"mdi:weather-cloudy"}:e>=50?{color:"#90a4ae",tint:"rgba(144,164,174,0.11)",icon:"mdi:weather-partly-cloudy"}:e>=20?{color:"#42a5f5",tint:"rgba(66,165,245,0.08)",icon:"mdi:weather-partly-cloudy"}:{color:"#f9a825",tint:"rgba(249,168,37,0.09)",icon:"mdi:weather-sunny"}:s==="dew_point"?e>=18?{color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:water-thermometer-outline"}:e>=12?{color:"#00acc1",tint:"rgba(0,172,193,0.11)",icon:"mdi:water-thermometer-outline"}:e>=5?{color:"#00b8d4",tint:"rgba(0,184,212,0.10)",icon:"mdi:water-thermometer-outline"}:{color:"#039be5",tint:"rgba(3,155,229,0.09)",icon:"mdi:water-thermometer-outline"}:s==="precipitation"?e>=7?{color:"#1565c0",tint:"rgba(21,101,192,0.18)",icon:"mdi:weather-pouring"}:e>=3?{color:"#1976d2",tint:"rgba(25,118,210,0.15)",icon:"mdi:weather-pouring"}:e>=1?{color:"#0288d1",tint:"rgba(2,136,209,0.13)",icon:"mdi:weather-rainy"}:e>0?{color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:weather-rainy"}:{color:"#90a4ae",tint:"rgba(144,164,174,0.06)",icon:"mdi:weather-partly-cloudy"}:{color:"var(--primary-color)",tint:"rgba(120,144,156,0.06)",icon:U[s]?.icon}:t}function Ut(s,e){if(!Number.isFinite(s)||!Number.isFinite(e)||e<=0||e>100)return null;let t=17.62,i=243.12,r=Math.log(e/100)+t*s/(i+s),n=i*r/(t-r);return Number.isFinite(n)?n:null}var ue=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._resolver=null,this._forecast=new re(()=>this._scheduleRender()),this._backend=null,this._traffic=new X(()=>this._scheduleRender()),this._trafficOpen=new Set,this._scheduled=!1,this._expanded=!1,this._expansionKey=null,this.shadowRoot.addEventListener("click",e=>{if(e.target.closest?.("[data-card-toggle]")){this._expanded=!this._expanded,Ce(this._config,this._expansionKey,this._expanded,this._expansionStorage()),this._scheduleRender();return}let t=e.target.closest?.("[data-traffic-camera]");if(t){let a=t.dataset.trafficCamera;this._trafficOpen.has(a)?this._trafficOpen.delete(a):this._trafficOpen.add(a),this._scheduleRender();return}if(e.target.closest?.("[data-alert-popup]")){e.preventDefault(),e.stopPropagation(),this._openAlertsPopup();return}let n=e.target.closest?.("[data-more-info]")?.dataset?.moreInfo;n&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}),this.shadowRoot.addEventListener("keydown",e=>{!["Enter"," "].includes(e.key)||!e.target.closest?.("[data-alert-popup]")||(e.preventDefault(),this._openAlertsPopup())})}static async getConfigElement(){return document.createElement("weather-central-card-editor")}static getStubConfig(e){let t=Object.keys(e?.states||{}).find(n=>n==="weather.smhi_local")||Object.keys(e?.states||{}).find(n=>n.startsWith("weather."))||"",i=we(e,{},"snapshot");return{type:"custom:weather-central-card",data_mode:!!e?.states?.[i]?.attributes?.source_order?"backend":"legacy",weather_entity:t,view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid card configuration");if(e.view!=="traffic_weather"&&!Q(e)&&!e.weather_entity)throw new Error("weather_entity is required");this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],recovery_grace_seconds:120,start_expanded:!1,remember_expanded:!1,...e};let t=Ae(this._config,globalThis.location?.pathname||"");t!==this._expansionKey&&(this._expansionKey=t,this._expanded=Te(this._config,t,this._expansionStorage())),this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}_expansionStorage(){try{return globalThis.localStorage}catch{return}}set hass(e){this._hass=e,this._syncDataReaders(),this._updateForecastSubscriptions(),this._scheduleRender()}_syncDataReaders(){if(this._config.view==="traffic_weather"){this._forecast.disconnect(),this._traffic.refresh(this._hass);return}if(this._traffic.status!=="idle"&&this._traffic.disconnect(),Q(this._config)){this._backend?this._backend.update(this._hass,this._config):(this._forecast.disconnect(),this._backend=new le(this._hass,this._config),this._resolver=this._forecast=this._backend);return}this._backend&&(this._backend=null,this._resolver=null,this._forecast=new re(()=>this._scheduleRender())),this._resolver?this._resolver.update(this._hass,this._config):this._resolver=new oe(this._hass,this._config),this._forecast.update(this._hass,this._config)}get hass(){return this._hass}disconnectedCallback(){this._traffic.disconnect(),this._trafficOpen.clear(),this._forecast.disconnect()}_updateForecastSubscriptions(){if(this._backend||this._config.view==="traffic_weather")return;let e=this._config.view||"overview";["temperature","precipitation","pressure","risks"].includes(e)&&this._forecast.ensure("hourly"),["overview","forecast"].includes(e)&&this._forecast.ensure("daily"),e==="overview"&&this._forecast.ensure("hourly")}getCardSize(){return B(this._config.view)&&!this._expanded?1:this._config.view==="diagnostics"?5:4}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_scheduleRender(){this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this._render()}))}_meta(e,t,i=!1){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let r=this._config.show_freshness?`<span class="dot ${Ot(e)}" title="${d(o(t,e.freshness.status))}"></span>`:"",n=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",a=this._resolver?.baseProvider()?.label,u=i&&e.fallbackLevel===0&&e.source===a,p=this._config.show_sources&&!u?d(e.source):"";return!r&&!n&&!p?"":`<div class="meta">${r}${n}${p}</div>`}_formatReading(e,t,i){if(!t)return"\u2013";let r=U[e];if(e==="wind_bearing")return`${ne(t.value,i)} ${Math.round(t.value)}\xB0`;let n=r?.unit||"";return e==="precipitation"&&/\/h|per.?hour/i.test(String(t.sourceUnit||""))&&(n="mm/h"),`${k(t.value,r?.decimals??1)} ${n}`.trim()}_derivedDewPoint(e,t){let i=Ut(e?.value,t?.value);if(!Number.isFinite(i))return null;let r=[e?.freshness?.status,t?.freshness?.status],n={unknown:3,stale:2,aging:1,fresh:0},a=r.filter(Boolean).sort((u,p)=>(n[p]??3)-(n[u]??3))[0]||"unknown";return{param:"dew_point",value:i,entityId:null,source:o(K(this._hass),"calculated"),sourceId:"calculated",role:"derived",fallbackLevel:1,freshness:{status:a},stale:a==="stale",derived:!0}}_overviewMetricReading(e,t,i){let r=this._resolver.resolve(e);if(r)return r;if(this._backend)return null;if(e==="dew_point")return this._derivedDewPoint(t,i);if(e==="precipitation"){let n=this._hourlySeries(),a=n?.forecast?.[0];if(a&&Number.isFinite(a.precipitation))return{param:e,value:a.precipitation,entityId:n.entityId,source:n.source,sourceId:n.sourceId,role:"forecast-current-hour",fallbackLevel:n.fallbackLevel,freshness:n.freshness,stale:n.freshness?.status==="stale",forecastFallback:!0}}return null}_overviewSummary(e){let t=this._resolver.baseProvider(),i=!this._backend&&t.id==="pirateweather"&&this._hass?.states?.["sensor.pirateweather_daily_summary"]?"sensor.pirateweather_daily_summary":null,r=this._config.summary_entity||i,n=r&&this._hass?.states?.[r];if(n&&!["unknown","unavailable",""].includes(String(n.state).toLowerCase()))return{text:String(n.state),source:n.attributes?.friendly_name||r,freshness:{status:"unknown"},fallbackLevel:0};let a=this._forecast.get("daily");if(this._backend){let _=a?.summaryFacts;if(!_)return null;let v=e==="sv"?"sv-SE":"en-GB",w=S=>new Date(S).toLocaleDateString(v,{weekday:"long"}),$=[];if(_.wet_days?.length){let S=_.wet_days.map(w).join(", ");$.push(e==="sv"?"Nederb\xF6rd v\xE4ntas "+S+".":"Precipitation expected "+S+".")}else _.precipitation_known&&$.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");if(_.highest&&Number.isFinite(_.highest.value)){let S=Math.round(_.highest.value)+" \xB0C "+w(_.highest.datetime)+".";$.push(e==="sv"?"H\xF6gst omkring "+S:"High around "+S)}return $.length?{text:$.join(" "),source:a.source,freshness:a.freshness,fallbackLevel:a.fallbackLevel}:null}let u=(a?.forecast||[]).slice(0,7);if(!u.length)return null;let p=u.filter(_=>["rainy","pouring","lightning","lightning-rainy","snowy-rainy"].includes(_.condition)),l=u.map(_=>({datetime:_.datetime,value:_.temperature})).filter(_=>Number.isFinite(_.value)).sort((_,v)=>v.value-_.value)[0],f=e==="sv"?"sv-SE":"en-GB",m=_=>new Date(_).toLocaleDateString(f,{weekday:"long"}),h=[];if(p.length){let _=p.slice(0,3).map(v=>m(v.datetime));h.push(e==="sv"?`Nederb\xF6rd v\xE4ntas ${_.join(", ")}.`:`Precipitation expected ${_.join(", ")}.`)}else h.push(e==="sv"?"Mestadels torrt de kommande dagarna.":"Mostly dry over the coming days.");return l&&h.push(e==="sv"?`H\xF6gst omkring ${Math.round(l.value)} \xB0C ${m(l.datetime)}.`:`High around ${Math.round(l.value)} \xB0C on ${m(l.datetime)}.`),{text:h.join(" "),source:a.source,freshness:a.freshness,fallbackLevel:a.fallbackLevel}}_overviewTile(e,t,i){let r=Vt(e,t?.value),n=t?.entityId?` data-more-info="${d(t.entityId)}"`:"",a=e==="precipitation"?t?.forecastFallback?o(i,"precipitation_hour"):o(i,"precipitation_now"):o(i,e);return`
      <div
        class="tile overview-tile"
        style="background:${this._tint(r.tint)}"
        ${n}
      >
        <div class="tile-head">
          <ha-icon
            icon="${r.icon||U[e]?.icon||"mdi:information-outline"}"
            style="color:${r.color}"
          ></ha-icon>
          <span>${d(a)}</span>
        </div>
        <div class="tile-value">${d(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_tile(e,t,i,r=!1){let n=U[e]||{},a=t?.entityId?` data-more-info="${d(t.entityId)}"`:"";return`
      <div class="${r?"tile overview-tile":"tile"}"${a}>
        <div class="tile-head">
          <ha-icon icon="${n.icon||"mdi:information-outline"}"></ha-icon>
          <span>${d(o(i,e))}</span>
        </div>
        <div class="tile-value">${d(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_overview(e){let t=this._backend?this._backend.conditionState():this._hass?.states?.[this._config.weather_entity];if(!t)return`<div class="empty">${d(o(e,"no_data"))}: ${d(this._backend?this._backend.entity("snapshot"):this._config.weather_entity)}</div>`;let i=this._resolver.baseProvider(),r=this._resolver.resolve("temperature"),n=this._resolver.resolve("apparent_temperature"),a=this._resolver.resolve("humidity"),u=this._resolver.resolve("cloud_coverage"),p=this._overviewMetricReading("dew_point",r,a),c=t.state,l=it(r?.value),f=this._overviewSummary(e),m=t.last_reported||t.last_updated||t.last_changed,h=m?new Date(m):null,_=h&&!Number.isNaN(h.getTime())?h.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",v=(Array.isArray(this._config.overview_metrics)?this._config.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4),w={humidity:a,cloud_coverage:u,dew_point:p},$=v.map(S=>{let y=w[S]||this._overviewMetricReading(S,r,a);return this._overviewTile(S,y,e)}).join("");return`
      <div
        class="overview-hero"
        data-more-info="${d(this._backend?t.entityId||this._backend.entity("snapshot"):this._config.weather_entity)}"
      >
        <ha-icon
          class="hero-icon"
          icon="${Ne(c)}"
          style="color:${l.color}"
        ></ha-icon>

        <div class="overview-info">
          <div class="overview-big">${d(this._formatReading("temperature",r,e))}</div>
          <div class="overview-condition">
            ${d(o(e,c))}
          </div>
          <div class="overview-detail">
            ${n?`${d(o(e,"apparent_temperature"))} ${d(this._formatReading("apparent_temperature",n,e))}`:""}
            ${p?`<br>${d(o(e,"dew_point"))} ${d(this._formatReading("dew_point",p,e))}`:""}
            ${u?` \xB7 ${d(o(e,"cloud_coverage"))} ${d(this._formatReading("cloud_coverage",u,e))}`:""}
          </div>
        </div>

        <div class="provider">
          ${d(i.label)}
        </div>
      </div>

      ${f?.text?`
          <div class="overview-summary">
            ${d(f.text)}
            ${f.fallbackLevel>0?`
                <div class="meta" style="justify-content:flex-end">
                  ${this._config.show_freshness?`<span class="dot ${f.freshness?.status||"unknown"}"></span>`:""}
                  <span class="fallback">\u21B3</span>
                  ${this._config.show_sources?d(f.source):""}
                </div>
              `:""}
            <div class="overview-updated">
              \u21BB ${d(o(e,"updated"))} ${d(_)}
            </div>
          </div>
        `:""}

      <div class="overview-grid">
        ${$}
      </div>
    `}_seriesMeta(e,t){if(!e||!this._config.show_sources&&!this._config.show_freshness)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}" title="${d(o(t,e.freshness?.status||"unknown"))}"></span>`:"",r=e.fallbackLevel>0?'<span class="fallback">\u21B3</span>':"",n=this._config.show_sources?d(e.source):"";return`<div class="series-meta">${i}${r}${n}</div>`}_hourlySeries(){let e=this._forecast.get("hourly");if(!e)return null;let t=Date.now()-45*6e4;return{...e,forecast:e.forecast.filter(i=>Date.parse(i.datetime)>=t).slice(0,12)}}_temperatureForecast(e){let t=this._hourlySeries(),i=(t?.forecast||[]).filter(x=>Number.isFinite(x.temperature));if(i.length<2)return`<div class="empty">${d(o(e,"no_data"))}</div>`;let r=620,n=190,a=28,u=28,p=38,c=40,l=i.map(x=>x.temperature),f=Math.min(...l),m=Math.max(...l),h=Math.max(2,m-f),_=f-1,v=m+1,w=Math.max(2,v-_),$=r-a-u,S=n-p-c,y=i.map((x,b)=>{let T=a+b*$/Math.max(1,i.length-1),q=p+(v-x.temperature)/w*S,W=new Date(x.datetime);return{x:T,y:q,value:x.temperature,time:W.toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"})}}),E=y.map(x=>`${x.x},${x.y}`).join(" "),A=y.map((x,b)=>b===0||b===y.length-1||b%2===0?`<circle cx="${x.x}" cy="${x.y}" r="3.7" fill="var(--primary-color)"/><text x="${x.x}" y="${x.y-9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary-text-color)">${Math.round(x.value)}\xB0</text><text x="${x.x}" y="${n-12}" text-anchor="middle" font-size="9.5" fill="var(--secondary-text-color)">${d(x.time)}</text>`:`<circle cx="${x.x}" cy="${x.y}" r="3.2" fill="var(--primary-color)"/>`).join("");return`<div class="forecast-head"><div class="forecast-sub">${d(o(e,"next_12_hours"))}</div></div><svg class="temp-chart" viewBox="0 0 ${r} ${n}"><line x1="${a}" y1="${n-c}" x2="${r-u}" y2="${n-c}" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${E}" fill="none" stroke="var(--primary-color)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${A}</svg>`+this._seriesMeta(t,e)}_precipitationTypeVisual(e,t){let i=Number(e),n={1:{key:"precip_type_snow",icon:"mdi:weather-snowy",color:"#0288d1"},2:{key:"precip_type_sleet",icon:"mdi:weather-snowy-rainy",color:"#039be5"},3:{key:"precip_type_rain",icon:"mdi:weather-rainy",color:"#0288d1"},4:{key:"precip_type_drizzle",icon:"mdi:weather-rainy",color:"#039be5"},5:{key:"precip_type_freezing_rain",icon:"mdi:snowflake-alert",color:"#5e35b1"},6:{key:"precip_type_freezing_drizzle",icon:"mdi:snowflake-alert",color:"#7e57c2"},7:{key:"precip_type_snow_showers",icon:"mdi:weather-snowy",color:"#0277bd"},8:{key:"precip_type_rain_showers",icon:"mdi:weather-rainy",color:"#0288d1"},9:{key:"precip_type_heavy_rain_showers",icon:"mdi:weather-pouring",color:"#1565c0"},10:{key:"precip_type_sleet_showers",icon:"mdi:weather-snowy-rainy",color:"#039be5"},11:{key:"precip_type_heavy_snow_showers",icon:"mdi:weather-snowy",color:"#1565c0"}}[i];return n?{...n,label:o(t,n.key)}:null}_hourForecastVisual(e){let t=String(e||"").toLowerCase();return{"clear-night":{color:"#5c6bc0",tint:"rgba(92,107,192,0.08)"},sunny:{color:"#f9a825",tint:"rgba(249,168,37,0.09)"},partlycloudy:{color:"#039be5",tint:"rgba(3,155,229,0.07)"},cloudy:{color:"#78909c",tint:"rgba(120,144,156,0.09)"},fog:{color:"#90a4ae",tint:"rgba(144,164,174,0.10)"},rainy:{color:"#0288d1",tint:"rgba(2,136,209,0.10)"},pouring:{color:"#1565c0",tint:"rgba(21,101,192,0.12)"},snowy:{color:"#0288d1",tint:"rgba(3,169,244,0.10)"},"snowy-rainy":{color:"#039be5",tint:"rgba(0,172,193,0.10)"},hail:{color:"#0277bd",tint:"rgba(2,119,189,0.11)"},lightning:{color:"#7e57c2",tint:"rgba(126,87,194,0.10)"},"lightning-rainy":{color:"#7e57c2",tint:"rgba(126,87,194,0.11)"},windy:{color:"#00acc1",tint:"rgba(0,172,193,0.07)"},"windy-variant":{color:"#00acc1",tint:"rgba(0,172,193,0.07)"}}[t]||{color:"var(--primary-color)",tint:"rgba(120,144,156,0.04)"}}_precipitationForecast(e){let t=this._hourlySeries(),i=t?.forecast||[];if(!i.length)return`<div class="empty">${d(o(e,"no_data"))}</div>`;let r=i.map(n=>{let u=new Date(n.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}),p=String(n.condition||""),c=this._hourForecastVisual(p),l=Number.isFinite(n.temperature)?`${Math.round(n.temperature)}\xB0`:"\u2013",f=Number.isFinite(n.precipitation_probability)?Math.round(n.precipitation_probability):null,m=Number.isFinite(n.precipitation)?n.precipitation:null,h=f!==null?`
            <div class="hour-precip">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              ${f} %
            </div>
          `:"",_=Number.isFinite(m)&&m>0?`
            <div class="hour-amount">
              ${k(m,1)} mm
            </div>
          `:"",v=this._precipitationTypeVisual(n.precipitation_category,e),w=v?`
          <div
            class="hour-type"
            style="color:${v.color}"
            title="${d(v.label)}"
          >
            <ha-icon icon="${v.icon}"></ha-icon>
            <span>${d(v.label)}</span>
          </div>
        `:"";return`
        <div
          class="hour"
          style="background:${this._tint(c.tint)}"
          title="${d(o(e,p))}"
        >
          <div class="hour-time">${d(u)}</div>
          <ha-icon
            class="hour-icon"
            icon="${Ne(p)}"
            style="color:${c.color}"
          ></ha-icon>
          <div class="hour-temp">${d(l)}</div>
          ${h}
          ${_}
          ${w}
        </div>
      `}).join("");return`
      <div class="forecast-head">
        <div class="forecast-sub">
          ${d(o(e,"next_12_hours"))}
        </div>
      </div>
      <div class="hours">${r}</div>
      ${this._seriesMeta(t,e)}
    `}_dailyForecast(e){let t=this._forecast.get("daily"),i=(t?.forecast||[]).slice(0,7);if(!i.length)return`<div class="empty">${d(o(e,"no_data"))}</div>`;let r=e==="sv"?"sv-SE":"en-GB",n=i.map((a,u)=>{let p=new Date(a.datetime),c=u===0?e==="sv"?"Idag":"Today":p.toLocaleDateString(r,{weekday:"short"}).replace(".",""),l=p.toLocaleDateString(r,{day:"numeric",month:"numeric"}),f=Number.isFinite(a.temperature)?`${Math.round(a.temperature)}\xB0`:"\u2013",m=Number.isFinite(a.templow)?`${Math.round(a.templow)}\xB0`:"",h=Number.isFinite(a.precipitation_probability)?`${Math.round(a.precipitation_probability)} %`:"\u2013",_=a.condition==="partlycloudy"?{color:"#f9a825",tint:"rgba(249,168,37,0.07)"}:this._hourForecastVisual(a.condition);return`<div class="day" style="background:${this._tint(_.tint)}"><div class="day-name">${d(c)}</div><div class="day-date">${d(l)}</div><ha-icon style="color:${_.color}" icon="${Ne(a.condition)}"></ha-icon><div class="day-condition" style="color:${_.color}">${d(a.condition?o(e,a.condition):"\u2013")}</div><div class="day-temp">${d(f)}<span class="day-low">${d(m)}</span></div><div class="hour-sub">\u{1F4A7} ${d(h)}</div></div>`}).join("");return`<div class="forecast-head"><div class="forecast-sub">${d(o(e,"today_plus_6"))}</div></div><div class="forecast-days">${n}</div>`+this._seriesMeta(t,e)}_windTile(e,t,i){let r=U[e]||{};return`
      <div class="tile wind-tile"${t?.entityId?` data-more-info="${d(t.entityId)}"`:""}>
        <div class="tile-head">
          <ha-icon
            icon="${r.icon||"mdi:information-outline"}"
          ></ha-icon>
          <span>${d(o(i,e))}</span>
        </div>
        <div class="tile-value">${d(this._formatReading(e,t,i))}</div>
        ${this._meta(t,i,!0)}
      </div>
    `}_wind(e){let t=this._resolver.resolve("wind_speed"),i=this._resolver.resolve("wind_gust"),r=this._resolver.resolve("wind_bearing"),n=this._resolver.resolve("pressure"),a=this._resolver.resolve("visibility"),u=this._resolver.resolve("humidity");return`
      <div class="wind-grid">
        ${this._windTile("wind_speed",t,e)}
        ${this._windTile("wind_gust",i,e)}
        ${this._windTile("wind_bearing",r,e)}
        ${this._windTile("pressure",n,e)}
        ${this._windTile("visibility",a,e)}
        ${this._windTile("humidity",u,e)}
      </div>
    `}_pressure(e){let t=this._resolver.resolve("pressure"),i=this._hourlySeries(),r=(i?.forecast||[]).filter(a=>Number.isFinite(a.pressure)),n="";if(r.length>=2){let m=r.map(b=>b.pressure),h=Math.min(...m),_=Math.max(...m),v=h-1,w=_+1,$=Math.max(2,w-v),S=564,y=94,E=r.map((b,T)=>{let q=28+T*S/Math.max(1,r.length-1),W=22+(w-b.pressure)/$*y,j=new Date(b.datetime).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"});return{x:q,y:W,value:b.pressure,time:j}}),A=E.map(b=>`${b.x},${b.y}`).join(" "),x=E.map((b,T)=>T===0||T===E.length-1||T%3===0?`<circle cx="${b.x}" cy="${b.y}" r="3.5" fill="var(--primary-color)"/><text x="${b.x}" y="${b.y-8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--primary-text-color)">${Math.round(b.value)}</text><text x="${b.x}" y="140" text-anchor="middle" font-size="9" fill="var(--secondary-text-color)">${d(b.time)}</text>`:`<circle cx="${b.x}" cy="${b.y}" r="3" fill="var(--primary-color)"/>`).join("");n=`<div class="forecast-sub">${d(o(e,"next_12_hours"))} \xB7 ${Math.round(h)}\u2013${Math.round(_)} mbar</div><svg class="temp-chart" viewBox="0 0 620 150"><line x1="28" y1="116" x2="592" y2="116" stroke="var(--divider-color)" stroke-width="1"/><polyline points="${A}" fill="none" stroke="var(--primary-color)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>${x}</svg>`+this._seriesMeta(i,e)}return`

      ${t?`<div class="main pressure-main"><div>
            <div class="big">${d(this._formatReading("pressure",t,e))}</div>
            ${this._meta(t,e)}
          </div></div>`:`<div class="empty">${d(o(e,"no_data"))}</div>`}

      ${n}

      <div class="footer">
        <span></span>
        <span>${Ze}</span>
      </div>
    `}_tint(e,t="var(--secondary-background-color)"){return this._config.dynamic_backgrounds===!1?t:Ye(e,t)}_extraMeta(e,t){if(!e)return"";let i=this._config.show_freshness?`<span class="dot ${e.freshness?.status||"unknown"}"></span>`:"",r=this._config.show_sources?d(e.source||""):"";return!i&&!r?"":`<div class="meta">${i}${r}</div>`}_sky(e){let t=Se(this._hass,this._config),i=t.sun?.state==="above_horizon",r=i?t.sun?.nextSetting:t.sun?.nextRising,n=r?new Date(r).toLocaleTimeString(e==="sv"?"sv-SE":"en-GB",{hour:"2-digit",minute:"2-digit"}):"\u2013",a=t.uv?.value,u=Number.isFinite(a)?a<3?o(e,"uv_low"):a<6?o(e,"uv_moderate"):a<8?o(e,"uv_high"):a<11?o(e,"uv_very_high"):o(e,"uv_extreme"):o(e,"missing"),p=t.aurora?.value,c=et(a),l=tt(p),f=Number.isFinite(p)?p<5?o(e,"aurora_very_low"):p<20?o(e,"aurora_low"):p<40?o(e,"aurora_possible"):p<70?o(e,"aurora_good"):o(e,"aurora_very_good"):o(e,"missing"),h={new_moon:["mdi:moon-new","moon_new"],waxing_crescent:["mdi:moon-waxing-crescent","moon_waxing_crescent"],first_quarter:["mdi:moon-first-quarter","moon_first_quarter"],waxing_gibbous:["mdi:moon-waxing-gibbous","moon_waxing_gibbous"],full_moon:["mdi:moon-full","moon_full"],waning_gibbous:["mdi:moon-waning-gibbous","moon_waning_gibbous"],last_quarter:["mdi:moon-last-quarter","moon_last_quarter"],waning_crescent:["mdi:moon-waning-crescent","moon_waning_crescent"]}[t.moon?.phase]||["mdi:moon-waning-crescent","missing"];return`

      <div class="extra-grid">
        <div class="extra-tile" style="background:${this._tint(i?"rgba(249,168,37,0.08)":"rgba(126,87,194,0.08)")}"${t.sun?.entityId?` data-more-info="${d(t.sun.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="${i?"mdi:white-balance-sunny":"mdi:weather-night"}"></ha-icon>${d(o(e,"sun"))}</div>
          <div class="extra-value">${d(i?o(e,"sun_up"):o(e,"sun_down"))}</div>
          <div class="extra-sub">${d(i?o(e,"sunset"):o(e,"sunrise"))}: ${d(n)}${Number.isFinite(t.sun?.elevation)?` \xB7 ${t.sun.elevation.toFixed(1)}\xB0`:""}</div>
          ${this._extraMeta(t.sun,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint("rgba(92,107,192,0.08)")}"${t.moon?.entityId?` data-more-info="${d(t.moon.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="${h[0]}"></ha-icon>${d(o(e,"moon"))}</div>
          <div class="extra-value">${d(o(e,h[1]))}</div>
          <div class="extra-sub">${d(o(e,"moon_phase"))}</div>
          ${this._extraMeta(t.moon,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint(c.tint)}"${t.uv?.entityId?` data-more-info="${d(t.uv.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="mdi:weather-sunny-alert" style="color:${c.color}"></ha-icon>UV-index</div>
          <div class="extra-value">${Number.isFinite(a)?d(k(a,1)):"\u2013"}</div>
          <div class="extra-sub" style="color:${c.color};font-weight:600">${d(u)}</div>
          ${this._extraMeta(t.uv,e)}
        </div>

        <div class="extra-tile" style="background:${this._tint(l.tint)}"${t.aurora?.entityId?` data-more-info="${d(t.aurora.entityId)}"`:""}>
          <div class="extra-title"><ha-icon icon="mdi:aurora" style="color:${l.color}"></ha-icon>${d(o(e,"aurora"))}</div>
          <div class="extra-value">${Number.isFinite(p)?`${Math.round(p)} %`:"\u2013"}</div>
          <div class="extra-sub" style="color:${l.color};font-weight:600">${d(f)}</div>
          ${this._extraMeta(t.aurora,e)}
        </div>
      </div>
    `}_riskMetric(e,t,i,r){return`
      <div class="risk-metric">
        <ha-icon icon="${e}" style="color:${r}"></ha-icon>
        <div class="risk-metric-label">${d(t)}</div>
        <div class="risk-metric-value">${d(i)}</div>
      </div>
    `}_frostDetail(e,t){if(!e?.active||!e.timeline?.length)return"";let i=[{title:o(t,"risk_none"),text:o(t,"frost_none_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",icon:"mdi:shield-check-outline"},{title:o(t,"risk_low"),text:o(t,"frost_low_text"),color:"#039be5",tint:"rgba(3,155,229,0.10)",icon:"mdi:snowflake-thermometer"},{title:o(t,"risk_elevated"),text:o(t,"frost_elevated_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.11)",icon:"mdi:snowflake-alert"},{title:o(t,"risk_high"),text:o(t,"frost_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.11)",icon:"mdi:car-brake-alert"},{title:o(t,"risk_very_high"),text:o(t,"frost_very_high_text"),color:"#8e24aa",tint:"rgba(142,36,170,0.13)",icon:"mdi:alert-octagon"}][Math.max(0,Math.min(4,e.level))],r=f=>f==null?["#78909c","rgba(120,144,156,0.10)"]:[["#43a047","rgba(67,160,71,0.07)"],["#039be5","rgba(3,155,229,0.09)"],["#fb8c00","rgba(251,140,0,0.11)"],["#e53935","rgba(229,57,53,0.12)"],["#8e24aa","rgba(142,36,170,0.14)"]][Math.max(0,Math.min(4,f||0))],n=t==="sv"?"sv-SE":"en-GB",a=e.first?.datetime?new Date(e.first.datetime).toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):null,u={ice_forecast:o(t,"frost_reason_ice"),precip_freezing:o(t,"frost_reason_precip"),below_zero:o(t,"frost_reason_below_zero"),cold_humid:o(t,"frost_reason_cold_humid"),near_dewpoint:o(t,"frost_reason_dewpoint"),freezing_rain:o(t,"frost_reason_freezing_rain"),freezing_drizzle:o(t,"frost_reason_freezing_drizzle"),road_surface_freezing:o(t,"frost_reason_road_surface"),rain_after_freeze:o(t,"frost_reason_rain_after_freeze")},p=e.timeline.slice(0,12).map(f=>{let[m,h]=r(f.risk),_=new Date(f.datetime).toLocaleTimeString(n,{hour:"2-digit"}),v=Number.isFinite(f.temp)?`${Math.round(f.temp)}\xB0`:"\u2013";return`
          <div class="risk-hour" style="background:${this._tint(h)}">
            <div class="risk-hour-time">${d(_)}</div>
            <div class="risk-hour-value" style="color:${m}">${d(v)}</div>
            <div class="risk-hour-dot" style="background:${m}"></div>
          </div>
        `}).join(""),c=Number.isFinite(e.minSpread)?e.minSpread<=.5?"#fb8c00":e.minSpread<=1.5?"#00acc1":"#039be5":"#78909c",l=De(e);return`
      <div class="risk-detail" style="background:${this._tint(i.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="${i.icon}" style="color:${i.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${i.color}">
              ${d(i.title)}
            </div>
            <div class="risk-detail-text">
              ${d(i.text)}
              ${a?`<br>${d(o(t,"first_signal"))} <b>${d(a)}</b>${e.first?.reason?` \xB7 ${d(u[e.first.reason]||e.first.reason)}`:""}`:""}
            </div>
          </div>
        </div>

        <div class="risk-timeline">${p}</div>

        <div class="risk-metrics">
          ${this._riskMetric("mdi:thermometer-low",o(t,"lowest"),Number.isFinite(e.minTemp)?`${k(e.minTemp,1)} \xB0C`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:water-thermometer-outline",o(t,"dew_margin"),Number.isFinite(e.minSpread)?`${k(e.minSpread,1)} \xB0C`:"\u2013",c)}
          ${this._riskMetric("mdi:weather-rainy",o(t,l.key),Number.isFinite(l.value)?`${k(l.value,1)} ${l.unit}`:"\u2013","#039be5")}
          ${this._riskMetric("mdi:snowflake-alert",o(t,"ice_forecast"),Number.isFinite(e.maxIce)?`${k(e.maxIce,2)} ${e.iceUnit||"cm"}`:"\u2013",e.maxIce>0?"#e53935":"#43a047")}
          ${Number.isFinite(e.roadTemp)?this._riskMetric("mdi:road-variant",o(t,"road_temperature"),`${k(e.roadTemp,1)} \xB0C`,e.roadTemp<=.5?"#e53935":e.roadTemp<=2?"#fb8c00":"#43a047"):""}
        </div>

        <div class="risk-foot">
          ${d(o(t,Number.isFinite(e.roadTemp)?"frost_disclaimer_with_road":"frost_disclaimer"))}
          ${Number.isFinite(e.roadTemp)&&e.roadTempSource?` \xB7 ${d(e.roadTempSource)}`:""}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_fireInfo(e,t){return Number.isFinite(e)?e>=30?{level:o(t,"fire_extreme"),text:o(t,"fire_extreme_text"),color:"#c62828",tint:"rgba(198,40,40,0.13)",timelineTint:"rgba(198,40,40,0.15)"}:e>=20?{level:o(t,"fire_very_high"),text:o(t,"fire_very_high_text"),color:"#e53935",tint:"rgba(229,57,53,0.12)",timelineTint:"rgba(229,57,53,0.13)"}:e>=10?{level:o(t,"fire_high"),text:o(t,"fire_high_text"),color:"#fb8c00",tint:"rgba(251,140,0,0.12)",timelineTint:"rgba(251,140,0,0.12)"}:e>=5?{level:o(t,"fire_moderate"),text:o(t,"fire_moderate_text"),color:"#f9a825",tint:"rgba(249,168,37,0.11)",timelineTint:"rgba(249,168,37,0.10)"}:{level:o(t,"fire_low"),text:o(t,"fire_low_text"),color:"#43a047",tint:"rgba(67,160,71,0.10)",timelineTint:"rgba(67,160,71,0.07)"}:{level:o(t,"missing"),text:o(t,"fire_missing_text"),color:"#78909c",tint:"rgba(120,144,156,0.09)",timelineTint:"rgba(120,144,156,0.07)"}}_fireDetail(e,t){if(!e?.active)return"";let i=this._fireInfo(e.index,t),r=this._fireInfo(e.current,t),n=t==="sv"?"sv-SE":"en-GB",a=(e.timeline||[]).slice(0,12).map(p=>{let c=this._fireInfo(p.value,t),l=new Date(p.datetime).toLocaleTimeString(n,{hour:"2-digit"});return`
          <div class="risk-hour" style="background:${this._tint(c.timelineTint)}">
            <div class="risk-hour-time">${d(l)}</div>
            <div class="risk-hour-value" style="color:${c.color}">
              ${Number.isFinite(p.value)?Math.round(p.value):"\u2013"}
            </div>
            <div class="risk-hour-dot" style="background:${c.color}"></div>
          </div>
        `}).join(""),u=e.peak?.hour===0?o(t,"now"):e.peak?.datetime?new Date(e.peak.datetime).toLocaleTimeString(n,{hour:"2-digit",minute:"2-digit"}):"\u2013";return`
      <div class="risk-detail" style="background:${this._tint(i.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="mdi:fire-alert" style="color:${i.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${i.color}">
              ${d(i.level)}
            </div>
            <div class="risk-detail-text">
              ${d(i.text)}
            </div>
          </div>
        </div>

        ${a?`<div class="risk-timeline">${a}</div>`:""}

        <div class="risk-metrics" style="grid-template-columns:repeat(3,minmax(0,1fr))">
          ${this._riskMetric("mdi:fire",o(t,"now"),Number.isFinite(e.current)?k(e.current,1):"\u2013",r.color)}
          ${this._riskMetric("mdi:fire-alert",o(t,"max_12h"),Number.isFinite(e.index)?k(e.index,1):"\u2013",i.color)}
          ${this._riskMetric("mdi:clock-outline",o(t,"peak"),u,i.color)}
        </div>

        <div class="risk-foot">
          ${d(o(t,"fire_disclaimer"))}
        </div>
        ${this._extraMeta(e,t)}
      </div>
    `}_riskData(){let e=this._hourlySeries();return Xe(this._hass,this._config,e,this._backend?this._backend.frost():null)}_risks(e,t=this._riskData()){let i=[["mdi:shield-check-outline","risk_none"],["mdi:snowflake-thermometer","risk_low"],["mdi:snowflake-alert","risk_elevated"],["mdi:car-brake-alert","risk_high"],["mdi:alert-octagon","risk_very_high"]],r=t.frost.available?i[t.frost.level]||i[0]:["mdi:help-circle-outline","missing"],n=t.frost.available===!0,a=ae(t.frost.level,n),u=a.color?`color:${a.color}`:"",p=t.fire.available===!0,c=t.thunder.available===!0,l=n?o(e,r[1]):o(e,"missing"),f=this._fireInfo(t.fire.index,e),m=p?f.level:o(e,"missing"),h=c?t.thunder.active?t.thunder.value>=70?o(e,"risk_high"):t.thunder.value>=40?o(e,"risk_elevated"):o(e,"risk_low"):o(e,"risk_not_relevant"):o(e,"missing");return`
      <div class="risk-grid">
        <div class="risk-card" style="background:${this._tint(a.tint)}"${t.frost.entityId?` data-more-info="${d(t.frost.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="${r[0]}" style="${u}"></ha-icon>
          <div class="risk-name">${d(o(e,"frost_ice"))}</div>
          <div class="risk-state" style="${u}">${d(l)}</div>
          <div class="extra-sub">${Number.isFinite(t.frost.minTemp)?`${d(o(e,"minimum"))}: ${k(t.frost.minTemp,1)} \xB0C`:""}</div>
          ${this._extraMeta(t.frost,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(qt(t.thunder.value,t.thunder.active,c))}"${t.thunder.entityId?` data-more-info="${d(t.thunder.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:weather-lightning"></ha-icon>
          <div class="risk-name">${d(o(e,"thunder"))}</div>
          <div class="risk-state">${d(h)}</div>
          <div class="extra-sub">${Number.isFinite(t.thunder.value)?`${Math.round(t.thunder.value)} %`:""}</div>
          ${this._extraMeta(t.thunder,e)}
        </div>

        <div class="risk-card" style="background:${this._tint(Pt(t.fire.index,p))}"${t.fire.entityId?` data-more-info="${d(t.fire.entityId)}"`:""}>
          <ha-icon class="risk-icon" icon="mdi:fire-alert"></ha-icon>
          <div class="risk-name">${d(o(e,"fire_risk"))}</div>
          <div class="risk-state">${d(m)}</div>
          <div class="extra-sub">${Number.isFinite(t.fire.index)?`${d(o(e,"index"))}: ${k(t.fire.index,0)}`:""}</div>
          ${this._extraMeta(t.fire,e)}
        </div>
      </div>

      ${this._frostDetail(t.frost,e)}
      ${this._fireDetail(t.fire,e)}
    `}_alertPopupDate(e,t){let i=Date.parse(e||"");if(!Number.isFinite(i))return"";let r=new Date(i),u=t==="sv"?["Jan","Feb","Mar","Apr","Maj","Jun","Jul","Aug","Sep","Okt","Nov","Dec"]:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],p=new Date(r.toLocaleString("en-US",{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone})),c=p.getDate(),l=u[p.getMonth()],f=String(p.getHours()).padStart(2,"0"),m=String(p.getMinutes()).padStart(2,"0");return`${c} ${l} ${f}:${m}`}_alertPopupMarkdown(e,t){let i=e?.messages||[];if(!i.length)return t==="sv"?`## \u2705 Inga aktiva varningar

SMHI har inga aktiva v\xE4dervarningar eller informationsmeddelanden f\xF6r omr\xE5det.`:`## \u2705 No active warnings

SMHI has no active weather warnings or information messages for the area.`;let r=[];return i.forEach((n,a)=>{let u=t==="sv"?n.event_description_sv||n.descr||n.event_sv||n.event||o(t,"smhi_message"):n.event_description_en||n.event_en||n.descr||n.event||o(t,"smhi_message"),p=n.level||n.severity||n.code||"",c=t==="sv"?n.area_name_sv||n.area_name||n.area||"":n.area_name_en||n.area_name||n.area||"";r.push(`## ${u}`),(p||c)&&r.push(`**${[p,c].filter(Boolean).join(" \xB7 ")}**`);let l=n.start_local||n.start||n.start_raw;if(l&&r.push(`**${o(t,"from")}:** ${this._alertPopupDate(l,t)}`),n.end_is_open_ended)r.push(`**${o(t,"to")}:** ${o(t,"until_further_notice")}`);else{let m=n.end_local||n.end||n.end_raw;m&&r.push(`**${o(t,"to")}:** ${this._alertPopupDate(m,t)}`)}let f=Array.isArray(n.description_items)?n.description_items:[];for(let m of f){let h=t==="sv"?m.title_sv||m.title||"":m.title_en||m.title||"",_=t==="sv"?m.text_sv||m.text||"":m.text_en||m.text||"";h&&r.push(`### ${h}`),_&&r.push(String(_))}a<i.length-1&&r.push("---")}),r.join(`

`)}_openAlertsPopup(){let e=de(this._hass,this._config),t=K(this._hass),i=this._alertPopupMarkdown(e,t);if(this._hass?.services?.browser_mod?.popup&&typeof this._hass?.callService=="function"){this._hass.callService("browser_mod","popup",{title:o(t,"alerts_popup_title"),size:"wide",content:{type:"markdown",content:i}});return}e.alertsEntity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.alertsEntity},bubbles:!0,composed:!0}))}_alerts(e){let t=de(this._hass,this._config),i=u=>{let p=String(u?.code||u?.severity||u?.level||"").toUpperCase();return["RED","R\xD6D"].includes(p)?["#e53935","mdi:alert-octagon","R\xF6d"]:p==="ORANGE"?["#fb8c00","mdi:alert","Orange"]:["YELLOW","GUL"].includes(p)?["#ffb300","mdi:alert-outline","Gul"]:["#78909c","mdi:information-outline",o(e,"message")]},r={THUNDER:"mdi:weather-lightning",WIND:"mdi:weather-windy",SNOW:"mdi:weather-snowy",BLACK_ICE:"mdi:car-brake-alert",RAIN:"mdi:weather-pouring",FIRE:"mdi:fire-alert",HIGH_TEMPERATURES:"mdi:thermometer-high",FLOODING:"mdi:home-flood"},n=t.messages.slice(0,3).map(u=>{let p=i(u),c=u.event_description_sv||u.descr||u.event_sv||u.event||o(e,"smhi_message"),l=u.area_name_sv||u.area||"",f=r[u.event_code]||p[1],m=Array.isArray(u.description_items)?u.description_items:[],h=m.find(v=>v.code==="HAPPENS")||m.find(v=>v.code==="INCIDENT"),_=h?.text_sv||h?.text||"";return`
          <div
            class="alert-item"
            data-alert-popup
            role="button"
            tabindex="0"
            aria-label="${d(o(e,"open_full_alert"))}"
            style="border-left-color:${p[0]}"
          >
            <ha-icon icon="${f}" style="color:${p[0]}"></ha-icon>
            <div>
              <div class="alert-title">${d(c)}</div>
              <div class="alert-sub"><b style="color:${p[0]}">${d(p[2])}</b>${l?` \xB7 ${d(l)}`:""}</div>
              ${_?`<div class="alert-sub">${d(_)}</div>`:""}
            </div>
          </div>
        `}).join(""),a=t.available?`
          <div class="alert-item" style="border-left-color:var(--success-color,#43a047)">
            <ha-icon icon="mdi:check-circle-outline" style="color:var(--success-color,#43a047)"></ha-icon>
            <div><div class="alert-title">${d(o(e,"no_active_alerts"))}</div></div>
          </div>
        `:`
          <div class="alert-item">
            <ha-icon icon="mdi:help-circle-outline"></ha-icon>
            <div><div class="alert-title">${d(o(e,"missing"))}</div></div>
          </div>
        `;return`
      <div class="module-tint" style="background:${this._tint(Wt(t),"transparent")};border-radius:12px;padding:2px">
      <div class="forecast-sub" style="margin-bottom:10px">
        ${t.warnings} ${d(o(e,"warnings"))} \xB7
        ${t.messagesCount} ${d(o(e,"messages"))}
        ${t.severity?` \xB7 ${d(t.severity)}`:""}
      </div>
      <div class="alert-list">
        ${n||a}
      </div>
      ${this._extraMeta(t,e)}
      </div>
    `}_aqiInfo(e,t){return Number.isFinite(e)?e<=50?[o(t,"aqi_good"),"#43a047"]:e<=100?[o(t,"aqi_moderate"),"#f9a825"]:e<=150?[o(t,"aqi_sensitive"),"#fb8c00"]:e<=200?[o(t,"aqi_unhealthy"),"#e53935"]:e<=300?[o(t,"aqi_very_unhealthy"),"#8e24aa"]:[o(t,"aqi_hazardous"),"#7f1d1d"]:[o(t,"missing"),"#78909c"]}_airQuality(e){let t=Me(this._hass,this._config),i=t.aqi,r=this._aqiInfo(i,e),n=u=>{let p={o3:"O\u2083",no2:"NO\u2082",so2:"SO\u2082",co:"CO",pm10:"PM10",pm25:"PM2.5",neph:"NEPH"},c=String(u||"").toLowerCase().trim();return p[c]||u||"\u2013"},a=(u,p)=>`
      <div class="pollutant">
        <span class="extra-sub">${u}</span>
        <strong>${Number.isFinite(p)?d(k(p,Number.isInteger(p)?0:1)):"\u2013"}</strong>
      </div>
    `;return`
      <div class="module-tint" style="background:${this._tint(Ht(i),"transparent")};border-radius:12px;padding:2px">
      <div class="aqi-hero"${t.entities.aqi?` data-more-info="${d(t.entities.aqi)}"`:""}>
        <div>
          <div class="aqi-number" style="color:${r[1]}">${Number.isFinite(i)?Math.round(i):"\u2013"}</div>
          <div class="extra-sub" style="text-align:center">AQI</div>
        </div>
        <div>
          <div class="extra-value" style="color:${r[1]}">${d(r[0])}</div>
          <div class="extra-sub">${d(o(e,"dominant_pollutant"))}</div>
          <div style="font-size:15px;font-weight:650;margin-top:3px">${d(n(t.dominant))}</div>
        </div>
      </div>
      <div class="pollutants">
        ${a("O\u2083",t.o3)}
        ${a("NO\u2082",t.no2)}
        ${a("PM2.5",t.pm25)}
        ${a("PM10",t.pm10)}
      </div>
      ${t.station?`<div class="extra-sub" style="margin-top:8px">${d(t.station)}</div>`:""}
      ${this._extraMeta(t,e)}
      </div>
    `}_comparison(e){let t=this._backend?this._backend.comparison():Fe(this._hass,this._config),i=[];t.consensus.temperature&&i.push(`<div class="consensus-chip"><b>${d(o(e,"consensus_temperature"))}</b> ${k(t.consensus.temperature.value,1)} \xB0C</div>`),t.consensus.wind&&i.push(`<div class="consensus-chip"><b>${d(o(e,"consensus_wind"))}</b> ${k(t.consensus.wind.value,1)} m/s</div>`);let r=(a,u=1)=>Number.isFinite(a)?k(a,u):"\u2013",n=t.providers.map(a=>`
      <tr data-more-info="${d(a.entityId)}">
        <td>
          <span class="dot ${a.freshness?.status||"unknown"}"></span>
          ${d(a.source)}
          ${a.modelFamily?`<div class="diag-sub">${d(a.modelFamily)}${a.implementation?` \xB7 ${d(a.implementation)}`:""}</div>`:""}
        </td>
        <td>${r(a.values.temperature,1)}\xB0</td>
        <td>${r(a.values.wind_speed,1)}</td>
        <td>${r(a.values.pressure,0)}</td>
        <td>${r(a.values.cloud_coverage,0)}%</td>
      </tr>
    `).join("");return`
      ${i.length?`<div class="consensus-row">${i.join("")}</div>`:""}
      <div class="comparison-wrap">
      <table class="comparison">
        <thead>
          <tr>
            <th>${d(o(e,"source"))}</th>
            <th>\xB0C</th>
            <th>m/s</th>
            <th>mbar</th>
            <th>% \u2601</th>
          </tr>
        </thead>
        <tbody>
          ${n||`<tr><td colspan="5">${d(o(e,"no_data"))}</td></tr>`}
        </tbody>
      </table>
      </div>
    `}_diagnostics(e){let t=this._resolver.baseProvider(),i=V.map(c=>({param:c,reading:this._resolver.resolve(c)})),r=i.filter(c=>c.reading).length,n=i.filter(({reading:c})=>c&&["fresh","aging"].includes(c.freshness?.status)).length,u=(this._backend?.providerHealth()||[]).map(c=>{let l={current:"fresh",stale:"stale",no_data:"stale",unknown:"unknown"}[c.state],f=c.lastSuccess?Date.parse(c.lastSuccess):NaN,m=Number.isFinite(f)?new Date(f).toLocaleString(e==="sv"?"sv-SE":"en-GB",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"\u2013",h=c.age===null?"\u2013":k(c.age,0)+" min",_=c.ttl===null?"\u2013":k(c.ttl,0)+" min";return`<div class="diag-row" data-more-info="${d(c.entityId)}"><div><div class="diag-name">${d(c.source)}</div><div class="diag-sub">${d(o(e,"provider_last_success"))}: ${d(m)}</div><div class="diag-sub">${d(c.entityId)}</div></div><div class="diag-value"><div class="meta"><span class="dot ${l}"></span>${d(o(e,"provider_status_"+c.state))}</div><div class="diag-sub">${d(o(e,"provider_data_age"))}: ${d(h)}</div><div class="diag-sub">TTL: ${d(_)}</div></div></div>`}).join(""),p=i.map(({param:c,reading:l})=>{let f=l?d(this._formatReading(c,l,e)):`<span style="color:var(--secondary-text-color)">${d(o(e,"missing"))}</span>`,m=l?this._meta(l,e):'<div class="meta"><span class="dot unknown"></span></div>';return`
        <div class="diag-row">
          <div>
            <div class="diag-name">${d(o(e,c))}</div>
            <div class="diag-sub">${d(l?.entityId||"\u2014")}</div>
          </div>
          <div class="diag-value">
            ${f}
            ${m}
          </div>
        </div>
      `}).join("");return`
      <div class="secondary" style="margin-bottom:8px">
        ${d(o(e,"data_coverage"))}: <b>${r}/${V.length}</b>
        \xB7 ${d(t.label)} \xB7 ${Ze}<br>${d(o(e,"diagnostics_usable"))}: <b>${n}/${V.length}</b>
      </div>
      ${u?`<div class="diag" style="margin-bottom:10px"><div class="diag-name">${d(o(e,"provider_data_status"))}</div>${u}</div>`:""}
      <div class="diag">${p}</div>
    `}_trafficWeather(e){let t=this._traffic;if(t.status!=="ready"||!t.stations.length){let a=t.status==="error"?"traffic_registry_error":t.status==="ready"?"traffic_no_stations":"traffic_loading";return`<div class="empty">${d(o(e,a))}</div>`}let i=e==="sv"?"sv-SE":"en-GB",r=a=>a===null||!Number.isFinite(a)?"\u2013":new Date(a).toLocaleString(i,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"});return t.stations.map(a=>{let u=be(a,this._hass),p=[...ye,...Object.keys(a.fields).filter(g=>g.startsWith("extra:")).map(g=>[g,null,"mdi:gauge"])],c=g=>{let N=a.fields[g],z=O(this._hass,N),M=z?.attributes?.unit_of_measurement||"",F=z&&String(z.state).trim()!==""?Number(z.state):NaN,P="\u2013";if(z&&g==="precipitation"){let se="traffic_precip_"+z.state,Ie=o(e,se);P=Ie===se?z.state:Ie}else Number.isFinite(F)?P=g==="wind_direction"&&M==="\xB0"?xe(F,M)===null?"\u2013":ne(F,e)+" "+Math.round(F)+"\xB0":k(F,["humidity","visible_distance"].includes(g)?0:g==="precipitation_amount"?2:1)+(M?" "+M:""):z&&g.startsWith("extra:")&&(P=z.state);return{id:N,n:F,unit:M,display:P}},l=g=>{let N=xe(g.n,g.unit);return N===null?"":`<span class="traffic-compass" title="${d(o(e,"traffic_wind_from"))}"><ha-icon icon="mdi:arrow-up" style="transform:rotate(${N}deg)"></ha-icon></span>`},f=([g,N,z])=>{let M=c(g),F=["road_temp","air_temp","dew_point"].includes(g)?Ke(M.n,M.unit,g==="road_temp"):null,P=N?o(e,N):this._hass.states[M.id]?.attributes?.friendly_name||M.id,se=F?.warning?`<div class="traffic-warning" style="color:var(--warning-color,#e5a000)"><ha-icon icon="mdi:alert-outline"></ha-icon>${d(o(e,"traffic_near_freezing"))}</div>`:"";return`<div class="tile traffic-tile" style="${F?"background:"+this._tint(F.tint):""}" data-more-info="${d(M.id)}"><div class="tile-head"><ha-icon icon="${z}" style="${F?"color:"+F.color:""}"></ha-icon>${d(P)}</div><div class="tile-value">${g==="wind_direction"?l(M):""}${d(M.display)}</div>${se}</div>`},m=new Set(["precipitation","precipitation_amount","wind_speed","wind_direction"]),h=p.filter(([g])=>a.fields[g]&&!m.has(g)),_=h.filter(([g])=>["road_temp","air_temp","dew_point"].includes(g)).map(f),v=h.filter(([g])=>!["road_temp","air_temp","dew_point"].includes(g)).map(f),w=c("precipitation"),$=c("precipitation_amount"),S=c("wind_speed"),y=c("wind_direction"),E=(g,N,z,M,F="")=>{if(!g.id&&!N.id)return"";let P=g.id?g:N;return`<div class="tile traffic-tile traffic-combined"><div class="tile-head" data-more-info="${d(P.id)}"><ha-icon icon="${M}"></ha-icon>${d(o(e,z))}</div><div class="tile-value" data-more-info="${d(P.id)}">${g.id?"":F}${d(P.display)}</div>${g.id&&N.id?`<div class="traffic-subvalue" data-more-info="${d(N.id)}">${F}${d(N.display)}</div>`:""}</div>`},A=[..._,E($,w,"precipitation","mdi:weather-rainy"),E(S,y,"wind_speed","mdi:weather-windy",l(y)),...v].join(""),x=this._config.show_freshness!==!1?`<span class="dot ${u.status}"></span>`:"",b=u.basis==="measurement"?"traffic_measured":u.basis==="modified"?"traffic_modified":"traffic_ha_updated",T=u.basis==="measurement"?u.measured:u.basis==="modified"?u.modified:u.updated,q=u.basis==="measurement"?a.fields.measure_time:u.basis==="modified"?a.fields.modified_time:null,W=r(T),j=Ge(a,t.cameras,this._config.traffic_cameras),Y=!!(j&&this._trafficOpen.has(a.id)),nt=j?`<button class="traffic-camera-toggle" data-traffic-camera="${d(a.id)}" aria-expanded="${Y}" aria-label="${d(o(e,Y?"traffic_camera_hide":"traffic_camera_show"))}" title="${d(o(e,Y?"traffic_camera_hide":"traffic_camera_show"))}"><ha-icon icon="${Y?"mdi:camera-off-outline":"mdi:camera-outline"}"></ha-icon></button>`:"",ze="";if(Y){let g=Je(j,this._hass),N=O(this._hass,j.entityId),z=Date.parse(O(this._hass,j.fields.photo_time)?.state),M=O(this._hass,j.fields.direction),F=N?.attributes?.location||N?.attributes?.description||"";ze=`<div class="traffic-camera-panel"><div class="traffic-station-name">${d(j.name)}</div>${g?`<img data-traffic-image="${d(a.id)}" data-more-info="${d(j.entityId)}" data-src="${d(g)}" alt="${d(j.name)}"><div class="traffic-camera-error" hidden>${d(o(e,"traffic_camera_unavailable"))}</div>`:`<div class="traffic-camera-error">${d(o(e,"traffic_camera_unavailable"))}</div>`}<div class="traffic-meta">${d(o(e,"traffic_photo_time"))}: ${d(r(z))}${M?" \xB7 "+d(o(e,"traffic_camera_direction"))+": "+d(M.state)+"\xB0":""}</div>${F?`<div class="traffic-camera-description">${d(F)}</div>`:""}</div>`}let at=u.basis==="measurement"&&a.fields.modified_time?`<div class="traffic-meta" data-more-info="${d(a.fields.modified_time)}">${d(o(e,"traffic_modified"))}: ${d(r(u.modified))}</div>`:"";return`<div class="traffic-station"><div class="traffic-station-name"><span>${d(a.name)}</span><div class="traffic-station-tools"><span class="traffic-meta" title="${d(o(e,b))}" ${q?`data-more-info="${d(q)}"`:""}>${x}${d(W)}</span>${nt}</div></div><div class="traffic-grid">${A}</div>${at}${ze}</div>`}).join("")+'<div class="traffic-attribution">Data provided by Trafikverket</div>'}_headerSummary(e,t,i){let r=c=>o(t,c),n=(c,l="",f=null)=>({text:c,color:l,status:f}),a=c=>c?[n(c)]:[],u=(c,l)=>Number.isFinite(l?.value)?n(this._formatReading(c,l,t),"",l.freshness?.status):null,p=(c,l=!1)=>{let m=(l?(c?.forecast||[]).slice(0,7):c?.forecast||[]).flatMap(_=>l?[_.temperature,_.templow]:[_.temperature]),h=ve(m,"\xB0C");return h?[n(h,"",c?.freshness?.status)]:[]};switch(e){case"temperature":case"precipitation":return p(this._hourlySeries());case"forecast":return p(this._forecast.get("daily"),!0);case"wind":{let c=this._resolver.resolve("wind_speed"),l=this._resolver.resolve("wind_bearing"),f=[];return Number.isFinite(l?.value)&&f.push(n(ne(l.value,t),"",l.freshness?.status)),Number.isFinite(c?.value)&&f.push(u("wind_speed",c)),f}case"pressure":{let c=this._resolver.resolve("pressure"),l=u("pressure",c);if(!l)return[];let f=(this._hourlySeries()?.forecast||[]).map(m=>m.pressure).filter(Number.isFinite);if(f.length>1){let m=f.at(-1)-f[0];l.text+=m>=1?" \u2197":m<=-1?" \u2198":" \u2192"}return[l]}case"sky":{let c=Se(this._hass,this._config),l=[];return Number.isFinite(c.uv?.value)&&l.push(n("UV "+k(c.uv.value,1),et(c.uv.value).color,c.uv.freshness?.status)),Number.isFinite(c.aurora?.value)&&l.push(n(r("aurora")+" "+Math.round(c.aurora.value)+" %",tt(c.aurora.value).color,c.aurora.freshness?.status)),!l.length&&["above_horizon","below_horizon"].includes(c.sun?.state)&&l.push(n(r("sun")+" \xB7 "+r(c.sun.state==="above_horizon"?"sun_up":"sun_down"))),l}case"risks":{let{frost:c,fire:l,thunder:f}=i||this._riskData(),m=["risk_none","risk_low","risk_elevated","risk_high","risk_very_high"],h=c.available&&Number.isInteger(c.level)&&m[c.level],_=[];if(h&&c.level>0&&_.push(n(r("frost_ice")+" \xB7 "+r(m[c.level]),ae(c.level).color,c.freshness?.status)),f.available&&f.active){let v=f.value>=70?["risk_high","#e53935"]:f.value>=40?["risk_elevated","#fb8c00"]:["risk_low","#f9a825"];_.push(n(r("thunder")+" \xB7 "+r(v[0]),v[1],f.freshness?.status))}if(l.available&&Number.isFinite(l.index)&&l.index>=5){let v=this._fireInfo(l.index,t);_.push(n(r("fire_risk")+" \xB7 "+v.level,v.color,l.freshness?.status))}return _.length?_:h&&f.available&&l.available&&Number.isFinite(l.index)?[n(r("header_low_risk"),"#43a047",["stale","unknown","aging","fresh"].find(v=>[c,f,l].some(w=>(w.freshness?.status||"unknown")===v)))]:h?[n(r("frost_ice")+" \xB7 "+r(m[c.level]),ae(c.level).color,c.freshness?.status)]:a(r("missing"))}case"alerts":{let c=de(this._hass,this._config);if(!c.available)return[];let l=["RED","R\xD6D"].includes(c.severity)?"#e53935":c.severity==="ORANGE"?"#fb8c00":"#f9a825";return c.warnings>0?[n(c.warnings+" "+r("warnings"),l,c.freshness?.status)]:c.messagesCount>0?[n(c.messagesCount+" "+r("messages"),"",c.freshness?.status)]:[n(r("no_active_alerts"),"#43a047",c.freshness?.status)]}case"air_quality":{let c=Me(this._hass,this._config),[l,f]=this._aqiInfo(c.aqi,t);return Number.isFinite(c.aqi)?[n("AQI "+Math.round(c.aqi)+" \xB7 "+l,f,c.freshness?.status)]:[]}case"comparison":{let c=this._backend?this._backend.comparison():Fe(this._hass,this._config),l=[];return Number.isFinite(c.consensus.temperature?.value)&&l.push(n(k(c.consensus.temperature.value,1)+" \xB0C","",c.consensus.temperature.freshness?.status)),Number.isFinite(c.consensus.wind?.value)&&l.push(n(k(c.consensus.wind.value,1)+" m/s","",c.consensus.wind.freshness?.status)),l.length?l:a(c.providers.length?c.providers.length+" "+r("header_sources"):"")}case"diagnostics":{let l=V.map(f=>this._resolver.resolve(f)).filter(f=>f&&["fresh","aging"].includes(f.freshness?.status)).length;return[n(l+"/"+V.length+" "+r("header_usable"),l===V.length?"#43a047":"#f9a825")]}case"traffic_weather":{if(this._traffic.status!=="ready")return a(r(this._traffic.status==="error"?"traffic_registry_error":"traffic_loading"));let c=this._traffic.stations;if(!c.length)return a(r("traffic_no_stations"));let l=c.map(_=>{let v=O(this._hass,_.fields.road_temp);return v&&String(v.state).trim()?ke(Number(v.state),v.attributes?.unit_of_measurement):null}),f=ve(l,"\xB0C",1),m=c.map(_=>be(_,this._hass).status),h=["stale","unknown","aging","fresh"].find(_=>m.includes(_));return[n(c.length+" "+r("header_stations")),...f?[n(f,l.some(_=>Number.isFinite(_)&&_>=0&&_<=.5)?"#f9a825":"",h)]:[]]}default:return[]}}_cardHeader(e,t,i){let r=o(t,"view_"+e),n=this._headerSummary(e,t,i),a=(n.length?n:[{text:o(t,"missing")}]).map(({text:u,color:p,status:c})=>{let l=this._config.show_freshness!==!1&&["fresh","aging","stale","unknown"].includes(c)?`<span class="dot ${c}" title="${d(o(t,c))}"></span>`:"";return`<span class="card-toggle-value"${p?` style="color:${p}"`:""}>${l}<span>${d(u)}</span></span>`}).join("");return`<button type="button" class="card-toggle" data-card-toggle aria-expanded="${this._expanded}" aria-controls="card-details">
      <ha-icon class="card-toggle-icon" icon="${he[e]}" aria-hidden="true"></ha-icon>
      <span class="card-toggle-label">${d(r)}</span>
      <span class="card-toggle-values">${a}</span>
      <ha-icon class="card-chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
    </button>`}_render(){let e=this._config?.view==="traffic_weather";if(!this._hass||!e&&(!Q(this._config)&&!this._config?.weather_entity||!this._resolver))return;let t=K(this._hass),i=this._config.view||"overview",r="",n=B(i),a=i==="risks"?this._riskData():null;(!n||this._expanded)&&(i==="traffic_weather"?r=this._trafficWeather(t):i==="temperature"?r=this._temperatureForecast(t):i==="precipitation"?r=this._precipitationForecast(t):i==="forecast"?r=this._dailyForecast(t):i==="wind"?r=this._wind(t):i==="pressure"?r=this._pressure(t):i==="sky"?r=this._sky(t):i==="risks"?r=this._risks(t,a):i==="alerts"?r=this._alerts(t):i==="air_quality"?r=this._airQuality(t):i==="comparison"?r=this._comparison(t):i==="diagnostics"?r=this._diagnostics(t):r=this._overview(t)),n&&(r=this._cardHeader(i,t,a)+`<div class="card-details" id="card-details" ${this._expanded?"":"hidden"}>${r}</div>`),this.style.removeProperty("display");let u="";if(i==="overview"&&this._config.dynamic_backgrounds!==!1){let l=this._resolver.resolve("temperature"),f=it(l?.value);u=`background:${Ye(f.tint,"var(--ha-card-background,var(--card-background-color))")}`}let p=new Map([...this.shadowRoot.querySelectorAll("img[data-traffic-image]")].map(l=>[l.dataset.trafficImage,l])),c=this.shadowRoot.activeElement?.hasAttribute("data-card-toggle");this.shadowRoot.innerHTML=`<style>${jt}</style><ha-card class="${n?"expandable":""}" style="${u}">${r}</ha-card>`,c&&this.shadowRoot.querySelector("[data-card-toggle]")?.focus({preventScroll:!0});for(let l of this.shadowRoot.querySelectorAll("img[data-traffic-image]")){let f=p.get(l.dataset.trafficImage),m=l.nextElementSibling,h=_=>{l.hidden=_,m&&(m.hidden=!_)};f&&f.getAttribute("src")===l.dataset.src?(l.replaceWith(f),f.onload=()=>{f.hidden=!1,m&&(m.hidden=!0)},f.onerror=()=>{f.hidden=!0,m&&(m.hidden=!1)},f.complete&&f.naturalWidth===0&&(f.hidden=!0,m&&(m.hidden=!1))):(l.onload=()=>h(!1),l.onerror=()=>h(!0),l.src=l.dataset.src)}}};var Bt=["temperature","apparent_temperature","humidity","cloud_coverage","wind_speed","wind_gust","pressure","visibility","dew_point","precipitation"],Kt=[["sun_entity","editor_sun"],["moon_entity","editor_moon"],["uv_entity","editor_uv"],["aurora_entity","editor_aurora"],["frost_risk_entity","editor_frost"],["road_temperature_entity","editor_road_temperature"],["fire_risk_entity","editor_fire"],["thunder_risk_entity","editor_thunder"],["alerts_status_entity","editor_alerts_status"],["alerts_entity","editor_alerts"],["aqi_entity","editor_aqi"],["dominant_pollutant_entity","editor_dominant"],["ozone_entity","editor_ozone"],["no2_entity","editor_no2"],["pm25_entity","editor_pm25"],["pm10_entity","editor_pm10"]],rt=`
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
`,pe=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._config={},this._rendered=!1,this._regionalSignature="",this._traffic=new X(()=>{if(this._config?.view==="traffic_weather"){let e=JSON.stringify([this._traffic.stations,this._traffic.cameras,this._traffic.status]);e!==this._regionalSignature&&(this._regionalSignature=e,this._render())}else this._syncRegionalOptions()}),this.shadowRoot.addEventListener("change",e=>this._onChange(e)),this.shadowRoot.addEventListener("value-changed",e=>this._onValueChanged(e))}set hass(e){this._hass=e,this._traffic.refresh(e),this._rendered?(this._syncPickers(),this._syncRegionalOptions()):this._render()}get hass(){return this._hass}setConfig(e){this._config={view:"overview",show_sources:!0,show_freshness:!0,use_fallbacks:!0,dynamic_backgrounds:!0,overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"],...e||{}},this._traffic.refresh(this._hass),this._render()}connectedCallback(){this._traffic.refresh(this._hass)}disconnectedCallback(){this._traffic.disconnect(),this._regionalSignature=""}_regionalOptions(){return Ve(this._hass,this._traffic.modules,this._config?.view)}_regionalOptionMarkup(e){return this._regionalOptions().filter(t=>t.visible).map(t=>`<option data-regional-view="${t.id}" value="${t.view}" ${this._config.view===t.view?"selected":""}>${o(e,t.labelKey)}</option>`).join("")}_syncRegionalOptions(){let e=this.shadowRoot.querySelector('select[data-field="view"]');if(!e)return;let t=K(this._hass),i=this._regionalOptions(),r=i.filter(p=>p.visible),n=r.map(p=>p.view),a=[...e.querySelectorAll("option[data-regional-view]")];if(a.map(p=>p.value).join("|")!==n.join("|")){let p=this._config.view;a.forEach(l=>l.remove());let c=[...e.options].find(l=>l.value==="diagnostics");for(let l of r){let f=e.ownerDocument.createElement("option");f.dataset.regionalView=l.id,f.value=l.view,f.textContent=o(t,l.labelKey),e.insertBefore(f,c||null)}e.value=p}let u=this.shadowRoot.querySelector("[data-regional-hint]");if(u){let p=this._traffic.status==="ready"?i.filter(c=>c.local&&!c.available&&!c.visible):[];u.textContent=p.map(c=>o(t,c.setupHintKey)).join(" "),u.hidden=!p.length}}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...e}},bubbles:!0,composed:!0}))}_setField(e,t){let i={...this._config};t===""||t==null?delete i[e]:i[e]=t,this._emit(i)}_setOverviewMetric(e,t){let i=JSON.parse(JSON.stringify(this._config||{})),r=["humidity","cloud_coverage","dew_point","precipitation"],n=Array.isArray(i.overview_metrics)?[...i.overview_metrics]:[...r];n[e]=t,i.overview_metrics=n.slice(0,4),this._emit(i)}_setParam(e,t,i){var n;let r=JSON.parse(JSON.stringify(this._config||{}));r.parameters||(r.parameters={}),(n=r.parameters)[e]||(n[e]={}),t==="primary"?i?r.parameters[e].primary=i:delete r.parameters[e].primary:t==="fallback1"&&(r.parameters[e].fallbacks=i?[i]:[],i||delete r.parameters[e].fallbacks),!r.parameters[e].primary&&!(r.parameters[e].fallbacks||[]).length&&delete r.parameters[e],Object.keys(r.parameters).length||delete r.parameters,this._emit(r)}_onChange(e){let t=e.target,i=t?.dataset?.field;if(!(!i&&!t?.dataset?.trafficStation)){if(t?.dataset?.trafficStation){let r=t.dataset.trafficStation,n={...this._config.traffic_cameras||{}};t.value===""?delete n[r]:n[r]=t.value;let a={...this._config,traffic_cameras:n};Object.keys(n).length||delete a.traffic_cameras,this._emit(a);return}if(t?.dataset?.overviewIndex!=null){this._setOverviewMetric(Number(t.dataset.overviewIndex),t.value);return}if(!(t?.dataset?.param||t?.tagName?.toLowerCase()==="ha-entity-picker")){if(["show_sources","show_freshness","use_fallbacks","dynamic_backgrounds","start_expanded","remember_expanded"].includes(i)){this._setField(i,!!t.checked);return}this._setField(i,t.value),(i==="data_mode"||i==="view")&&this._render()}}}_onValueChanged(e){let t=e.target,i=t?.dataset?.field,r=t?.dataset?.param,n=e.detail?.value||"";r&&i?this._setParam(r,i,n):i&&this._setField(i,n)}_picker(e,t,i=null){return`
      <ha-entity-picker
        data-field="${e}"
        ${i?`data-param="${i}"`:""}
        value="${t||""}"
      ></ha-entity-picker>
    `}_syncPickers(){this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this._hass;let t=e.dataset.field;t==="weather_entity"||t.startsWith("fallback_weather")?e.includeDomains=["weather"]:t.startsWith("backend_")&&(e.includeDomains=["sensor"])})}_expansionOptions(e,t){return B(e.view)?`
      <label class="toggle"><span>${o(t,"editor_start_expanded")}</span><input data-field="start_expanded" type="checkbox" ${e.start_expanded===!0?"checked":""}></label>
      <label class="toggle"><span>${o(t,"editor_remember_expanded")}</span><input data-field="remember_expanded" type="checkbox" ${e.remember_expanded===!0?"checked":""}></label>
      <div class="hint">${o(t,"editor_expansion_hint")}</div>
    `:""}_render(){let e=K(this._hass),t=this._config||{},i=t.view==="traffic_weather",r=Q(t),n=["humidity","cloud_coverage","dew_point","precipitation","wind_speed","wind_gust","visibility","pressure"],u=(Array.isArray(t.overview_metrics)?t.overview_metrics:["humidity","cloud_coverage","dew_point","precipitation"]).slice(0,4).map((l,f)=>`
        <div class="row">
          <label>${o(e,"editor_overview_metric")} ${f+1}</label>
          <select
            data-field="overview_metric_${f}"
            data-overview-index="${f}"
          >
            ${n.map(m=>`
              <option
                value="${m}"
                ${l===m?"selected":""}
              >
                ${o(e,m)}
              </option>
            `).join("")}
          </select>
        </div>
      `).join(""),p=Kt.filter(([l])=>!r||!["frost_risk_entity","road_temperature_entity"].includes(l)).map(([l,f])=>{let m=t[l],h=$e[l],_=m||(h&&this._hass?.states?.[h]?h:"");return`
        <div class="param">
          <div class="param-title">${o(e,f)}</div>
          ${this._picker(l,_)}
        </div>
      `}).join(""),c=Bt.map(l=>{let f=t.parameters?.[l]||{};return`
        <div class="param">
          <div class="param-title">${o(e,l)}</div>
          <div class="cols">
            <div class="row">
              <label>${o(e,"editor_primary")}</label>
              ${this._picker("primary",f.primary,l)}
            </div>
            <div class="row">
              <label>${o(e,"editor_fallback1")}</label>
              ${this._picker("fallback1",f.fallbacks?.[0],l)}
            </div>
          </div>
        </div>
      `}).join("");if(i){this._traffic.refresh(this._hass);let l=m=>String(m??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),f=this._traffic.stations.map(m=>{let h=t.traffic_cameras?.[m.id]||"",_=this._traffic.cameras.map(w=>`<option value="${l(w.entityId)}" ${h===w.entityId?"selected":""}>${l(w.name)}</option>`).join(""),v=h&&h!=="none"&&!this._traffic.cameras.some(w=>w.entityId===h)?`<option value="${l(h)}" selected>${l(h)}</option>`:"";return`<div class="row"><label>${l(m.name)}</label><select data-traffic-station="${l(m.id)}"><option value="">${o(e,"traffic_camera_auto")}</option><option value="none" ${h==="none"?"selected":""}>${o(e,"traffic_camera_none")}</option>${_}${v}</select></div>`}).join("");this.shadowRoot.innerHTML=`<style>${rt}</style><div class="wrap">        <div class="row">
          <label>${o(e,"editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${t.view==="overview"?"selected":""}>
              ${o(e,"view_overview")}
            </option>
            <option value="temperature" ${t.view==="temperature"?"selected":""}>
              ${o(e,"view_temperature")}
            </option>
            <option value="precipitation" ${t.view==="precipitation"?"selected":""}>
              ${o(e,"view_precipitation")}
            </option>
            <option value="forecast" ${t.view==="forecast"?"selected":""}>
              ${o(e,"view_forecast")}
            </option>
            <option value="wind" ${t.view==="wind"?"selected":""}>
              ${o(e,"view_wind")}
            </option>
            <option value="pressure" ${t.view==="pressure"?"selected":""}>
              ${o(e,"view_pressure")}
            </option>
            <option value="sky" ${t.view==="sky"?"selected":""}>
              ${o(e,"view_sky")}
            </option>
            <option value="risks" ${t.view==="risks"?"selected":""}>
              ${o(e,"view_risks")}
            </option>
            <option value="alerts" ${t.view==="alerts"?"selected":""}>
              ${o(e,"view_alerts")}
            </option>
            <option value="air_quality" ${t.view==="air_quality"?"selected":""}>
              ${o(e,"view_air_quality")}
            </option>
            <option value="comparison" ${t.view==="comparison"?"selected":""}>
              ${o(e,"view_comparison")}
            </option>
            ${this._regionalOptionMarkup(e)}
            <option value="diagnostics" ${t.view==="diagnostics"?"selected":""}>
              ${o(e,"view_diagnostics")}
            </option>
          </select>
        </div>
      ${this._expansionOptions(t,e)}<div class="hint">${o(e,"traffic_editor_hint")}</div><div class="toggle"><span>${o(e,"editor_freshness")}</span><input data-field="show_freshness" type="checkbox" ${t.show_freshness!==!1?"checked":""}></div><div class="toggle"><span>${o(e,"editor_dynamic_backgrounds")}</span><input data-field="dynamic_backgrounds" type="checkbox" ${t.dynamic_backgrounds!==!1?"checked":""}></div><details><summary>${o(e,"traffic_camera_settings")}</summary>${f}</details></div>`,this._rendered=!0,this._syncRegionalOptions();return}this.shadowRoot.innerHTML=`
      <style>${rt}</style>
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
          ${["snapshot","hourly","daily","frost"].map(l=>`<div class="row"><label>${l}</label>${this._picker("backend_"+l+"_entity",t["backend_"+l+"_entity"])}</div>`).join("")}
          </details>
        `:`<div class="row">
          <label>${o(e,"editor_weather")}</label>
          ${this._picker("weather_entity",t.weather_entity)}
        </div>`}

        <details>
          <summary>${o(e,"editor_overview")}</summary>
          <div class="hint">${o(e,"editor_overview_hint")}</div>
          <div class="cols">
            ${u}
          </div>
          <div class="row" style="margin-top:10px">
            <label>${o(e,"editor_summary_entity")}</label>
            ${this._picker("summary_entity",t.summary_entity)}
          </div>
        </details>

        <div class="row">
          <label>${o(e,"editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${t.view==="overview"?"selected":""}>
              ${o(e,"view_overview")}
            </option>
            <option value="temperature" ${t.view==="temperature"?"selected":""}>
              ${o(e,"view_temperature")}
            </option>
            <option value="precipitation" ${t.view==="precipitation"?"selected":""}>
              ${o(e,"view_precipitation")}
            </option>
            <option value="forecast" ${t.view==="forecast"?"selected":""}>
              ${o(e,"view_forecast")}
            </option>
            <option value="wind" ${t.view==="wind"?"selected":""}>
              ${o(e,"view_wind")}
            </option>
            <option value="pressure" ${t.view==="pressure"?"selected":""}>
              ${o(e,"view_pressure")}
            </option>
            <option value="sky" ${t.view==="sky"?"selected":""}>
              ${o(e,"view_sky")}
            </option>
            <option value="risks" ${t.view==="risks"?"selected":""}>
              ${o(e,"view_risks")}
            </option>
            <option value="alerts" ${t.view==="alerts"?"selected":""}>
              ${o(e,"view_alerts")}
            </option>
            <option value="air_quality" ${t.view==="air_quality"?"selected":""}>
              ${o(e,"view_air_quality")}
            </option>
            <option value="comparison" ${t.view==="comparison"?"selected":""}>
              ${o(e,"view_comparison")}
            </option>
            ${this._regionalOptionMarkup(e)}
            <option value="diagnostics" ${t.view==="diagnostics"?"selected":""}>
              ${o(e,"view_diagnostics")}
            </option>
          </select>
        </div>

        ${this._expansionOptions(t,e)}
        <div class="hint" data-regional-hint hidden></div>

        <div class="toggle">
          <span>${o(e,"editor_sources")}</span>
          <input
            data-field="show_sources"
            type="checkbox"
            ${t.show_sources!==!1?"checked":""}
          >
        </div>

        <div class="toggle">
          <span>${o(e,"editor_freshness")}</span>
          <input
            data-field="show_freshness"
            type="checkbox"
            ${t.show_freshness!==!1?"checked":""}
          >
        </div>

        ${r?"":`        <div class="toggle">
          <span>${o(e,"editor_fallbacks")}</span>
          <input
            data-field="use_fallbacks"
            type="checkbox"
            ${t.use_fallbacks!==!1?"checked":""}
          >
        </div>`}

        <div class="toggle">
          <span>${o(e,"editor_dynamic_backgrounds")}</span>
          <input
            data-field="dynamic_backgrounds"
            type="checkbox"
            ${t.dynamic_backgrounds!==!1?"checked":""}
          >
        </div>

        ${r?"":`        <div class="cols">
          <div class="row">
            <label>${o(e,"editor_fallback1")} \xB7 weather</label>
            ${this._picker("fallback_weather_1",t.fallback_weather_1)}
          </div>

          <div class="row">
            <label>${o(e,"editor_fallback2")} \xB7 weather</label>
            ${this._picker("fallback_weather_2",t.fallback_weather_2)}
          </div>
        </div>

        <details>
          <summary>${o(e,"editor_advanced")}</summary>
          <div class="hint">${o(e,"editor_hint")}</div>
          ${c}
        </details>`}

        <details>
          <summary>${o(e,"editor_extra_sources")}</summary>
          <div class="hint">${o(e,"editor_extra_hint")}</div>
          ${p}
        </details>
      </div>
    `,this._rendered=!0,this._syncPickers(),this._syncRegionalOptions()}};var fe="weather-central-card",st="weather-central-card-editor",Gt="2026.12.0b7";customElements.get(st)||customElements.define(st,pe);customElements.get(fe)||customElements.define(fe,ue);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===fe)||window.customCards.push({type:fe,name:"Weather Central Card",description:"Provider-aware weather card with source provenance, fallback chains and freshness indicators.",preview:!0});console.info("%c WEATHER-CENTRAL-CARD %c "+Gt+" ","color:white;background:#1976d2;font-weight:700","color:#1976d2;background:#fff");})();
