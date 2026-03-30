import maplibregl from 'maplibre-gl';
import { INDIA_BBOX, INDIA_CENTER_LAT, INDIA_CENTER_LNG } from '../../config/india';
import { theme } from '../../config/theme';
import { store } from '../store';

let map: maplibregl.Map | null = null;

const DARK_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: 'Bharat Dark',
  sources: {
    'osm-tiles': {
      type: 'raster',
      tiles: [
        'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
        'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
        'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    },
  },
  layers: [
    {
      id: 'osm-tiles',
      type: 'raster',
      source: 'osm-tiles',
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

export function initFlatMap(container: HTMLElement): maplibregl.Map {
  map = new maplibregl.Map({
    container,
    style: DARK_STYLE,
    center: [INDIA_CENTER_LNG, INDIA_CENTER_LAT],
    zoom: 4.5,
    minZoom: 3,
    maxZoom: 18,
    maxBounds: [
      [INDIA_BBOX.west - 10, INDIA_BBOX.south - 5],
      [INDIA_BBOX.east + 10, INDIA_BBOX.north + 5],
    ],
    attributionControl: false,
  });

  map.addControl(new maplibregl.NavigationControl(), 'bottom-right');
  map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');

  return map;
}

export function loadStatesLayer(mapInstance: maplibregl.Map, geojson: GeoJSON.FeatureCollection): void {
  mapInstance.on('load', () => {
    addStatesSource(mapInstance, geojson);
  });

  if (mapInstance.loaded()) {
    addStatesSource(mapInstance, geojson);
  }
}

function addStatesSource(mapInstance: maplibregl.Map, geojson: GeoJSON.FeatureCollection): void {
  if (mapInstance.getSource('india-states')) return;

  mapInstance.addSource('india-states', {
    type: 'geojson',
    data: geojson,
  });

  // State fill
  mapInstance.addLayer({
    id: 'india-states-fill',
    type: 'fill',
    source: 'india-states',
    paint: {
      'fill-color': theme.colors.surface,
      'fill-opacity': 0.3,
    },
  });

  // State borders
  mapInstance.addLayer({
    id: 'india-states-border',
    type: 'line',
    source: 'india-states',
    paint: {
      'line-color': theme.colors.accentPrimary,
      'line-width': 1.5,
      'line-opacity': 0.7,
    },
  });

  // Hover effect
  mapInstance.addLayer({
    id: 'india-states-hover',
    type: 'fill',
    source: 'india-states',
    paint: {
      'fill-color': theme.colors.accentPrimary,
      'fill-opacity': 0,
    },
  });

  // Popup on click
  mapInstance.on('click', 'india-states-fill', (e) => {
    if (!e.features?.length) return;
    const feature = e.features[0];
    const name = (feature.properties?.ST_NM || feature.properties?.NAME_1 || feature.properties?.name || 'Unknown') as string;

    new maplibregl.Popup({
      closeButton: true,
      className: 'bharat-popup',
    })
      .setLngLat(e.lngLat)
      .setHTML(`
        <div style="font-family:${theme.fonts.primary};color:${theme.colors.textPrimary}">
          <strong>${name}</strong>
        </div>
      `)
      .addTo(mapInstance);

    store.getState().setSelectedState(name);
  });

  // Hover cursor
  mapInstance.on('mouseenter', 'india-states-fill', () => {
    mapInstance.getCanvas().style.cursor = 'pointer';
    mapInstance.setPaintProperty('india-states-hover', 'fill-opacity', 0.1);
  });

  mapInstance.on('mouseleave', 'india-states-fill', () => {
    mapInstance.getCanvas().style.cursor = '';
    mapInstance.setPaintProperty('india-states-hover', 'fill-opacity', 0);
  });
}

export function getMap(): maplibregl.Map | null {
  return map;
}
