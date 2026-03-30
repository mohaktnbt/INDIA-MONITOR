export interface GeoFeature {
  type: 'Feature';
  geometry: {
    type: string;
    coordinates: number[] | number[][] | number[][][] | number[][][][];
  };
  properties: Record<string, unknown>;
}

export interface NormalizedResponse {
  data: unknown;
  timestamp: number;
  source: string;
  ttl: number;
}

export interface DataSourceAdapter {
  id: string;
  name: string;
  category: LayerCategory;
  refreshInterval: number;
  fetch(): Promise<NormalizedResponse>;
  transform(raw: unknown): GeoFeature[] | PanelData;
}

export type LayerCategory =
  | 'economy'
  | 'environment'
  | 'disasters'
  | 'defense'
  | 'infrastructure'
  | 'agriculture'
  | 'health'
  | 'energy'
  | 'water'
  | 'governance'
  | 'digital'
  | 'satellite'
  | 'demographics'
  | 'news';

export interface LayerConfig {
  id: string;
  name: string;
  category: LayerCategory;
  icon: string;
  enabled: boolean;
  refreshInterval: number;
  minZoom?: number;
  maxZoom?: number;
  description: string;
}

export interface LayerGroup {
  category: LayerCategory;
  label: string;
  icon: string;
  layers: LayerConfig[];
}

export interface PanelData {
  title: string;
  items: PanelItem[];
  lastUpdated: number;
}

export interface PanelItem {
  label: string;
  value: string | number;
  change?: number;
  unit?: string;
  color?: string;
}

export interface IndianState {
  code: string;
  name: string;
  nameHindi: string;
  capital: string;
  type: 'state' | 'ut';
  lat: number;
  lng: number;
}

export type ViewMode = 'globe' | 'flatmap';

export interface AppState {
  viewMode: ViewMode;
  sidebarOpen: boolean;
  rightPanelOpen: boolean;
  activeLayers: Set<string>;
  selectedState: string | null;
  selectedDistrict: string | null;
  marketOpen: boolean;
  alertCount: number;
  setViewMode: (mode: ViewMode) => void;
  toggleSidebar: () => void;
  toggleRightPanel: () => void;
  toggleLayer: (layerId: string) => void;
  setSelectedState: (stateCode: string | null) => void;
}
