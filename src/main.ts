import './ui/styles/main.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import { initApp } from './app';

// Boot
document.addEventListener('DOMContentLoaded', () => {
  initApp().catch(console.error);
});
