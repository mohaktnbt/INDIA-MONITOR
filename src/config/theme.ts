export const theme = {
  colors: {
    bg: '#0a0a0a',
    surface: '#1a1a2e',
    surfaceHover: '#1f1f3a',
    border: '#16213e',
    borderLight: '#1e2d50',
    accentPrimary: '#00ff88',    // India green — positive/active
    accentSecondary: '#ff6b35',  // Saffron — alerts/warnings
    accentTertiary: '#0066ff',   // Blue — information
    textPrimary: '#e0e0e0',
    textSecondary: '#808080',
    textMuted: '#555555',
    danger: '#ff3333',
    success: '#00ff88',
    warning: '#ff6b35',
    info: '#0066ff',
    // AQI colors
    aqiGood: '#00e400',
    aqiSatisfactory: '#92d050',
    aqiModerate: '#ffff00',
    aqiPoor: '#ff7e00',
    aqiVeryPoor: '#ff0000',
    aqiSevere: '#99004c',
  },
  fonts: {
    primary: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
    heading: "'Inter', 'Segoe UI', system-ui, sans-serif",
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
  transitions: {
    fast: '150ms ease',
    normal: '250ms ease',
    slow: '400ms ease',
  },
  zIndex: {
    map: 1,
    sidebar: 100,
    topbar: 200,
    panel: 150,
    ticker: 50,
    modal: 500,
    tooltip: 600,
  },
} as const;

export type Theme = typeof theme;
