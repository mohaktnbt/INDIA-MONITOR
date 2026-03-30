# 🇮🇳 BHARAT MONITOR — Claude Code Build Prompt (v2.0)

> **HOW TO USE:** SSH into your VPS, start tmux, paste this ENTIRE file into Claude Code.
> ```bash
> ssh mohak@168.231.103.49
> tmux new -s bharat-monitor
> printf '\e[?2004l'
> cd /home/mohak
> claude --dangerously-skip-permissions
> ```
> Then paste this file and say: **"Execute Phase 0 now."**

---

## MISSION

Build **Bharat Monitor** (भारत मॉनिटर) — a real-time intelligence, economic, environmental, defense, and infrastructure monitoring dashboard focused ENTIRELY on India. 400+ data sources across 14 domains. 60+ interactive map layers. Sub-minute financial data. District-level granularity.

**Architecture reference:** `https://github.com/koala73/worldmonitor` (Vanilla TS + Vite + globe.gl + deck.gl + MapLibre GL)
**Benchmark to EXCEED:** `https://www.worldmonitor.app` (their Pro + Enterprise features)

**We are NOT forking WorldMonitor. We are building from scratch, inspired by their architecture, but 10x deeper for India.**

---

## PHASE 0: REPO CREATION & PROJECT SCAFFOLD

### Step 0.1 — Create GitHub Repo

```bash
cd /home/mohak
mkdir bharat-monitor && cd bharat-monitor
git init

# Create initial README before repo creation
cat > README.md << 'READMEEOF'
# 🇮🇳 Bharat Monitor (भारत मॉनिटर)

> India's Most Comprehensive Real-Time Intelligence Dashboard

**400+ data sources · 60+ map layers · 773 districts · 28 states + 8 UTs**

Real-time monitoring of India's economy, environment, infrastructure, defense, agriculture, health, energy, and governance — all in one command-center dashboard.

## Tech Stack
- **Frontend:** Vanilla TypeScript + Vite (zero framework overhead)
- **3D Globe:** globe.gl + Three.js
- **Flat Map:** deck.gl + MapLibre GL JS
- **State:** Zustand
- **Cache:** 3-tier (Memory → Redis → API)
- **AI:** Groq Llama 3.1 for news synthesis
- **Deployment:** PM2 + Nginx on VPS

## Data Domains (14)
1. Financial Markets (NSE/BSE/MCX)
2. Macro Economy (GDP/CPI/WPI/UPI)
3. Environment & AQI (575+ CPCB stations)
4. Weather & Climate (IMD)
5. Agriculture (3,000+ mandis)
6. Infrastructure (Railways/Highways/Ports/Power)
7. Defense & Geopolitics (ACLED/SIPRI/AIS)
8. Health & Demographics (Census/NFHS/HMIS)
9. Education (UDISE+ 1.5M schools)
10. Energy & Power Grid (CEA/Grid-India)
11. Water Resources (India-WRIS/CWC)
12. Governance & Schemes (MGNREGA/PMJDY/PMAY)
13. Satellite & Remote Sensing (NISAR/Sentinel/Bhuvan)
14. Digital India (UPI/Aadhaar/DigiLocker/ONDC)

## License
AGPL-3.0 (same as WorldMonitor)
READMEEOF

git add README.md
git commit -m "init: Bharat Monitor project"
gh repo create mohaktnbt/bharat-monitor --private --source=. --remote=origin --push
```

### Step 0.2 — Clone WorldMonitor as Reference (READ-ONLY)

```bash
git clone https://github.com/koala73/worldmonitor.git /home/mohak/worldmonitor-ref
# Study these files to understand their patterns:
cat /home/mohak/worldmonitor-ref/README.md
ls /home/mohak/worldmonitor-ref/src/
cat /home/mohak/worldmonitor-ref/package.json
cat /home/mohak/worldmonitor-ref/vite.config.ts
cat /home/mohak/worldmonitor-ref/tsconfig.json
# Look at their data sources implementation
ls /home/mohak/worldmonitor-ref/src/ 2>/dev/null || ls /home/mohak/worldmonitor-ref/api/ 2>/dev/null
# Check their .env.example for API keys they use
cat /home/mohak/worldmonitor-ref/.env.example 2>/dev/null
```

**IMPORTANT:** Do NOT copy their code. Study their architecture patterns, then build our own. We share the same stack (Vite + TS + globe.gl + deck.gl + MapLibre) but everything else is our own.

