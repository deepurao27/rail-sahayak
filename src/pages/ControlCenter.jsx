import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radio,
  Sparkles,
  Train,
  AlertTriangle,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Clock,
  Layers,
} from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import LiveRailwayMap from '../components/maps/LiveRailwayMap';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';

export const ControlCenter = () => {
  const {
    trains,
    alerts,
    disruptions,
    selectedTrain,
    setSelectedTrain,
    setIsDisruptionModalOpen,
    clearDisruptions,
  } = useTrains();
  const navigate = useNavigate();

  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchFilter, setSearchFilter] = useState('');

  // Filtering trains in table
  const filteredTrains = trains.filter((train) => {
    const matchesStatus =
      filterStatus === 'ALL'
        ? true
        : filterStatus === 'DELAYED'
        ? train.status !== 'ON_TIME'
        : train.status === filterStatus;

    const matchesSearch =
      train.number.includes(searchFilter) ||
      train.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      train.source.code.toLowerCase().includes(searchFilter.toLowerCase()) ||
      train.destination.code.toLowerCase().includes(searchFilter.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const delayedCount = trains.filter((t) => t.status !== 'ON_TIME').length;

  return (
    <div className="space-y-6">
      {/* Title and Top Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider">
              National Operations Control Room
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Railway Operations Control Center
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Zonal section telemetry, active speed restrictions, and automated downstream ETA recalculations
          </p>
        </div>

        <div className="flex items-center gap-3">
          {disruptions.length > 0 && (
            <Button
              variant="outline"
              size="md"
              onClick={clearDisruptions}
              icon={RefreshCw}
            >
              Reset Network Anomaly
            </Button>
          )}

          <Button
            variant="amber"
            size="md"
            onClick={() => setIsDisruptionModalOpen(true)}
            icon={Sparkles}
            className="shadow-glow-amber/30"
          >
            + Inject Demo Disruption
          </Button>
        </div>
      </div>

      {/* Control Room Live Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <p className="text-xs text-slate-400 uppercase font-semibold">Active In-Flight Rakes</p>
          <p className="text-2xl font-black text-white font-mono mt-1">{trains.length}</p>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <p className="text-xs text-slate-400 uppercase font-semibold">Delayed Trains</p>
          <p className="text-2xl font-black text-amber-400 font-mono mt-1">{delayedCount}</p>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <p className="text-xs text-slate-400 uppercase font-semibold">Active Disruptions</p>
          <p className="text-2xl font-black text-rose-400 font-mono mt-1">
            {disruptions.length || '3'}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <p className="text-xs text-slate-400 uppercase font-semibold">ML Inference Rate</p>
          <p className="text-2xl font-black text-emerald-400 font-mono mt-1">
            94.8% <span className="text-xs text-slate-400 font-normal">Accuracy</span>
          </p>
        </div>
      </div>

      {/* Interactive Network Map */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            <span>Real-Time Geographic Corridor Map</span>
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            Click markers to focus train table
          </span>
        </div>
        <LiveRailwayMap
          height="h-[460px]"
          selectedTrain={selectedTrain}
          onSelectTrain={(t) => setSelectedTrain(t)}
        />
      </div>

      {/* Live Operations Table Section */}
      <div className="glass-panel rounded-3xl p-6 border border-blue-500/20 space-y-4">
        {/* Table Filters & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-b border-blue-500/15">
          <div>
            <h3 className="text-lg font-bold text-white">Live Coaching Trains Dispatch Table</h3>
            <p className="text-xs text-slate-400">
              Sub-second telemetry streams with downstream predicted arrival times
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by train # or name..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-rail-900 border border-blue-500/20 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Status Pills */}
            <div className="flex items-center gap-1">
              {[
                { id: 'ALL', label: 'All' },
                { id: 'ON_TIME', label: 'On Time' },
                { id: 'DELAYED', label: 'Delayed' },
                { id: 'MAJOR_DELAY', label: 'Critical' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setFilterStatus(pill.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    filterStatus === pill.id
                      ? 'bg-blue-600 text-white border-blue-400'
                      : 'bg-rail-900/60 text-slate-400 border-blue-500/15 hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-blue-500/15">
              <tr>
                <th className="py-3 px-3">Train</th>
                <th className="py-3 px-3">Route</th>
                <th className="py-3 px-3">Section Location</th>
                <th className="py-3 px-3">Speed</th>
                <th className="py-3 px-3">Current Delay</th>
                <th className="py-3 px-3">Next Station</th>
                <th className="py-3 px-3">Predicted ETA</th>
                <th className="py-3 px-3">ML Conf.</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-500/10">
              {filteredTrains.map((train) => {
                const isSelected = selectedTrain?.id === train.id;

                return (
                  <tr
                    key={train.id}
                    onClick={() => setSelectedTrain(train)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/20'
                        : 'hover:bg-rail-900/60'
                    }`}
                  >
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono font-bold text-amber-400">#{train.number}</div>
                      <div className="font-bold text-white text-[13px]">{train.name}</div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap font-semibold text-slate-300">
                      {train.source.code} → {train.destination.code}
                    </td>

                    <td className="py-3 px-3 text-slate-300 whitespace-nowrap">
                      {train.currentStation.name}
                    </td>

                    <td className="py-3 px-3 font-mono text-slate-200 whitespace-nowrap">
                      {train.speed} <span className="text-slate-500">km/h</span>
                    </td>

                    <td className="py-3 px-3 font-mono font-bold whitespace-nowrap">
                      <span
                        className={
                          train.currentDelay > 15
                            ? 'text-rose-400'
                            : train.currentDelay > 0
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }
                      >
                        {train.currentDelay === 0 ? '0 min' : `+${train.currentDelay} min`}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-300 whitespace-nowrap font-medium">
                      {train.nextStation.name}
                    </td>

                    <td className="py-3 px-3 font-mono font-bold text-emerald-400 whitespace-nowrap">
                      {train.eta}
                    </td>

                    <td className="py-3 px-3 font-mono font-semibold text-blue-400 whitespace-nowrap">
                      {train.confidence}%
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <StatusBadge status={train.status} delay={train.currentDelay} size="sm" />
                    </td>

                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/trains/${train.id}`);
                        }}
                        className="p-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600 text-white transition-colors"
                        title="View Full Telemetry"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ControlCenter;
