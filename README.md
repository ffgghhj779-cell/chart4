# 📊 Market Sentiment Dashboard

A professional dark-mode market sentiment dashboard built with **React**, **Tailwind CSS**, and **Recharts**.

> Data sourced from [unusualwhales.com](https://unusualwhales.com) — July 9, 2026

## 🚀 Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 📸 Features

- **Fear & Greed Index** — Animated SVG gauge with zone coloring and smooth needle
- **Indicator Weights** — Recharts animated Donut chart with 12 weighted segments
- **Category Breakdown** — Animated horizontal bars with conditional color thresholds
- **Indicator Sentiment** — Thin bars with segmented tick tracks for technical look
- **Dark Theme** — Deep `#0d0f12` background with glassmorphic card effects
- **Responsive** — Stacks to single column on mobile
- **Production Ready** — Vercel config with SPA routing and security headers

---

## 🛠 Tech Stack

| Tool | Version |
|---|---|
| React | 18 |
| Vite | 6 |
| Tailwind CSS | 3 |
| Recharts | 2 |

---

## ⚡ Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
chart4/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── FearGreedGauge.jsx
│   │   ├── DonutChart.jsx
│   │   ├── CategoryBreakdown.jsx
│   │   └── IndicatorSentiment.jsx
│   ├── data/
│   │   └── marketData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .gitignore
```

---

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**

Done. No extra configuration needed.

---

## 🎨 Color Coding

| Range | Color | Meaning |
|---|---|---|
| > 55 | Green `#2ecc71` | Bullish / Greed |
| 35 to 55 | Orange `#f39c12` | Neutral / Caution |
| < 35 | Dark Orange `#e67e22` | Fear / Bearish |