### Step 0.3 — Install Dependencies

```bash
cd /home/mohak/bharat-monitor

# Core build
npm init -y
npm install vite typescript

# 3D Globe + Maps
npm install globe.gl three deck.gl @deck.gl/core @deck.gl/layers @deck.gl/geo-layers @deck.gl/mesh-layers maplibre-gl

# State management
npm install zustand

# Data fetching & scheduling
npm install axios node-cron

# Caching
npm install ioredis

# Charting & visualization
npm install chart.js d3 lightweight-charts   # lightweight-charts = TradingView financial charts

# Geospatial
npm install @turf/turf h3-js                 # h3-js for hexagonal spatial indexing

# Content & formatting
npm install marked dompurify date-fns

# Protocol buffers (WorldMonitor pattern)
npm install protobufjs

# Dev dependencies
npm install -D @types/node @types/three @types/d3 @types/dompurify
npm install -D tailwindcss postcss autoprefixer
npm install -D biome                          # Linter (same as WorldMonitor)
```

### Step 0.4 — Create Project Structure

```bash
cd /home/mohak/bharat-monitor

mkdir -p src/{config,core/{map/layers,panels,ai,data/sources},ui/{components,styles},utils,types}
mkdir -p api/{news,weather,finance,aqi,disasters,infrastructure,agriculture,health,energy,defense,elections,governance,satellite,digital}
mkdir -p data/geojson
mkdir -p public/{textures,icons,fonts}
mkdir -p scripts
mkdir -p deploy/nginx
mkdir -p .github/workflows
```

### Step 0.5 — Create CLAUDE.md (Persistent Agent Context)

Create `CLAUDE.md` in the project root. This is the SINGLE SOURCE OF TRUTH for every future Claude Code session:

```markdown
# CLAUDE.md — Bharat Monitor Agent Context

## Project
- **Name:** Bharat Monitor (भारत मॉनिटर)
- **Repo:** github.com/mohaktnbt/bharat-monitor
- **VPS:** 168.231.103.49 (Hostinger, Ubuntu 24, user: mohak)
- **Node:** v22 (already installed)
- **PM2:** installed globally
- **GitHub CLI:** authenticated

## Stack
- Vanilla TypeScript + Vite (NO React/Next.js — match WorldMonitor's performance)
- globe.gl + Three.js (3D globe centered on India: 20.5937°N, 78.9629°E)
- deck.gl + MapLibre GL JS (flat map with 60+ toggleable layers)
- Zustand (state management)
- Upstash Redis (cache) + in-memory LRU
- Groq API with Llama 3.1 (AI news synthesis)
- chart.js + d3 + lightweight-charts (TradingView-style financial charts)
- PM2 + Nginx + Let's Encrypt

## Architecture Rules
1. INDIA-FIRST: Every default, every view, every data source = India
2. 3-TIER CACHE: Memory (5min TTL) → Redis (1hr TTL) → Fresh API call
3. ONE FILE PER SOURCE: Each data source gets its own adapter in src/core/data/sources/
4. LAYERS ARE KING: Every data source maps to a toggleable map layer
5. INDIAN FORMATTING: Always use ₹, lakhs/crores, IST timezone, dd/mm/yyyy
6. PROGRESSIVE LOADING: Show map immediately, load data layers incrementally
7. DARK THEME: Command-center aesthetic, green (#00ff88) accent on black (#0a0a0a)
8. ZERO EXTERNAL FRAMEWORKS: Vanilla TS components, no React/Vue/Angular

## Color Palette
- Background: #0a0a0a (near black)
- Surface: #1a1a2e (dark blue-black)
- Border: #16213e (navy border)
- Accent Primary: #00ff88 (India green — for positive/active)
- Accent Secondary: #ff6b35 (saffron — for alerts/warnings)
- Accent Tertiary: #0066ff (blue — for information)
- Text Primary: #e0e0e0
- Text Secondary: #808080
- Danger: #ff3333

## Indian Constants
- India Bounding Box: [68.1766°E, 6.5546°N, 97.4025°E, 35.6745°N]
- India Center: [78.9629°E, 20.5937°N]
- States: 28 + 8 Union Territories = 36 admin units
- Districts: 773
- Timezone: IST (UTC+5:30)
- Currency: INR (₹)
- Number System: lakhs (1,00,000) and crores (1,00,00,000)

## Data Refresh Rates
- Financial markets: 1-5 seconds (WebSocket during market hours 9:15-15:30 IST)
- Air quality: 60 seconds
- Weather: 300 seconds (5 min)
- News feeds: 300 seconds (5 min)
- Earthquake/disaster: 60 seconds
- Macro economic: 3600 seconds (1 hour)
- Agriculture mandi: 3600 seconds
- Infrastructure: 3600 seconds
- Satellite imagery: 86400 seconds (daily)
- Census/demographic: 86400 seconds

## Key API Endpoints (Free Tier)
- CPCB AQI: https://airquality.cpcb.gov.in (scrape) + WAQI API (aqicn.org/api)
- USGS Earthquakes: https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minlatitude=6&maxlatitude=36&minlongitude=68&maxlongitude=98
- NASA FIRMS Fire: https://firms.modaps.eosdis.nasa.gov/api/area/csv/[MAP_KEY]/VIIRS_SNPP_NRT/IND/1
- ACLED Conflict: https://api.acleddata.com/acled/read?iso=356
- WAQI AQI: https://api.waqi.info/feed/geo:{lat};{lon}/?token={token}
- OpenAQ: https://api.openaq.org/v3/locations?countries_id=101
- FRED India: https://api.stlouisfed.org/fred/series/observations?series_id=INDIRLTLT01STM&api_key={key}&file_type=json
- World Bank India: https://api.worldbank.org/v2/country/IND/indicator/{indicator}?format=json
- data.gov.in: https://api.data.gov.in/resource/{resource_id}?api-key={key}&format=json
- AMFI NAV: https://www.amfiindia.com/spages/NAVAll.txt
- MFApi: https://api.mfapi.in/mf
- NSE FII/DII: https://www.nseindia.com/api/fiidiiTradeReact
- RailRadar: railradar.trainman.in API
- AISStream Maritime: wss://stream.aisstream.io/v0/stream
- ADS-B Flight: https://adsbexchange.com/api/
- GDELT India: https://api.gdeltproject.org/api/v2/doc/doc?query=india&mode=artlist&format=json
- OpenSky: https://opensky-network.org/api/states/all?lamin=6&lomin=68&lamax=36&lomax=98
- CoinDCX: https://api.coindcx.com/exchange/ticker
- Polymarket: via API for India/South Asia contracts

## Git Conventions
- Commits: `feat:`, `fix:`, `data:`, `ui:`, `api:`, `docs:`, `chore:`
- Branches: `feat/layer-name`, `fix/description`, `data/source-name`
```

