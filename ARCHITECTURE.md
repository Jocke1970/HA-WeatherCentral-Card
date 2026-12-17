# Weather Central Card – v1 architecture

## Planned Python backend migration (development only)

The v1 contract below describes the current implementation until the new backend is verified. Preserve the existing card layout, views, resource URL and visual behavior wherever possible. Do not remove the working JS data path or legacy HA entities prematurely.

- Select one to three installed Home Assistant weather sources in the backend configuration, with an explicit priority order. No provider is mandatory. Discover available entities/integration metadata rather than relying on local entity names; generic weather entities work with their available capabilities.
- Python owns normalization, data quality/freshness, source resolution, forecast selection, optional consensus, comparison and risk calculations. The card consumes backend data and provenance; rendering, interactions and graph presentation remain in JS.
- Preserve explicit parameter overrides, source labels, whole-series forecast selection, missing-vs-zero semantics and recovery grace behavior. Consensus remains opt-in and does not count correlated model sources as independent votes.
- Road temperature, other local observations and weather-station sensors are optional supplemental inputs, not weather-source slots. Swedish Trafikverket data is supplied by a separate integration; the core backend consumes generic sensor values without a country-specific dependency.
- Preserve existing Frost & ice risk regression behavior, including freezing precipitation categories and optional road temperature. Missing inputs remain distinguishable from measured zero.

### Legacy retirement inventory

In `Jocke1970/HA_Garaget` (`dev`):

| File | Migration action |
| --- | --- |
| `homeassistant/templates/weather_compare.yaml` | Superseded v1 comparison; check installed dashboard and automation consumers before removal. |
| `homeassistant/templates/weather_comparison_v2.yaml` | Keep current sampling until equivalent backend entities and history strategy are verified. |
| `homeassistant/packages/weather_consensus.yaml` | Replace experimental fixed five-source consensus with opt-in selected-source logic; retire after migration. |
| `homeassistant/templates/frost_halka_relevant.yaml` | Replace legacy Pirate-specific risk calculation after checking consumers and verifying Python risk parity. |
| `homeassistant/template_sensors/weather_home_forecast_daily.yaml` | Check inclusion and consumers before removal; do not assume unused. |
| `docs/weather-comparison-v2.md` | Retain historical measurement documentation; update migration status as appropriate. |

In this card repository, migrate data logic from `src/core.js`, `src/providers.js`, `src/resolver.js`, `src/forecast.js` and the calculation portions of `src/extras.js` selectively. Preserve rendering code and use existing JS regression tests as migration fixtures before removing legacy data paths. Adapt `src/card.js` and `src/editor.js` to consume/configure the backend rather than redesigning them.

Validate source selection (1/2/3 sources), missing/stale readings, units, provenance, correlated sources, forecast series, Frost & ice, existing card views and installed HA consumers before deleting legacy YAML. No beta or main release until the migration is verified.

## Core contract

One Home Assistant `weather.*` entity defines the base weather/provider context. Current values are then resolved parameter by parameter.

Resolution order:

1. Manual primary entity for that parameter.
2. Provider-profile entity for the selected base weather integration.
3. Compatible attribute on the selected `weather.*` entity.
4. Manual parameter fallbacks.
5. Optional fallback `weather.*` integrations.

The first usable, non-stale value wins. If every candidate is stale, the best stale value may still be displayed with a red freshness indicator instead of silently becoming zero.

## Provenance

Every resolved value carries its normalized value, unit, actual source label, source entity, freshness state and fallback level. Mixed provenance is therefore explicit rather than hidden.

## Freshness

- green = fresh
- yellow = aging but usable
- red = stale
- grey = freshness unknown

Freshness thresholds belong to provider/capability policy, not one global timeout. SMHI Local should prefer forecast metadata such as `sensor.smhi_local_prognos_skapad` when judging model freshness, so cached model data cannot look fresh only because an entity was recently re-reported.

## Fallback safety

Missing or unavailable data is never interpreted as zero. Fallback only occurs between semantically compatible parameters. Unit normalization is centralized.

A recovery grace period prevents source flapping when a primary provider briefly returns after an outage.

## Forecast contract

Forecasts resolve as whole series. Individual forecast hours from different providers must never be spliced into one chart.

Current-value fallback and forecast-series fallback are separate systems.

## Consensus

Weather Consensus is an explicit selectable source. It is never a hidden automatic fallback.

## Provider profiles

Profiles define provider detection, richer entities, capabilities and freshness policy. SMHI Local is the first full profile; generic Home Assistant weather entities remain supported with fewer capabilities.

## Views

Implemented views: `overview`, `temperature`, `precipitation` (12-hour forecast view), `forecast`, `wind`, `pressure`, `sky`, `risks`, `alerts`, `air_quality`, `comparison`, `diagnostics`.

Cycling weather stays outside Weather Central Card because it consumes weather data rather than supplying weather data.
## Dev card bridge
`data_mode: backend` selects the backend-only weather reader for current values, forecasts, frost and comparison. Existing config defaults to legacy. The bridge only maps data shapes and renders summary facts; it does not calculate frost or consensus. Other optional extra adapters are unchanged and will be reviewed separately.

## Compact view presentation (2026.12.0b7)

All non-overview views expose a native button header with an accessible expanded state and current summary from their existing readers. The details are rendered only while expanded; subscriptions and reader updates continue while collapsed. Expansion state is per instance, survives HA state updates, and can optionally be stored per dashboard path and card configuration (or explicit expansion_id) in browser localStorage. The overview ignores expansion settings. Storage errors fall back to the configured default. No backend contract changes.
