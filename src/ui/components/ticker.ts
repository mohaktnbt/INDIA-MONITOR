export function createTicker(): HTMLElement {
  const ticker = document.createElement('div');
  ticker.id = 'ticker';
  ticker.innerHTML = `
    <div class="ticker-track">
      <span class="ticker-item">🇮🇳 Bharat Monitor — Real-time India Intelligence Dashboard</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">📊 NIFTY 50: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">📈 SENSEX: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">💨 Delhi AQI: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">🌤️ Weather: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">₹ USD/INR: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">🔥 Active Fires: Loading...</span>
      <span class="ticker-separator">│</span>
      <span class="ticker-item">📱 UPI Txns Today: Loading...</span>
    </div>
  `;
  return ticker;
}

export function updateTicker(items: Array<{ icon: string; text: string }>): void {
  const track = document.querySelector('.ticker-track');
  if (!track) return;

  track.innerHTML = items
    .map(item => `<span class="ticker-item">${item.icon} ${item.text}</span><span class="ticker-separator">│</span>`)
    .join('');
}
