import React from 'react';
import { CheckCircle2, AlertTriangle, Clock, AlertCircle } from 'lucide-react';

export const StatusBadge = ({ status, delay = 0, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5 font-medium',
    lg: 'px-3.5 py-1.5 text-sm gap-2 font-semibold',
  };

  switch (status) {
    case 'ON_TIME':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-glow-green/20 ${sizeClasses[size]} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>On Time {delay > 0 ? `(+${delay}m)` : ''}</span>
        </span>
      );

    case 'MINOR_DELAY':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-glow-amber/20 ${sizeClasses[size]} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <Clock className="w-3.5 h-3.5" />
          <span>Minor Delay (+{delay}m)</span>
        </span>
      );

    case 'MAJOR_DELAY':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30 shadow-glow-red/20 ${sizeClasses[size]} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping-slow" />
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Major Delay (+{delay}m)</span>
        </span>
      );

    case 'CRITICAL':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/40 ${sizeClasses[size]} ${className}`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Critical (+{delay}m)</span>
        </span>
      );

    default:
      return (
        <span
          className={`inline-flex items-center rounded-full bg-slate-800 text-slate-300 border border-slate-700 ${sizeClasses[size]} ${className}`}
        >
          <span>{status || 'Unknown'}</span>
        </span>
      );
  }
};

export default StatusBadge;
