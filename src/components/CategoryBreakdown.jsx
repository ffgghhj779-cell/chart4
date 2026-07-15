import { useState, useEffect } from 'react';
import { CATEGORIES, getBarColor } from '../data/marketData';

function CategoryBar({ label, value, delay }) {
  const [width, setWidth] = useState(0);
  const { main, dim } = getBarColor(value);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 400 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="mb-3">
      {/* label row — only label on left, no duplicate value */}
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] text-gray-400 font-medium tracking-wide">{label}</span>
        <span className="text-[10px] font-semibold tabular-nums" style={{ color: main }}>
          {value.toFixed(1)}
        </span>
      </div>

      {/* bar track */}
      <div className="bar-track" style={{ height: 28 }}>
        <div
          className="bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${dim} 0%, ${main} 100%)`,
            transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
            boxShadow: `0 0 14px ${main}45`,
          }}
        >
          {/* value ONLY inside bar — removed duplicate outside */}
          <span className="bar-label">{value.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

export default function CategoryBreakdown() {
  return (
    <div>
      {CATEGORIES.map((item, i) => (
        <CategoryBar
          key={item.label}
          label={item.label}
          value={item.value}
          delay={i * 90}
        />
      ))}
    </div>
  );
}