### Step 0.6 — Create Config Files

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@config/*": ["src/config/*"],
      "@core/*": ["src/core/*"],
      "@ui/*": ["src/ui/*"],
      "@utils/*": ["src/utils/*"],
      "@types/*": ["src/types/*"]
    }
  },
  "include": ["src/**/*.ts", "api/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@config': resolve(__dirname, 'src/config'),
      '@core': resolve(__dirname, 'src/core'),
      '@ui': resolve(__dirname, 'src/ui'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@types': resolve(__dirname, 'src/types'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'globe': ['globe.gl', 'three'],
          'map': ['deck.gl', '@deck.gl/core', '@deck.gl/layers', '@deck.gl/geo-layers', 'maplibre-gl'],
          'charts': ['chart.js', 'd3', 'lightweight-charts'],
        },
      },
    },
  },
});
```

**.env.example:**
```env
# === FREE APIs (no payment required) ===
WAQI_TOKEN=                          # aqicn.org/data-platform/token
FRED_API_KEY=                        # fred.stlouisfed.org/docs/api/api_key.html
DATA_GOV_IN_API_KEY=                 # data.gov.in/user/register
NASA_FIRMS_MAP_KEY=                  # firms.modaps.eosdis.nasa.gov/api/area
ACLED_API_KEY=                       # acleddata.com/register
ACLED_EMAIL=
OPENAQ_API_KEY=                      # docs.openaq.org
NEWSAPI_KEY=                         # newsapi.org
GDELT_API_KEY=                       # (no key needed, but rate limited)
AISSTREAM_API_KEY=                   # aisstream.io (free WebSocket)
OPENSKY_USERNAME=                    # opensky-network.org
OPENSKY_PASSWORD=

