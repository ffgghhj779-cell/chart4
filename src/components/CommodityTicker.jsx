import { COMMODITIES } from '../data/marketData';

function ChangeArrow({ change }) {
  const up = change >= 0;
  return (
    <svg
      viewBox="0 0 10 10"
      className="inline-block w-2.5 h-2.5 mr-0.5"
      fill={up ? '#2ecc71' : '#e74c3c'}
    >
      {up
        ? <polygon points="5,1 9,9 1,9" />
        : <polygon points="5,9 9,1 1,1" />}
    </svg>
  );
}

export default function CommodityTicker() {
  return (
    <div className="w-full overflow-hidden mb-4 rounded-xl border border-[#21262d] bg-[#0f1318]">
      <div className="flex items-center gap-0 overflow-x-auto no-scrollbar">
        {COMMODITIES.map((c, i) => {
          const up = c.change >= 0;
          const color = up ? '#2ecc71' : '#e74c3c';
          const formatted =
            c.decimals === 0
              ? Math.round(c.price).toLocaleString()
              : c.price.toFixed(c.decimals);

          return (
            <div
              key={c.id}
              className="flex items-center gap-3 px-4 py-2.5 flex-shrink-0"
              style={{
                borderRight: i < COMMODITIES.length - 1 ? '1px solid #21262d' : 'none',
              }}
            >
              {/* icon */}
              <span
                className="text-base leading-none"
                style={{ filter: 'drop-shadow(0 0 4px currentColor)' }}
              >
                {c.icon}
              </span>

              {/* name + symbol */}
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-gray-200 leading-tight">{c.name}</span>
                <span className="text-[9px] text-gray-600 leading-tight tracking-wide">{c.symbol}</span>
              </div>

              {/* price */}
              <div className="flex flex-col items-end">
                <span className="text-[12px] font-bold text-white leading-tight tabular-nums">
                  {c.unit}{formatted}{c.unitSuffix}
                </span>
                <span
                  className="text-[10px] font-semibold leading-tight tabular-nums flex items-center"
                  style={{ color }}
                >
                  <ChangeArrow change={c.change} />
                  {up ? '+' : ''}{c.change.toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
