import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export const DelayDonutChart = ({ data = [] }) => {
  return (
    <div className="glass-panel rounded-3xl p-6 border border-blue-500/20 flex flex-col justify-between">
      <div className="mb-4">
        <h3 className="text-base font-bold text-white">Delay Classification Ratio</h3>
        <p className="text-xs text-slate-400 mt-0.5">Distribution across Indian Railway coaching fleet</p>
      </div>

      <div className="w-full h-56 relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="glass-panel rounded-2xl p-2.5 border border-blue-500/30 text-xs shadow-xl">
                      <span className="font-bold text-white">{payload[0].name}:</span>{' '}
                      <span className="font-mono text-emerald-400">{payload[0].value}%</span>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(10, 20, 44, 0.8)" strokeWidth={2} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Donut Label */}
        <div className="absolute flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-extrabold text-white font-mono">72%</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">On-Time</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-blue-500/15">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-slate-300 truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RouteDelayBarChart = ({ data = [] }) => {
  return (
    <div className="glass-panel rounded-3xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white">Average Delay by Major Corridor</h3>
          <p className="text-xs text-slate-400 mt-0.5">High-traffic trunk routes across zonal networks</p>
        </div>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
            <XAxis
              dataKey="route"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              interval={0}
              angle={-20}
              textAnchor="end"
            />
            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="glass-panel rounded-2xl p-3 border border-blue-500/30 text-xs shadow-xl">
                      <p className="font-bold text-white mb-1">{d.route}</p>
                      <p className="text-amber-400 font-semibold">Average Delay: {d.avgDelay} min</p>
                      <p className="text-emerald-400">On-Time Rate: {d.onTimePercent}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="avgDelay" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
