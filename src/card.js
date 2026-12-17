import { VIEW_ICONS, collapsible, expansionKey, initialExpanded, rememberExpanded, formatRange } from "./expansion.js";
import { frostVisual, frostPrecipitationMetric } from "./risk_visual.js";
import { PARAM_META, PARAMS, formatValue, windDirection } from "./core.js";
import { languageFor, tr } from "./i18n.js";
import { WeatherValueResolver } from "./resolver.js";
import { ForecastSeriesManager } from "./forecast.js";
import { BackendReader, backendMode, backendEntity } from "./backend.js";
import { TrafficReader, FIELDS as TRAFFIC_FIELDS, readState as trafficState, readTimes, windBearing, temperatureC, trafficTemperatureVisual, matchCamera, cameraPicture } from "./traffic.js";
import {
  getSkyData,
  getRiskData,
  getAlertsData,
  getAirQualityData,
  getComparisonData,
} from "./extras.js";

const VERSION = "2026.12.0b7";

const ICONS = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

const CSS = `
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
`;

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function freshnessClass(reading) {
  return reading?.freshness?.status || "unknown";
}

function iconForCondition(condition) {
  return ICONS[condition] || "mdi:weather-partly-cloudy";
}

function tintBackground(tint, base = "var(--secondary-background-color)") {
  return `linear-gradient(${tint}, ${tint}), ${base}`;
}

function uvVisual(value) {
  if (!Number.isFinite(value)) {
    return { color: "#78909c", tint: "rgba(120,144,156,0.08)" };
  }
  if (value < 3) return { color: "#43a047", tint: "rgba(67,160,71,0.10)" };
  if (value < 6) return { color: "#f9a825", tint: "rgba(249,168,37,0.11)" };
  if (value < 8) return { color: "#fb8c00", tint: "rgba(251,140,0,0.12)" };
  if (value < 11) return { color: "#e53935", tint: "rgba(229,57,53,0.12)" };
  return { color: "#8e24aa", tint: "rgba(142,36,170,0.13)" };
}

function auroraVisual(value) {
  if (!Number.isFinite(value)) {
    return { color: "#78909c", tint: "rgba(120,144,156,0.08)" };
  }
  if (value < 5) return { color: "#9575cd", tint: "rgba(149,117,205,0.08)" };
  if (value < 20) return { color: "#7e57c2", tint: "rgba(126,87,194,0.10)" };
  if (value < 40) return { color: "#5e35b1", tint: "rgba(94,53,177,0.12)" };
  if (value < 70) return { color: "#00897b", tint: "rgba(0,137,123,0.12)" };
  return { color: "#43a047", tint: "rgba(67,160,71,0.14)" };
}

function fireTint(value, known = true) {
  if (!known || !Number.isFinite(value)) return "rgba(120,144,156,0.03)";
  if (value >= 30) return "rgba(198,40,40,0.060)";
  if (value >= 20) return "rgba(229,57,53,0.055)";
  if (value >= 10) return "rgba(251,140,0,0.050)";
  if (value >= 5) return "rgba(249,168,37,0.045)";
  return "rgba(67,160,71,0.030)";
}

function thunderTint(value, active, known = true) {
  if (!known) return "rgba(120,144,156,0.03)";
  if (!active) return "rgba(67,160,71,0.030)";
  if (!Number.isFinite(value)) return "rgba(251,140,0,0.050)";
  if (value >= 70) return "rgba(229,57,53,0.060)";
  if (value >= 40) return "rgba(251,140,0,0.055)";
  return "rgba(249,168,37,0.045)";
}

function alertTint(data) {
  if (!data?.available) return "rgba(120,144,156,0.03)";
  if (data.warnings > 0) {
    const severity = String(data.severity || "").toUpperCase();
    if (["RED", "RÖD"].includes(severity)) return "rgba(229,57,53,0.055)";
    if (severity === "ORANGE") return "rgba(251,140,0,0.050)";
    return "rgba(255,179,0,0.045)";
  }
  if (data.messagesCount > 0) return "rgba(120,144,156,0.035)";
  return "rgba(67,160,71,0.025)";
}

function aqiTint(value) {
  if (!Number.isFinite(value)) return "rgba(120,144,156,0.03)";
  if (value <= 50) return "rgba(67,160,71,0.045)";
  if (value <= 100) return "rgba(249,168,37,0.045)";
  if (value <= 150) return "rgba(251,140,0,0.050)";
  if (value <= 200) return "rgba(229,57,53,0.055)";
  if (value <= 300) return "rgba(142,36,170,0.055)";
  return "rgba(127,29,29,0.060)";
}

function overviewTemperatureVisual(value) {
  if (!Number.isFinite(value)) return { color: "#039be5", tint: "rgba(3,169,244,0.10)" };
  if (value <= -5) return { color: "#2979ff", tint: "rgba(41,121,255,0.16)" };
  if (value <= 5) return { color: "#039be5", tint: "rgba(3,169,244,0.14)" };
  if (value <= 15) return { color: "#00acc1", tint: "rgba(0,188,212,0.12)" };
  if (value <= 22) return { color: "#f9a825", tint: "rgba(255,193,7,0.12)" };
  if (value <= 28) return { color: "#fb8c00", tint: "rgba(255,152,0,0.13)" };
  return { color: "#e53935", tint: "rgba(244,67,54,0.14)" };
}

function overviewMetricVisual(param, value) {
  const unknown = { color: "#78909c", tint: "rgba(120,144,156,0.07)", icon: PARAM_META[param]?.icon };

  if (!Number.isFinite(value)) return unknown;

  if (param === "humidity") {
    if (value >= 90) return { color: "#0277bd", tint: "rgba(2,119,189,0.15)", icon: "mdi:water-percent" };
    if (value >= 75) return { color: "#039be5", tint: "rgba(3,155,229,0.12)", icon: "mdi:water-percent" };
    if (value >= 50) return { color: "#00acc1", tint: "rgba(0,172,193,0.09)", icon: "mdi:water-percent" };
    return { color: "#f9a825", tint: "rgba(249,168,37,0.09)", icon: "mdi:water-percent" };
  }

  if (param === "cloud_coverage") {
    if (value >= 80) return { color: "#78909c", tint: "rgba(120,144,156,0.14)", icon: "mdi:weather-cloudy" };
    if (value >= 50) return { color: "#90a4ae", tint: "rgba(144,164,174,0.11)", icon: "mdi:weather-partly-cloudy" };
    if (value >= 20) return { color: "#42a5f5", tint: "rgba(66,165,245,0.08)", icon: "mdi:weather-partly-cloudy" };
    return { color: "#f9a825", tint: "rgba(249,168,37,0.09)", icon: "mdi:weather-sunny" };
  }

  if (param === "dew_point") {
    if (value >= 18) return { color: "#fb8c00", tint: "rgba(251,140,0,0.11)", icon: "mdi:water-thermometer-outline" };
    if (value >= 12) return { color: "#00acc1", tint: "rgba(0,172,193,0.11)", icon: "mdi:water-thermometer-outline" };
    if (value >= 5) return { color: "#00b8d4", tint: "rgba(0,184,212,0.10)", icon: "mdi:water-thermometer-outline" };
    return { color: "#039be5", tint: "rgba(3,155,229,0.09)", icon: "mdi:water-thermometer-outline" };
  }

  if (param === "precipitation") {
    if (value >= 7) return { color: "#1565c0", tint: "rgba(21,101,192,0.18)", icon: "mdi:weather-pouring" };
    if (value >= 3) return { color: "#1976d2", tint: "rgba(25,118,210,0.15)", icon: "mdi:weather-pouring" };
    if (value >= 1) return { color: "#0288d1", tint: "rgba(2,136,209,0.13)", icon: "mdi:weather-rainy" };
    if (value > 0) return { color: "#039be5", tint: "rgba(3,155,229,0.10)", icon: "mdi:weather-rainy" };
    return { color: "#90a4ae", tint: "rgba(144,164,174,0.06)", icon: "mdi:weather-partly-cloudy" };
  }

  return {
    color: "var(--primary-color)",
    tint: "rgba(120,144,156,0.06)",
    icon: PARAM_META[param]?.icon,
  };
}

function deriveDewPoint(tempC, humidity) {
  if (!Number.isFinite(tempC) || !Number.isFinite(humidity) || humidity <= 0 || humidity > 100) {
    return null;
  }
  const a = 17.62;
  const b = 243.12;
  const gamma = Math.log(humidity / 100) + (a * tempC) / (b + tempC);
  const dew = (b * gamma) / (a - gamma);
  return Number.isFinite(dew) ? dew : null;
}


