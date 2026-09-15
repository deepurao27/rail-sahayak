import React from 'react';
import { CheckCircle2, Radio, Clock, MapPin } from 'lucide-react';

export const StationTimeline = ({ stationsTimeline = [] }) => {
  if (!stationsTimeline.length) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 border border-blue-500/20">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <span>Station-by-Station Arrival Timeline</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Dynamic ML predictions vs. scheduled Indian Railways timetable
          </p>
        </div>
        <span className="text-[11px] font-mono px-2 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
          {stationsTimeline.length} Waypoints
        </span>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-emerald-500 before:via-blue-500 before:to-slate-700">
        {stationsTimeline.map((item, index) => {
          const isDeparted = item.status === 'DEPARTED' || item.status === 'PASSED';
          const isNext = item.status === 'NEXT';
          const isDestination = item.status === 'DESTINATION';
          const hasDelay = item.diff > 0;

          return (
            <div key={item.code + index} className="relative group">
              {/* Node Icon */}
              <div
                className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center -translate-x-1/2 border-2 transition-all ${
                  isDeparted
                    ? 'bg-emerald-500 border-emerald-300 text-slate-950 shadow-glow-green/30'
                    : isNext
                    ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-glow-amber/40 animate-pulse'
                    : 'bg-rail-900 border-slate-600 text-slate-400'
                }`}
              >
                {isDeparted ? (
                  <CheckCircle2 className="w-3 h-3 text-slate-950" />
                ) : isNext ? (
                  <Radio className="w-3 h-3 text-slate-950" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                )}
              </div>

              {/* Station Row Details */}
              <div
                className={`p-3.5 rounded-2xl border transition-all ${
                  isNext
                    ? 'bg-amber-500/10 border-amber-400/40 shadow-glow-amber/10'
                    : 'bg-rail-900/40 border-blue-500/10 hover:border-blue-500/25'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                      {item.code}
                    </span>
                    <span className="text-sm font-bold text-white">{item.name}</span>
                    {item.platform && (
                      <span className="text-[11px] text-slate-400">
                        (PF {item.platform})
                      </span>
                    )}
                  </div>

                  {/* Status Indicator Tag */}
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isDeparted
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : isNext
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400 animate-pulse'
                        : isDestination
                        ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Scheduled</span>
                    <span className="font-mono text-slate-300 font-medium">{item.scheduled}</span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Predicted (AI)</span>
                    <span
                      className={`font-mono font-semibold ${
                        hasDelay ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {item.predicted}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Delay Drift</span>
                    <span
                      className={`font-mono font-bold ${
                        item.diff > 15
                          ? 'text-rose-400'
                          : item.diff > 0
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {item.diff === 0 ? 'Exact' : `+${item.diff} min`}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Confidence</span>
                    <span className="font-mono text-blue-400 font-semibold">{item.confidence}%</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StationTimeline;
