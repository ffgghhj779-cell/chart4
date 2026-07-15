import Header from './components/Header';
import FearGreedGauge from './components/FearGreedGauge';
import DonutChart from './components/DonutChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import IndicatorSentiment from './components/IndicatorSentiment';

function CardTitle({ children }) {
  return <div className="card-title">{children}</div>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0f12] px-4 py-6 sm:px-6 lg:px-8 font-inter">
      {/* ── Max-width container ── */}
      <div className="max-w-[1100px] mx-auto">

        {/* ── Header ── */}
        <Header />

        {/* ── 2×2 Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* TOP LEFT — Fear & Greed Index */}
          <div className="dash-card fade-up fade-up-1">
            <CardTitle>Fear &amp; Greed Index</CardTitle>
            <FearGreedGauge />
          </div>

          {/* TOP RIGHT — Indicator Weights */}
          <div className="dash-card fade-up fade-up-2 flex flex-col">
            <CardTitle>Indicator Weights</CardTitle>
            <div className="flex-1 flex items-center justify-center">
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

        {/* ── Footer ── */}
        <footer className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 px-1">
          <p className="text-[10px] text-gray-600 tracking-wide">
            Data sourced from <span className="text-gray-500">unusualwhales.com</span>
          </p>
          <p className="text-[10px] text-gray-700 tracking-wide">
            Market Sentiment Dashboard &copy; {new Date().getFullYear()}
          </p>
        </footer>

      </div>
    </div>
  );
}
