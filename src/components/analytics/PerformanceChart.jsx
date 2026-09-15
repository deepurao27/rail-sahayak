import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const PerformanceChart = ({ data = [] }) => {
  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel rounded-2xl p-3 border border-blue-500/30 text-xs shadow-xl">
          <p className="font-bold text-white mb-1">Time: {label}</p>
          <p className="text-emerald-400 font-semibold">
            On-Time Punctuality: {payload[0].value}%
          </p>
          {payload[1] && (
            <p className="text-amber-400 font-semibold">
              Average Delay: {payload[1].value} min
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white">Network On-Time Performance</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            24-hour dynamic punctuality trends across high-density corridors
          </p>
        </div>
        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Target: &gt;85%
        </span>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="onTimeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} domain={[50, 100]} />
            <Tooltip content={customTooltip} />
            <Area
              type="monotone"
              dataKey="onTimeRate"
              stroke="#3b82f6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#onTimeGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
