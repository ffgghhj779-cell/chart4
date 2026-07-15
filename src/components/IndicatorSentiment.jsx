import { useState, useEffect } from 'react';
import { INDICATORS, getBarColor } from '../data/marketData';

const TICK_COUNT = 24;

function SentimentBar({ label, value, delay }) {
  const [width, setWidth] = useState(0);
  const { main, dim } = getBarColor(value);
  const activeTicks = Math.round((value / 100) * TICK_COUNT);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 400 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="mb-3.5">
      {/* label + value row */}
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] text-gray-400 font-medium tracking-wide">{label}</span>
        <span
          className="text-[10px] font-bold tabular-nums"
          style={{ color: main }}
        >
          {value.toFixed(1)}
        </span>
      </div>

      {/* thin bar */}
      <div className="bar-track" style={{ height: 18 }}>
        <div
          className="sentiment-bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${dim} 0%, ${main} 100%)`,
            transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
            boxShadow: `0 0 10px ${main}35`,
          }}
        >
          <span
            className="text-[10px] font-bold text-white relative z-10"
            style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
          >
            {value.toFixed(1)}
          </span>
        </div>
      </div>

      {/* segmented tick track */}
      <div className="tick-track">
        {Array.from({ length: TICK_COUNT }).map((_, i) => (
          <div
            key={i}
            className={`tick-seg${i < activeTicks ? ' lit' : ''}`}
            style={i < activeTicks ? { background: `${main}50` } : {}}
          />
        ))}
      </div>
    </div>
  );
}

export default function IndicatorSentiment() {
  return (
    <div>
      {INDICATORS.map((item, i) => (
        <SentimentBar
          key={item.label}
          label={item.label}
          value={item.value}
          delay={i * 90}
        />
      ))}
    </div>
  );
}
