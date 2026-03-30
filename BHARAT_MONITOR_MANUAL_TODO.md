# 📋 BHARAT MONITOR — Manual TODO List

> **Everything in this file requires HUMAN action.** Claude Code cannot create accounts, pay for services, register for API keys, or make purchases. Complete these items before or during the build process.
>
> **Legend:**
> - 🔴 **BLOCKER** — Build cannot proceed without this
> - 🟡 **IMPORTANT** — Needed for full functionality but not blocking
> - 🟢 **NICE TO HAVE** — Enhances but not required for MVP
> - ✅ Completed
> - ⏳ In Progress
> - ⬜ Not Started

---

## 🔴 PHASE 0 BLOCKERS (Do These FIRST)

### GitHub Setup
| # | Task | URL | Status | Notes |
|---|------|-----|--------|-------|
| 1 | Ensure `gh` CLI is authenticated on VPS | `gh auth login` on VPS | ⬜ | Claude Code needs this to create the repo |
| 2 | Verify Node.js v22 is installed on VPS | `node --version` on VPS | ⬜ | Required for build |
| 3 | Verify PM2 is installed globally | `pm2 --version` on VPS | ⬜ | Required for deployment |
| 4 | Verify Docker is installed on VPS | `docker --version` on VPS | ⬜ | Optional, for Redis/TimescaleDB |

### Domain & DNS
| # | Task | URL | Status | Notes |
|---|------|-----|--------|-------|
| 5 | Purchase domain (choose one) | Namecheap/Cloudflare | ⬜ | Options: bharatmonitor.app, bharatmonitor.in, indiamonitor.app |
| 6 | Point DNS A record to VPS IP 168.231.103.49 | Domain registrar DNS panel | ⬜ | Both root and www |
| 7 | Set up Cloudflare (optional but recommended) | cloudflare.com | ⬜ | Free tier gives CDN + DDoS protection |

---

## 🔴 FREE API KEY REGISTRATIONS (No Payment Required)

These are all FREE but require manual account creation and key retrieval. **Claude Code needs these keys in the `.env` file to build data layers.**

| # | Service | Registration URL | Key Location After Signup | Status | What It Powers |
|---|---------|-----------------|--------------------------|--------|---------------|
| 8 | **data.gov.in** | https://data.gov.in/user/register | Profile → API Keys | ⬜ | Mandi prices, weather, schemes, railways — the BIGGEST single source |
| 9 | **WAQI / AQICN** | https://aqicn.org/data-platform/token/ | Email after registration | ⬜ | Real-time AQI for 575+ Indian stations |
| 10 | **FRED (St. Louis Fed)** | https://fred.stlouisfed.org/docs/api/api_key.html | API Keys page | ⬜ | India macro: bond yields, GDP, inflation series |
| 11 | **NASA FIRMS** | https://firms.modaps.eosdis.nasa.gov/api/area/ | Email after registration | ⬜ | Real-time fire hotspots across India |
| 12 | **ACLED** | https://acleddata.com/register/ | Email after approval (1-3 days) | ⬜ | India conflict events, protests, political violence |
| 13 | **OpenAQ** | https://docs.openaq.org/getting-started | API key on dashboard | ⬜ | Additional air quality data layer |
| 14 | **NewsAPI.org** | https://newsapi.org/register | Dashboard after email verify | ⬜ | India business/general news aggregation |
| 15 | **AISStream** | https://aisstream.io/ | Account → API key | ⬜ | Real-time maritime vessel tracking (WebSocket) |
| 16 | **OpenSky Network** | https://opensky-network.org/index.php/login | Username + password | ⬜ | Flight tracking over India (REST + WebSocket) |
| 17 | **Groq** | https://console.groq.com/ | API Keys page | ⬜ | AI news synthesis (Llama 3.1, free: 30 req/min) |
| 18 | **Alpha Vantage** | https://www.alphavantage.co/support/#api-key | Emailed key | ⬜ | Stock data fallback, forex, crypto (25 req/day free) |
| 19 | **Upstash Redis** | https://upstash.com/ | Database → REST URL + Token | ⬜ | Cache tier 2 (free: 10K commands/day) |
| 20 | **NewsData.io** | https://newsdata.io/register | Dashboard | ⬜ | Indian language news (Hindi, Tamil, Telugu, etc.) |
| 21 | **GNews API** | https://gnews.io/ | API key after signup | ⬜ | Backup news source |

**After getting ALL keys above, SSH into VPS and edit `/home/mohak/bharat-monitor/.env`:**
```bash
ssh mohak@168.231.103.49
nano /home/mohak/bharat-monitor/.env
# Paste each key into the corresponding variable
```

