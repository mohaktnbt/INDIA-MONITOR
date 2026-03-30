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
AGPL-3.0