export class WeatherCentralCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._resolver = null;
    this._forecast = new ForecastSeriesManager(() => this._scheduleRender());
    this._backend = null;
    this._traffic = new TrafficReader(() => this._scheduleRender());
    this._trafficOpen = new Set();
    this._scheduled = false;
    this._expanded = false;
    this._expansionKey = null;

    this.shadowRoot.addEventListener("click", (event) => {
      if (event.target.closest?.("[data-card-toggle]")) {
        this._expanded = !this._expanded;
        rememberExpanded(this._config, this._expansionKey, this._expanded, this._expansionStorage());
        this._scheduleRender();
        return;
      }
      const cameraToggle=event.target.closest?.("[data-traffic-camera]");
      if(cameraToggle){
        const id=cameraToggle.dataset.trafficCamera;
        if(this._trafficOpen.has(id)) this._trafficOpen.delete(id); else this._trafficOpen.add(id);
        this._scheduleRender();
        return;
      }
      const alertTarget =
        event.target.closest?.("[data-alert-popup]");

      if (alertTarget) {
        event.preventDefault();
        event.stopPropagation();
        this._openAlertsPopup();
        return;
      }

      const target = event.target.closest?.("[data-more-info]");
      const entityId = target?.dataset?.moreInfo;
      if (!entityId) return;

      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId },
          bubbles: true,
          composed: true,
        })
      );
    });

    this.shadowRoot.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;

      const alertTarget =
        event.target.closest?.("[data-alert-popup]");

      if (!alertTarget) return;

      event.preventDefault();
      this._openAlertsPopup();
    });
  }

  static async getConfigElement() {
    return document.createElement("weather-central-card-editor");
  }

  static getStubConfig(hass) {
    const weatherEntity =
      Object.keys(hass?.states || {}).find(
        (id) => id === "weather.smhi_local"
      ) ||
      Object.keys(hass?.states || {}).find(
        (id) => id.startsWith("weather.")
      ) ||
      "";

    const snapshotId = backendEntity(hass, {}, "snapshot");
    const hasBackend = Boolean(hass?.states?.[snapshotId]?.attributes?.source_order);
    return {
      type: "custom:weather-central-card",
      data_mode: hasBackend ? "backend" : "legacy",
      weather_entity: weatherEntity,
      view: "overview",
      show_sources: true,
      show_freshness: true,
      use_fallbacks: true,
    };
  }

  setConfig(config) {
    if (!config || typeof config !== "object") {
      throw new Error("Invalid card configuration");
    }

    if (config.view !== "traffic_weather" && !backendMode(config) && !config.weather_entity) {
      throw new Error("weather_entity is required");
    }

    this._config = {
      view: "overview",
      show_sources: true,
      show_freshness: true,
      use_fallbacks: true,
      dynamic_backgrounds: true,
      overview_metrics: [
        "humidity",
        "cloud_coverage",
        "dew_point",
        "precipitation",
      ],
      recovery_grace_seconds: 120,
      start_expanded: false,
      remember_expanded: false,
      ...config,
    };

    const key = expansionKey(this._config, globalThis.location?.pathname || "");
    if (key !== this._expansionKey) {
      this._expansionKey = key;
      this._expanded = initialExpanded(this._config, key, this._expansionStorage());
    }
    this._syncDataReaders();
    this._updateForecastSubscriptions();
    this._scheduleRender();
  }

  _expansionStorage() {
    // Access to localStorage itself may throw (private or restricted contexts).
    try { return globalThis.localStorage; } catch { return undefined; }
  }

  set hass(hass) {
    this._hass = hass;

    this._syncDataReaders();
    this._updateForecastSubscriptions();
    this._scheduleRender();
  }

  _syncDataReaders() {
    if (this._config.view === "traffic_weather") {
      this._forecast.disconnect();
      this._traffic.refresh(this._hass);
      return;
    }
    if (this._traffic.status !== "idle") this._traffic.disconnect();
    if (backendMode(this._config)) {
      if (!this._backend) {
        this._forecast.disconnect();
        this._backend = new BackendReader(this._hass, this._config);
        this._resolver = this._forecast = this._backend;
      } else {
        this._backend.update(this._hass, this._config);
      }
      return;
    }
    if (this._backend) {
      this._backend = null;
      this._resolver = null;
      this._forecast = new ForecastSeriesManager(() => this._scheduleRender());
    }
    if (!this._resolver) this._resolver = new WeatherValueResolver(this._hass, this._config);
    else this._resolver.update(this._hass, this._config);
    this._forecast.update(this._hass, this._config);
  }

  get hass() {
    return this._hass;
  }

  disconnectedCallback() {
    this._traffic.disconnect();
    this._trafficOpen.clear();
    this._forecast.disconnect();
  }

  _updateForecastSubscriptions() {
    if (this._backend || this._config.view === "traffic_weather") return;
    const view = this._config.view || "overview";
    if (["temperature", "precipitation", "pressure", "risks"].includes(view)) {
      this._forecast.ensure("hourly");
    }
    if (["overview", "forecast"].includes(view)) {
      this._forecast.ensure("daily");
    }
    if (view === "overview") {
      this._forecast.ensure("hourly");
    }
  }

  getCardSize() {
    if (collapsible(this._config.view) && !this._expanded) return 1;
    return this._config.view === "diagnostics" ? 5 : 4;
  }

  getGridOptions() {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 6,
    };
  }

  _scheduleRender() {
    if (this._scheduled) return;
    this._scheduled = true;

    queueMicrotask(() => {
      this._scheduled = false;
      this._render();
    });
  }

  _meta(reading, language, compact = false) {
    if (
      !reading ||
      (!this._config.show_sources && !this._config.show_freshness)
    ) {
      return "";
    }

    const dot = this._config.show_freshness
      ? `<span class="dot ${freshnessClass(reading)}" title="${esc(
          tr(language, reading.freshness.status)
        )}"></span>`
      : "";

    const arrow =
      reading.fallbackLevel > 0
        ? '<span class="fallback">↳</span>'
        : "";

    const baseLabel = this._resolver?.baseProvider()?.label;
    const hideRepeatedSource =
      compact &&
      reading.fallbackLevel === 0 &&
      reading.source === baseLabel;

    const source =
      this._config.show_sources && !hideRepeatedSource
        ? esc(reading.source)
        : "";

    if (!dot && !arrow && !source) return "";

    return `<div class="meta">${dot}${arrow}${source}</div>`;
  }

  _formatReading(param, reading, language) {
    if (!reading) return "–";
    const meta = PARAM_META[param];

    if (param === "wind_bearing") {
      return `${windDirection(reading.value, language)} ${Math.round(
        reading.value
      )}°`;
    }

    let unit = meta?.unit || "";

    if (
      param === "precipitation" &&
      /\/h|per.?hour/i.test(
        String(reading.sourceUnit || "")
      )
    ) {
      unit = "mm/h";
    }

    return `${formatValue(
      reading.value,
      meta?.decimals ?? 1
    )} ${unit}`.trim();
  }

  _derivedDewPoint(temperature, humidity) {
    const value = deriveDewPoint(
      temperature?.value,
      humidity?.value
    );

    if (!Number.isFinite(value)) return null;

    const statuses = [
      temperature?.freshness?.status,
      humidity?.freshness?.status,
    ];
    const rank = {
      unknown: 3,
      stale: 2,
      aging: 1,
      fresh: 0,
    };
    const status = statuses
      .filter(Boolean)
      .sort(
        (a, b) =>
          (rank[b] ?? 3) - (rank[a] ?? 3)
      )[0] || "unknown";

    return {
      param: "dew_point",
      value,
      entityId: null,
      source: tr(
        languageFor(this._hass),
        "calculated"
      ),
      sourceId: "calculated",
      role: "derived",
      fallbackLevel: 1,
      freshness: { status },
      stale: status === "stale",
      derived: true,
    };
  }

  _overviewMetricReading(
    param,
    temperature,
    humidity
  ) {
    const resolved = this._resolver.resolve(param);
    if (resolved) return resolved;
    if (this._backend) return null;

    if (param === "dew_point") {
      return this._derivedDewPoint(
        temperature,
        humidity
      );
    }

    if (param === "precipitation") {
      const hourly = this._hourlySeries();
      const first = hourly?.forecast?.[0];

      if (
        first &&
        Number.isFinite(first.precipitation)
      ) {
        return {
          param,
          value: first.precipitation,
          entityId: hourly.entityId,
          source: hourly.source,
          sourceId: hourly.sourceId,
          role: "forecast-current-hour",
          fallbackLevel: hourly.fallbackLevel,
          freshness: hourly.freshness,
          stale:
            hourly.freshness?.status === "stale",
          forecastFallback: true,
        };
      }
    }

    return null;
  }

  _overviewSummary(language) {
    const provider =
      this._resolver.baseProvider();
    const autoSummaryEntity =
      !this._backend && provider.id === "pirateweather" &&
      this._hass?.states?.[
        "sensor.pirateweather_daily_summary"
      ]
        ? "sensor.pirateweather_daily_summary"
        : null;

    const summaryEntity =
      this._config.summary_entity ||
      autoSummaryEntity;

    const explicit =
      summaryEntity &&
      this._hass?.states?.[
        summaryEntity
      ];

    if (
      explicit &&
      !["unknown", "unavailable", ""].includes(
        String(explicit.state).toLowerCase()
      )
    ) {
      return {
        text: String(explicit.state),
        source:
          explicit.attributes?.friendly_name ||
          summaryEntity,
        freshness: {
          status: "unknown",
        },
        fallbackLevel: 0,
      };
    }

    const series = this._forecast.get("daily");
    if (this._backend) {
      const facts = series?.summaryFacts;
      if (!facts) return null;
      const locale = language === "sv" ? "sv-SE" : "en-GB";
      const dayName = (raw) => new Date(raw).toLocaleDateString(locale, { weekday: "long" });
      const parts = [];
      if (facts.wet_days?.length) {
        const names = facts.wet_days.map(dayName).join(", ");
        parts.push(language === "sv" ? "Nederbörd väntas " + names + "." : "Precipitation expected " + names + ".");
      } else if (facts.precipitation_known) {
        parts.push(language === "sv" ? "Mestadels torrt de kommande dagarna." : "Mostly dry over the coming days.");
      }
      if (facts.highest && Number.isFinite(facts.highest.value)) {
        const high = Math.round(facts.highest.value) + " °C " + dayName(facts.highest.datetime) + ".";
        parts.push(language === "sv" ? "Högst omkring " + high : "High around " + high);
      }
      return parts.length ? { text: parts.join(" "), source: series.source, freshness: series.freshness, fallbackLevel: series.fallbackLevel } : null;
    }
    const days = (series?.forecast || [])
      .slice(0, 7);

    if (!days.length) return null;

    const wet = days.filter((entry) =>
      [
        "rainy",
        "pouring",
        "lightning",
        "lightning-rainy",
        "snowy-rainy",
      ].includes(entry.condition)
    );

    const highs = days
      .map((entry) => ({
        datetime: entry.datetime,
        value: entry.temperature,
      }))
      .filter((entry) =>
        Number.isFinite(entry.value)
      );

    const highest = highs.sort(
      (a, b) => b.value - a.value
    )[0];

    const locale =
      language === "sv" ? "sv-SE" : "en-GB";

    const dayName = (raw) =>
      new Date(raw)
        .toLocaleDateString(locale, {
          weekday: "long",
        });

    const parts = [];

    if (wet.length) {
      const names = wet
        .slice(0, 3)
        .map((entry) =>
          dayName(entry.datetime)
        );
      parts.push(
        language === "sv"
          ? `Nederbörd väntas ${names.join(", ")}.`
          : `Precipitation expected ${names.join(", ")}.`
      );
    } else {
      parts.push(
        language === "sv"
          ? "Mestadels torrt de kommande dagarna."
          : "Mostly dry over the coming days."
      );
    }

    if (highest) {
      parts.push(
        language === "sv"
          ? `Högst omkring ${Math.round(highest.value)} °C ${dayName(highest.datetime)}.`
          : `High around ${Math.round(highest.value)} °C on ${dayName(highest.datetime)}.`
      );
    }

    return {
      text: parts.join(" "),
      source: series.source,
      freshness: series.freshness,
      fallbackLevel: series.fallbackLevel,
    };
  }

  _overviewTile(
    param,
    reading,
    language
  ) {
    const visual = overviewMetricVisual(
      param,
      reading?.value
    );
    const moreInfo = reading?.entityId
      ? ` data-more-info="${esc(reading.entityId)}"`
      : "";

    const label =
      param === "precipitation"
        ? (
            reading?.forecastFallback
              ? tr(
                  language,
                  "precipitation_hour"
                )
              : tr(
                  language,
                  "precipitation_now"
                )
          )
        : tr(language, param);

    return `
      <div
        class="tile overview-tile"
        style="background:${this._tint(
          visual.tint
        )}"
        ${moreInfo}
      >
        <div class="tile-head">
          <ha-icon
            icon="${visual.icon || PARAM_META[param]?.icon || "mdi:information-outline"}"
            style="color:${visual.color}"
          ></ha-icon>
          <span>${esc(label)}</span>
        </div>
        <div class="tile-value">${esc(
          this._formatReading(
            param,
            reading,
            language
          )
        )}</div>
        ${this._meta(
          reading,
          language,
          true
        )}
      </div>
    `;
  }

  _tile(param, reading, language, compact = false) {
    const meta = PARAM_META[param] || {};
    const moreInfo = reading?.entityId
      ? ` data-more-info="${esc(reading.entityId)}"`
      : "";
    const classes = compact
      ? "tile overview-tile"
      : "tile";

    return `
      <div class="${classes}"${moreInfo}>
        <div class="tile-head">
          <ha-icon icon="${meta.icon || "mdi:information-outline"}"></ha-icon>
          <span>${esc(tr(language, param))}</span>
        </div>
        <div class="tile-value">${esc(
          this._formatReading(param, reading, language)
        )}</div>
        ${this._meta(reading, language, true)}
      </div>
    `;
  }

  _overview(language) {
    const weatherState = this._backend
      ? this._backend.conditionState()
      : this._hass?.states?.[this._config.weather_entity];

    if (!weatherState) {
      return `<div class="empty">${esc(
        tr(language, "no_data")
      )}: ${esc(
        this._backend ? this._backend.entity("snapshot") : this._config.weather_entity
      )}</div>`;
    }

    const provider =
      this._resolver.baseProvider();
    const temperature =
      this._resolver.resolve("temperature");
    const feelsLike =
      this._resolver.resolve(
        "apparent_temperature"
      );
    const humidity =
      this._resolver.resolve("humidity");
    const clouds =
      this._resolver.resolve(
        "cloud_coverage"
      );
    const dew =
      this._overviewMetricReading(
        "dew_point",
        temperature,
        humidity
      );
    const condition = weatherState.state;
    const tempVisual =
      overviewTemperatureVisual(
        temperature?.value
      );

    const summary =
      this._overviewSummary(language);

    const updatedRaw =
      weatherState.last_reported ||
      weatherState.last_updated ||
      weatherState.last_changed;
    const updatedDate =
      updatedRaw
        ? new Date(updatedRaw)
        : null;
    const updated =
      updatedDate &&
      !Number.isNaN(updatedDate.getTime())
        ? updatedDate.toLocaleTimeString(
            language === "sv"
              ? "sv-SE"
              : "en-GB",
            {
              hour: "2-digit",
              minute: "2-digit",
            }
          )
        : "–";

    const metrics = (
      Array.isArray(
        this._config.overview_metrics
      )
        ? this._config.overview_metrics
        : [
            "humidity",
            "cloud_coverage",
            "dew_point",
            "precipitation",
          ]
    ).slice(0, 4);

    const metricReadings = {
      humidity,
      cloud_coverage: clouds,
      dew_point: dew,
    };

    const metricTiles = metrics
      .map((param) => {
        const reading =
          metricReadings[param] ||
          this._overviewMetricReading(
            param,
            temperature,
            humidity
          );

        return this._overviewTile(
          param,
          reading,
          language
        );
      })
      .join("");

    return `
      <div
        class="overview-hero"
        data-more-info="${esc(
          this._backend ? (weatherState.entityId || this._backend.entity("snapshot")) : this._config.weather_entity
        )}"
      >
        <ha-icon
          class="hero-icon"
          icon="${iconForCondition(condition)}"
          style="color:${tempVisual.color}"
        ></ha-icon>

        <div class="overview-info">
          <div class="overview-big">${esc(
            this._formatReading(
              "temperature",
              temperature,
              language
            )
          )}</div>
          <div class="overview-condition">
            ${esc(tr(language, condition))}
          </div>
          <div class="overview-detail">
            ${feelsLike
              ? `${esc(
                  tr(
                    language,
                    "apparent_temperature"
                  )
                )} ${esc(
                  this._formatReading(
                    "apparent_temperature",
                    feelsLike,
                    language
                  )
                )}`
              : ""}
            ${dew
              ? `<br>${esc(
                  tr(language, "dew_point")
                )} ${esc(
                  this._formatReading(
                    "dew_point",
                    dew,
                    language
                  )
                )}`
              : ""}
            ${clouds
              ? ` · ${esc(
                  tr(
                    language,
                    "cloud_coverage"
                  )
                )} ${esc(
                  this._formatReading(
                    "cloud_coverage",
                    clouds,
                    language
                  )
                )}`
              : ""}
          </div>
        </div>

        <div class="provider">
          ${esc(provider.label)}
        </div>
      </div>

      ${summary?.text
        ? `
          <div class="overview-summary">
            ${esc(summary.text)}
            ${summary.fallbackLevel > 0
              ? `
                <div class="meta" style="justify-content:flex-end">
                  ${this._config.show_freshness
                    ? `<span class="dot ${summary.freshness?.status || "unknown"}"></span>`
                    : ""}
                  <span class="fallback">↳</span>
                  ${this._config.show_sources
                    ? esc(summary.source)
                    : ""}
                </div>
              `
              : ""}
            <div class="overview-updated">
              ↻ ${esc(
                tr(language, "updated")
              )} ${esc(updated)}
            </div>
          </div>
        `
        : ""}

      <div class="overview-grid">
        ${metricTiles}
      </div>
    `;
  }

  _seriesMeta(series, language) {
    if (!series || (!this._config.show_sources && !this._config.show_freshness)) return "";
    const dot = this._config.show_freshness
      ? `<span class="dot ${series.freshness?.status || "unknown"}" title="${esc(tr(language, series.freshness?.status || "unknown"))}"></span>`
      : "";
    const arrow = series.fallbackLevel > 0 ? `<span class="fallback">↳</span>` : "";
    const source = this._config.show_sources ? esc(series.source) : "";
    return `<div class="series-meta">${dot}${arrow}${source}</div>`;
  }

  _hourlySeries() {
    const series = this._forecast.get("hourly");
    if (!series) return null;
    const cutoff = Date.now() - 45 * 60000;
    return {
      ...series,
      forecast: series.forecast
        .filter((entry) => Date.parse(entry.datetime) >= cutoff)
        .slice(0, 12),
    };
  }

  _temperatureForecast(language) {
    const series = this._hourlySeries();
    const values = (series?.forecast || []).filter((entry) => Number.isFinite(entry.temperature));
    if (values.length < 2) return `<div class="empty">${esc(tr(language, "no_data"))}</div>`;

    const width = 620;
    const height = 190;
    const left = 28;
    const right = 28;
    const top = 38;
    const bottom = 40;
    const temps = values.map((entry) => entry.temperature);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const span = Math.max(2, max - min);
    const chartMin = min - 1;
    const chartMax = max + 1;
    const range = Math.max(2, chartMax - chartMin);
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;

    const points = values.map((entry, index) => {
      const x = left + (index * plotWidth) / Math.max(1, values.length - 1);
      const y = top + ((chartMax - entry.temperature) / range) * plotHeight;
      const d = new Date(entry.datetime);
      return {
        x, y, value: entry.temperature,
        time: d.toLocaleTimeString(language === "sv" ? "sv-SE" : "en-GB", { hour: "2-digit", minute: "2-digit" }),
      };
    });

    const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
    const labels = points.map((p, index) => {
      const show = index === 0 || index === points.length - 1 || index % 2 === 0;
      if (!show) return `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="var(--primary-color)"/>`;
      return `<circle cx="${p.x}" cy="${p.y}" r="3.7" fill="var(--primary-color)"/>`
        + `<text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary-text-color)">${Math.round(p.value)}°</text>`
        + `<text x="${p.x}" y="${height - 12}" text-anchor="middle" font-size="9.5" fill="var(--secondary-text-color)">${esc(p.time)}</text>`;
    }).join("");

    return `<div class="forecast-head"><div class="forecast-sub">${esc(tr(language, "next_12_hours"))}</div></div>`
      + `<svg class="temp-chart" viewBox="0 0 ${width} ${height}">`
      + `<line x1="${left}" y1="${height-bottom}" x2="${width-right}" y2="${height-bottom}" stroke="var(--divider-color)" stroke-width="1"/>`
      + `<polyline points="${polyline}" fill="none" stroke="var(--primary-color)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${labels}</svg>`
      + this._seriesMeta(series, language);
  }

  _precipitationTypeVisual(category, language) {
    const code = Number(category);
    const map = {
      1: {
        key: "precip_type_snow",
        icon: "mdi:weather-snowy",
        color: "#0288d1",
      },
      2: {
        key: "precip_type_sleet",
        icon: "mdi:weather-snowy-rainy",
        color: "#039be5",
      },
      3: {
        key: "precip_type_rain",
        icon: "mdi:weather-rainy",
        color: "#0288d1",
      },
      4: {
        key: "precip_type_drizzle",
        icon: "mdi:weather-rainy",
        color: "#039be5",
      },
      5: {
        key: "precip_type_freezing_rain",
        icon: "mdi:snowflake-alert",
        color: "#5e35b1",
      },
      6: {
        key: "precip_type_freezing_drizzle",
        icon: "mdi:snowflake-alert",
        color: "#7e57c2",
      },
      7: {
        key: "precip_type_snow_showers",
        icon: "mdi:weather-snowy",
        color: "#0277bd",
      },
      8: {
        key: "precip_type_rain_showers",
        icon: "mdi:weather-rainy",
        color: "#0288d1",
      },
      9: {
        key: "precip_type_heavy_rain_showers",
        icon: "mdi:weather-pouring",
        color: "#1565c0",
      },
      10: {
        key: "precip_type_sleet_showers",
        icon: "mdi:weather-snowy-rainy",
        color: "#039be5",
      },
      11: {
        key: "precip_type_heavy_snow_showers",
        icon: "mdi:weather-snowy",
        color: "#1565c0",
      },
    };

    const item = map[code];
    if (!item) return null;

    return {
      ...item,
      label: tr(language, item.key),
    };
  }

  _hourForecastVisual(condition) {
    const key = String(condition || "").toLowerCase();

    const map = {
      "clear-night": {
        color: "#5c6bc0",
        tint: "rgba(92,107,192,0.08)",
      },
      sunny: {
        color: "#f9a825",
        tint: "rgba(249,168,37,0.09)",
      },
      partlycloudy: {
        color: "#039be5",
        tint: "rgba(3,155,229,0.07)",
      },
      cloudy: {
        color: "#78909c",
        tint: "rgba(120,144,156,0.09)",
      },
      fog: {
        color: "#90a4ae",
        tint: "rgba(144,164,174,0.10)",
      },
      rainy: {
        color: "#0288d1",
        tint: "rgba(2,136,209,0.10)",
      },
      pouring: {
        color: "#1565c0",
        tint: "rgba(21,101,192,0.12)",
      },
      snowy: {
        color: "#0288d1",
        tint: "rgba(3,169,244,0.10)",
      },
      "snowy-rainy": {
        color: "#039be5",
        tint: "rgba(0,172,193,0.10)",
      },
      hail: {
        color: "#0277bd",
        tint: "rgba(2,119,189,0.11)",
      },
      lightning: {
        color: "#7e57c2",
        tint: "rgba(126,87,194,0.10)",
      },
      "lightning-rainy": {
        color: "#7e57c2",
        tint: "rgba(126,87,194,0.11)",
      },
      windy: {
        color: "#00acc1",
        tint: "rgba(0,172,193,0.07)",
      },
      "windy-variant": {
        color: "#00acc1",
        tint: "rgba(0,172,193,0.07)",
      },
    };

    return map[key] || {
      color: "var(--primary-color)",
      tint: "rgba(120,144,156,0.04)",
    };
  }

  _precipitationForecast(language) {
    const series = this._hourlySeries();
    const values = series?.forecast || [];

    if (!values.length) {
      return `<div class="empty">${esc(
        tr(language, "no_data")
      )}</div>`;
    }

    const cells = values.map((entry) => {
      const d = new Date(entry.datetime);
      const time = d.toLocaleTimeString(
        language === "sv" ? "sv-SE" : "en-GB",
        { hour: "2-digit", minute: "2-digit" }
      );

      const condition =
        String(entry.condition || "");
      const visual =
        this._hourForecastVisual(condition);
      const temperature =
        Number.isFinite(entry.temperature)
          ? `${Math.round(entry.temperature)}°`
          : "–";

      const probability =
        Number.isFinite(
          entry.precipitation_probability
        )
          ? Math.round(
              entry.precipitation_probability
            )
          : null;

      const amount =
        Number.isFinite(entry.precipitation)
          ? entry.precipitation
          : null;

      const precipLine =
        probability !== null
          ? `
            <div class="hour-precip">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              ${probability} %
            </div>
          `
          : "";

      const amountLine =
        Number.isFinite(amount) && amount > 0
          ? `
            <div class="hour-amount">
              ${formatValue(amount, 1)} mm
            </div>
          `
          : "";

      const precipType =
        this._precipitationTypeVisual(
          entry.precipitation_category,
          language
        );

      const typeLine = precipType
        ? `
          <div
            class="hour-type"
            style="color:${precipType.color}"
            title="${esc(precipType.label)}"
          >
            <ha-icon icon="${precipType.icon}"></ha-icon>
            <span>${esc(precipType.label)}</span>
          </div>
        `
        : "";

      return `
        <div
          class="hour"
          style="background:${this._tint(
            visual.tint
          )}"
          title="${esc(
            tr(language, condition)
          )}"
        >
          <div class="hour-time">${esc(time)}</div>
          <ha-icon
            class="hour-icon"
            icon="${iconForCondition(condition)}"
            style="color:${visual.color}"
          ></ha-icon>
          <div class="hour-temp">${esc(temperature)}</div>
          ${precipLine}
          ${amountLine}
          ${typeLine}
        </div>
      `;
    }).join("");

    return `
      <div class="forecast-head">
        <div class="forecast-sub">
          ${esc(tr(language, "next_12_hours"))}
        </div>
      </div>
      <div class="hours">${cells}</div>
      ${this._seriesMeta(series, language)}
    `;
  }

  _dailyForecast(language) {
    const series = this._forecast.get("daily");
    const values = (series?.forecast || []).slice(0, 7);
    if (!values.length) return `<div class="empty">${esc(tr(language, "no_data"))}</div>`;

    const locale = language === "sv" ? "sv-SE" : "en-GB";
    const cells = values.map((entry, index) => {
      const d = new Date(entry.datetime);
      const name = index === 0
        ? (language === "sv" ? "Idag" : "Today")
        : d.toLocaleDateString(locale, { weekday: "short" }).replace(".", "");
      const date = d.toLocaleDateString(locale, { day: "numeric", month: "numeric" });
      const high = Number.isFinite(entry.temperature) ? `${Math.round(entry.temperature)}°` : "–";
      const low = Number.isFinite(entry.templow) ? `${Math.round(entry.templow)}°` : "";
      const rain = Number.isFinite(entry.precipitation_probability) ? `${Math.round(entry.precipitation_probability)} %` : "–";
      const visual = entry.condition === "partlycloudy" ? {color:"#f9a825",tint:"rgba(249,168,37,0.07)"} : this._hourForecastVisual(entry.condition);
      return `<div class="day" style="background:${this._tint(visual.tint)}"><div class="day-name">${esc(name)}</div><div class="day-date">${esc(date)}</div><ha-icon style="color:${visual.color}" icon="${iconForCondition(entry.condition)}"></ha-icon><div class="day-condition" style="color:${visual.color}">${esc(entry.condition ? tr(language, entry.condition) : "–")}</div><div class="day-temp">${esc(high)}<span class="day-low">${esc(low)}</span></div><div class="hour-sub">💧 ${esc(rain)}</div></div>`;
    }).join("");

    return `<div class="forecast-head"><div class="forecast-sub">${esc(tr(language, "today_plus_6"))}</div></div>`
      + `<div class="forecast-days">${cells}</div>`
      + this._seriesMeta(series, language);
  }
  _windTile(param, reading, language) {
    const meta = PARAM_META[param] || {};
    const moreInfo = reading?.entityId
      ? ` data-more-info="${esc(reading.entityId)}"`
      : "";

    return `
      <div class="tile wind-tile"${moreInfo}>
        <div class="tile-head">
          <ha-icon
            icon="${meta.icon || "mdi:information-outline"}"
          ></ha-icon>
          <span>${esc(tr(language, param))}</span>
        </div>
        <div class="tile-value">${esc(
          this._formatReading(
            param,
            reading,
            language
          )
        )}</div>
        ${this._meta(
          reading,
          language,
          true
        )}
      </div>
    `;
  }

  _wind(language) {
    const wind = this._resolver.resolve("wind_speed");
    const gust = this._resolver.resolve("wind_gust");
    const bearing = this._resolver.resolve("wind_bearing");
    const pressure = this._resolver.resolve("pressure");
    const visibility = this._resolver.resolve("visibility");
    const humidity = this._resolver.resolve("humidity");

    return `
      <div class="wind-grid">
        ${this._windTile("wind_speed", wind, language)}
        ${this._windTile("wind_gust", gust, language)}
        ${this._windTile("wind_bearing", bearing, language)}
        ${this._windTile("pressure", pressure, language)}
        ${this._windTile("visibility", visibility, language)}
        ${this._windTile("humidity", humidity, language)}
      </div>
    `;
  }

  _pressure(language) {
    const pressure = this._resolver.resolve("pressure");
    const series = this._hourlySeries();
    const values = (series?.forecast || [])
      .filter((entry) => Number.isFinite(entry.pressure));

    let chart = "";

    if (values.length >= 2) {
      const width = 620;
      const height = 150;
      const left = 28;
      const right = 28;
      const top = 22;
      const bottom = 34;
      const pressures = values.map((entry) => entry.pressure);
      const min = Math.min(...pressures);
      const max = Math.max(...pressures);
      const chartMin = min - 1;
      const chartMax = max + 1;
      const range = Math.max(2, chartMax - chartMin);
      const plotWidth = width - left - right;
      const plotHeight = height - top - bottom;

      const points = values.map((entry, index) => {
        const x =
          left +
          (index * plotWidth) /
            Math.max(1, values.length - 1);
        const y =
          top +
          ((chartMax - entry.pressure) / range) *
            plotHeight;
        const time = new Date(entry.datetime)
          .toLocaleTimeString(
            language === "sv" ? "sv-SE" : "en-GB",
            { hour: "2-digit", minute: "2-digit" }
          );

        return { x, y, value: entry.pressure, time };
      });

      const polyline = points
        .map((point) => `${point.x},${point.y}`)
        .join(" ");

      const labels = points
        .map((point, index) => {
          const show =
            index === 0 ||
            index === points.length - 1 ||
            index % 3 === 0;

          if (!show) {
            return `<circle cx="${point.x}" cy="${point.y}" r="3" fill="var(--primary-color)"/>`;
          }

          return `<circle cx="${point.x}" cy="${point.y}" r="3.5" fill="var(--primary-color)"/>`
            + `<text x="${point.x}" y="${point.y - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--primary-text-color)">${Math.round(point.value)}</text>`
            + `<text x="${point.x}" y="${height - 10}" text-anchor="middle" font-size="9" fill="var(--secondary-text-color)">${esc(point.time)}</text>`;
        })
        .join("");

      chart =
        `<div class="forecast-sub">${esc(
          tr(language, "next_12_hours")
        )} · ${Math.round(min)}–${Math.round(max)} mbar</div>`
        + `<svg class="temp-chart" viewBox="0 0 ${width} ${height}">`
        + `<line x1="${left}" y1="${height-bottom}" x2="${width-right}" y2="${height-bottom}" stroke="var(--divider-color)" stroke-width="1"/>`
        + `<polyline points="${polyline}" fill="none" stroke="var(--primary-color)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>${labels}</svg>`
        + this._seriesMeta(series, language);
    }

    return `

      ${pressure
        ? `<div class="main pressure-main"><div>
            <div class="big">${esc(
              this._formatReading("pressure", pressure, language)
            )}</div>
            ${this._meta(pressure, language)}
          </div></div>`
        : `<div class="empty">${esc(
            tr(language, "no_data")
          )}</div>`}

      ${chart}

      <div class="footer">
        <span></span>
        <span>${VERSION}</span>
      </div>
    `;
  }

  _tint(tint, base = "var(--secondary-background-color)") {
    return this._config.dynamic_backgrounds === false
      ? base
      : tintBackground(tint, base);
  }

  _extraMeta(item, language) {
    if (!item) return "";
    const dot = this._config.show_freshness
      ? `<span class="dot ${item.freshness?.status || "unknown"}"></span>`
      : "";
    const source = this._config.show_sources
      ? esc(item.source || "")
      : "";
    if (!dot && !source) return "";
    return `<div class="meta">${dot}${source}</div>`;
  }

  _sky(language) {
    const data = getSkyData(this._hass, this._config);
    const sunUp = data.sun?.state === "above_horizon";
    const eventRaw = sunUp
      ? data.sun?.nextSetting
      : data.sun?.nextRising;
    const event = eventRaw
      ? new Date(eventRaw).toLocaleTimeString(
          language === "sv" ? "sv-SE" : "en-GB",
          { hour: "2-digit", minute: "2-digit" }
        )
      : "–";

    const uv = data.uv?.value;
    const uvLabel = !Number.isFinite(uv)
      ? tr(language, "missing")
      : uv < 3
        ? tr(language, "uv_low")
        : uv < 6
          ? tr(language, "uv_moderate")
          : uv < 8
            ? tr(language, "uv_high")
            : uv < 11
              ? tr(language, "uv_very_high")
              : tr(language, "uv_extreme");

    const aurora = data.aurora?.value;
    const uvStyle = uvVisual(uv);
    const auroraStyle = auroraVisual(aurora);
    const auroraLabel = !Number.isFinite(aurora)
      ? tr(language, "missing")
      : aurora < 5
        ? tr(language, "aurora_very_low")
        : aurora < 20
          ? tr(language, "aurora_low")
          : aurora < 40
            ? tr(language, "aurora_possible")
            : aurora < 70
              ? tr(language, "aurora_good")
              : tr(language, "aurora_very_good");

    const moonMap = {
      new_moon: ["mdi:moon-new", "moon_new"],
      waxing_crescent: ["mdi:moon-waxing-crescent", "moon_waxing_crescent"],
      first_quarter: ["mdi:moon-first-quarter", "moon_first_quarter"],
      waxing_gibbous: ["mdi:moon-waxing-gibbous", "moon_waxing_gibbous"],
      full_moon: ["mdi:moon-full", "moon_full"],
      waning_gibbous: ["mdi:moon-waning-gibbous", "moon_waning_gibbous"],
      last_quarter: ["mdi:moon-last-quarter", "moon_last_quarter"],
      waning_crescent: ["mdi:moon-waning-crescent", "moon_waning_crescent"],
    };
    const moonInfo =
      moonMap[data.moon?.phase] ||
      ["mdi:moon-waning-crescent", "missing"];

    return `

      <div class="extra-grid">
        <div class="extra-tile" style="background:${this._tint(sunUp ? "rgba(249,168,37,0.08)" : "rgba(126,87,194,0.08)")}"${data.sun?.entityId ? ` data-more-info="${esc(data.sun.entityId)}"` : ""}>
          <div class="extra-title"><ha-icon icon="${sunUp ? "mdi:white-balance-sunny" : "mdi:weather-night"}"></ha-icon>${esc(tr(language, "sun"))}</div>
          <div class="extra-value">${esc(sunUp ? tr(language, "sun_up") : tr(language, "sun_down"))}</div>
          <div class="extra-sub">${esc(sunUp ? tr(language, "sunset") : tr(language, "sunrise"))}: ${esc(event)}${Number.isFinite(data.sun?.elevation) ? ` · ${data.sun.elevation.toFixed(1)}°` : ""}</div>
          ${this._extraMeta(data.sun, language)}
        </div>

        <div class="extra-tile" style="background:${this._tint("rgba(92,107,192,0.08)")}"${data.moon?.entityId ? ` data-more-info="${esc(data.moon.entityId)}"` : ""}>
          <div class="extra-title"><ha-icon icon="${moonInfo[0]}"></ha-icon>${esc(tr(language, "moon"))}</div>
          <div class="extra-value">${esc(tr(language, moonInfo[1]))}</div>
          <div class="extra-sub">${esc(tr(language, "moon_phase"))}</div>
          ${this._extraMeta(data.moon, language)}
        </div>

        <div class="extra-tile" style="background:${this._tint(uvStyle.tint)}"${data.uv?.entityId ? ` data-more-info="${esc(data.uv.entityId)}"` : ""}>
          <div class="extra-title"><ha-icon icon="mdi:weather-sunny-alert" style="color:${uvStyle.color}"></ha-icon>UV-index</div>
          <div class="extra-value">${Number.isFinite(uv) ? esc(formatValue(uv, 1)) : "–"}</div>
          <div class="extra-sub" style="color:${uvStyle.color};font-weight:600">${esc(uvLabel)}</div>
          ${this._extraMeta(data.uv, language)}
        </div>

        <div class="extra-tile" style="background:${this._tint(auroraStyle.tint)}"${data.aurora?.entityId ? ` data-more-info="${esc(data.aurora.entityId)}"` : ""}>
          <div class="extra-title"><ha-icon icon="mdi:aurora" style="color:${auroraStyle.color}"></ha-icon>${esc(tr(language, "aurora"))}</div>
          <div class="extra-value">${Number.isFinite(aurora) ? `${Math.round(aurora)} %` : "–"}</div>
          <div class="extra-sub" style="color:${auroraStyle.color};font-weight:600">${esc(auroraLabel)}</div>
          ${this._extraMeta(data.aurora, language)}
        </div>
      </div>
    `;
  }

  _riskMetric(icon, label, value, color) {
    return `
      <div class="risk-metric">
        <ha-icon icon="${icon}" style="color:${color}"></ha-icon>
        <div class="risk-metric-label">${esc(label)}</div>
        <div class="risk-metric-value">${esc(value)}</div>
      </div>
    `;
  }

  _frostDetail(data, language) {
    if (!data?.active || !data.timeline?.length) {
      return "";
    }

    const info = [
      {
        title: tr(language, "risk_none"),
        text: tr(language, "frost_none_text"),
        color: "#43a047",
        tint: "rgba(67,160,71,0.10)",
        icon: "mdi:shield-check-outline",
      },
      {
        title: tr(language, "risk_low"),
        text: tr(language, "frost_low_text"),
        color: "#039be5",
        tint: "rgba(3,155,229,0.10)",
        icon: "mdi:snowflake-thermometer",
      },
      {
        title: tr(language, "risk_elevated"),
        text: tr(language, "frost_elevated_text"),
        color: "#fb8c00",
        tint: "rgba(251,140,0,0.11)",
        icon: "mdi:snowflake-alert",
      },
      {
        title: tr(language, "risk_high"),
        text: tr(language, "frost_high_text"),
        color: "#e53935",
        tint: "rgba(229,57,53,0.11)",
        icon: "mdi:car-brake-alert",
      },
      {
        title: tr(language, "risk_very_high"),
        text: tr(language, "frost_very_high_text"),
        color: "#8e24aa",
        tint: "rgba(142,36,170,0.13)",
        icon: "mdi:alert-octagon",
      },
    ][Math.max(0, Math.min(4, data.level))];

    const riskVisual = (level) => level == null ? ["#78909c", "rgba(120,144,156,0.10)"] : [
      ["#43a047", "rgba(67,160,71,0.07)"],
      ["#039be5", "rgba(3,155,229,0.09)"],
      ["#fb8c00", "rgba(251,140,0,0.11)"],
      ["#e53935", "rgba(229,57,53,0.12)"],
      ["#8e24aa", "rgba(142,36,170,0.14)"],
    ][Math.max(0, Math.min(4, level || 0))];

    const locale = language === "sv" ? "sv-SE" : "en-GB";
    const firstTime = data.first?.datetime
      ? new Date(data.first.datetime).toLocaleTimeString(
          locale,
          { hour: "2-digit", minute: "2-digit" }
        )
      : null;

    const reasonMap = {
      ice_forecast: tr(language, "frost_reason_ice"),
      precip_freezing: tr(language, "frost_reason_precip"),
      below_zero: tr(language, "frost_reason_below_zero"),
      cold_humid: tr(language, "frost_reason_cold_humid"),
      near_dewpoint: tr(language, "frost_reason_dewpoint"),
      freezing_rain: tr(language, "frost_reason_freezing_rain"),
      freezing_drizzle: tr(language, "frost_reason_freezing_drizzle"),
      road_surface_freezing: tr(language, "frost_reason_road_surface"),
      rain_after_freeze: tr(language, "frost_reason_rain_after_freeze"),
    };

    const timeline = data.timeline
      .slice(0, 12)
      .map((entry) => {
        const [color, tint] = riskVisual(entry.risk);
        const hour = new Date(entry.datetime)
          .toLocaleTimeString(locale, { hour: "2-digit" });
        const temp = Number.isFinite(entry.temp)
          ? `${Math.round(entry.temp)}°`
          : "–";

        return `
          <div class="risk-hour" style="background:${this._tint(tint)}">
            <div class="risk-hour-time">${esc(hour)}</div>
            <div class="risk-hour-value" style="color:${color}">${esc(temp)}</div>
            <div class="risk-hour-dot" style="background:${color}"></div>
          </div>
        `;
      })
      .join("");

    const spreadColor =
      !Number.isFinite(data.minSpread)
        ? "#78909c"
        : data.minSpread <= 0.5
          ? "#fb8c00"
          : data.minSpread <= 1.5
            ? "#00acc1"
            : "#039be5";

    const rainMetric=frostPrecipitationMetric(data);

    return `
      <div class="risk-detail" style="background:${this._tint(info.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="${info.icon}" style="color:${info.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${info.color}">
              ${esc(info.title)}
            </div>
            <div class="risk-detail-text">
              ${esc(info.text)}
              ${firstTime
                ? `<br>${esc(tr(language, "first_signal"))} <b>${esc(firstTime)}</b>${data.first?.reason ? ` · ${esc(reasonMap[data.first.reason] || data.first.reason)}` : ""}`
                : ""}
            </div>
          </div>
        </div>

        <div class="risk-timeline">${timeline}</div>

        <div class="risk-metrics">
          ${this._riskMetric(
            "mdi:thermometer-low",
            tr(language, "lowest"),
            Number.isFinite(data.minTemp)
              ? `${formatValue(data.minTemp, 1)} °C`
              : "–",
            "#039be5"
          )}
          ${this._riskMetric(
            "mdi:water-thermometer-outline",
            tr(language, "dew_margin"),
            Number.isFinite(data.minSpread)
              ? `${formatValue(data.minSpread, 1)} °C`
              : "–",
            spreadColor
          )}
          ${this._riskMetric(
            "mdi:weather-rainy",
            tr(language, rainMetric.key),
            Number.isFinite(rainMetric.value)
              ? `${formatValue(rainMetric.value, 1)} ${rainMetric.unit}`
              : "–",
            "#039be5"
          )}
          ${this._riskMetric(
            "mdi:snowflake-alert",
            tr(language, "ice_forecast"),
            Number.isFinite(data.maxIce)
              ? `${formatValue(data.maxIce, 2)} ${data.iceUnit || "cm"}`
              : "–",
            data.maxIce > 0 ? "#e53935" : "#43a047"
          )}
          ${Number.isFinite(data.roadTemp)
            ? this._riskMetric(
                "mdi:road-variant",
                tr(language, "road_temperature"),
                `${formatValue(data.roadTemp, 1)} °C`,
                data.roadTemp <= 0.5
                  ? "#e53935"
                  : data.roadTemp <= 2
                    ? "#fb8c00"
                    : "#43a047"
              )
            : ""}
        </div>

        <div class="risk-foot">
          ${esc(tr(
            language,
            Number.isFinite(data.roadTemp)
              ? "frost_disclaimer_with_road"
              : "frost_disclaimer"
          ))}
          ${Number.isFinite(data.roadTemp) && data.roadTempSource
            ? ` · ${esc(data.roadTempSource)}`
            : ""}
        </div>
        ${this._extraMeta(data, language)}
      </div>
    `;
  }

  _fireInfo(value, language) {
    if (!Number.isFinite(value)) {
      return {
        level: tr(language, "missing"),
        text: tr(language, "fire_missing_text"),
        color: "#78909c",
        tint: "rgba(120,144,156,0.09)",
        timelineTint: "rgba(120,144,156,0.07)",
      };
    }
    if (value >= 30) {
      return {
        level: tr(language, "fire_extreme"),
        text: tr(language, "fire_extreme_text"),
        color: "#c62828",
        tint: "rgba(198,40,40,0.13)",
        timelineTint: "rgba(198,40,40,0.15)",
      };
    }
    if (value >= 20) {
      return {
        level: tr(language, "fire_very_high"),
        text: tr(language, "fire_very_high_text"),
        color: "#e53935",
        tint: "rgba(229,57,53,0.12)",
        timelineTint: "rgba(229,57,53,0.13)",
      };
    }
    if (value >= 10) {
      return {
        level: tr(language, "fire_high"),
        text: tr(language, "fire_high_text"),
        color: "#fb8c00",
        tint: "rgba(251,140,0,0.12)",
        timelineTint: "rgba(251,140,0,0.12)",
      };
    }
    if (value >= 5) {
      return {
        level: tr(language, "fire_moderate"),
        text: tr(language, "fire_moderate_text"),
        color: "#f9a825",
        tint: "rgba(249,168,37,0.11)",
        timelineTint: "rgba(249,168,37,0.10)",
      };
    }
    return {
      level: tr(language, "fire_low"),
      text: tr(language, "fire_low_text"),
      color: "#43a047",
      tint: "rgba(67,160,71,0.10)",
      timelineTint: "rgba(67,160,71,0.07)",
    };
  }

  _fireDetail(data, language) {
    if (!data?.active) return "";

    const info = this._fireInfo(data.index, language);
    const currentInfo = this._fireInfo(data.current, language);
    const locale = language === "sv" ? "sv-SE" : "en-GB";

    const timeline = (data.timeline || [])
      .slice(0, 12)
      .map((entry) => {
        const cell = this._fireInfo(entry.value, language);
        const hour = new Date(entry.datetime)
          .toLocaleTimeString(locale, { hour: "2-digit" });

        return `
          <div class="risk-hour" style="background:${this._tint(cell.timelineTint)}">
            <div class="risk-hour-time">${esc(hour)}</div>
            <div class="risk-hour-value" style="color:${cell.color}">
              ${Number.isFinite(entry.value) ? Math.round(entry.value) : "–"}
            </div>
            <div class="risk-hour-dot" style="background:${cell.color}"></div>
          </div>
        `;
      })
      .join("");

    const peakTime =
      data.peak?.hour === 0
        ? tr(language, "now")
        : data.peak?.datetime
          ? new Date(data.peak.datetime).toLocaleTimeString(
              locale,
              { hour: "2-digit", minute: "2-digit" }
            )
          : "–";

    return `
      <div class="risk-detail" style="background:${this._tint(info.tint)}">
        <div class="risk-detail-head">
          <ha-icon icon="mdi:fire-alert" style="color:${info.color}"></ha-icon>
          <div>
            <div class="risk-detail-title" style="color:${info.color}">
              ${esc(info.level)}
            </div>
            <div class="risk-detail-text">
              ${esc(info.text)}
            </div>
          </div>
        </div>

        ${timeline
          ? `<div class="risk-timeline">${timeline}</div>`
          : ""}

        <div class="risk-metrics" style="grid-template-columns:repeat(3,minmax(0,1fr))">
          ${this._riskMetric(
            "mdi:fire",
            tr(language, "now"),
            Number.isFinite(data.current)
              ? formatValue(data.current, 1)
              : "–",
            currentInfo.color
          )}
          ${this._riskMetric(
            "mdi:fire-alert",
            tr(language, "max_12h"),
            Number.isFinite(data.index)
              ? formatValue(data.index, 1)
              : "–",
            info.color
          )}
          ${this._riskMetric(
            "mdi:clock-outline",
            tr(language, "peak"),
            peakTime,
            info.color
          )}
        </div>

        <div class="risk-foot">
          ${esc(tr(language, "fire_disclaimer"))}
        </div>
        ${this._extraMeta(data, language)}
      </div>
    `;
  }

  _riskData() {
    const hourly = this._hourlySeries();
    return getRiskData(
      this._hass,
      this._config,
      hourly,
      this._backend ? this._backend.frost() : null
    );
  }

  _risks(language, data = this._riskData()) {
    const frostLabels = [
      ["mdi:shield-check-outline", "risk_none"],
      ["mdi:snowflake-thermometer", "risk_low"],
      ["mdi:snowflake-alert", "risk_elevated"],
      ["mdi:car-brake-alert", "risk_high"],
      ["mdi:alert-octagon", "risk_very_high"],
    ];
    const frostInfo =
      data.frost.available ? (frostLabels[data.frost.level] || frostLabels[0]) : ["mdi:help-circle-outline", "missing"];

    const frostKnown = data.frost.available === true;
    const frostStyle=frostVisual(data.frost.level,frostKnown);
    const frostColor=frostStyle.color?`color:${frostStyle.color}`:"";
    const fireKnown = data.fire.available === true;
    const thunderKnown = data.thunder.available === true;

    const frostText = !frostKnown
      ? tr(language, "missing")
      : tr(language, frostInfo[1]);

    const fireInfo =
      this._fireInfo(data.fire.index, language);

    const fireText = !fireKnown
      ? tr(language, "missing")
      : fireInfo.level;

    const thunderText = !thunderKnown
      ? tr(language, "missing")
      : !data.thunder.active
        ? tr(language, "risk_not_relevant")
        : data.thunder.value >= 70
          ? tr(language, "risk_high")
          : data.thunder.value >= 40
            ? tr(language, "risk_elevated")
            : tr(language, "risk_low");

    return `
      <div class="risk-grid">
        <div class="risk-card" style="background:${this._tint(frostStyle.tint)}"${data.frost.entityId ? ` data-more-info="${esc(data.frost.entityId)}"` : ""}>
          <ha-icon class="risk-icon" icon="${frostInfo[0]}" style="${frostColor}"></ha-icon>
          <div class="risk-name">${esc(tr(language, "frost_ice"))}</div>
          <div class="risk-state" style="${frostColor}">${esc(frostText)}</div>
          <div class="extra-sub">${Number.isFinite(data.frost.minTemp) ? `${esc(tr(language, "minimum"))}: ${formatValue(data.frost.minTemp, 1)} °C` : ""}</div>
          ${this._extraMeta(data.frost, language)}
        </div>

        <div class="risk-card" style="background:${this._tint(thunderTint(data.thunder.value, data.thunder.active, thunderKnown))}"${data.thunder.entityId ? ` data-more-info="${esc(data.thunder.entityId)}"` : ""}>
          <ha-icon class="risk-icon" icon="mdi:weather-lightning"></ha-icon>
          <div class="risk-name">${esc(tr(language, "thunder"))}</div>
          <div class="risk-state">${esc(thunderText)}</div>
          <div class="extra-sub">${Number.isFinite(data.thunder.value) ? `${Math.round(data.thunder.value)} %` : ""}</div>
          ${this._extraMeta(data.thunder, language)}
        </div>

        <div class="risk-card" style="background:${this._tint(fireTint(data.fire.index, fireKnown))}"${data.fire.entityId ? ` data-more-info="${esc(data.fire.entityId)}"` : ""}>
          <ha-icon class="risk-icon" icon="mdi:fire-alert"></ha-icon>
          <div class="risk-name">${esc(tr(language, "fire_risk"))}</div>
          <div class="risk-state">${esc(fireText)}</div>
          <div class="extra-sub">${Number.isFinite(data.fire.index) ? `${esc(tr(language, "index"))}: ${formatValue(data.fire.index, 0)}` : ""}</div>
          ${this._extraMeta(data.fire, language)}
        </div>
      </div>

      ${this._frostDetail(data.frost, language)}
      ${this._fireDetail(data.fire, language)}
    `;
  }

  _alertPopupDate(value, language) {
    const timestamp = Date.parse(value || "");
    if (!Number.isFinite(timestamp)) return "";

    const date = new Date(timestamp);
    const monthsSv = [
      "Jan", "Feb", "Mar", "Apr", "Maj", "Jun",
      "Jul", "Aug", "Sep", "Okt", "Nov", "Dec",
    ];
    const monthsEn = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const months =
      language === "sv" ? monthsSv : monthsEn;

    const local = new Date(
      date.toLocaleString("en-US", {
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      })
    );

    const day = local.getDate();
    const month = months[local.getMonth()];
    const hour =
      String(local.getHours()).padStart(2, "0");
    const minute =
      String(local.getMinutes()).padStart(2, "0");

    return `${day} ${month} ${hour}:${minute}`;
  }

  _alertPopupMarkdown(data, language) {
    const items = data?.messages || [];

    if (!items.length) {
      return language === "sv"
        ? "## ✅ Inga aktiva varningar\n\nSMHI har inga aktiva vädervarningar eller informationsmeddelanden för området."
        : "## ✅ No active warnings\n\nSMHI has no active weather warnings or information messages for the area.";
    }

    const lines = [];

    items.forEach((item, index) => {
      const title =
        language === "sv"
          ? (
              item.event_description_sv ||
              item.descr ||
              item.event_sv ||
              item.event ||
              tr(language, "smhi_message")
            )
          : (
              item.event_description_en ||
              item.event_en ||
              item.descr ||
              item.event ||
              tr(language, "smhi_message")
            );

      const level =
        item.level ||
        item.severity ||
        item.code ||
        "";
      const area =
        language === "sv"
          ? (
              item.area_name_sv ||
              item.area_name ||
              item.area ||
              ""
            )
          : (
              item.area_name_en ||
              item.area_name ||
              item.area ||
              ""
            );

      lines.push(`## ${title}`);
      if (level || area) {
        lines.push(
          `**${[level, area].filter(Boolean).join(" · ")}**`
        );
      }

      const start =
        item.start_local ||
        item.start ||
        item.start_raw;
      if (start) {
        lines.push(
          `**${tr(language, "from")}:** ${this._alertPopupDate(start, language)}`
        );
      }

      if (item.end_is_open_ended) {
        lines.push(
          `**${tr(language, "to")}:** ${tr(language, "until_further_notice")}`
        );
      } else {
        const end =
          item.end_local ||
          item.end ||
          item.end_raw;
        if (end) {
          lines.push(
            `**${tr(language, "to")}:** ${this._alertPopupDate(end, language)}`
          );
        }
      }

      const parts =
        Array.isArray(item.description_items)
          ? item.description_items
          : [];

      for (const part of parts) {
        const partTitle =
          language === "sv"
            ? (part.title_sv || part.title || "")
            : (part.title_en || part.title || "");
        const partText =
          language === "sv"
            ? (part.text_sv || part.text || "")
            : (part.text_en || part.text || "");

        if (partTitle) {
          lines.push(`### ${partTitle}`);
        }
        if (partText) {
          lines.push(String(partText));
        }
      }

      if (index < items.length - 1) {
        lines.push("---");
      }
    });

    return lines.join("\n\n");
  }

  _openAlertsPopup() {
    const data = getAlertsData(
      this._hass,
      this._config
    );
    const language = languageFor(this._hass);
    const markdown =
      this._alertPopupMarkdown(data, language);

    const browserModPopup =
      this._hass?.services?.browser_mod?.popup;

    if (
      browserModPopup &&
      typeof this._hass?.callService === "function"
    ) {
      this._hass.callService(
        "browser_mod",
        "popup",
        {
          title: tr(language, "alerts_popup_title"),
          size: "wide",
          content: {
            type: "markdown",
            content: markdown,
          },
        }
      );
      return;
    }

    if (data.alertsEntity) {
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: data.alertsEntity },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  _alerts(language) {
    const data = getAlertsData(
      this._hass,
      this._config
    );

    const severityInfo = (item) => {
      const level = String(
        item?.code ||
        item?.severity ||
        item?.level ||
        ""
      ).toUpperCase();

      if (["RED", "RÖD"].includes(level)) {
        return ["#e53935", "mdi:alert-octagon", "Röd"];
      }
      if (level === "ORANGE") {
        return ["#fb8c00", "mdi:alert", "Orange"];
      }
      if (["YELLOW", "GUL"].includes(level)) {
        return ["#ffb300", "mdi:alert-outline", "Gul"];
      }
      return ["#78909c", "mdi:information-outline", tr(language, "message")];
    };

    const eventIcons = {
      THUNDER: "mdi:weather-lightning",
      WIND: "mdi:weather-windy",
      SNOW: "mdi:weather-snowy",
      BLACK_ICE: "mdi:car-brake-alert",
      RAIN: "mdi:weather-pouring",
      FIRE: "mdi:fire-alert",
      HIGH_TEMPERATURES: "mdi:thermometer-high",
      FLOODING: "mdi:home-flood",
    };

    const cards = data.messages
      .slice(0, 3)
      .map((item) => {
        const severity = severityInfo(item);
        const title =
          item.event_description_sv ||
          item.descr ||
          item.event_sv ||
          item.event ||
          tr(language, "smhi_message");
        const area =
          item.area_name_sv ||
          item.area ||
          "";
        const icon =
          eventIcons[item.event_code] ||
          severity[1];
        const descriptions =
          Array.isArray(item.description_items)
            ? item.description_items
            : [];
        const preferred =
          descriptions.find((x) => x.code === "HAPPENS") ||
          descriptions.find((x) => x.code === "INCIDENT");
        const description =
          preferred?.text_sv ||
          preferred?.text ||
          "";

        return `
          <div
            class="alert-item"
            data-alert-popup
            role="button"
            tabindex="0"
            aria-label="${esc(tr(language, "open_full_alert"))}"
            style="border-left-color:${severity[0]}"
          >
            <ha-icon icon="${icon}" style="color:${severity[0]}"></ha-icon>
            <div>
              <div class="alert-title">${esc(title)}</div>
              <div class="alert-sub"><b style="color:${severity[0]}">${esc(severity[2])}</b>${area ? ` · ${esc(area)}` : ""}</div>
              ${description ? `<div class="alert-sub">${esc(description)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    const empty = data.available
      ? `
          <div class="alert-item" style="border-left-color:var(--success-color,#43a047)">
            <ha-icon icon="mdi:check-circle-outline" style="color:var(--success-color,#43a047)"></ha-icon>
            <div><div class="alert-title">${esc(tr(language, "no_active_alerts"))}</div></div>
          </div>
        `
      : `
          <div class="alert-item">
            <ha-icon icon="mdi:help-circle-outline"></ha-icon>
            <div><div class="alert-title">${esc(tr(language, "missing"))}</div></div>
          </div>
        `;

    return `
      <div class="module-tint" style="background:${this._tint(alertTint(data), "transparent")};border-radius:12px;padding:2px">
      <div class="forecast-sub" style="margin-bottom:10px">
        ${data.warnings} ${esc(tr(language, "warnings"))} ·
        ${data.messagesCount} ${esc(tr(language, "messages"))}
        ${data.severity ? ` · ${esc(data.severity)}` : ""}
      </div>
      <div class="alert-list">
        ${cards || empty}
      </div>
      ${this._extraMeta(data, language)}
      </div>
    `;
  }

  _aqiInfo(aqi, language) {
    return !Number.isFinite(aqi)
      ? [tr(language, "missing"), "#78909c"]
      : aqi <= 50
        ? [tr(language, "aqi_good"), "#43a047"]
        : aqi <= 100
          ? [tr(language, "aqi_moderate"), "#f9a825"]
          : aqi <= 150
            ? [tr(language, "aqi_sensitive"), "#fb8c00"]
            : aqi <= 200
              ? [tr(language, "aqi_unhealthy"), "#e53935"]
              : aqi <= 300
                ? [tr(language, "aqi_very_unhealthy"), "#8e24aa"]
                : [tr(language, "aqi_hazardous"), "#7f1d1d"];
  }

  _airQuality(language) {
    const data = getAirQualityData(
      this._hass,
      this._config
    );

    const aqi = data.aqi;
    const info = this._aqiInfo(aqi, language);

    const pollutantName = (value) => {
      const map = {
        o3: "O₃",
        no2: "NO₂",
        so2: "SO₂",
        co: "CO",
        pm10: "PM10",
        pm25: "PM2.5",
        neph: "NEPH",
      };
      const key = String(value || "")
        .toLowerCase()
        .trim();
      return map[key] || value || "–";
    };

    const pollutant = (label, value) => `
      <div class="pollutant">
        <span class="extra-sub">${label}</span>
        <strong>${Number.isFinite(value) ? esc(formatValue(value, Number.isInteger(value) ? 0 : 1)) : "–"}</strong>
      </div>
    `;

    return `
      <div class="module-tint" style="background:${this._tint(aqiTint(aqi), "transparent")};border-radius:12px;padding:2px">
      <div class="aqi-hero"${data.entities.aqi ? ` data-more-info="${esc(data.entities.aqi)}"` : ""}>
        <div>
          <div class="aqi-number" style="color:${info[1]}">${Number.isFinite(aqi) ? Math.round(aqi) : "–"}</div>
          <div class="extra-sub" style="text-align:center">AQI</div>
        </div>
        <div>
          <div class="extra-value" style="color:${info[1]}">${esc(info[0])}</div>
          <div class="extra-sub">${esc(tr(language, "dominant_pollutant"))}</div>
          <div style="font-size:15px;font-weight:650;margin-top:3px">${esc(pollutantName(data.dominant))}</div>
        </div>
      </div>
      <div class="pollutants">
        ${pollutant("O₃", data.o3)}
        ${pollutant("NO₂", data.no2)}
        ${pollutant("PM2.5", data.pm25)}
        ${pollutant("PM10", data.pm10)}
      </div>
      ${data.station ? `<div class="extra-sub" style="margin-top:8px">${esc(data.station)}</div>` : ""}
      ${this._extraMeta(data, language)}
      </div>
    `;
  }

  _comparison(language) {
    const data = this._backend ? this._backend.comparison() : getComparisonData(
      this._hass,
      this._config
    );

    const consensus = [];
    if (data.consensus.temperature) {
      consensus.push(
        `<div class="consensus-chip"><b>${esc(tr(language, "consensus_temperature"))}</b> ${formatValue(data.consensus.temperature.value, 1)} °C</div>`
      );
    }
    if (data.consensus.wind) {
      consensus.push(
        `<div class="consensus-chip"><b>${esc(tr(language, "consensus_wind"))}</b> ${formatValue(data.consensus.wind.value, 1)} m/s</div>`
      );
    }

    const f = (value, decimals = 1) =>
      Number.isFinite(value)
        ? formatValue(value, decimals)
        : "–";

    const rows = data.providers.map((provider) => `
      <tr data-more-info="${esc(provider.entityId)}">
        <td>
          <span class="dot ${provider.freshness?.status || "unknown"}"></span>
          ${esc(provider.source)}
          ${provider.modelFamily ? `<div class="diag-sub">${esc(provider.modelFamily)}${provider.implementation ? ` · ${esc(provider.implementation)}` : ""}</div>` : ""}
        </td>
        <td>${f(provider.values.temperature, 1)}°</td>
        <td>${f(provider.values.wind_speed, 1)}</td>
        <td>${f(provider.values.pressure, 0)}</td>
        <td>${f(provider.values.cloud_coverage, 0)}%</td>
      </tr>
    `).join("");

    return `
      ${consensus.length ? `<div class="consensus-row">${consensus.join("")}</div>` : ""}
      <div class="comparison-wrap">
      <table class="comparison">
        <thead>
          <tr>
            <th>${esc(tr(language, "source"))}</th>
            <th>°C</th>
            <th>m/s</th>
            <th>mbar</th>
            <th>% ☁</th>
          </tr>
        </thead>
        <tbody>
          ${rows || `<tr><td colspan="5">${esc(tr(language, "no_data"))}</td></tr>`}
        </tbody>
      </table>
      </div>
    `;
  }

  _diagnostics(language) {
    const provider = this._resolver.baseProvider();
    const resolved = PARAMS.map((param) => ({
      param,
      reading: this._resolver.resolve(param),
    }));
    const available = resolved.filter(
      (item) => item.reading
    ).length;

    const usable=resolved.filter(({reading})=>reading&&["fresh","aging"].includes(reading.freshness?.status)).length;
    const health=this._backend?.providerHealth()||[];
    const healthRows=health.map(h=>{
      const dot={current:"fresh",stale:"stale",no_data:"stale",unknown:"unknown"}[h.state];
      const time=h.lastSuccess?Date.parse(h.lastSuccess):NaN;
      const stamp=Number.isFinite(time)?new Date(time).toLocaleString(language==="sv"?"sv-SE":"en-GB",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"–";
      const age=h.age===null?"–":formatValue(h.age,0)+" min";
      const ttl=h.ttl===null?"–":formatValue(h.ttl,0)+" min";
      return `<div class="diag-row" data-more-info="${esc(h.entityId)}"><div><div class="diag-name">${esc(h.source)}</div><div class="diag-sub">${esc(tr(language,"provider_last_success"))}: ${esc(stamp)}</div><div class="diag-sub">${esc(h.entityId)}</div></div><div class="diag-value"><div class="meta"><span class="dot ${dot}"></span>${esc(tr(language,"provider_status_"+h.state))}</div><div class="diag-sub">${esc(tr(language,"provider_data_age"))}: ${esc(age)}</div><div class="diag-sub">TTL: ${esc(ttl)}</div></div></div>`;
    }).join("");
    const rows = resolved.map(({ param, reading }) => {
      const value = reading
        ? esc(
            this._formatReading(
              param,
              reading,
              language
            )
          )
        : `<span style="color:var(--secondary-text-color)">${esc(
            tr(language, "missing")
          )}</span>`;

      const provenance = reading
        ? this._meta(reading, language)
        : '<div class="meta"><span class="dot unknown"></span></div>';

      return `
        <div class="diag-row">
          <div>
            <div class="diag-name">${esc(
              tr(language, param)
            )}</div>
            <div class="diag-sub">${esc(
              reading?.entityId || "—"
            )}</div>
          </div>
          <div class="diag-value">
            ${value}
            ${provenance}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="secondary" style="margin-bottom:8px">
        ${esc(tr(language, "data_coverage"))}: <b>${available}/${PARAMS.length}</b>
        · ${esc(provider.label)} · ${VERSION}<br>${esc(tr(language,"diagnostics_usable"))}: <b>${usable}/${PARAMS.length}</b>
      </div>
      ${healthRows?`<div class="diag" style="margin-bottom:10px"><div class="diag-name">${esc(tr(language,"provider_data_status"))}</div>${healthRows}</div>`:""}
      <div class="diag">${rows}</div>
    `;
  }

  _trafficWeather(language) {
    const r=this._traffic;
    if(r.status!=="ready" || !r.stations.length) {
      const key=r.status==="error"?"traffic_registry_error":r.status==="ready"?"traffic_no_stations":"traffic_loading";
      return `<div class="empty">${esc(tr(language,key))}</div>`;
    }
    const locale=language==="sv"?"sv-SE":"en-GB";
    const fmtTime=t=>t===null||!Number.isFinite(t)?"–":new Date(t).toLocaleString(locale,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"});
    const stations=r.stations.map(s=>{
      const t=readTimes(s,this._hass);
      const fields=[...TRAFFIC_FIELDS,...Object.keys(s.fields).filter(k=>k.startsWith("extra:")).map(k=>[k,null,"mdi:gauge"])];
      const read=k=>{
        const id=s.fields[k], st=trafficState(this._hass,id);
        const unit=st?.attributes?.unit_of_measurement || "";
        const n=st && String(st.state).trim()!=="" ? Number(st.state):NaN;
        let display="–";
        if(st && k==="precipitation") {
          const key="traffic_precip_"+st.state, translated=tr(language,key);
          display=translated===key?st.state:translated;
        } else if(Number.isFinite(n)) {
          display=k==="wind_direction" && unit==="°"?(windBearing(n,unit)===null?"–":windDirection(n,language)+" "+Math.round(n)+"°"):formatValue(n,["humidity","visible_distance"].includes(k)?0:k==="precipitation_amount"?2:1)+(unit?" "+unit:"");
        } else if(st && k.startsWith("extra:")) display=st.state;
        return {id,n,unit,display};
      };
      const compassFor=m=>{
        const bearing=windBearing(m.n,m.unit);
        return bearing===null?"":`<span class="traffic-compass" title="${esc(tr(language,"traffic_wind_from"))}"><ha-icon icon="mdi:arrow-up" style="transform:rotate(${bearing}deg)"></ha-icon></span>`;
      };
      const single=([k,label,icon])=>{
        const m=read(k);
        const visual=["road_temp","air_temp","dew_point"].includes(k)?trafficTemperatureVisual(m.n,m.unit,k==="road_temp"):null;
        const title=label?tr(language,label):this._hass.states[m.id]?.attributes?.friendly_name || m.id;
        const warning=visual?.warning ? `<div class="traffic-warning" style="color:var(--warning-color,#e5a000)"><ha-icon icon="mdi:alert-outline"></ha-icon>${esc(tr(language,"traffic_near_freezing"))}</div>` : "";
        return `<div class="tile traffic-tile" style="${visual?"background:"+this._tint(visual.tint):""}" data-more-info="${esc(m.id)}"><div class="tile-head"><ha-icon icon="${icon}" style="${visual?"color:"+visual.color:""}"></ha-icon>${esc(title)}</div><div class="tile-value">${k==="wind_direction"?compassFor(m):""}${esc(m.display)}</div>${warning}</div>`;
      };
      const grouped=new Set(["precipitation","precipitation_amount","wind_speed","wind_direction"]);
      const available=fields.filter(([k])=>s.fields[k]&&!grouped.has(k));
      const first=available.filter(([k])=>["road_temp","air_temp","dew_point"].includes(k)).map(single);
      const rest=available.filter(([k])=>!["road_temp","air_temp","dew_point"].includes(k)).map(single);
      const precip=read("precipitation"),amount=read("precipitation_amount"),wind=read("wind_speed"),dir=read("wind_direction");
      const combined=(primary,secondary,label,icon,secondaryMarkup="")=>{
        if(!primary.id&&!secondary.id)return "";
        const main=primary.id?primary:secondary;
        return `<div class="tile traffic-tile traffic-combined"><div class="tile-head" data-more-info="${esc(main.id)}"><ha-icon icon="${icon}"></ha-icon>${esc(tr(language,label))}</div><div class="tile-value" data-more-info="${esc(main.id)}">${!primary.id?secondaryMarkup:""}${esc(main.display)}</div>${primary.id&&secondary.id?`<div class="traffic-subvalue" data-more-info="${esc(secondary.id)}">${secondaryMarkup}${esc(secondary.display)}</div>`:""}</div>`;
      };
      const tiles=[...first,combined(amount,precip,"precipitation","mdi:weather-rainy"),combined(wind,dir,"wind_speed","mdi:weather-windy",compassFor(dir)),...rest].join("");
      const dot=this._config.show_freshness!==false?`<span class="dot ${t.status}"></span>`:"";
      const timeKey=t.basis==="measurement"?"traffic_measured":t.basis==="modified"?"traffic_modified":"traffic_ha_updated";
      const timestamp=t.basis==="measurement"?t.measured:t.basis==="modified"?t.modified:t.updated;
      const timeEntity=t.basis==="measurement"?s.fields.measure_time:t.basis==="modified"?s.fields.modified_time:null;
      const timeText=fmtTime(timestamp);
      const camera=matchCamera(s,r.cameras,this._config.traffic_cameras);
      const open=Boolean(camera&&this._trafficOpen.has(s.id));
      const toggle=camera?`<button class="traffic-camera-toggle" data-traffic-camera="${esc(s.id)}" aria-expanded="${open}" aria-label="${esc(tr(language,open?"traffic_camera_hide":"traffic_camera_show"))}" title="${esc(tr(language,open?"traffic_camera_hide":"traffic_camera_show"))}"><ha-icon icon="${open?"mdi:camera-off-outline":"mdi:camera-outline"}"></ha-icon></button>`:"";
      let panel="";
      if(open){
        const src=cameraPicture(camera,this._hass);
        const st=trafficState(this._hass,camera.entityId);
        const photo=Date.parse(trafficState(this._hass,camera.fields.photo_time)?.state);
        const direction=trafficState(this._hass,camera.fields.direction);
        const description=st?.attributes?.location||st?.attributes?.description||"";
        panel=`<div class="traffic-camera-panel"><div class="traffic-station-name">${esc(camera.name)}</div>${src?`<img data-traffic-image="${esc(s.id)}" data-more-info="${esc(camera.entityId)}" data-src="${esc(src)}" alt="${esc(camera.name)}"><div class="traffic-camera-error" hidden>${esc(tr(language,"traffic_camera_unavailable"))}</div>`:`<div class="traffic-camera-error">${esc(tr(language,"traffic_camera_unavailable"))}</div>`}<div class="traffic-meta">${esc(tr(language,"traffic_photo_time"))}: ${esc(fmtTime(photo))}${direction?" · "+esc(tr(language,"traffic_camera_direction"))+": "+esc(direction.state)+"°":""}</div>${description?`<div class="traffic-camera-description">${esc(description)}</div>`:""}</div>`;
      }
      const secondTime=t.basis==="measurement"&&s.fields.modified_time?`<div class="traffic-meta" data-more-info="${esc(s.fields.modified_time)}">${esc(tr(language,"traffic_modified"))}: ${esc(fmtTime(t.modified))}</div>`:"";
      return `<div class="traffic-station"><div class="traffic-station-name"><span>${esc(s.name)}</span><div class="traffic-station-tools"><span class="traffic-meta" title="${esc(tr(language,timeKey))}" ${timeEntity?`data-more-info="${esc(timeEntity)}"`:""}>${dot}${esc(timeText)}</span>${toggle}</div></div><div class="traffic-grid">${tiles}</div>${secondTime}${panel}</div>`;
    }).join("");
    return stations+`<div class="traffic-attribution">Data provided by Trafikverket</div>`;
  }

  _headerSummary(view, language, riskData) {
    const t = key => tr(language, key);
    const item = (text, color = "", status = null) => ({ text, color, status });
    const text = value => value ? [item(value)] : [];
    const reading = (param, r) => Number.isFinite(r?.value)
      ? item(this._formatReading(param, r, language), "", r.freshness?.status)
      : null;
    const seriesRange = (series, daily = false) => {
      const entries = daily ? (series?.forecast || []).slice(0, 7) : (series?.forecast || []);
      const values = entries.flatMap(e => daily ? [e.temperature, e.templow] : [e.temperature]);
      const range = formatRange(values, "°C");
      return range ? [item(range, "", series?.freshness?.status)] : [];
    };

    switch (view) {
      case "temperature":
      case "precipitation":
        return seriesRange(this._hourlySeries());
      case "forecast":
        return seriesRange(this._forecast.get("daily"), true);
      case "wind": {
        const wind = this._resolver.resolve("wind_speed");
        const bearing = this._resolver.resolve("wind_bearing");
        const values = [];
        if (Number.isFinite(bearing?.value)) values.push(item(windDirection(bearing.value, language), "", bearing.freshness?.status));
        if (Number.isFinite(wind?.value)) values.push(reading("wind_speed", wind));
        return values;
      }
      case "pressure": {
        const pressure = this._resolver.resolve("pressure");
        const result = reading("pressure", pressure);
        if (!result) return [];
        const forecast = (this._hourlySeries()?.forecast || []).map(e => e.pressure).filter(Number.isFinite);
        if (forecast.length > 1) {
          const delta = forecast.at(-1) - forecast[0];
          result.text += delta >= 1 ? " ↗" : delta <= -1 ? " ↘" : " →";
        }
        return [result];
      }
      case "sky": {
        const data = getSkyData(this._hass, this._config);
        const values = [];
        if (Number.isFinite(data.uv?.value)) values.push(item("UV " + formatValue(data.uv.value, 1), uvVisual(data.uv.value).color, data.uv.freshness?.status));
        if (Number.isFinite(data.aurora?.value)) values.push(item(t("aurora") + " " + Math.round(data.aurora.value) + " %", auroraVisual(data.aurora.value).color, data.aurora.freshness?.status));
        if (!values.length && ["above_horizon", "below_horizon"].includes(data.sun?.state)) values.push(item(t("sun") + " · " + t(data.sun.state === "above_horizon" ? "sun_up" : "sun_down")));
        return values;
      }
      case "risks": {
        const { frost, fire, thunder } = riskData || this._riskData();
        const frostKeys = ["risk_none", "risk_low", "risk_elevated", "risk_high", "risk_very_high"];
        const frostKnown = frost.available && Number.isInteger(frost.level) && frostKeys[frost.level];
        const entries = [];
        if (frostKnown && frost.level > 0) entries.push(item(t("frost_ice") + " · " + t(frostKeys[frost.level]), frostVisual(frost.level).color, frost.freshness?.status));
        if (thunder.available && thunder.active) {
          const severity = thunder.value >= 70 ? ["risk_high", "#e53935"] : thunder.value >= 40 ? ["risk_elevated", "#fb8c00"] : ["risk_low", "#f9a825"];
          entries.push(item(t("thunder") + " · " + t(severity[0]), severity[1], thunder.freshness?.status));
        }
        if (fire.available && Number.isFinite(fire.index) && fire.index >= 5) {
          const info = this._fireInfo(fire.index, language);
          entries.push(item(t("fire_risk") + " · " + info.level, info.color, fire.freshness?.status));
        }
        // Never imply all risks are known if any source is missing.
        if (entries.length) return entries;
        if (frostKnown && thunder.available && fire.available && Number.isFinite(fire.index)) return [item(t("header_low_risk"), "#43a047", ["stale", "unknown", "aging", "fresh"].find(status => [frost, thunder, fire].some(r => (r.freshness?.status || "unknown") === status)))];
        if (frostKnown) return [item(t("frost_ice") + " · " + t(frostKeys[frost.level]), frostVisual(frost.level).color, frost.freshness?.status)];
        return text(t("missing"));
      }
      case "alerts": {
        const data = getAlertsData(this._hass, this._config);
        if (!data.available) return [];
        const color = ["RED", "RÖD"].includes(data.severity) ? "#e53935" : data.severity === "ORANGE" ? "#fb8c00" : "#f9a825";
        if (data.warnings > 0) return [item(data.warnings + " " + t("warnings"), color, data.freshness?.status)];
        if (data.messagesCount > 0) return [item(data.messagesCount + " " + t("messages"), "", data.freshness?.status)];
        return [item(t("no_active_alerts"), "#43a047", data.freshness?.status)];
      }
      case "air_quality": {
        const data = getAirQualityData(this._hass, this._config);
        const [label, color] = this._aqiInfo(data.aqi, language);
        return Number.isFinite(data.aqi) ? [item("AQI " + Math.round(data.aqi) + " · " + label, color, data.freshness?.status)] : [];
      }
      case "comparison": {
        const data = this._backend ? this._backend.comparison() : getComparisonData(this._hass, this._config);
        const values = [];
        if (Number.isFinite(data.consensus.temperature?.value)) values.push(item(formatValue(data.consensus.temperature.value, 1) + " °C", "", data.consensus.temperature.freshness?.status));
        if (Number.isFinite(data.consensus.wind?.value)) values.push(item(formatValue(data.consensus.wind.value, 1) + " m/s", "", data.consensus.wind.freshness?.status));
        return values.length ? values : text(data.providers.length ? data.providers.length + " " + t("header_sources") : "");
      }
      case "diagnostics": {
        const resolved = PARAMS.map(p => this._resolver.resolve(p));
        const usable = resolved.filter(r => r && ["fresh", "aging"].includes(r.freshness?.status)).length;
        return [item(usable + "/" + PARAMS.length + " " + t("header_usable"), usable === PARAMS.length ? "#43a047" : "#f9a825")];
      }
      case "traffic_weather": {
        if (this._traffic.status !== "ready") return text(t(this._traffic.status === "error" ? "traffic_registry_error" : "traffic_loading"));
        const stations = this._traffic.stations;
        if (!stations.length) return text(t("traffic_no_stations"));
        const values = stations.map(s => {
          const state = trafficState(this._hass, s.fields.road_temp);
          return state && String(state.state).trim() ? temperatureC(Number(state.state), state.attributes?.unit_of_measurement) : null;
        });
        const range = formatRange(values, "°C", 1);
        const statuses = stations.map(s => readTimes(s, this._hass).status);
        const status = ["stale", "unknown", "aging", "fresh"].find(s => statuses.includes(s));
        return [item(stations.length + " " + t("header_stations")), ...(range ? [item(range, values.some(v => Number.isFinite(v) && v >= 0 && v <= 0.5) ? "#f9a825" : "", status)] : [])];
      }
      default: return [];
    }
  }

  _cardHeader(view, language, riskData) {
    const title = tr(language, "view_" + view);
    const summary = this._headerSummary(view, language, riskData);
    const values = (summary.length ? summary : [{ text: tr(language, "missing") }]).map(({text, color, status}) => {
      const dot = this._config.show_freshness !== false && ["fresh", "aging", "stale", "unknown"].includes(status)
        ? `<span class="dot ${status}" title="${esc(tr(language, status))}"></span>` : "";
      return `<span class="card-toggle-value"${color ? ` style="color:${color}"` : ""}>${dot}<span>${esc(text)}</span></span>`;
    }).join("");
    return `<button type="button" class="card-toggle" data-card-toggle aria-expanded="${this._expanded}" aria-controls="card-details">
      <ha-icon class="card-toggle-icon" icon="${VIEW_ICONS[view]}" aria-hidden="true"></ha-icon>
      <span class="card-toggle-label">${esc(title)}</span>
      <span class="card-toggle-values">${values}</span>
      <ha-icon class="card-chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
    </button>`;
  }

  _render() {
    const traffic = this._config?.view === "traffic_weather";
    if (!this._hass || (!traffic && ((!backendMode(this._config) && !this._config?.weather_entity) || !this._resolver))) {
      return;
    }

    const language = languageFor(this._hass);
    const view = this._config.view || "overview";

    let body = "";
    const expandable = collapsible(view);
    const riskData = view === "risks" ? this._riskData() : null;

    if (!expandable || this._expanded) {
      if (view === "traffic_weather") body = this._trafficWeather(language);
      else if (view === "temperature") body = this._temperatureForecast(language);
      else if (view === "precipitation") body = this._precipitationForecast(language);
      else if (view === "forecast") body = this._dailyForecast(language);
      else if (view === "wind") body = this._wind(language);
      else if (view === "pressure") body = this._pressure(language);
      else if (view === "sky") body = this._sky(language);
      else if (view === "risks") body = this._risks(language, riskData);
      else if (view === "alerts") body = this._alerts(language);
      else if (view === "air_quality") body = this._airQuality(language);
      else if (view === "comparison") body = this._comparison(language);
      else if (view === "diagnostics") body = this._diagnostics(language);
      else body = this._overview(language);
    }
    if (expandable) {
      body = this._cardHeader(view, language, riskData)
        + `<div class="card-details" id="card-details" ${this._expanded ? "" : "hidden"}>${body}</div>`;
    }

    this.style.removeProperty("display");

    let cardStyle = "";
    if (
      view === "overview" &&
      this._config.dynamic_backgrounds !== false
    ) {
      const temperature =
        this._resolver.resolve("temperature");
      const visual =
        overviewTemperatureVisual(
          temperature?.value
        );
      cardStyle =
        `background:${tintBackground(
          visual.tint,
          "var(--ha-card-background,var(--card-background-color))"
        )}`;
    }

    const previousImages=new Map([...this.shadowRoot.querySelectorAll("img[data-traffic-image]")].map(img=>[img.dataset.trafficImage,img]));
    const restoreHeaderFocus = this.shadowRoot.activeElement?.hasAttribute("data-card-toggle");
    this.shadowRoot.innerHTML =
      `<style>${CSS}</style><ha-card class="${expandable ? "expandable" : ""}" style="${cardStyle}">${body}</ha-card>`;
    if (restoreHeaderFocus) this.shadowRoot.querySelector("[data-card-toggle]")?.focus({ preventScroll: true });
    for(const img of this.shadowRoot.querySelectorAll("img[data-traffic-image]")){
      const old=previousImages.get(img.dataset.trafficImage);
      const error=img.nextElementSibling;
      const updateError=failed=>{img.hidden=failed;if(error)error.hidden=!failed;};
      if(old&&old.getAttribute("src")===img.dataset.src){
        img.replaceWith(old);
        old.onload=()=>{old.hidden=false;if(error)error.hidden=true;};
        old.onerror=()=>{old.hidden=true;if(error)error.hidden=false;};
        if(old.complete&&old.naturalWidth===0){old.hidden=true;if(error)error.hidden=false;}
      }else{
        img.onload=()=>updateError(false);img.onerror=()=>updateError(true);
        img.src=img.dataset.src;
      }
    }
  }
}