# === PAID APIs (optional, enhances experience) ===
GROQ_API_KEY=                        # console.groq.com (free tier: 30 req/min)
UPSTASH_REDIS_URL=                   # upstash.com
UPSTASH_REDIS_TOKEN=
MAPLIBRE_STYLE_KEY=                  # Or use free OSM/Protomaps tiles
MAPPLS_API_KEY=                      # about.mappls.com/api (₹10,000/mo for pro)
ALPHA_VANTAGE_KEY=                   # alphavantage.co (free: 25 req/day)
TRADING_ECONOMICS_KEY=               # tradingeconomics.com (paid)

# === BROKER APIs (free with brokerage account) ===
ZERODHA_API_KEY=                     # kite.trade
ZERODHA_API_SECRET=
UPSTOX_API_KEY=                      # upstox.com/developer/api
UPSTOX_API_SECRET=
ANGEL_ONE_API_KEY=                   # smartapi.angelbroking.com
DHAN_CLIENT_ID=                      # dhanhq.co
DHAN_ACCESS_TOKEN=

# === PREMIUM DATA (paid, for production) ===
TRUEDATA_USERNAME=                   # truedata.in (authorized NSE/BSE vendor)
TRUEDATA_PASSWORD=
CMIE_API_KEY=                        # economyapi.cmie.com (enterprise)
```

### Step 0.7 — Create .gitignore

```
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
.vscode/
.idea/
worldmonitor-ref/
```

### Step 0.8 — Initial Commit & Push

```bash
cd /home/mohak/bharat-monitor
cp .env.example .env
git add -A
git commit -m "feat: project scaffold with full config, CLAUDE.md, env template"
git push origin main
```

---

## PHASE 1: MAP ENGINE + INDIA GeoJSON

### Step 1.1 — Download India Geospatial Data

```bash
cd /home/mohak/bharat-monitor

