import { store } from './core/store';
import { initFlatMap, loadStatesLayer, getMap } from './core/map/flatmap';
import { initGlobe, loadGlobeStates, getGlobe } from './core/map/globe';
import { createSidebar } from './ui/components/sidebar';
import { createTopbar } from './ui/components/topbar';
import { createTicker } from './ui/components/ticker';
import type { ViewMode } from './types';

let statesGeoJSON: GeoJSON.FeatureCollection | null = null;

export async function initApp(): Promise<void> {
  const app = document.getElementById('app')!;

  // Build layout
  const topbar = createTopbar();
  const sidebar = createSidebar();
  const ticker = createTicker();

  const mapContainer = document.createElement('div');
  mapContainer.id = 'map-container';

  const flatmapDiv = document.createElement('div');
  flatmapDiv.id = 'flatmap';
  flatmapDiv.className = 'map-view active';

  const globeDiv = document.createElement('div');
  globeDiv.id = 'globe';
  globeDiv.className = 'map-view';

  mapContainer.appendChild(flatmapDiv);
  mapContainer.appendChild(globeDiv);

  app.appendChild(topbar);
  app.appendChild(sidebar);
  app.appendChild(mapContainer);
  app.appendChild(ticker);

  // Load GeoJSON
  try {
    const res = await fetch('/data/geojson/india-states.geojson');
    if (res.ok) {
      statesGeoJSON = await res.json();
    }
  } catch {
    console.warn('Could not load india-states.geojson, continuing without boundaries');
  }

  // Initialize flat map
  const map = initFlatMap(flatmapDiv);
  if (statesGeoJSON) {
    loadStatesLayer(map, statesGeoJSON);
  }

  // Subscribe to state changes
  store.subscribe((state, prev) => {
    // View mode switching
    if (state.viewMode !== prev.viewMode) {
      switchView(state.viewMode);
    }

    // Sidebar toggle
    if (state.sidebarOpen !== prev.sidebarOpen) {
      const sidebarEl = document.getElementById('sidebar');
      if (sidebarEl) {
        sidebarEl.classList.toggle('collapsed', !state.sidebarOpen);
      }
      // Resize map after sidebar animation
      setTimeout(() => {
        getMap()?.resize();
      }, 300);
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

    switch (e.key.toLowerCase()) {
      case 'g':
        store.getState().setViewMode('globe');
        break;
      case 'm':
        store.getState().setViewMode('flatmap');
        break;
      case 's':
        store.getState().toggleSidebar();
        break;
    }
  });
}

function switchView(mode: ViewMode): void {
  const flatmapDiv = document.getElementById('flatmap');
  const globeDiv = document.getElementById('globe');
  const btnFlat = document.getElementById('btn-flatmap');
  const btnGlobe = document.getElementById('btn-globe');

  if (mode === 'globe') {
    flatmapDiv?.classList.remove('active');
    globeDiv?.classList.add('active');
    btnFlat?.classList.remove('active');
    btnGlobe?.classList.add('active');

    // Lazy-init globe
    if (!getGlobe()) {
      const globe = initGlobe(globeDiv!);
      if (statesGeoJSON) {
        loadGlobeStates(globe, statesGeoJSON);
      }
    }
  } else {
    globeDiv?.classList.remove('active');
    flatmapDiv?.classList.add('active');
    btnGlobe?.classList.remove('active');
    btnFlat?.classList.add('active');
    getMap()?.resize();
  }
}
