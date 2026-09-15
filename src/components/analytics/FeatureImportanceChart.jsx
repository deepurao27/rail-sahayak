import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { BrainCircuit } from 'lucide-react';

export const FeatureImportanceChart = ({ data = [] }) => {
  const colors = ['#3b82f6', '#60a5fa', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="glass-panel rounded-2xl p-3 border border-blue-500/30 text-xs shadow-xl max-w-xs">
          <p className="font-bold text-white mb-1">{item.feature}</p>
          <p className="text-blue-400 font-semibold mb-1">
            Model Weight Influence: {item.weight}%
          </p>
          <p className="text-[11px] text-slate-300">Category: {item.category}</p>
          <p className="text-[10px] text-slate-400 mt-1">{item.description}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel-glow rounded-3xl p-6 border border-blue-500/30">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              ML Model Feature Importance (SHAP Value Weights)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Trained gradient boosting model parameter weighting for dynamic ETA forecasting
            </p>
          </div>
        </div>
        <span className="text-xs font-mono px-2 py-1 rounded bg-blue-500/15 text-blue-300 border border-blue-400/30">
          RandomForest + XGBoost
        </span>
      </div>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" horizontal={false} />
            <XAxis type="number" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} domain={[0, 40]} />
            <YAxis
              dataKey="feature"
              type="category"
              stroke="#64748b"
              tick={{ fill: '#e2e8f0', fontSize: 11, fontWeight: 500 }}
              width={140}
            />
            <Tooltip content={customTooltip} />
            <Bar dataKey="weight" radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FeatureImportanceChart;
