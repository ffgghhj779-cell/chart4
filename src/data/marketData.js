// ─── Market Sentiment Data ──────────────────────────────────────────────────
// Source: unusualwhales.com  |  Date: July 9, 2026

export const SENTIMENT_DATE = 'July 9, 2026';

export const FEAR_GREED = {
  value: 62,
  label: 'Greed',
  description: 'Market participants show greed sentiment, pushing into risk assets.',
};

// Donut chart segments (Indicator Weights)
export const INDICATOR_WEIGHTS = [
  { name: 'Put/Call Ratio',       value: 14, color: '#2ecc71' },
  { name: 'Options Flow',         value: 10, color: '#27ae60' },
  { name: 'Market Momentum',      value: 9,  color: '#f1c40f' },
  { name: 'Premium Ratio',        value: 8,  color: '#f39c12' },
  { name: 'Stock Strength',       value: 8,  color: '#2ecc71' },
  { name: 'Market Breadth',       value: 7,  color: '#e67e22' },
  { name: 'Volatility Index',     value: 7,  color: '#27ae60' },
  { name: 'Bond & Risk',          value: 6,  color: '#f39c12' },
  { name: 'Premium Trend',        value: 11, color: '#f1c40f' },
  { name: 'Price Momentum',       value: 6,  color: '#e67e22' },
  { name: 'Market Data',          value: 5,  color: '#c0392b' },
  { name: 'Risk Spread',          value: 9,  color: '#e74c3c' },
];

// Category Breakdown – horizontal bars
export const CATEGORIES = [
  { label: 'Options Sentiment', value: 77.3 },
  { label: 'Volatility',        value: 70.0 },
  { label: 'Market Data',       value: 62.7 },
  { label: 'Market Momentum',   value: 58.2 },
  { label: 'Bond And Risk',     value: 51.5 },
  { label: 'Market Breadth',    value: 34.0 },
];

// Indicator Sentiment – thin bars with tick track
export const INDICATORS = [
  { label: 'Put Call Ratio',       value: 63.9 },
  { label: 'Market Momentum',      value: 58.2 },
  { label: 'Premium Ratio',        value: 100.0 },
  { label: 'Stock Price Strength', value: 43.0 },
  { label: 'Market Breadth',       value: 24.0 },
  { label: 'Premium Trend',        value: 100.0 },
];

// ─── Color Logic ─────────────────────────────────────────────────────────────
export function getBarColor(value) {
  if (value > 55) return { main: '#2ecc71', dim: '#1a7a44' };
  if (value >= 35) return { main: '#f39c12', dim: '#7a5a1e' };
  return { main: '#e67e22', dim: '#7a3e11' };
}

// ─── Gauge Zones ─────────────────────────────────────────────────────────────
export const GAUGE_ZONES = [
  { id: 'extreme-fear', label: ['EXTREME', 'FEAR'],  start: 0,  end: 20,  color: '#253040', textColor: '#4a5568' },
  { id: 'fear',         label: ['FEAR'],              start: 20, end: 40,  color: '#253040', textColor: '#4a5568' },
  { id: 'neutral',      label: ['NEUTRAL'],           start: 40, end: 60,  color: '#253040', textColor: '#4a5568' },
  { id: 'greed',        label: ['GREED'],             start: 60, end: 80,  color: '#2ecc71', textColor: '#2ecc71' },
  { id: 'extreme-greed',label: ['EXTREME', 'GREED'],  start: 80, end: 100, color: '#253040', textColor: '#4a5568' },
];
