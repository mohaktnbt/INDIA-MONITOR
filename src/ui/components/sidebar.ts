import { LAYER_GROUPS } from '../../config/layers';
import { store } from '../../core/store';

export function createSidebar(): HTMLElement {
  const sidebar = document.createElement('aside');
  sidebar.id = 'sidebar';
  sidebar.innerHTML = `
    <div class="sidebar-header">
      <h1 class="sidebar-title">
        <span class="title-icon">🇮🇳</span>
        <span>भारत Monitor</span>
      </h1>
      <button id="sidebar-close" class="sidebar-close" title="Toggle Sidebar (S)">✕</button>
    </div>
    <div class="sidebar-content">
      ${LAYER_GROUPS.map(group => `
        <div class="layer-group" data-category="${group.category}">
          <button class="layer-group-header">
            <span class="layer-group-icon">${group.icon}</span>
            <span class="layer-group-label">${group.label}</span>
            <span class="layer-group-count">${group.layers.length}</span>
            <span class="layer-group-chevron">▸</span>
          </button>
          <div class="layer-group-items collapsed">
            ${group.layers.map(layer => `
              <label class="layer-item" data-layer-id="${layer.id}">
                <input type="checkbox" class="layer-toggle" data-id="${layer.id}" ${store.getState().activeLayers.has(layer.id) ? 'checked' : ''}>
                <span class="layer-icon">${layer.icon}</span>
                <span class="layer-name">${layer.name}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    <div class="sidebar-footer">
      <div class="view-toggle">
        <button id="btn-flatmap" class="view-btn active" title="Flat Map (M)">🗺️ Map</button>
        <button id="btn-globe" class="view-btn" title="Globe (G)">🌏 Globe</button>
      </div>
    </div>
  `;

  // Bind events after DOM insertion
  requestAnimationFrame(() => {
    // Layer group toggle (expand/collapse)
    sidebar.querySelectorAll('.layer-group-header').forEach(header => {
      header.addEventListener('click', () => {
        const items = header.nextElementSibling as HTMLElement;
        const chevron = header.querySelector('.layer-group-chevron') as HTMLElement;
        items.classList.toggle('collapsed');
        chevron.textContent = items.classList.contains('collapsed') ? '▸' : '▾';
      });
    });

    // Layer toggles
    sidebar.querySelectorAll('.layer-toggle').forEach(input => {
      input.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        const layerId = target.dataset.id!;
        store.getState().toggleLayer(layerId);
      });
    });

    // Close button
    sidebar.querySelector('#sidebar-close')?.addEventListener('click', () => {
      store.getState().toggleSidebar();
    });

    // View toggle
    sidebar.querySelector('#btn-globe')?.addEventListener('click', () => {
      store.getState().setViewMode('globe');
    });
    sidebar.querySelector('#btn-flatmap')?.addEventListener('click', () => {
      store.getState().setViewMode('flatmap');
    });
  });

  return sidebar;
}
