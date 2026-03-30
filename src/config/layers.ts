import type { LayerConfig, LayerGroup, LayerCategory } from '../types';

const layer = (
  id: string,
  name: string,
  category: LayerCategory,
  icon: string,
  refreshInterval: number,
  description: string,
  opts?: Partial<LayerConfig>
): LayerConfig => ({
  id,
  name,
  category,
  icon,
  enabled: false,
  refreshInterval,
  description,
  ...opts,
});

export const LAYER_GROUPS: LayerGroup[] = [
  {
    category: 'economy',
    label: 'Economy & Finance',
    icon: '₹',
    layers: [
      layer('nse-live', 'NSE Live', 'economy', '📈', 5, 'NIFTY 50, Bank NIFTY, sector indices'),
      layer('bse-live', 'BSE Live', 'economy', '📊', 5, 'SENSEX and BSE indices'),
      layer('mcx-commodities', 'MCX Commodities', 'economy', '🥇', 10, 'Gold, Silver, Crude, Natural Gas'),
      layer('fii-dii-flows', 'FII/DII Flows', 'economy', '💰', 3600, 'Foreign & domestic institutional flows'),
      layer('upi-volumes', 'UPI Volumes', 'economy', '📱', 3600, 'Real-time UPI transaction volumes'),
      layer('gst-collections', 'GST Collections', 'economy', '🏛️', 86400, 'Monthly GST revenue by state'),
      layer('rbi-rates', 'RBI Rates', 'economy', '🏦', 86400, 'Repo rate, CRR, SLR, reverse repo'),
      layer('crypto-india', 'Crypto India', 'economy', '₿', 30, 'CoinDCX top tokens'),
    ],
  },
  {
    category: 'environment',
    label: 'Environment',
    icon: '🌿',
    layers: [
      layer('aqi-stations', 'AQI Stations', 'environment', '💨', 60, 'CPCB + WAQI air quality index'),
      layer('weather-current', 'Weather', 'environment', '🌤️', 300, 'Current weather across India'),
      layer('rainfall-radar', 'Rainfall Radar', 'environment', '🌧️', 300, 'IMD rainfall data'),
      layer('cyclone-tracker', 'Cyclone Tracker', 'environment', '🌀', 300, 'Active cyclones in Indian Ocean'),
      layer('river-water-quality', 'River Quality', 'environment', '🏞️', 3600, 'CPCB river monitoring stations'),
      layer('carbon-emissions', 'Carbon Emissions', 'environment', '🏭', 86400, 'CO2 emissions by state'),
    ],
  },
  {
    category: 'disasters',
    label: 'Disasters',
    icon: '⚠️',
    layers: [
      layer('earthquakes', 'Earthquakes', 'disasters', '🔴', 60, 'USGS + NCS seismic events'),
      layer('fires-active', 'Active Fires', 'disasters', '🔥', 60, 'NASA FIRMS fire hotspots'),
      layer('floods', 'Floods', 'disasters', '🌊', 300, 'CWC flood monitoring'),
      layer('landslides', 'Landslides', 'disasters', '⛰️', 3600, 'GSI landslide susceptibility'),
    ],
  },
  {
    category: 'defense',
    label: 'Defense & Security',
    icon: '🛡️',
    layers: [
      layer('military-installations', 'Military Bases', 'defense', '🎖️', 86400, 'Known military installations'),
      layer('maritime-ais', 'Maritime AIS', 'defense', '🚢', 60, 'Ship tracking in Indian Ocean'),
      layer('aviation-adsb', 'Aviation ADS-B', 'defense', '✈️', 10, 'Flights over India'),
      layer('conflict-events', 'Conflict Events', 'defense', '⚔️', 3600, 'ACLED political violence & protests'),
      layer('border-incidents', 'Border Incidents', 'defense', '🚧', 3600, 'LAC/LOC/IB incident reports'),
    ],
  },
  {
    category: 'infrastructure',
    label: 'Infrastructure',
    icon: '🏗️',
    layers: [
      layer('railways-live', 'Railways Live', 'infrastructure', '🚂', 60, 'Live train positions'),
      layer('highways-nhai', 'Highways NHAI', 'infrastructure', '🛣️', 86400, 'National highway network'),
      layer('airports-traffic', 'Airport Traffic', 'infrastructure', '🛫', 3600, 'Passenger & cargo data'),
      layer('ports-cargo', 'Major Ports', 'infrastructure', '⚓', 3600, 'Cargo throughput 12 major ports'),
      layer('power-plants', 'Power Plants', 'infrastructure', '⚡', 3600, 'Thermal, hydro, nuclear, renewable'),
      layer('telecom-towers', 'Telecom Towers', 'infrastructure', '📡', 86400, 'Tower density by district'),
      layer('metro-systems', 'Metro Systems', 'infrastructure', '🚇', 300, 'Metro networks in 15+ cities'),
      layer('smart-cities', 'Smart Cities', 'infrastructure', '🏙️', 86400, '100 Smart Cities Mission status'),
    ],
  },
  {
    category: 'agriculture',
    label: 'Agriculture',
    icon: '🌾',
    layers: [
      layer('mandi-prices', 'Mandi Prices', 'agriculture', '🏪', 3600, 'Agmarknet 3000+ mandi commodity prices'),
      layer('crop-ndvi', 'Crop NDVI', 'agriculture', '🌱', 86400, 'Vegetation index from satellite'),
      layer('reservoir-levels', 'Reservoir Levels', 'agriculture', '🏞️', 3600, 'India-WRIS dam storage'),
      layer('soil-moisture', 'Soil Moisture', 'agriculture', '💧', 86400, 'SMAP soil moisture data'),
      layer('msp-procurement', 'MSP Procurement', 'agriculture', '📦', 86400, 'Government procurement vs MSP'),
    ],
  },
  {
    category: 'health',
    label: 'Health',
    icon: '🏥',
    layers: [
      layer('disease-surveillance', 'Disease Surveillance', 'health', '🦠', 3600, 'IDSP disease outbreak alerts'),
      layer('hospital-beds', 'Hospital Beds', 'health', '🛏️', 86400, 'Bed capacity by district'),
      layer('vaccination', 'Vaccination', 'health', '💉', 3600, 'CoWIN vaccination coverage'),
      layer('nutrition-nfhs', 'Nutrition NFHS', 'health', '🍎', 86400, 'Stunting, wasting, anaemia data'),
    ],
  },
  {
    category: 'energy',
    label: 'Energy & Power',
    icon: '⚡',
    layers: [
      layer('power-generation', 'Power Generation', 'energy', '🔌', 3600, 'CEA generation by source'),
      layer('grid-frequency', 'Grid Frequency', 'energy', '〰️', 10, 'Grid-India frequency display'),
      layer('solar-installations', 'Solar Installations', 'energy', '☀️', 86400, 'Solar capacity by state'),
      layer('coal-stocks', 'Coal Stocks', 'energy', '⛏️', 86400, 'Coal stock at thermal plants'),
    ],
  },
  {
    category: 'water',
    label: 'Water Resources',
    icon: '💧',
    layers: [
      layer('dam-levels', 'Dam Levels', 'water', '🏗️', 3600, 'India-WRIS 5,700+ dams'),
      layer('groundwater', 'Groundwater', 'water', '🕳️', 86400, 'CGWB groundwater levels'),
      layer('flood-forecast', 'Flood Forecast', 'water', '🌊', 300, 'CWC flood advisories'),
    ],
  },
  {
    category: 'governance',
    label: 'Governance & Schemes',
    icon: '🏛️',
    layers: [
      layer('mgnrega-works', 'MGNREGA Works', 'governance', '👷', 86400, 'Person-days generated by state'),
      layer('pmjdy-accounts', 'PMJDY Accounts', 'governance', '🏦', 86400, 'Jan Dhan account coverage'),
      layer('pmay-housing', 'PMAY Housing', 'governance', '🏠', 86400, 'Pradhan Mantri Awas Yojana'),
      layer('parliament-sessions', 'Parliament', 'governance', '🏛️', 3600, 'Session status & bills'),
      layer('scheme-disbursements', 'Scheme Disbursements', 'governance', '💸', 86400, 'DBT transfers by scheme'),
    ],
  },
  {
    category: 'digital',
    label: 'Digital India',
    icon: '📱',
    layers: [
      layer('upi-heatmap', 'UPI Heatmap', 'digital', '📲', 3600, 'UPI transaction density'),
      layer('aadhaar-auth', 'Aadhaar Auth', 'digital', '🆔', 86400, 'Authentication volumes'),
      layer('digilocker-usage', 'DigiLocker', 'digital', '📂', 86400, 'DigiLocker document issuances'),
      layer('startup-density', 'Startup Density', 'digital', '🚀', 86400, 'DPIIT registered startups by district'),
    ],
  },
  {
    category: 'satellite',
    label: 'Satellite & Remote Sensing',
    icon: '🛰️',
    layers: [
      layer('ndvi-vegetation', 'NDVI Vegetation', 'satellite', '🌿', 86400, 'Normalized Difference Vegetation Index'),
      layer('night-lights', 'Night Lights', 'satellite', '🌃', 86400, 'VIIRS nighttime lights'),
      layer('sar-change-detection', 'SAR Change', 'satellite', '📡', 86400, 'Synthetic aperture radar change'),
    ],
  },
  {
    category: 'demographics',
    label: 'Demographics',
    icon: '👥',
    layers: [
      layer('population-density', 'Population Density', 'demographics', '🗺️', 86400, 'Census 2011 population'),
      layer('urbanization', 'Urbanization', 'demographics', '🏙️', 86400, 'Urban vs rural population'),
      layer('migration-patterns', 'Migration', 'demographics', '🚶', 86400, 'Inter-state migration flows'),
    ],
  },
  {
    category: 'news',
    label: 'News & Events',
    icon: '📰',
    layers: [
      layer('event-heatmap', 'Event Heatmap', 'news', '🔥', 300, 'GDELT event density'),
      layer('sentiment-map', 'Sentiment Map', 'news', '😊', 300, 'News sentiment by region'),
    ],
  },
];

export const ALL_LAYERS = LAYER_GROUPS.flatMap(g => g.layers);
export const DEFAULT_ENABLED_LAYERS = ['earthquakes', 'aqi-stations', 'fires-active'];
