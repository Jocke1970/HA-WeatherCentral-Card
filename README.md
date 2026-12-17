# HA-WeatherCentral-Card

Home Assistant Lovelace weather card with multiple views, source provenance and freshness indicators.

**2026.12.0b7 — experimental card beta with [HA-WeatherCentral](https://github.com/Jocke1970/HA-WeatherCentral).** Main remains at the initial beta.

## Install / update

In HACS install Weather Central Card as a Dashboard custom repository (if not already installed), enable pre-releases and select `2026.12.0b7`. Install WeatherCentral Integration `2026.12.0b3` separately for Python mode; restart HA after installing the integration. Refresh the browser after the card update.

Existing cards without `data_mode` retain their existing legacy configuration. Create a separate test card before changing production dashboards.

```yaml
type: custom:weather-central-card
data_mode: backend
view: overview
```

Choose **WeatherCentral (Python)** in the visual editor. The integration owns weather sources, fallback, overrides, consensus and road temperature. The card detects the snapshot, hourly forecast, daily forecast and frost entities; optional `backend_snapshot_entity`, `backend_hourly_entity`, `backend_daily_entity`, `backend_frost_entity` select explicitly if renamed or ambiguous.

## Views

`overview`, `temperature`, `precipitation` (12-hour forecast), `forecast`, `wind`, `pressure`, `sky`, `risks`, `alerts`, `air_quality`, `comparison`, `diagnostics`.

The card consumes backend current values, forecasts, frost risk and comparison/consensus. Sky, fire and thunder risk, alerts and air quality retain existing optional external adapters. Their entities can still be selected in the editor.

## Compact, expandable views (2026.12.0b7)

Every view except `overview` starts collapsed with a live, right-aligned summary. Click or keyboard-activate the entire header to open the existing details. Risk and alert severity colors remain visible when dynamic backgrounds are disabled. The overview is always expanded.

In each card's visual editor, use **Start expanded** and optionally **Remember open/closed state**. For YAML:

```yaml
type: custom:weather-central-card
data_mode: backend
view: risks
start_expanded: false        # default
remember_expanded: false     # default
```

Set `start_expanded: true` on any view to open it by default. With `remember_expanded: true`, the last user-selected state takes precedence on that browser and dashboard page. Identical configurations on one page share the stored state; optionally specify a unique `expansion_id` per card to distinguish them. Browser storage is optional and a blocked store falls back to the configured default. A collapsed card does not render detailed charts, tables or camera images, but continues to receive weather updates for its summary. No backend changes or YAML migration required.

## Legacy mode and rollback

```yaml
type: custom:weather-central-card
data_mode: legacy
weather_entity: weather.smhi_local
view: overview
```

Use the existing base weather entity and per-card configuration. No existing YAML or statistics should be removed until the new integration, card and history sensors have been verified in HA. Missing backend values never silently trigger legacy calculations.

## Development

`dev` → `beta` → `main`. CI tests and builds the single-file card; the release workflow publishes a prerelease asset. Full HA visual testing is pending. See [architecture](ARCHITECTURE.md), [changelog](CHANGELOG.md) and [migration checklist](https://github.com/Jocke1970/HA_Garaget/blob/dev/docs/weathercentral-migration.md).

## Road weather
```yaml
type: custom:weather-central-card
view: traffic_weather
```
Separate optional view of enabled native Trafikverket weather station sensors. Stations are discovered through the HA entity and device registries, independently of WeatherCentral weather sources and forecasts. All enabled native measurements are displayed; measurement time and modified time are distinct, with HA state-update time explicitly labeled as fallback. Disabled sensors are omitted. Missing states are shown as missing, not zero. Registry discovery refreshes at most once per minute on HA updates. No external API or inferred road-risk calculation. Attribution: Data provided by Trafikverket. Introduced in 2026.12.0b2; runtime verification pending. When measurement time is absent, use modification time as a separately labeled freshness basis before falling back to HA state-update time.

Road weather UI polish (2026.12.0b3): responsive compact grid, temperature-dependent tints (obey dynamic_backgrounds), and compass arrow pointing toward the meteorological wind-from bearing. Temperature colors indicate temperature only, not verified ice risk.

Road temperatures from 0 to +0.5 °C inclusive show a near-freezing warning. Negative temperatures remain blue. This is a temperature cue, not proof of slippery roads.

## Road weather cameras (2026.12.0b4)
Native Trafikverket Camera entities are matched to stations by exact normalized names (including optional Trafikplats prefix). Ambiguous matches are left unassigned; the visual editor supports manual selection or none, stored in traffic_cameras by station device ID. Click the station camera button to expand the latest local HA camera proxy image; click the image for HA more-info. Photo time and camera direction are distinct from weather measurements; no external image URLs or stored tokens. Pictures are not requested while closed. Combined wind and precipitation tiles retain native sensor more-info targets. Runtime testing pending.

## Optional regional modules (2026.12.0b5)
WeatherCentral remains international. The card editor discovers enabled station sensors by native HA registry platform. The Road weather view is offered only when a Trafikverket weather station is discovered, regardless of installation country; cameras alone do not enable the station view. Existing YAML and existing edited traffic views remain supported even with missing registry data. HA's configured two-letter country code (when present) is used only for local setup hints and ordering, never to restrict availability. No external geolocation, language-based country guessing, or backend dependency. The editor refreshes discovery at most once per minute while receiving HA updates. Future national modules can extend the regional catalog; only Sweden is implemented.

## Risk and provider diagnostics (2026.12.0b6)
Compact frost severity uses the detail panel's palette with a stronger high-risk red tint, and a colored icon and label even if dynamic backgrounds are disabled. The backend provider health panel shows actual upstream status, last success, age and TTL if supplied; older backends omit this panel. Coverage and freshness counts are separate. Frost metrics distinguish mm/h from interval amounts in mm.