---

## 🟡 BROKER API ACCOUNTS (Free with Brokerage Account)

These provide REAL-TIME NSE/BSE/MCX data via WebSocket. You need an active brokerage account (even a zero-balance one) to get API access. **Choose at least ONE.**

| # | Broker | Registration | API Docs | Cost | Status | Notes |
|---|--------|-------------|----------|------|--------|-------|
| 22 | **Zerodha Kite Connect** | https://kite.trade/ | https://kite.trade/docs/connect/v3/ | ₹2,000/month for Kite Connect | ⬜ | Best documented, most popular |
| 23 | **Upstox API** | https://upstox.com/developer/api/ | Same URL | Free with demat | ⬜ | Good WebSocket, free |
| 24 | **Angel One SmartAPI** | https://smartapi.angelbroking.com/ | Same URL | Free with demat | ⬜ | Free, decent docs |
| 25 | **Dhan HQ** | https://dhanhq.co/ | https://dhanhq.co/docs/ | Free with demat | ⬜ | <50ms latency, newest |
| 26 | **Fyers API** | https://myapi.fyers.in/ | Same URL | Free with demat | ⬜ | Good for historical data |
| 27 | **ICICI Breeze** | https://www.icicidirect.com/futures-and-options/api/breeze | Same URL | Free with demat | ⬜ | |

**Recommendation:** Start with **Upstox or Angel One** (both free). Add Zerodha later for production if needed.

---

## 🟡 PAID API SERVICES (Optional, for Production)

| # | Service | URL | Monthly Cost | Status | What It Adds |
|---|---------|-----|-------------|--------|-------------|
| 28 | **MapmyIndia / Mappls API** | https://about.mappls.com/api/ | ₹10,000/mo (Professional) | ⬜ | India's best mapping: 3Cr places, geocoding, routing. Can use free OSM/Protomaps instead for MVP |
| 29 | **TrueData** | https://truedata.in/ | ₹2,000-5,000/mo | ⬜ | Authorized NSE/BSE/MCX vendor, 10ms WebSocket |
| 30 | **Global Datafeeds (GFDL)** | https://globaldatafeeds.in/ | Contact for pricing | ⬜ | Authorized exchange data, ~1s latency |
| 31 | **Trading Economics API** | https://tradingeconomics.com/analytics/api.aspx | $49/mo (Basic) | ⬜ | 300+ India indicators, clean API |
| 32 | **CMIE Economy API** | https://economyapi.cmie.com/ | Enterprise pricing | ⬜ | Most comprehensive private Indian economic database |
| 33 | **Screener.in Premium** | https://www.screener.in/ | ₹4,999/year | ⬜ | 10-year company financials for all listed cos |
| 34 | **Tickertape Pro** | https://www.tickertape.in/ | ₹2,388/year | ⬜ | Market Mood Index, screener, mutual funds |
| 35 | **Cloudflare Pro** | https://cloudflare.com | $20/mo | ⬜ | Advanced caching, WAF, analytics |

---

## 🟡 GOVERNMENT PORTAL REGISTRATIONS

These government portals require manual registration to access data/APIs:

