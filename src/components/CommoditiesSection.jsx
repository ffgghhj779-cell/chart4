import { useState } from 'react';
import { COMMODITIES, INDICATOR_EXPLANATIONS } from '../data/marketData';

// ── direction arrow + color ──────────────────────────────────────────────────
function ImpactBadge({ direction, label }) {
  const cfg = {
    up:      { color: '#2ecc71', bg: '#1a3d2a', symbol: '↑', text: 'صاعد' },
    down:    { color: '#e74c3c', bg: '#3d1a1a', symbol: '↓', text: 'هابط' },
    neutral: { color: '#f39c12', bg: '#3d2e1a', symbol: '→', text: 'محايد' },
  };
  const { color, bg, symbol } = cfg[direction] ?? cfg.neutral;
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
      style={{ color, background: bg, border: `1px solid ${color}30` }}
    >
      <span>{symbol}</span>
      <span>{label}</span>
    </span>
  );
}

// ── mini sentiment arc ───────────────────────────────────────────────────────
function MiniGauge({ score, color }) {
  const r = 22, cx = 30, cy = 28;
  const toRad = d => (d - 180) * Math.PI / 180;
  const pct = score / 100;
  const endDeg = pct * 180;
  const ex = cx + r * Math.cos(toRad(endDeg));
  const ey = cy + r * Math.sin(toRad(endDeg));
  const lg = endDeg > 180 ? 1 : 0;
  return (
    <svg viewBox="0 0 60 34" className="w-14 h-8">
      {/* track */}
      <path
        d={`M${cx - r},${cy} A${r},${r},0,0,1,${cx + r},${cy}`}
        fill="none" stroke="#1e2530" strokeWidth="5" strokeLinecap="round"
      />
      {/* fill */}
      <path
        d={`M${cx - r},${cy} A${r},${r},0,${lg},1,${ex},${ey}`}
        fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 3px ${color}80)` }}
      />
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="8" fill={color} fontWeight="800">
        {score}
      </text>
    </svg>
  );
}

// ── Commodity detail card ────────────────────────────────────────────────────
function CommodityCard({ commodity, isActive, onClick }) {
  const up = commodity.change >= 0;
  const changeColor = up ? '#2ecc71' : '#e74c3c';
  const scoreCfg =
    commodity.sentimentScore > 60
      ? '#2ecc71'
      : commodity.sentimentScore >= 40
      ? '#f39c12'
      : '#e74c3c';

  const formatted =
    commodity.decimals === 0
      ? Math.round(commodity.price).toLocaleString()
      : commodity.price.toFixed(commodity.decimals);

  return (
    <button
      onClick={onClick}
      className="dash-card text-right w-full transition-all duration-300 cursor-pointer"
      style={{
        borderColor: isActive ? `${commodity.iconColor}60` : '#21262d',
        boxShadow: isActive ? `0 0 20px ${commodity.iconColor}20` : 'none',
      }}
    >
      {/* top row */}
      <div className="flex items-start justify-between mb-3">
        <MiniGauge score={commodity.sentimentScore} color={scoreCfg} />
        <div className="flex flex-col items-end">
          <span className="text-2xl leading-none mb-0.5">{commodity.icon}</span>
          <span className="text-[10px] text-gray-500 tracking-wide">{commodity.symbol}</span>
        </div>
      </div>

      {/* name */}
      <div className="text-left mb-2">
        <h3 className="text-[13px] font-bold text-gray-100">{commodity.name}</h3>
      </div>

      {/* price */}
      <div className="text-left mb-1">
        <span className="text-[20px] font-black text-white tabular-nums">
          {commodity.unit}{formatted}
        </span>
        <span className="text-[11px] text-gray-400 ml-1">{commodity.unitSuffix}</span>
      </div>

      {/* change */}
      <div className="flex items-center gap-1.5 text-left">
        <span className="text-[11px] font-bold tabular-nums" style={{ color: changeColor }}>
          {up ? '▲' : '▼'} {up ? '+' : ''}{commodity.change.toFixed(2)}%
        </span>
        <span className="text-[9px] text-gray-600">اليوم</span>
      </div>

      {/* active indicator */}
      {isActive && (
        <div
          className="mt-2 text-[9px] font-semibold tracking-widest uppercase text-center py-0.5 rounded"
          style={{ color: commodity.iconColor, background: `${commodity.iconColor}15`, border: `1px solid ${commodity.iconColor}30` }}
        >
          عرض التأثيرات ↓
        </div>
      )}
    </button>
  );
}

// ── Impact Matrix row ────────────────────────────────────────────────────────
function ImpactRow({ indicator, commodity }) {
  const impact = commodity.impacts[indicator.key];
  if (!impact) return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-[#1e2530] last:border-0">
      {/* indicator icon + name */}
      <div className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-base"
        style={{ background: '#1e2530' }}>
        {indicator.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className="text-[11px] font-semibold text-gray-200 truncate">{indicator.name}</span>
          <ImpactBadge direction={impact.direction} label={impact.label} />
        </div>
        <p className="text-[10px] text-gray-500 leading-relaxed">{impact.note}</p>
      </div>
      {/* value bar */}
      <div className="flex-shrink-0 text-right">
        <span
          className="text-[10px] font-bold tabular-nums"
          style={{ color: indicator.color }}
        >
          {indicator.value}
        </span>
      </div>
    </div>
  );
}

// ── Indicator explanation card ───────────────────────────────────────────────
function IndicatorExplainCard({ indicator }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-xl border border-[#21262d] overflow-hidden transition-all duration-300"
      style={{ background: '#161b22' }}
    >
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={() => setOpen(o => !o)}
      >
        <span className="text-base flex-shrink-0">{indicator.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-gray-100">{indicator.name}</span>
            <span
              className="text-[9px] font-bold px-2 py-0.5 rounded-full"
              style={{ color: indicator.color, background: `${indicator.color}20` }}
            >
              {indicator.label}
            </span>
          </div>
        </div>
        {/* mini value bar */}
        <div className="flex-shrink-0 w-20 h-2 rounded-full bg-[#1e2530] overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${indicator.value}%`,
              background: indicator.color,
              boxShadow: `0 0 6px ${indicator.color}60`,
            }}
          />
        </div>
        <span className="text-[11px] font-bold tabular-nums flex-shrink-0" style={{ color: indicator.color }}>
          {indicator.value}
        </span>
        <svg
          className="w-4 h-4 text-gray-500 flex-shrink-0 transition-transform duration-300"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-[#1e2530]">
          <p className="text-[11px] text-gray-400 leading-relaxed mt-3 mb-2">
            {indicator.description}
          </p>
          <div className="rounded-lg p-3" style={{ background: '#0f1318', border: '1px solid #1e2530' }}>
            <p className="text-[9px] text-gray-600 uppercase tracking-widest mb-1 font-bold">كيف يُحسب</p>
            <p className="text-[10.5px] text-gray-400 leading-relaxed">{indicator.howItWorks}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── MAIN SECTION ─────────────────────────────────────────────────────────────
export default function CommoditiesSection() {
  const [activeId, setActiveId] = useState('btc');
  const activeCommodity = COMMODITIES.find(c => c.id === activeId);

  return (
    <div className="mt-6 space-y-5">

      {/* ── Section header ── */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-[3px] h-5 rounded-full flex-shrink-0"
          style={{ background: 'linear-gradient(180deg,#f39c12,#e67e22)' }} />
        <h2 className="text-[13px] font-extrabold text-gray-100 tracking-wide">
          السلع الأساسية
        </h2>
        <span className="text-[11px] text-gray-500">— تأثير مؤشرات المشاعر</span>
        <div className="flex-1 h-px bg-gradient-to-r from-[#21262d] to-transparent" />
      </div>

      {/* ── Commodity cards grid ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {COMMODITIES.map(c => (
          <CommodityCard
            key={c.id}
            commodity={c}
            isActive={activeId === c.id}
            onClick={() => setActiveId(c.id)}
          />
        ))}
      </div>

      {/* ── Impact matrix for selected commodity ── */}
      {activeCommodity && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 fade-up">

          {/* Left: commodity description + impact list */}
          <div className="dash-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{activeCommodity.icon}</span>
              <div>
                <h3 className="text-[14px] font-bold text-gray-100">{activeCommodity.name}</h3>
                <span className="text-[10px] text-gray-500">{activeCommodity.symbol}</span>
              </div>
              <div className="ml-auto">
                <ImpactBadge
                  direction={activeCommodity.sentimentScore > 60 ? 'up' : activeCommodity.sentimentScore >= 40 ? 'neutral' : 'down'}
                  label={activeCommodity.sentiment === 'bullish' ? 'توقعات صاعدة' : activeCommodity.sentiment === 'bearish' ? 'توقعات هابطة' : 'محايد'}
                />
              </div>
            </div>

            {/* description */}
            <p className="text-[11px] text-gray-400 leading-relaxed mb-4 p-3 rounded-lg"
              style={{ background: '#0f1318', border: '1px solid #1e2530' }}>
              {activeCommodity.description}
            </p>

            {/* impact list */}
            <div className="card-title mt-1">تأثير كل مؤشر</div>
            <div>
              {INDICATOR_EXPLANATIONS.map(ind => (
                <ImpactRow
                  key={ind.key}
                  indicator={ind}
                  commodity={activeCommodity}
                />
              ))}
            </div>
          </div>

          {/* Right: indicator explanations */}
          <div className="dash-card">
            <div className="card-title">شرح المؤشرات</div>
            <div className="space-y-2">
              {INDICATOR_EXPLANATIONS.map(ind => (
                <IndicatorExplainCard key={ind.key} indicator={ind} />
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ── Legend ── */}
      <div className="flex flex-wrap items-center gap-4 px-1 pt-1">
        {[
          { direction: 'up',      color: '#2ecc71', label: 'صاعد — المؤشر يدعم ارتفاع السعر' },
          { direction: 'neutral', color: '#f39c12', label: 'محايد — تأثير محدود' },
          { direction: 'down',    color: '#e74c3c', label: 'هابط — المؤشر يضغط على السعر' },
        ].map(l => (
          <div key={l.direction} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: l.color }} />
            <span className="text-[10px] text-gray-500">{l.label}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