# India-geodata (BEST source: 1,800+ GeoJSON files, CC-BY)
git clone https://github.com/yashveeeeeeer/india-geodata.git /tmp/india-geodata
cp /tmp/india-geodata/geojson/states/*.geojson data/geojson/ 2>/dev/null
cp /tmp/india-geodata/geojson/districts/*.geojson data/geojson/ 2>/dev/null

# Datameet India maps (community gold standard, ODbL)
git clone https://github.com/datameet/maps.git /tmp/datameet-maps

# Geohacker India (district boundaries, good topology)
git clone https://github.com/geohacker/india.git /tmp/geohacker-india
cp /tmp/geohacker-india/state/*.geojson data/geojson/ 2>/dev/null

# Toll plazas (NHAI, monthly updated)
git clone https://github.com/geohacker/toll-plazas-india.git /tmp/toll-plazas

# If individual files not available, create a script to process them
# We need at minimum:
# - data/geojson/india-states.geojson (28 states + 8 UTs)
# - data/geojson/india-districts.geojson (773 districts)
# Find the right files from the downloaded repos and consolidate
```

### Step 1.2 — Build India Config

Create `src/config/india.ts` with ALL Indian states, UTs, district codes, capitals, bounding boxes, and ISO codes. This is the master reference file.

### Step 1.3 — Build Theme Config

Create `src/config/theme.ts` — command-center dark theme with Indian tricolor accents (saffron for warnings, white/green for status).

### Step 1.4 — Build Layer Registry

Create `src/config/layers.ts` defining ALL 60+ layers:

```typescript
// Layer categories and their individual layers:
// ECONOMY (8): nse-live, bse-live, mcx-commodities, fii-dii-flows, upi-volumes, gst-collections, rbi-rates, crypto-india
// ENVIRONMENT (6): aqi-stations, weather-current, rainfall-radar, cyclone-tracker, river-water-quality, carbon-emissions
// DISASTERS (4): earthquakes, fires-active, floods, landslides
// DEFENSE (5): military-installations, maritime-ais, aviation-adsb, conflict-events, border-incidents
// INFRASTRUCTURE (8): railways-live, highways-nhai, airports-traffic, ports-cargo, power-plants, telecom-towers, metro-systems, smart-cities
// AGRICULTURE (5): mandi-prices, crop-ndvi, reservoir-levels, soil-moisture, msp-procurement
// HEALTH (4): disease-surveillance, hospital-beds, vaccination, nutrition-nfhs
// ENERGY (4): power-generation, grid-frequency, solar-installations, coal-stocks
// WATER (3): dam-levels, groundwater, flood-forecast
// GOVERNANCE (5): mgnrega-works, pmjdy-accounts, pmay-housing, parliament-sessions, scheme-disbursements
// DIGITAL (4): upi-heatmap, aadhaar-auth, digilocker-usage, startup-density
// SATELLITE (3): ndvi-vegetation, night-lights, sar-change-detection
// DEMOGRAPHICS (3): population-density, urbanization, migration-patterns
// NEWS (2): event-heatmap, sentiment-map
// Total: 64 layers
```

### Step 1.5 — Build Globe View (globe.gl)

Create `src/core/map/globe.ts`:
- Center on India (20.5937, 78.9629), zoom to fit India bbox
- Custom Earth texture (NASA Blue Marble or natural earth)
- India state boundaries as polygon layer
- Glow effect on India's outline
- Arc layers ready for trade routes, flight paths
- Point layers ready for cities, installations
- Atmosphere glow
- Auto-rotate when idle, stop on interaction

### Step 1.6 — Build Flat Map (deck.gl + MapLibre)

Create `src/core/map/flatmap.ts`:
- MapLibre GL JS base with dark style tiles (use free Protomaps or CartoDB dark_matter)
- GeoJsonLayer for state boundaries (choropleth-ready)
- GeoJsonLayer for district boundaries (toggle on zoom)
- ScatterplotLayer, IconLayer, HeatmapLayer, PathLayer, H3HexagonLayer placeholders
- Layer toggle system wired to Zustand store
- Popup/tooltip system for clicking features
- Zoom-dependent layer visibility (states at zoom 4-7, districts at 7+, points at 8+)

### Step 1.7 — Build Entry Point & Main Layout

Create `index.html`, `src/main.ts`, `src/app.ts`:
- Full-viewport dark layout
- Left sidebar (collapsible): layer toggles grouped by category
- Top bar: clock (IST), market status (NSE open/closed), AQI headline, alerts count
- Main area: globe/flat map (toggle between views)
- Right panel area (collapsible): context panels for selected data
- Bottom ticker: scrolling news + market summary
- Keyboard shortcuts: `G` globe, `M` flat map, `S` sidebar toggle, `1-9` quick layer groups

### Step 1.8 — Verify & Commit

```bash
npm run dev  # Should show India on a dark map with state boundaries
git add -A
git commit -m "feat: Phase 1 complete — map engine + India GeoJSON + dark UI shell"
git push origin main
```

---

## PHASE 2: DATA PIPELINE + CACHE + FREE API INTEGRATIONS

### Step 2.1 — 3-Tier Cache System

Create `src/core/data/cache.ts`:
```
Tier 1: In-Memory LRU (Map with TTL, default 5min, max 500 entries)
Tier 2: Upstash Redis (TTL per source, default 1hr)
Tier 3: Fresh API call (with retry, rate limiting, circuit breaker)
```

### Step 2.2 — Universal Fetcher

Create `src/core/data/fetcher.ts`:
- Retry logic: 3 attempts, exponential backoff (1s, 2s, 4s)
- Rate limiter per domain (configurable req/min)
- Circuit breaker (5 failures → 30s cooldown)
- Response normalization (every source returns `{ data, timestamp, source, ttl }`)
- Cache integration (check cache first, populate cache on success)

### Step 2.3 — Data Source Adapters (FREE APIs first)

Create one file per source in `src/core/data/sources/`. Each adapter exports:
```typescript
interface DataSourceAdapter {
  id: string;
  name: string;
  category: LayerCategory;
  refreshInterval: number; // seconds
  fetch(): Promise<NormalizedResponse>;
  transform(raw: any): GeoFeature[] | PanelData;
}
```

**Build these FREE adapters first (no API key or free key):**

| Priority | File | Source | Data |
|----------|------|--------|------|
| 1 | `usgs-earthquake.ts` | earthquake.usgs.gov | Earthquakes in India bbox |
| 2 | `waqi-aqi.ts` | api.waqi.info | AQI for Indian cities |
| 3 | `openaq.ts` | api.openaq.org | Air quality stations |
| 4 | `nasa-firms.ts` | firms.modaps.eosdis.nasa.gov | Active fire hotspots India |
| 5 | `acled-conflict.ts` | api.acleddata.com | Political violence & protests |
| 6 | `gdelt-news.ts` | api.gdeltproject.org | India news events + tone |
| 7 | `opensky-flights.ts` | opensky-network.org | Flights over India |
| 8 | `aisstream-maritime.ts` | stream.aisstream.io | Ships in Indian Ocean (WebSocket) |
| 9 | `fred-india.ts` | api.stlouisfed.org | India bond yields, macro |
| 10 | `worldbank-india.ts` | api.worldbank.org | 50+ India development indicators |
| 11 | `amfi-nav.ts` | amfiindia.com | Mutual fund NAVs (text parse) |
| 12 | `mfapi.ts` | api.mfapi.in | MF data (free JSON) |
| 13 | `nse-scraper.ts` | nseindia.com | FII/DII, market status, indices (scrape with cookies) |
| 14 | `data-gov-in.ts` | api.data.gov.in | Mandi prices, weather, schemes |
| 15 | `coindcx.ts` | api.coindcx.com | Indian crypto prices |
| 16 | `rss-india-news.ts` | Various RSS URLs | 50+ India news RSS feeds |
| 17 | `nhb-residex.ts` | residex.nhbonline.org.in | Housing Price Index (scrape) |
| 18 | `ncs-seismo.ts` | seismo.gov.in | India earthquake feed |
| 19 | `polymarket.ts` | polymarket.com | India/South Asia prediction markets |

### Step 2.4 — Scheduler

Create `src/core/data/scheduler.ts`:
- Reads refresh intervals from layer config
- Staggered start (don't hit all APIs at second 0)
- Health monitoring (log failed fetches, auto-disable after 10 consecutive failures)
- Manual refresh trigger per source

### Step 2.5 — Wire Data to Map Layers

For each adapter, create a corresponding layer renderer in `src/core/map/layers/`:
- `earthquake-layer.ts` → ScatterplotLayer (size = magnitude, color = depth)
- `aqi-layer.ts` → color-coded circles (green/yellow/orange/red/purple)
- `fire-layer.ts` → red pulsing dots
- `conflict-layer.ts` → icon markers by event type
- `flight-layer.ts` → moving aircraft icons
- `maritime-layer.ts` → ship icons on Indian Ocean
- etc.

### Step 2.6 — Commit

```bash
git add -A
git commit -m "feat: Phase 2 — data pipeline, cache, 19 free API adapters, map layers"
git push origin main
```

---

## PHASE 3: PANELS + FINANCIAL DASHBOARD

### Step 3.1 — Panel System

Create `src/ui/components/panel.ts` — base panel class:
- Collapsible/expandable
- Loading skeleton animation
- Error state with retry button
- Auto-refresh indicator
- Drag to resize

### Step 3.2 — Build Core Panels

| Panel | File | Data Sources |
|-------|------|-------------|
| News Ticker | `src/core/panels/news-ticker.ts` | GDELT + RSS feeds, AI-summarized via Groq |
| Finance Radar | `src/core/panels/finance-radar.ts` | NSE/BSE indices, FII/DII, India VIX, top gainers/losers |
| AQI Dashboard | `src/core/panels/aqi-panel.ts` | CPCB/WAQI, city-wise AQI cards, 24h sparklines |
| Weather Panel | `src/core/panels/weather-panel.ts` | IMD data, cyclone alerts, monsoon tracker |
| Macro Economy | `src/core/panels/macro-panel.ts` | GDP, CPI, WPI, repo rate, forex reserves, UPI volumes |
| State Intel Card | `src/core/panels/state-intel.ts` | Click any state → popup with 20+ metrics |
| Alerts Panel | `src/core/panels/alerts-panel.ts` | Aggregated critical alerts (disasters, market circuit, etc.) |
| MSME Pulse | `src/core/panels/msme-pulse.ts` | GST collections, UDYAM registrations, credit flow |
| Infra Status | `src/core/panels/infra-panel.ts` | Railways, ports, power, highways overview |

### Step 3.3 — Financial Charts

Using `lightweight-charts` (TradingView library):
- NIFTY 50 candlestick chart (real-time during market hours)
- SENSEX line chart
- India VIX gauge
- FII/DII bar chart (daily buy/sell)
- Sector heatmap (tree map of NIFTY sectors)
- Crypto ticker (CoinDCX top 10)

### Step 3.4 — Indian Number Formatting

Create `src/utils/format.ts`:
```typescript
// 1234567 → "12,34,567" (Indian grouping)
// 10000000 → "1 Cr" or "₹1,00,00,000"
// Support for: lakhs, crores, arab, kharab
// Currency: ₹ prefix
// Dates: dd/mm/yyyy or dd MMM yyyy
// Time: always IST (UTC+5:30)
```

### Step 3.5 — Commit

```bash
git add -A
git commit -m "feat: Phase 3 — panels, financial charts, Indian formatting"
git push origin main
```

---

## PHASE 4: ADVANCED LAYERS + AI + SATELLITE

### Step 4.1 — Agriculture Layer

- Mandi prices heatmap (data.gov.in Agmarknet API)
- NDVI vegetation index overlay (Bhuvan WMS)
- Reservoir/dam levels (India-WRIS)
- Crop calendar overlay

### Step 4.2 — Energy & Power Grid

- Power plant locations (from india-geodata + CEA data)
- Grid frequency display (Grid-India)
- Renewable energy capacity by state (choropleth)
- Coal stock status

### Step 4.3 — Water Resources

- Dam/reservoir levels (India-WRIS API)
- River flow monitoring (CWC)
- Groundwater level (CGWB)
- Flood forecast zones during monsoon

### Step 4.4 — Governance Dashboard

- MGNREGA person-days generated (by state, choropleth)
- PMJDY accounts (by state)
- DBT transfers volume
- Parliament session status

### Step 4.5 — AI News Synthesis

Create `src/core/ai/synthesizer.ts`:
- Groq API with Llama 3.1 8B (free tier: 30 req/min)
- Takes last 50 GDELT + RSS headlines
- Generates 3-line "India Morning Brief"
- Sentiment classification (bullish/bearish/neutral for markets)
- Threat assessment (security events)
- Prompt template specific to India context

### Step 4.6 — Satellite Overlays

- NDVI from Bhuvan WMS tile layer
- Night lights from VIIRS (monthly composites)
- Fire hotspots from NASA FIRMS (already built in Phase 2)
- NISAR SAR data overlay (when available via Bhoonidhi)

### Step 4.7 — Search & Navigation

- Search bar: type city/state/district/pincode → zoom to location
- Autocomplete with 773 districts + 8,000+ cities
- State Quick Select: click state code in sidebar → zoom + show state intel card

### Step 4.8 — Commit

```bash
git add -A
git commit -m "feat: Phase 4 — advanced layers, AI synthesis, satellite, search"
git push origin main
```

---

## PHASE 5: PWA + DEPLOYMENT + POLISH

### Step 5.1 — Progressive Web App

- `public/manifest.json` (name, icons, theme color saffron)
- Service worker for offline map tiles cache
- IndexedDB for offline data snapshots

### Step 5.2 — Performance

- Virtual scrolling for news ticker (only render visible items)
- Lazy load layers (only fetch data when layer is toggled ON)
- Web Workers for heavy geospatial calculations
- Debounce map move events
- Compressed GeoJSON (TopoJSON where possible)

### Step 5.3 — Nginx Config

Create `deploy/nginx/bharat-monitor.conf`:
- Serve static files from `/home/mohak/bharat-monitor/dist/`
- Proxy `/api/*` to PM2 Express server on port 3001
- Gzip compression
- Cache headers for static assets (1 year)
- HTTP/2 enabled

### Step 5.4 — PM2 Ecosystem

Create `ecosystem.config.js`:
- Frontend: Vite preview on port 3000 (or just static serve via Nginx)
- API server: Express on port 3001
- Scheduler: Background data refresh process

### Step 5.5 — GitHub Actions CI/CD

Create `.github/workflows/deploy.yml`:
- On push to `main`: SSH into VPS, pull, install, build, restart PM2

### Step 5.6 — Final Commit

```bash
git add -A
git commit -m "feat: Phase 5 — PWA, deployment, performance, CI/CD"
git push origin main
```

---

## AGENT ASSIGNMENT MATRIX (for ClawTeam parallel execution)

If running with ClawTeam (8 parallel agents in separate tmux windows):

| Agent | Branch | Focus | Key Files |
|-------|--------|-------|-----------|
| Agent 1 | `feat/map-engine` | Globe + Flat Map + GeoJSON | `src/core/map/*`, `data/geojson/*` |
| Agent 2 | `feat/finance` | Financial data + charts | `src/core/data/sources/{nse,bse,mcx,amfi,fii}*`, `src/core/panels/finance-*` |
| Agent 3 | `feat/environment` | AQI + Weather + Disasters | `src/core/data/sources/{waqi,openaq,usgs,firms,imd}*`, `src/core/panels/{aqi,weather}*` |
| Agent 4 | `feat/defense-osint` | Conflict + Maritime + Aviation | `src/core/data/sources/{acled,aisstream,opensky,gdelt,sipri}*` |
| Agent 5 | `feat/infrastructure` | Railways + Energy + Telecom | `src/core/data/sources/{rail,cea,grid,nhai,trai}*`, `src/core/panels/infra-*` |
| Agent 6 | `feat/agriculture-water` | Mandi + NDVI + Dams + Water | `src/core/data/sources/{agmarknet,bhuvan,wris,cwc}*` |
| Agent 7 | `feat/governance-digital` | Schemes + UPI + Aadhaar | `src/core/data/sources/{mgnrega,pmjdy,npci,uidai}*` |
| Agent 8 | `feat/ui-integration` | Layout + Panels + Polish + PWA | `src/ui/*`, `src/main.ts`, `index.html`, `public/*` |

**Rules:** Each agent reads CLAUDE.md first. No agent touches files outside their assignment. Shared types in `src/types/`. Agent 8 runs LAST.

---

## RSS FEED LIST (200+ India News Sources)

Include in `src/config/feeds.ts`:

```typescript
// BUSINESS & FINANCE (30+)
{ url: "https://economictimes.indiatimes.com/rssfeedstopstories.cms", name: "Economic Times", category: "business" },
{ url: "https://www.livemint.com/rss/markets", name: "Livemint Markets", category: "finance" },
{ url: "https://www.business-standard.com/rss/markets-106.rss", name: "Business Standard Markets", category: "finance" },
{ url: "https://www.moneycontrol.com/rss/marketreports.xml", name: "MoneyControl", category: "finance" },
{ url: "https://www.thehindubusinessline.com/markets/?service=rss", name: "Hindu Business Line", category: "finance" },

// GENERAL NEWS (40+)
{ url: "https://www.thehindu.com/news/national/feeder/default.rss", name: "The Hindu National", category: "news" },
{ url: "https://indianexpress.com/section/india/feed/", name: "Indian Express India", category: "news" },
{ url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", name: "Times of India", category: "news" },
{ url: "https://www.ndtv.com/rss/top-stories", name: "NDTV", category: "news" },
{ url: "https://www.news18.com/rss/india.xml", name: "News18 India", category: "news" },
{ url: "https://feeds.feedburner.com/ndtvnews-india-news", name: "NDTV India", category: "news" },

// SCIENCE & TECH (15+)
{ url: "https://www.medianama.com/feed/", name: "MediaNama", category: "tech" },
{ url: "https://entrackr.com/feed/", name: "Entrackr", category: "startups" },
{ url: "https://inc42.com/feed/", name: "Inc42", category: "startups" },

// GOVERNMENT (10+)
{ url: "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3", name: "PIB", category: "government" },

// DEFENSE (10+)
{ url: "https://www.defencenews.in/feed/", name: "Defence News India", category: "defense" },
{ url: "https://www.livefistdefence.com/feed/", name: "Livefist Defence", category: "defense" },

// AGRICULTURE (5+)
{ url: "https://www.downtoearth.org.in/rss/agriculture", name: "Down To Earth Agri", category: "agriculture" },

// REGIONAL (20+ Hindi, Tamil, Telugu, etc.)
// Add Hindi news feeds from Dainik Jagran, Amar Ujala, Navbharat Times etc.
// Add Telugu feeds for Hyderabad-specific coverage

// Add at least 200 total feeds across these categories
```

---

## EXECUTION COMMANDS

### For single-agent (paste this after the prompt):

```
Execute Phase 0 now. Create the GitHub repo at mohaktnbt/bharat-monitor, install all
dependencies, create CLAUDE.md, .env.example, tsconfig.json, vite.config.ts, and the
full directory structure. Then proceed to Phase 1: download India GeoJSON data, build
the globe.gl view centered on India, build the deck.gl flat map with state boundaries,
and create the dark command-center UI layout. I want to see India on the map with state
boundaries and the sidebar with layer toggles by the end of this session.
```

### For subsequent sessions:

```
Read CLAUDE.md for full context. We are building Bharat Monitor.
Current status: [describe what's done]
Next priority: [specific phase/step]
Continue building.
```

### For ClawTeam:

```
Read CLAUDE.md. You are Agent [N] working on [branch name].
Your assignment: [paste the agent's row from the matrix]
Create your branch, build ONLY your assigned files, commit, and push.
Do NOT touch files outside your assignment.
```

---

*Generated: March 30, 2026 | Total data sources: 400+ | Target layers: 64 | Estimated build: 2-4 days with ClawTeam, 1-2 weeks solo*