| # | Portal | Registration URL | Status | Data Available |
|---|--------|-----------------|--------|---------------|
| 36 | **data.gov.in** (already in #8) | https://data.gov.in/user/register | ⬜ | 100,000+ API endpoints |
| 37 | **Bhuvan (ISRO)** | https://bhuvan.nrsc.gov.in/bhuvan/register | ⬜ | Satellite imagery WMS tiles, NDVI, DEM |
| 38 | **Bhoonidhi (NRSC)** | https://bhoonidhi.nrsc.gov.in/ | ⬜ | NISAR SAR data, IRS imagery |
| 39 | **India-WRIS** | https://indiawris.gov.in/ | ⬜ | Reservoir levels, river data, WMS layers |
| 40 | **IMD (weather API)** | https://mausam.imd.gov.in → Contact for API | ⬜ | Weather APIs require IP whitelisting — email imd |
| 41 | **APISetu** | https://directory.apisetu.gov.in/ | ⬜ | Government API aggregator (SEBI, CoWIN, etc.) |
| 42 | **NDAP (NITI Aayog)** | https://ndap.niti.gov.in/ | ⬜ | Curated cross-sectoral datasets |
| 43 | **NASA Earthdata** | https://urs.earthdata.nasa.gov/users/new | ⬜ | Sentinel, Landsat, NISAR, FIRMS downloads |
| 44 | **Copernicus/Sentinel Hub** | https://dataspace.copernicus.eu/ | ⬜ | Sentinel-1 SAR, Sentinel-2 optical for India |
| 45 | **Google Earth Engine** | https://earthengine.google.com/ | ⬜ | Cloud geospatial processing (free for research) |

---

## 🟡 MESSAGING & ALERTS SETUP

For the alert delivery system (AI morning briefs, flash alerts):

| # | Service | Setup Required | Cost | Status | Notes |
|---|---------|---------------|------|--------|-------|
| 46 | **Telegram Bot** | Create bot via @BotFather on Telegram | Free | ⬜ | Easiest alert channel, unlimited messages |
| 47 | **Slack Webhook** | Create Slack workspace + incoming webhook | Free | ⬜ | For professional/team alerts |
| 48 | **WhatsApp Business API** | Register with BSP (AiSensy/Interakt) | ₹0.13-1.09/msg | ⬜ | India's #1 messaging, but paid per message |
| 49 | **SMS (MSG91)** | Register at msg91.com + DLT registration | ₹0.10-0.25/SMS | ⬜ | DLT registration takes 3-7 days |
| 50 | **Email (SMTP)** | Set up with domain email or SendGrid | Free tier available | ⬜ | For daily digest emails |

---

## 🟢 KAGGLE DATASETS TO DOWNLOAD

These provide historical data for backtesting, ML training, and seeding the dashboard. **Download manually from Kaggle** (requires Kaggle account):

| # | Dataset | Kaggle URL | Status | Use Case |
|---|---------|-----------|--------|----------|
| 51 | NIFTY-50 Stock Data 2000-2021 | kaggle.com/datasets/rohanrao/nifty50-stock-market-data | ⬜ | Historical market charts |
| 52 | India Stock Market Daily Updated | kaggle.com/datasets/andrewmvd/india-stock-market | ⬜ | Continuously refreshed |
| 53 | Air Quality India 2015-2020 | kaggle.com/datasets/rohanrao/air-quality-data-in-india | ⬜ | AQI historical trends |
| 54 | Indian Weather Daily Updating | kaggle.com/datasets/nelgiriyewithana/indian-weather-repository-daily-snapshot | ⬜ | Weather baseline |
| 55 | Rainfall India 1901-2015 | kaggle.com/datasets/rajanand/rainfall-in-india | ⬜ | 114-year rainfall patterns |
| 56 | India Census 2011 | kaggle.com/datasets/danofer/india-census | ⬜ | District-level demographics |
| 57 | India Election 2024 | kaggle.com/datasets search "india 2024 election" | ⬜ | Latest election data |
| 58 | Crop Production India | kaggle.com/datasets/abhinand05/crop-production-in-india | ⬜ | Agricultural production |
| 59 | Crime in India (NCRB) | kaggle.com/datasets/rajanand/crime-in-india | ⬜ | 75+ CSV files of crime data |
| 60 | UPI Payments India | kaggle.com/datasets/bhatnagardaksh/upipaymentsindia | ⬜ | Digital payments trends |
| 61 | India Unemployment 2016-2021 | kaggle.com/datasets/retinpkumar/unemployment-rate-india-20162021 | ⬜ | Employment analysis |
| 62 | India GDP 1960-2022 | Kaggle search | ⬜ | Long-term economic trends |
| 63 | India Startup Funding | kaggle.com/datasets/sudalairajkumar/indian-startup-funding | ⬜ | Startup ecosystem |
| 64 | India FDI 2014-2024 | Kaggle search "FDI India monthly" | ⬜ | Foreign investment |
| 65 | Import/Export India 2009-2025 | Kaggle search | ⬜ | Trade data |

**After downloading**, place CSV/JSON files in `/home/mohak/bharat-monitor/data/kaggle/` on the VPS:
```bash
scp ~/Downloads/kaggle-datasets/*.csv mohak@168.231.103.49:/home/mohak/bharat-monitor/data/kaggle/
```

---

## 🟢 STATIC GeoJSON DATA VERIFICATION

Claude Code will download these repos automatically, but verify they contain what we need:

| # | Source | Repo/URL | What We Need | Status |
|---|--------|----------|-------------|--------|
| 66 | india-geodata | github.com/yashveeeeeeer/india-geodata | State + district boundaries, railways, highways, airports, power plants | ⬜ |
| 67 | Datameet maps | github.com/datameet/maps | India administrative boundaries | ⬜ |
| 68 | Geohacker India | github.com/geohacker/india | State + district GeoJSON | ⬜ |
| 69 | Datameet railways | github.com/datameet/railways | Railway lines + stations | ⬜ |
| 70 | NHAI toll plazas | github.com/geohacker/toll-plazas-india | Highway toll locations | ⬜ |
| 71 | Geofabrik OSM India | download.geofabrik.de/asia/india.html | Full India OSM extract (1.6GB) | ⬜ |
| 72 | Natural Earth 10m | naciscdn.org/naturalearth/10m/cultural/ | Admin boundaries backup | ⬜ |

---

## 🟢 SSL & SECURITY

| # | Task | Status | Notes |
|---|------|--------|-------|
| 73 | Install Certbot on VPS | ⬜ | `sudo apt install certbot python3-certbot-nginx` |
| 74 | Generate SSL cert for domain | ⬜ | `sudo certbot --nginx -d yourdomain.app` |
| 75 | Set up UFW firewall rules | ⬜ | Allow 80, 443, 22 only |
| 76 | Set up fail2ban | ⬜ | Protect SSH from brute force |
| 77 | Create non-root deploy user (if not done) | ⬜ | mohak user should exist already |

---

## 🟢 MONITORING & ANALYTICS

| # | Service | URL | Cost | Status | Purpose |
|---|---------|-----|------|--------|---------|
| 78 | **UptimeRobot** | https://uptimerobot.com/ | Free (50 monitors) | ⬜ | Uptime monitoring for dashboard |
| 79 | **Plausible Analytics** | https://plausible.io/ | €9/mo or self-host | ⬜ | Privacy-friendly analytics |
| 80 | **Sentry** | https://sentry.io/ | Free tier | ⬜ | Error tracking in production |
| 81 | **Betterstack** | https://betterstack.com/ | Free tier | ⬜ | Log management |

---

## 📊 COST SUMMARY

### MVP (Minimal Viable Product) — ₹0-500/month
- All free API keys from the list above
- Free Upstash Redis (10K commands/day)
- Free Groq (30 req/min Llama 3.1)
- Existing Hostinger VPS (already paid)
- Free map tiles (Protomaps/OSM)
- No broker API (use free scrapers for NSE data)

### Production — ₹5,000-15,000/month
- Everything in MVP +
- Upstox/Angel One API (free with demat)
- MapmyIndia Mappls API (₹10,000/mo)
- Upstash Redis Pro (₹500/mo)
- SendGrid email (free tier)
- Telegram Bot (free)
- Domain (₹800/year)

### Enterprise — ₹50,000+/month
- Everything in Production +
- TrueData authorized feed (₹2-5K/mo)
- Trading Economics API ($49/mo)
- CMIE Economy API (enterprise)
- WhatsApp Business API via BSP
- MSG91 SMS (DLT registered)
- Dedicated VPS upgrade
- Cloudflare Pro ($20/mo)

---

## 🔄 RECURRING TASKS (Weekly/Monthly)

| Frequency | Task | Notes |
|-----------|------|-------|
| Weekly | Check all API keys are still working | Some free tiers expire or rotate |
| Weekly | Review ACLED data freshness | ACLED updates weekly for India |
| Monthly | Download fresh Kaggle datasets | Several are "daily updating" |
| Monthly | Check for new data.gov.in APIs | New datasets added frequently |
| Monthly | Update GeoJSON if new districts created | India occasionally reorganizes |
| Monthly | Review Groq free tier usage | May need to add rate limiting |
| Quarterly | Update NHB RESIDEX data | Published quarterly |
| Quarterly | Review SEBI statistics | Quarterly PDFs |
| Biannually | Download new FSI forest cover data | India State of Forest Report |
| Annually | Download Census updates | If Census 2027 data starts flowing |

---

## ✅ COMPLETION CHECKLIST

Before announcing the dashboard as "live":

- [ ] All 🔴 BLOCKER items completed
- [ ] At least 10 free API keys configured in `.env`
- [ ] Globe view showing India with state boundaries
- [ ] Flat map with at least 10 working data layers
- [ ] AQI layer showing real-time readings from CPCB stations
- [ ] Earthquake layer showing recent seismic activity
- [ ] Fire hotspot layer from NASA FIRMS
- [ ] Financial panel showing NIFTY/SENSEX (even if delayed)
- [ ] News ticker with live RSS feeds
- [ ] Domain configured with SSL
- [ ] PM2 running and auto-restart on crash
- [ ] GitHub Actions CI/CD deploying on push

---

*Last updated: March 30, 2026*
*This document should be kept alongside the Claude Code prompt.*
*Print this and check items off as you complete them.*
