import Globe, { type GlobeInstance } from 'globe.gl';
import { INDIA_CENTER_LAT, INDIA_CENTER_LNG } from '../../config/india';
import { theme } from '../../config/theme';

let globeInstance: GlobeInstance | null = null;

export function initGlobe(container: HTMLElement): GlobeInstance {
  const width = container.clientWidth;
  const height = container.clientHeight;

  globeInstance = new Globe(container)
    .width(width)
    .height(height)
    .backgroundColor(theme.colors.bg)
    .showAtmosphere(true)
    .atmosphereColor(theme.colors.accentPrimary)
    .atmosphereAltitude(0.15)
    .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
    .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
    .pointOfView({ lat: INDIA_CENTER_LAT, lng: INDIA_CENTER_LNG, altitude: 2.0 }, 1000);

  // Auto-rotate when idle
  const controls = globeInstance.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.3;

  // Stop auto-rotate on interaction
  container.addEventListener('mousedown', () => {
    controls.autoRotate = false;
  });
  container.addEventListener('touchstart', () => {
    controls.autoRotate = false;
  });

  // Resume auto-rotate after 30s idle
  let idleTimer: ReturnType<typeof setTimeout>;
  const resetIdle = () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      controls.autoRotate = true;
    }, 30000);
  };
  container.addEventListener('mouseup', resetIdle);
  container.addEventListener('touchend', resetIdle);

  return globeInstance;
}

export function loadGlobeStates(globe: GlobeInstance, geojson: GeoJSON.FeatureCollection): void {
  globe
    .polygonsData(geojson.features)
    .polygonCapColor(() => `${theme.colors.surface}99`)
    .polygonSideColor(() => `${theme.colors.accentPrimary}33`)
    .polygonStrokeColor(() => theme.colors.accentPrimary)
    .polygonAltitude(0.006)
    .polygonLabel((d: object) => {
      const props = (d as { properties?: Record<string, string> }).properties;
      const name = props?.ST_NM || props?.NAME_1 || props?.name || 'Unknown';
      return `<div style="background:${theme.colors.surface};color:${theme.colors.textPrimary};padding:6px 10px;border-radius:4px;border:1px solid ${theme.colors.border};font-family:${theme.fonts.primary};font-size:12px">${name}</div>`;
    });
}

export function focusOnIndia(globe: GlobeInstance): void {
  globe.pointOfView({ lat: INDIA_CENTER_LAT, lng: INDIA_CENTER_LNG, altitude: 2.0 }, 1500);
}

export function resizeGlobe(globe: GlobeInstance, width: number, height: number): void {
  globe.width(width).height(height);
}

export function getGlobe(): GlobeInstance | null {
  return globeInstance;
}
