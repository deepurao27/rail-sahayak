import React from 'react';
import { TrainTrack, Search, AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

export const EmptyState = ({
  title = "No trains found",
  description = "No matching coaching trains match your active query or filter criteria.",
  actionText,
  onAction,
  icon: Icon = TrainTrack,
}) => (
  <div className="glass-panel rounded-3xl p-10 text-center border border-blue-500/20 max-w-md mx-auto my-8">
    <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4 text-blue-400">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-400 mb-6">{description}</p>
    {actionText && onAction && (
      <Button variant="outline" size="sm" onClick={onAction}>
        {actionText}
      </Button>
    )}
  </div>
);

export const ErrorState = ({
  title = "Telemetry Feed Disrupted",
  message = "Failed to synchronize live train tracking data. The connection will retry automatically.",
  onRetry,
}) => (
  <div className="glass-panel rounded-3xl p-8 text-center border border-rose-500/30 max-w-md mx-auto my-8 bg-rose-950/10">
    <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
      <AlertCircle className="w-7 h-7" />
    </div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-400 mb-5">{message}</p>
    {onRetry && (
      <Button variant="danger" size="sm" icon={RefreshCw} onClick={onRetry}>
        Retry Telemetry Connection
      </Button>
    )}
  </div>
);

export default EmptyState;
