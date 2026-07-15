import { SENTIMENT_DATE } from '../data/marketData';

export default function Header() {
  return (
    <header className="flex items-center gap-3 mb-5 px-1 fade-up">
      {/* accent bar */}
      <div
        className="w-[3px] h-6 rounded-full flex-shrink-0"
        style={{ background: 'linear-gradient(180deg,#2ecc71,#1a9a52)' }}
      />

      {/* title */}
      <div className="flex items-baseline gap-2">
        <h1 className="text-[15px] font-extrabold text-gray-100 tracking-wide leading-none">
          Market Sentiment
        </h1>
        <span className="text-[12px] text-gray-500 font-normal">
          — {SENTIMENT_DATE}
        </span>
      </div>

      {/* spacer */}
      <div className="flex-1" />

      {/* live badge */}
      <div className="flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-3 py-1">
        <div className="live-dot" />
        <span className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase">
          Live
        </span>
      </div>

      {/* source badge */}
      <div className="hidden sm:flex items-center gap-1.5 bg-[#161b22] border border-[#21262d] rounded-full px-3 py-1">
        <svg className="w-3 h-3 text-[#2ecc71]" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.59L7.3 9.24a.75.75 0 00-1.1 1.02l3.25 3.5a.75.75 0 001.1 0l3.25-3.5a.75.75 0 10-1.1-1.02l-1.95 2.1V6.75z" clipRule="evenodd"/>
        </svg>
        <span className="text-[10px] text-gray-500 font-medium tracking-wide">
          unusualwhales.com
        </span>
      </div>
    </header>
  );
}
