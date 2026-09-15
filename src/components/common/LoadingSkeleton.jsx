import React from 'react';

export const CardSkeleton = () => (
  <div className="glass-panel rounded-2xl p-5 border border-blue-500/15 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="h-4 bg-slate-800 rounded-md w-24"></div>
      <div className="h-8 w-8 bg-slate-800 rounded-xl"></div>
    </div>
    <div className="h-7 bg-slate-800 rounded-md w-32 mb-2"></div>
    <div className="h-3 bg-slate-800/60 rounded-md w-44"></div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="glass-panel rounded-2xl p-4 border border-blue-500/15 overflow-hidden animate-pulse">
    <div className="h-10 bg-slate-800/80 rounded-xl mb-3"></div>
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 bg-slate-800/40 rounded-xl"></div>
      ))}
    </div>
  </div>
);

export const MapSkeleton = () => (
  <div className="w-full h-[500px] glass-panel rounded-3xl border border-blue-500/20 flex flex-col items-center justify-center animate-pulse">
    <div className="w-12 h-12 rounded-full border-2 border-blue-500/40 border-t-blue-400 animate-spin mb-4"></div>
    <p className="text-sm text-slate-400 font-medium">Initializing Railway Telemetry Grid...</p>
  </div>
);

export default CardSkeleton;
