import { theme } from '../../config/theme';
import { INDIA_TIMEZONE } from '../../config/india';
import { isMarketOpen } from '../../utils/format';

export function createTopbar(): HTMLElement {
  const topbar = document.createElement('header');
  topbar.id = 'topbar';
  topbar.innerHTML = `
    <div class="topbar-left">
      <div class="topbar-clock" id="clock"></div>
      <div class="topbar-date" id="clock-date"></div>
    </div>
    <div class="topbar-center">
      <div class="topbar-market" id="market-status">
        <span class="market-dot"></span>
        <span class="market-label">NSE</span>
        <span class="market-state">--</span>
      </div>
      <div class="topbar-aqi" id="aqi-headline">
        AQI: Loading...
      </div>
    </div>
    <div class="topbar-right">
      <div class="topbar-alerts" id="alerts-badge">
        <span class="alerts-icon">🔔</span>
        <span class="alerts-count" id="alert-count">0</span>
      </div>
      <div class="topbar-shortcuts" title="Keyboard shortcuts">
        <span>⌨️</span>
      </div>
    </div>
  `;

  // Start clock
  updateClock();
  setInterval(updateClock, 1000);

  return topbar;
}

function updateClock(): void {
  const now = new Date();
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('clock-date');
  const marketEl = document.getElementById('market-status');

  if (clockEl) {
    clockEl.textContent = now.toLocaleTimeString('en-IN', {
      timeZone: INDIA_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }) + ' IST';
  }

  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('en-IN', {
      timeZone: INDIA_TIMEZONE,
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  if (marketEl) {
    const open = isMarketOpen();
    const dot = marketEl.querySelector('.market-dot') as HTMLElement;
    const state = marketEl.querySelector('.market-state') as HTMLElement;
    if (dot) dot.style.background = open ? theme.colors.accentPrimary : theme.colors.danger;
    if (state) state.textContent = open ? 'OPEN' : 'CLOSED';
  }
}
