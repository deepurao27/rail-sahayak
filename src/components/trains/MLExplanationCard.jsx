import React from 'react';
import { BrainCircuit, Sparkles, Activity, ShieldCheck, HelpCircle } from 'lucide-react';

export const MLExplanationCard = ({ mlInsights, currentDelay = 0 }) => {
  if (!mlInsights) return null;

  const { factors = [], netPredictedDelay = currentDelay, aiConfidenceScore = 92 } = mlInsights;

  return (
    <div className="glass-panel-glow rounded-3xl p-6 border border-blue-500/30 shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-blue-500/20 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/40 text-blue-400 flex items-center justify-center">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-1.5">
              <span>Why Did The ETA Change?</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Explainable AI
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Downstream gradient feature breakdown for arrival prediction
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">AI Confidence</span>
          <span className="text-lg font-extrabold text-blue-400 font-mono">
            {aiConfidenceScore}%
          </span>
        </div>
      </div>

      {/* Feature Influence Formula / Breakdown */}
      <div className="space-y-3 mb-6">
        {factors.map((factor, index) => {
          const isNegative = factor.impact.startsWith('-');
          const isZero = factor.impact === '0 min';

          return (
            <div
              key={factor.name + index}
              className="p-3 rounded-2xl bg-rail-900/60 border border-blue-500/15 hover:border-blue-500/30 transition-all"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-slate-200">{factor.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 font-mono">
                    weight {(factor.weight * 100).toFixed(0)}%
                  </span>
                  <span
                    className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded ${
                      isZero
                        ? 'bg-slate-800 text-slate-400'
                        : isNegative
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {factor.impact}
                  </span>
                </div>
              </div>

              {/* Relative Weight bar */}
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden mb-1.5">
                <div
                  className={`h-full rounded-full ${
                    isNegative ? 'bg-emerald-400' : 'bg-blue-400'
                  }`}
                  style={{ width: `${Math.min(100, factor.weight * 180)}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-1">{factor.description}</p>
            </div>
          );
        })}
      </div>

      {/* Dynamic Summary Output */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/70 to-indigo-950/70 border border-blue-500/30 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-300 font-medium block">
            Net Dynamic Forecast
          </span>
          <span className="text-xs text-slate-400">
            Real-time sensory inputs + Historical recurrence model
          </span>
        </div>

        <div className="text-right">
          <span className="text-xs uppercase text-slate-400 block font-semibold">Predicted Delay</span>
          <span
            className={`text-xl font-extrabold font-mono ${
              netPredictedDelay > 15
                ? 'text-rose-400'
                : netPredictedDelay > 0
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}
          >
            {netPredictedDelay === 0 ? 'On Time (0 min)' : `+${netPredictedDelay} min`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MLExplanationCard;
