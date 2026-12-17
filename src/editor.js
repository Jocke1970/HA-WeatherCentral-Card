import { collapsible } from "./expansion.js";
import { regionalModuleOptions } from "./regional.js";
import { TrafficReader } from "./traffic.js";
import { languageFor, tr } from "./i18n.js";
import { EXTRA_DEFAULTS } from "./extras.js";
import { backendMode } from "./backend.js";

const EDITOR_PARAMS = [
  "temperature",
  "apparent_temperature",
  "humidity",
  "cloud_coverage",
  "wind_speed",
  "wind_gust",
  "pressure",
  "visibility",
  "dew_point",
  "precipitation",
];

const EXTRA_FIELDS = [
  ["sun_entity", "editor_sun"],
  ["moon_entity", "editor_moon"],
  ["uv_entity", "editor_uv"],
  ["aurora_entity", "editor_aurora"],
  ["frost_risk_entity", "editor_frost"],
  ["road_temperature_entity", "editor_road_temperature"],
  ["fire_risk_entity", "editor_fire"],
  ["thunder_risk_entity", "editor_thunder"],
  ["alerts_status_entity", "editor_alerts_status"],
  ["alerts_entity", "editor_alerts"],
  ["aqi_entity", "editor_aqi"],
  ["dominant_pollutant_entity", "editor_dominant"],
  ["ozone_entity", "editor_ozone"],
  ["no2_entity", "editor_no2"],
  ["pm25_entity", "editor_pm25"],
  ["pm10_entity", "editor_pm10"],
];


const CSS = `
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
`;

