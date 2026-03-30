import { createStore } from 'zustand/vanilla';
import type { AppState, ViewMode } from '../types';
import { DEFAULT_ENABLED_LAYERS } from '../config/layers';

export const store = createStore<AppState>((set) => ({
  viewMode: 'flatmap' as ViewMode,
  sidebarOpen: true,
  rightPanelOpen: false,
  activeLayers: new Set(DEFAULT_ENABLED_LAYERS),
  selectedState: null,
  selectedDistrict: null,
  marketOpen: false,
  alertCount: 0,

  setViewMode: (mode: ViewMode) => set({ viewMode: mode }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleRightPanel: () => set((s) => ({ rightPanelOpen: !s.rightPanelOpen })),
  toggleLayer: (layerId: string) =>
    set((s) => {
      const next = new Set(s.activeLayers);
      if (next.has(layerId)) next.delete(layerId);
      else next.add(layerId);
      return { activeLayers: next };
    }),
  setSelectedState: (stateCode: string | null) => set({ selectedState: stateCode }),
}));
