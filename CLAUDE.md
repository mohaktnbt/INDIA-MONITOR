# CLAUDE.md — Bharat Monitor Agent Context

## Project
- **Name:** Bharat Monitor (भारत मॉनिटर)
- **Repo:** github.com/mohaktnbt/india-monitor
- **Node:** v22 (already installed)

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
- GDELT India: https://api.gdeltproject.org/api/v2/doc/doc?query=india&mode=artlist&format=json
- OpenSky: https://opensky-network.org/api/states/all?lamin=6&lomin=68&lamax=36&lomax=98
- CoinDCX: https://api.coindcx.com/exchange/ticker

## Git Conventions
- Commits: `feat:`, `fix:`, `data:`, `ui:`, `api:`, `docs:`, `chore:`
- Branches: `feat/layer-name`, `fix/description`, `data/source-name`
