import { useEffect, useState } from 'react';
import { FEAR_GREED, GAUGE_ZONES } from '../data/marketData';

/* ── helpers ── */
const cx = 160, cy = 158, R = 118, INNER = 72;

const toRad = deg => (deg - 180) * Math.PI / 180;
const valToDeg = v => v * 1.8; // 0–100 → 0°–180°

function buildArcPath(startDeg, endDeg, radius = R, innerR = INNER) {
  const s = toRad(startDeg), e = toRad(endDeg);
  const x1 = cx + radius * Math.cos(s), y1 = cy + radius * Math.sin(s);
  const x2 = cx + radius * Math.cos(e), y2 = cy + radius * Math.sin(e);
  const ix1 = cx + innerR * Math.cos(e), iy1 = cy + innerR * Math.sin(e);
  const ix2 = cx + innerR * Math.cos(s), iy2 = cy + innerR * Math.sin(s);
  const lg = endDeg - startDeg > 180 ? 1 : 0;
  return `M${x1},${y1} A${radius},${radius},0,${lg},1,${x2},${y2} L${ix1},${iy1} A${innerR},${innerR},0,${lg},0,${ix2},${iy2} Z`;
}

function labelPos(start, end, rr) {
  const mid = toRad(valToDeg((start + end) / 2));
  return { x: cx + rr * Math.cos(mid), y: cy + rr * Math.sin(mid) };
}

const TICK_VALUES = [0, 25, 50, 75, 100];

/* ── Component ── */
export default function FearGreedGauge() {
  const { value } = FEAR_GREED;
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 350);
    return () => clearTimeout(t);
  }, []);

  const needleDeg = animated ? valToDeg(value) : valToDeg(2);
  const needleRad = toRad(needleDeg);
  const nx = cx + 100 * Math.cos(needleRad);
  const ny = cy + 100 * Math.sin(needleRad);

  return (
    <div>
      <svg viewBox="0 0 320 196" className="gauge-svg">
        <defs>
          <filter id="needleGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="greenGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="needleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1"/>
          </linearGradient>
        </defs>

        {/* ── Zone arcs ── */}
        {GAUGE_ZONES.map(z => (
          <path
            key={z.id}
            d={buildArcPath(valToDeg(z.start) + 1.2, valToDeg(z.end) - 1.2)}
            fill={z.color}
          />
        ))}

        {/* ── Outer rim ── */}
        <path d={buildArcPath(0, 180, R + 3, R + 1)} fill="#0d0f12" />

        {/* ── Zone labels ── */}
        {GAUGE_ZONES.map(z => {
          const rr = z.label.length > 1 ? 97 : 99;
          const pos = labelPos(z.start, z.end, rr);
          return z.label.map((ln, li) => (
            <text
              key={`${z.id}-${li}`}
              x={pos.x}
              y={pos.y + li * 9 - (z.label.length - 1) * 4.5}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="7"
              fill={z.textColor}
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="Inter, sans-serif"
            >
              {ln}
            </text>
          ));
        })}

        {/* ── Tick marks + labels ── */}
        {TICK_VALUES.map(v => {
          const rad = toRad(valToDeg(v));
          const ox = cx + (R - 1) * Math.cos(rad), oy = cy + (R - 1) * Math.sin(rad);
          const ix2 = cx + (R + 6) * Math.cos(rad), iy2 = cy + (R + 6) * Math.sin(rad);
          const lx = cx + (R + 20) * Math.cos(rad), ly = cy + (R + 20) * Math.sin(rad);
          return (
            <g key={v}>
              <line x1={ox} y1={oy} x2={ix2} y2={iy2} stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                fontSize="9" fill="#6b7280" fontFamily="Inter, sans-serif" fontWeight="500">
                {v}
              </text>
            </g>
          );
        })}

        {/* ── Needle ── */}
        <g style={{
          transformOrigin: `${cx}px ${cy}px`,
          transition: animated
            ? 'transform 1.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'none',
        }}>
          {/* shadow */}
          <line x1={cx} y1={cy} x2={nx} y2={ny}
            stroke="rgba(46,204,113,0.15)" strokeWidth="6" strokeLinecap="round" />
          {/* needle body */}
          <line x1={cx} y1={cy} x2={nx} y2={ny}
            stroke="white" strokeWidth="2.5" strokeLinecap="round"
            filter="url(#needleGlow)" />
        </g>

        {/* ── Hub ── */}
        <circle cx={cx} cy={cy} r="9" fill="#2ecc71" filter="url(#greenGlow)" />
        <circle cx={cx} cy={cy} r="5" fill="#0d0f12" />
        <circle cx={cx} cy={cy} r="2" fill="#2ecc71" />

        {/* ── Value number ── */}
        <text
          x={cx} y={cy + 30}
          textAnchor="middle"
          fontSize="40"
          fontWeight="900"
          fill="white"
          fontFamily="Inter, sans-serif"
          letterSpacing="-1"
        >
          {value}
        </text>

        {/* ── Zone label below value ── */}
        <text x={cx} y={cy + 52} textAnchor="middle" fontSize="11" fill="#2ecc71"
          fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="2">
          {FEAR_GREED.label.toUpperCase()}
        </text>

        {/* ── Watermark ── */}
        <text x={cx} y={193} textAnchor="middle" className="watermark">
          unusualwhales.com
        </text>
      </svg>
    </div>
  );
}