export class WeatherCentralCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._config = {};
    this._rendered = false;
    this._regionalSignature="";
    this._traffic = new TrafficReader(() => {
      if(this._config?.view==="traffic_weather"){
        const signature=JSON.stringify([this._traffic.stations,this._traffic.cameras,this._traffic.status]);
        if(signature!==this._regionalSignature){this._regionalSignature=signature;this._render();}
      } else {
        this._syncRegionalOptions();
      }
    });

    this.shadowRoot.addEventListener(
      "change",
      (event) => this._onChange(event)
    );

    this.shadowRoot.addEventListener(
      "value-changed",
      (event) => this._onValueChanged(event)
    );
  }

  set hass(hass) {
    this._hass = hass;
    this._traffic.refresh(hass);

    if (!this._rendered) {
      this._render();
    } else {
      this._syncPickers();
      this._syncRegionalOptions();
    }
  }

  get hass() {
    return this._hass;
  }

  setConfig(config) {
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
      ...(config || {}),
    };

    this._traffic.refresh(this._hass);
    this._render();
  }

  connectedCallback(){this._traffic.refresh(this._hass);}
  disconnectedCallback(){this._traffic.disconnect();this._regionalSignature="";}

  _regionalOptions(){
    return regionalModuleOptions(this._hass,this._traffic.modules,this._config?.view);
  }

  _regionalOptionMarkup(language){
    return this._regionalOptions().filter(m=>m.visible).map(m=>
      `<option data-regional-view="${m.id}" value="${m.view}" ${this._config.view===m.view?"selected":""}>${tr(language,m.labelKey)}</option>`
    ).join("");
  }

  _syncRegionalOptions(){
    const select=this.shadowRoot.querySelector('select[data-field="view"]');
    if(!select)return;
    const language=languageFor(this._hass);
    const modules=this._regionalOptions();
    const visible=modules.filter(m=>m.visible);
    const desired=visible.map(m=>m.view);
    const existing=[...select.querySelectorAll("option[data-regional-view]")];
    if(existing.map(o=>o.value).join("|")!==desired.join("|")){
      const selected=this._config.view;
      existing.forEach(o=>o.remove());
      const anchor=[...select.options].find(o=>o.value==="diagnostics");
      for(const module of visible){
        const option=select.ownerDocument.createElement("option");
        option.dataset.regionalView=module.id;
        option.value=module.view;option.textContent=tr(language,module.labelKey);
        select.insertBefore(option,anchor||null);
      }
      select.value=selected;
    }
    const hint=this.shadowRoot.querySelector("[data-regional-hint]");
    if(hint){
      const missing=this._traffic.status==="ready"?modules.filter(m=>m.local&&!m.available&&!m.visible):[];
      hint.textContent=missing.map(m=>tr(language,m.setupHintKey)).join(" ");
      hint.hidden=!missing.length;
    }
  }

  _emit(next) {
    this._config = next;

    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: { ...next } },
        bubbles: true,
        composed: true,
      })
    );
  }

  _setField(field, value) {
    const next = { ...this._config };

    if (value === "" || value == null) {
      delete next[field];
    } else {
      next[field] = value;
    }

    this._emit(next);
  }

  _setOverviewMetric(index, value) {
    const next = JSON.parse(
      JSON.stringify(this._config || {})
    );

    const defaults = [
      "humidity",
      "cloud_coverage",
      "dew_point",
      "precipitation",
    ];

    const metrics = Array.isArray(
      next.overview_metrics
    )
      ? [...next.overview_metrics]
      : [...defaults];

    metrics[index] = value;
    next.overview_metrics = metrics.slice(0, 4);

    this._emit(next);
  }

  _setParam(param, field, value) {
    const next = JSON.parse(
      JSON.stringify(this._config || {})
    );

    next.parameters ||= {};
    next.parameters[param] ||= {};

    if (field === "primary") {
      if (value) {
        next.parameters[param].primary = value;
      } else {
        delete next.parameters[param].primary;
      }
    } else if (field === "fallback1") {
      next.parameters[param].fallbacks = value
        ? [value]
        : [];

      if (!value) {
        delete next.parameters[param].fallbacks;
      }
    }

    if (
      !next.parameters[param].primary &&
      !(next.parameters[param].fallbacks || []).length
    ) {
      delete next.parameters[param];
    }

    if (!Object.keys(next.parameters).length) {
      delete next.parameters;
    }

    this._emit(next);
  }

  _onChange(event) {
    const element = event.target;
    const field = element?.dataset?.field;

    if (!field && !element?.dataset?.trafficStation) return;

    if(element?.dataset?.trafficStation){
      const id=element.dataset.trafficStation;
      const overrides={...(this._config.traffic_cameras||{})};
      if(element.value==="") delete overrides[id]; else overrides[id]=element.value;
      const next={...this._config,traffic_cameras:overrides};
      if(!Object.keys(overrides).length) delete next.traffic_cameras;
      this._emit(next);return;
    }
    if (element?.dataset?.overviewIndex != null) {
      this._setOverviewMetric(
        Number(element.dataset.overviewIndex),
        element.value
      );
      return;
    }

    if (
      element?.dataset?.param ||
      element?.tagName?.toLowerCase() === "ha-entity-picker"
    ) {
      return;
    }

    if (
      ["show_sources", "show_freshness", "use_fallbacks", "dynamic_backgrounds", "start_expanded", "remember_expanded"].includes(field)
    ) {
      this._setField(field, Boolean(element.checked));
      return;
    }

    this._setField(field, element.value);
    if (field === "data_mode" || field === "view") this._render();
  }

  _onValueChanged(event) {
    const element = event.target;
    const field = element?.dataset?.field;
    const param = element?.dataset?.param;
    const value = event.detail?.value || "";

    if (param && field) {
      this._setParam(param, field, value);
    } else if (field) {
      this._setField(field, value);
    }
  }

  _picker(field, value, param = null) {
    return `
      <ha-entity-picker
        data-field="${field}"
        ${param ? `data-param="${param}"` : ""}
        value="${value || ""}"
      ></ha-entity-picker>
    `;
  }

  _syncPickers() {
    this.shadowRoot
      .querySelectorAll("ha-entity-picker")
      .forEach((picker) => {
        picker.hass = this._hass;

        const field = picker.dataset.field;

        if (
          field === "weather_entity" ||
          field.startsWith("fallback_weather")
        ) {
          picker.includeDomains = ["weather"];
        } else if (field.startsWith("backend_")) {
          picker.includeDomains = ["sensor"];
        }
      });
  }

  _expansionOptions(config, language) {
    if (!collapsible(config.view)) return "";
    return `
      <label class="toggle"><span>${tr(language, "editor_start_expanded")}</span><input data-field="start_expanded" type="checkbox" ${config.start_expanded === true ? "checked" : ""}></label>
      <label class="toggle"><span>${tr(language, "editor_remember_expanded")}</span><input data-field="remember_expanded" type="checkbox" ${config.remember_expanded === true ? "checked" : ""}></label>
      <div class="hint">${tr(language, "editor_expansion_hint")}</div>
    `;
  }

  _render() {
    const language = languageFor(this._hass);
    const config = this._config || {};
    const traffic = config.view === "traffic_weather";
    const backend = backendMode(config);

    const metricOptions = [
      "humidity",
      "cloud_coverage",
      "dew_point",
      "precipitation",
      "wind_speed",
      "wind_gust",
      "visibility",
      "pressure",
    ];

    const overviewMetrics = (
      Array.isArray(config.overview_metrics)
        ? config.overview_metrics
        : [
            "humidity",
            "cloud_coverage",
            "dew_point",
            "precipitation",
          ]
    ).slice(0, 4);

    const overviewMetricEditors =
      overviewMetrics.map((selected, index) => `
        <div class="row">
          <label>${tr(
            language,
            "editor_overview_metric"
          )} ${index + 1}</label>
          <select
            data-field="overview_metric_${index}"
            data-overview-index="${index}"
          >
            ${metricOptions.map((param) => `
              <option
                value="${param}"
                ${selected === param ? "selected" : ""}
              >
                ${tr(language, param)}
              </option>
            `).join("")}
          </select>
        </div>
      `).join("");

    const extras = EXTRA_FIELDS.filter(([field]) => !backend || !["frost_risk_entity", "road_temperature_entity"].includes(field)).map(([field, labelKey]) => {
      const configured = config[field];
      const fallback = EXTRA_DEFAULTS[field];
      const autoValue =
        configured ||
        (
          fallback &&
          this._hass?.states?.[fallback]
            ? fallback
            : ""
        );

      return `
        <div class="param">
          <div class="param-title">${tr(language, labelKey)}</div>
          ${this._picker(field, autoValue)}
        </div>
      `;
    }).join("");

    const advanced = EDITOR_PARAMS.map((param) => {
      const parameterConfig =
        config.parameters?.[param] || {};

      return `
        <div class="param">
          <div class="param-title">${tr(
            language,
            param
          )}</div>
          <div class="cols">
            <div class="row">
              <label>${tr(
                language,
                "editor_primary"
              )}</label>
              ${this._picker(
                "primary",
                parameterConfig.primary,
                param
              )}
            </div>
            <div class="row">
              <label>${tr(
                language,
                "editor_fallback1"
              )}</label>
              ${this._picker(
                "fallback1",
                parameterConfig.fallbacks?.[0],
                param
              )}
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (traffic) {
      this._traffic.refresh(this._hass);
      const safe=value=>String(value??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
      const cameraRows=this._traffic.stations.map(s=>{
        const selected=config.traffic_cameras?.[s.id]||"";
        const options=this._traffic.cameras.map(c=>`<option value="${safe(c.entityId)}" ${selected===c.entityId?"selected":""}>${safe(c.name)}</option>`).join("");
        const missing=selected&&selected!=="none"&&!this._traffic.cameras.some(c=>c.entityId===selected)?`<option value="${safe(selected)}" selected>${safe(selected)}</option>`:"";
        return `<div class="row"><label>${safe(s.name)}</label><select data-traffic-station="${safe(s.id)}"><option value="">${tr(language,"traffic_camera_auto")}</option><option value="none" ${selected==="none"?"selected":""}>${tr(language,"traffic_camera_none")}</option>${options}${missing}</select></div>`;
      }).join("");
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="wrap">        <div class="row">
          <label>${tr(language, "editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${config.view === "overview" ? "selected" : ""}>
              ${tr(language, "view_overview")}
            </option>
            <option value="temperature" ${config.view === "temperature" ? "selected" : ""}>
              ${tr(language, "view_temperature")}
            </option>
            <option value="precipitation" ${config.view === "precipitation" ? "selected" : ""}>
              ${tr(language, "view_precipitation")}
            </option>
            <option value="forecast" ${config.view === "forecast" ? "selected" : ""}>
              ${tr(language, "view_forecast")}
            </option>
            <option value="wind" ${config.view === "wind" ? "selected" : ""}>
              ${tr(language, "view_wind")}
            </option>
            <option value="pressure" ${config.view === "pressure" ? "selected" : ""}>
              ${tr(language, "view_pressure")}
            </option>
            <option value="sky" ${config.view === "sky" ? "selected" : ""}>
              ${tr(language, "view_sky")}
            </option>
            <option value="risks" ${config.view === "risks" ? "selected" : ""}>
              ${tr(language, "view_risks")}
            </option>
            <option value="alerts" ${config.view === "alerts" ? "selected" : ""}>
              ${tr(language, "view_alerts")}
            </option>
            <option value="air_quality" ${config.view === "air_quality" ? "selected" : ""}>
              ${tr(language, "view_air_quality")}
            </option>
            <option value="comparison" ${config.view === "comparison" ? "selected" : ""}>
              ${tr(language, "view_comparison")}
            </option>
            ${this._regionalOptionMarkup(language)}
            <option value="diagnostics" ${config.view === "diagnostics" ? "selected" : ""}>
              ${tr(language, "view_diagnostics")}
            </option>
          </select>
        </div>
      ${this._expansionOptions(config, language)}<div class="hint">${tr(language,"traffic_editor_hint")}</div><div class="toggle"><span>${tr(language,"editor_freshness")}</span><input data-field="show_freshness" type="checkbox" ${config.show_freshness!==false?"checked":""}></div><div class="toggle"><span>${tr(language,"editor_dynamic_backgrounds")}</span><input data-field="dynamic_backgrounds" type="checkbox" ${config.dynamic_backgrounds!==false?"checked":""}></div><details><summary>${tr(language,"traffic_camera_settings")}</summary>${cameraRows}</details></div>`;
      this._rendered=true;
      this._syncRegionalOptions();
      return;
    }
    this.shadowRoot.innerHTML = `
      <style>${CSS}</style>
      <div class="wrap">
        <div class="row">
          <label>${language === "sv" ? "Datakälla" : "Data mode"}</label>
          <select data-field="data_mode">
            <option value="legacy" ${!backend ? "selected" : ""}>${language === "sv" ? "Befintlig konfiguration" : "Legacy configuration"}</option>
            <option value="backend" ${backend ? "selected" : ""}>WeatherCentral (Python)</option>
          </select>
        </div>
        ${backend ? `
          <div class="hint">${language === "sv" ? "Välj väderkällor och vägtemperatur i integrationen. Entiteter identifieras automatiskt; välj endast manuellt vid behov." : "Configure weather sources and road temperature in the integration. Entities are detected automatically; select manually only if needed."}</div>
          <details><summary>${language === "sv" ? "Backend-entiteter (valfritt)" : "Backend entities (optional)"}</summary>
          ${["snapshot","hourly","daily","frost"].map(kind => `<div class="row"><label>${kind}</label>${this._picker("backend_" + kind + "_entity", config["backend_" + kind + "_entity"])}</div>`).join("")}
          </details>
        ` : `<div class="row">
          <label>${tr(language, "editor_weather")}</label>
          ${this._picker("weather_entity", config.weather_entity)}
        </div>`}

        <details>
          <summary>${tr(
            language,
            "editor_overview"
          )}</summary>
          <div class="hint">${tr(
            language,
            "editor_overview_hint"
          )}</div>
          <div class="cols">
            ${overviewMetricEditors}
          </div>
          <div class="row" style="margin-top:10px">
            <label>${tr(
              language,
              "editor_summary_entity"
            )}</label>
            ${this._picker(
              "summary_entity",
              config.summary_entity
            )}
          </div>
        </details>

        <div class="row">
          <label>${tr(language, "editor_view")}</label>
          <select data-field="view">
            <option value="overview" ${config.view === "overview" ? "selected" : ""}>
              ${tr(language, "view_overview")}
            </option>
            <option value="temperature" ${config.view === "temperature" ? "selected" : ""}>
              ${tr(language, "view_temperature")}
            </option>
            <option value="precipitation" ${config.view === "precipitation" ? "selected" : ""}>
              ${tr(language, "view_precipitation")}
            </option>
            <option value="forecast" ${config.view === "forecast" ? "selected" : ""}>
              ${tr(language, "view_forecast")}
            </option>
            <option value="wind" ${config.view === "wind" ? "selected" : ""}>
              ${tr(language, "view_wind")}
            </option>
            <option value="pressure" ${config.view === "pressure" ? "selected" : ""}>
              ${tr(language, "view_pressure")}
            </option>
            <option value="sky" ${config.view === "sky" ? "selected" : ""}>
              ${tr(language, "view_sky")}
            </option>
            <option value="risks" ${config.view === "risks" ? "selected" : ""}>
              ${tr(language, "view_risks")}
            </option>
            <option value="alerts" ${config.view === "alerts" ? "selected" : ""}>
              ${tr(language, "view_alerts")}
            </option>
            <option value="air_quality" ${config.view === "air_quality" ? "selected" : ""}>
              ${tr(language, "view_air_quality")}
            </option>
            <option value="comparison" ${config.view === "comparison" ? "selected" : ""}>
              ${tr(language, "view_comparison")}
            </option>
            ${this._regionalOptionMarkup(language)}
            <option value="diagnostics" ${config.view === "diagnostics" ? "selected" : ""}>
              ${tr(language, "view_diagnostics")}
            </option>
          </select>
        </div>

        ${this._expansionOptions(config, language)}
        <div class="hint" data-regional-hint hidden></div>

        <div class="toggle">
          <span>${tr(language, "editor_sources")}</span>
          <input
            data-field="show_sources"
            type="checkbox"
            ${config.show_sources !== false ? "checked" : ""}
          >
        </div>

        <div class="toggle">
          <span>${tr(language, "editor_freshness")}</span>
          <input
            data-field="show_freshness"
            type="checkbox"
            ${config.show_freshness !== false ? "checked" : ""}
          >
        </div>

        ${backend ? "" : `        <div class="toggle">
          <span>${tr(language, "editor_fallbacks")}</span>
          <input
            data-field="use_fallbacks"
            type="checkbox"
            ${config.use_fallbacks !== false ? "checked" : ""}
          >
        </div>`}

        <div class="toggle">
          <span>${tr(language, "editor_dynamic_backgrounds")}</span>
          <input
            data-field="dynamic_backgrounds"
            type="checkbox"
            ${config.dynamic_backgrounds !== false ? "checked" : ""}
          >
        </div>

        ${backend ? "" : `        <div class="cols">
          <div class="row">
            <label>${tr(
              language,
              "editor_fallback1"
            )} · weather</label>
            ${this._picker(
              "fallback_weather_1",
              config.fallback_weather_1
            )}
          </div>

          <div class="row">
            <label>${tr(
              language,
              "editor_fallback2"
            )} · weather</label>
            ${this._picker(
              "fallback_weather_2",
              config.fallback_weather_2
            )}
          </div>
        </div>

        <details>
          <summary>${tr(
            language,
            "editor_advanced"
          )}</summary>
          <div class="hint">${tr(
            language,
            "editor_hint"
          )}</div>
          ${advanced}
        </details>`}

        <details>
          <summary>${tr(
            language,
            "editor_extra_sources"
          )}</summary>
          <div class="hint">${tr(
            language,
            "editor_extra_hint"
          )}</div>
          ${extras}
        </details>
      </div>
    `;

    this._rendered = true;
    this._syncPickers();
    this._syncRegionalOptions();
  }
}
