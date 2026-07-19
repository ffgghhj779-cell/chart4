import Header from './components/Header';
import FearGreedGauge from './components/FearGreedGauge';
import DonutChart from './components/DonutChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import IndicatorSentiment from './components/IndicatorSentiment';
import CommodityTicker from './components/CommodityTicker';
import CommoditiesSection from './components/CommoditiesSection';

function CardTitle({ children }) {
  return <div className="card-title">{children}</div>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0f12] font-inter">
      <div className="max-w-[1120px] mx-auto px-3 sm:px-5 lg:px-8 py-5 sm:py-7">

        {/* ── Header ── */}
        <Header />

        {/* ── Commodity Ticker Strip ── */}
        <CommodityTicker />

        {/* ── 2×2 Sentiment Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">

          {/* TOP LEFT — Fear & Greed */}
          <div className="dash-card fade-up fade-up-1">
            <CardTitle>Fear &amp; Greed Index</CardTitle>
            <div className="w-full">
              <FearGreedGauge />
            </div>
          </div>

          {/* TOP RIGHT — Indicator Weights */}
          <div className="dash-card fade-up fade-up-2 flex flex-col">
            <CardTitle>Indicator Weights</CardTitle>
            <div className="flex-1 flex items-center justify-center min-h-[260px] sm:min-h-0">
              <DonutChart />
            </div>
          </div>

          {/* BOTTOM LEFT — Category Breakdown */}
          <div className="dash-card fade-up fade-up-3">
            <CardTitle>Category Breakdown</CardTitle>
            <CategoryBreakdown />
          </div>

          {/* BOTTOM RIGHT — Indicator Sentiment */}
          <div className="dash-card fade-up fade-up-4">
            <CardTitle>Indicator Sentiment</CardTitle>
            <IndicatorSentiment />
          </div>

        </div>

        {/* ── Commodities Section ── */}
        <CommoditiesSection />

        {/* ── Footer ── */}
        <footer className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 px-1 pb-2">
          <p className="text-[10px] text-gray-700 tracking-wide">
            Data sourced from{' '}
            <a
              href="https://unusualwhales.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-300 transition-colors"
            >
              unusualwhales.com
            </a>
          </p>
          <p className="text-[10px] text-gray-700 tracking-wide">
            Market Sentiment Dashboard &copy; {new Date().getFullYear()}
          </p>
        </footer>

      </div>
    </div>
  );
}
