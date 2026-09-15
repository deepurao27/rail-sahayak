import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  AlertTriangle,
  Info,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowRight,
  MapPin,
  Filter,
} from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import Button from '../components/common/Button';

export const Alerts = () => {
  const { alerts, acknowledgeAlert, setSelectedTrain, trains } = useTrains();
  const [filterCategory, setFilterCategory] = useState('ALL');
  const navigate = useNavigate();

  const filteredAlerts = alerts.filter((a) =>
    filterCategory === 'ALL' ? true : a.category === filterCategory
  );

  const handleViewTrain = (trainId) => {
    const found = trains.find((t) => t.id === trainId || t.number === trainId);
    if (found) {
      setSelectedTrain(found);
      navigate(`/trains/${found.id}`);
    }
  };

  const handleViewOnMap = (trainId) => {
    const found = trains.find((t) => t.id === trainId || t.number === trainId);
    if (found) {
      setSelectedTrain(found);
      navigate('/dashboard');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Operational Alerts Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time track circuit anomalies, caution orders, and dynamic arrival risk broadcasts
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-rail-900 border border-blue-500/20">
          {[
            { id: 'ALL', label: 'All Alerts' },
            { id: 'CRITICAL', label: 'Critical' },
            { id: 'WARNING', label: 'Warning' },
            { id: 'INFO', label: 'Info' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterCategory(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filterCategory === tab.id
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => {
            const isCritical = alert.category === 'CRITICAL';
            const isWarning = alert.category === 'WARNING';

            return (
              <div
                key={alert.id}
                className={`glass-panel rounded-3xl p-6 border transition-all ${
                  isCritical
                    ? 'border-rose-500/30 bg-rose-950/10 hover:border-rose-500/50'
                    : isWarning
                    ? 'border-amber-500/30 bg-amber-950/10 hover:border-amber-500/50'
                    : 'border-blue-500/20 hover:border-blue-500/40'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isCritical
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : isWarning
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                        }`}
                      >
                        {alert.category}
                      </span>

                      <span className="text-xs font-mono font-bold text-amber-400">
                        {alert.trainName} (#{alert.trainNumber})
                      </span>

                      <span className="text-slate-500">&bull;</span>

                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-400" />
                        <span>{alert.location}</span>
                      </span>

                      <span className="text-slate-500">&bull;</span>

                      <span className="text-xs text-slate-400 font-mono">
                        {alert.timestamp}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mt-1">
                      {alert.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300">
                      {alert.problem}
                    </p>

                    <div className="p-3 rounded-2xl bg-rail-900/60 border border-blue-500/10 text-xs text-amber-300 font-mono font-medium">
                      Downstream Impact: {alert.impact}
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-wrap lg:flex-col items-center lg:items-end gap-2 shrink-0 pt-2 lg:pt-0">
                    {!alert.acknowledged ? (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Acknowledge</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Acknowledged</span>
                      </span>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewTrain(alert.trainId)}
                    >
                      View Train
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewOnMap(alert.trainId)}
                    >
                      View on Map →
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="glass-panel rounded-3xl p-10 text-center border border-blue-500/20 text-slate-400">
            No alerts found in category "{filterCategory}".
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;
