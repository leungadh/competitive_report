# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static single-page web dashboard comparing the **HPE/Juniper SRX4700** against three midrange NGFW competitors (Cisco Firepower 4100, Fortinet FortiGate 600F, Palo Alto PA-3400) across Performance, Security, Management, and Pricing/TCO dimensions.

No build tools, no package manager, no server required. Open `index.html` directly in a browser (`file://`) or serve with:

```
python3 -m http.server 8080
```

## Architecture

### Data flow
`data/vendors.json` is the canonical data source. Its content is **duplicated** into `js/data.js` as a JS constant (`VENDORS_DATA`) to avoid `fetch()` CORS errors on `file://`. When updating vendor specs or scores, **edit both files**.

`js/data.js` populates `window.DataStore` synchronously when the script loads. All other modules read from `window.DataStore`.

### Script load order (bottom of `<body>`, matters)
```
data.js → tabs.js → charts.js → tables.js → main.js
```
`main.js` runs as an IIFE immediately — no event listeners needed because `window.DataStore` is already set by the time `main.js` executes.

### Module responsibilities
- **`js/tabs.js`** — ARIA tablist controller; dispatches custom `tabActivated` event on every tab switch; syncs with `location.hash`
- **`js/charts.js`** — Lazy-initializes Chart.js instances on first `tabActivated` for `performance` and `summary` tabs (tracks via a `Set` to avoid re-rendering)
- **`js/tables.js`** — Renders all HTML: feature matrix (`#security-matrix`), management cards (`#management-cards`), pricing cards (`#pricing-cards`), win themes (`#win-themes`), and composite score strip (`#score-strip`)
- **`js/main.js`** — Entry point: calls `TablesModule.init()` → `ChartsModule.init()` → `TabsModule.init()` in that order

### CSS architecture
- `css/reset.css` — box-sizing and element resets only
- `css/theme.css` — all design tokens as CSS custom properties on `:root` (colors, spacing, fonts)
- `css/dashboard.css` — all component styles, organized by tab section with comment headers

### Key constraint: chart initialization timing
Chart.js requires the canvas to have non-zero pixel dimensions. All tab panels are `display: none` except the active one. Charts must only be instantiated **after** their panel is set to `display: block`. `ChartsModule` listens for `tabActivated` (fired by `TabsModule`) to handle this correctly.

## Vendor data structure

Each vendor in `vendors` array has:
- `hero: true` — marks SRX4700 as the highlighted product (drives styling)
- `performance` — throughput figures in typed keys (`_gbps`, `_M`, `_K`)
- `security` — 7 features, each `{ supported: bool, detail: string }`
- `management` — platform name, boolean capabilities, licensing description
- `pricing` — list price range, subscription model/cost, TCO notes
- `radarScores` — pre-computed per-dimension scores (0–100) for the radar chart

Radar scores are stored in JSON (not computed in JS) so they can be tuned by non-developers without touching code.
