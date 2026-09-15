import React from 'react';
import { Gauge, Clock, CloudSun, AlertTriangle, ShieldAlert, Navigation, Zap } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export const ETAPanel = ({ train }) => {
  if (!train) return null;

  return (
    <div className="glass-panel-glow rounded-3xl p-6 border border-blue-500/30 space-y-6">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-bold text-amber-400">
            #{train.number} &bull; {train.type}
          </span>
          <StatusBadge status={train.status} delay={train.currentDelay} size="sm" />
        </div>
        <h2 className="text-xl font-extrabold text-white tracking-tight font-sans">
          {train.name}
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          {train.source.name} ({train.source.code}) → {train.destination.name} ({train.destination.code})
        </p>
      </div>

      {/* Main Dynamic ETA Display */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-rail-900 via-blue-950/60 to-indigo-950/60 border border-blue-500/30 shadow-inner">
        <div className="flex items-baseline justify-between mb-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Dynamic Predicted Arrival
            </span>
            <span className="text-3xl font-black text-white font-mono tracking-tight text-glow-blue">
              {train.eta}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Scheduled
            </span>
            <span className="text-lg font-bold text-slate-400 font-mono line-through">
              {train.scheduledArrival}
            </span>
          </div>
        </div>

        {/* Confidence Gauge */}
        <div className="mt-3 pt-3 border-t border-blue-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-slate-300 font-medium">Model Confidence:</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                style={{ width: `${train.confidence}%` }}
              />
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400">
              {train.confidence}%
            </span>
          </div>
        </div>
      </div>

      {/* Speed, Distance, Progress */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3.5 rounded-2xl bg-rail-900/60 border border-blue-500/15">
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <Gauge className="w-4 h-4 text-blue-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">Live Speed</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-white font-mono">{train.speed}</span>
            <span className="text-xs text-slate-400">/ {train.maxSpeed} km/h</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-rail-900/60 border border-blue-500/15">
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <Navigation className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">Remaining</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-white font-mono">{train.distanceRemainingKm}</span>
            <span className="text-xs text-slate-400">km</span>
          </div>
        </div>
      </div>

      {/* Route Journey Progress Bar */}
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400 font-medium">Route Completion</span>
          <span className="font-mono text-blue-400 font-bold">{train.routeProgressPercent}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden p-0.5 border border-blue-500/20">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
            style={{ width: `${train.routeProgressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>Passing: <strong className="text-slate-300">{train.currentStation.name}</strong></span>
          <span>Next: <strong className="text-amber-300">{train.nextStation.name}</strong></span>
        </div>
      </div>

      {/* Environmental & Disruption Context */}
      <div className="space-y-2.5 pt-2 border-t border-blue-500/20">
        <div className="p-3 rounded-2xl bg-rail-900/40 border border-blue-500/15 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-amber-400" />
            <span className="text-slate-300 font-medium">Weather Condition:</span>
          </div>
          <span className="text-slate-200 font-mono">
            {train.weather.condition} &bull; {train.weather.temp}
          </span>
        </div>

        {train.disruption ? (
          <div className="p-3.5 rounded-2xl bg-rose-950/20 border border-rose-500/40 text-xs shadow-glow-red/10">
            <div className="flex items-center gap-2 text-rose-400 font-bold mb-1">
              <ShieldAlert className="w-4 h-4 animate-pulse" />
              <span>Active Disruption: {train.disruption.type}</span>
            </div>
            <p className="text-slate-300 text-[11px] mb-1">
              Section: <strong className="text-white">{train.disruption.location}</strong>
            </p>
            <p className="text-rose-300/90 text-[11px] font-mono">
              Impact: +{train.disruption.expectedDelayMin || 30} mins downstream cascade
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs flex items-center gap-2 text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Optimal corridor conditions &bull; No active speed restrictions</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ETAPanel;
