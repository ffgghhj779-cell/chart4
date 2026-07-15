import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { INDICATOR_WEIGHTS } from '../data/marketData';

const RADIAN = Math.PI / 180;

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#1e2530] border border-[#2d3748] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-[11px] font-semibold text-gray-200">{d.name}</p>
      <p className="text-[10px] text-gray-400 mt-0.5">Weight: <span className="text-white font-bold">{d.value}</span></p>
    </div>
  );
}

export default function DonutChart() {
  return (
    <div className="flex flex-col items-center w-full">
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={INDICATOR_WEIGHTS}
              cx="50%"
              cy="50%"
              innerRadius="42%"
              outerRadius="70%"
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
              animationBegin={300}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {INDICATOR_WEIGHTS.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  className="donut-path"
                  opacity={0.9}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend dots */}
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 mt-1 px-2">
        {INDICATOR_WEIGHTS.map((w, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: w.color }} />
            <span className="text-[9px] text-gray-500 font-medium">{w.name}</span>
          </div>
        ))}
      </div>

      <p className="text-[7.5px] text-[#2d3748] mt-3 tracking-wide">unusualwhales.com</p>
    </div>
  );
}
