import { CURRENCY_SYMBOL, INDIA_TIMEZONE } from '../config/india';

/**
 * Format number in Indian numbering system (lakhs, crores)
 * 1234567 → "12,34,567"
 */
export function formatIndianNumber(num: number): string {
  const str = Math.abs(Math.round(num)).toString();
  if (str.length <= 3) return (num < 0 ? '-' : '') + str;

  let result = str.slice(-3);
  let remaining = str.slice(0, -3);
  while (remaining.length > 0) {
    const chunk = remaining.slice(-2);
    result = chunk + ',' + result;
    remaining = remaining.slice(0, -2);
  }
  return (num < 0 ? '-' : '') + result;
}

/**
 * Format number with Indian shorthand
 * 10000000 → "1 Cr", 100000 → "1 L"
 */
export function formatCompact(num: number): string {
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1_00_00_00_000) return sign + (abs / 1_00_00_00_000).toFixed(1) + ' Kharab';
  if (abs >= 1_00_00_000) return sign + (abs / 1_00_00_000).toFixed(1) + ' Arab';
  if (abs >= 1_00_00_000) return sign + (abs / 1_00_00_000).toFixed(1) + ' Cr';
  if (abs >= 1_00_000) return sign + (abs / 1_00_000).toFixed(1) + ' L';
  if (abs >= 1000) return sign + (abs / 1000).toFixed(1) + ' K';
  return sign + abs.toString();
}

/**
 * Format as Indian Rupees
 */
export function formatINR(amount: number, compact = false): string {
  if (compact) return CURRENCY_SYMBOL + formatCompact(amount);
  return CURRENCY_SYMBOL + formatIndianNumber(amount);
}

/**
 * Format date in Indian format: dd/mm/yyyy
 */
export function formatDateIST(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    timeZone: INDIA_TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Format time in IST
 */
export function formatTimeIST(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    timeZone: INDIA_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

/**
 * Format datetime in IST
 */
export function formatDateTimeIST(date: Date): string {
  return `${formatDateIST(date)} ${formatTimeIST(date)} IST`;
}

/**
 * Format percentage with sign
 */
export function formatPercent(value: number, decimals = 2): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Check if NSE market is currently open
 */
export function isMarketOpen(): boolean {
  const now = new Date();
  const istHour = Number(now.toLocaleString('en-US', { timeZone: INDIA_TIMEZONE, hour: '2-digit', hour12: false }));
  const istMinute = Number(now.toLocaleString('en-US', { timeZone: INDIA_TIMEZONE, minute: '2-digit' }));

  const nowStr = now.toLocaleString('en-US', { timeZone: INDIA_TIMEZONE, weekday: 'short' });
  if (nowStr === 'Sat' || nowStr === 'Sun') return false;

  const totalMinutes = istHour * 60 + istMinute;
  return totalMinutes >= 555 && totalMinutes <= 930; // 9:15 to 15:30
}
