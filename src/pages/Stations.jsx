import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Train, Clock, ArrowRight, Layers, Search, MapPin } from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import Button from '../components/common/Button';

export const Stations = () => {
  const { stations, trains, setSelectedTrain } = useTrains();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredStations = stations.filter(
    (st) =>
      st.name.toLowerCase().includes(search.toLowerCase()) ||
      st.code.toLowerCase().includes(search.toLowerCase()) ||
      st.zone.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Major Railway Junctions &amp; Hubs
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Zonal division stations, platform capacity, incoming traffic, and terminal average delays
          </p>
        </div>

        {/* Station Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search station or code (NDLS)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-rail-900 border border-blue-500/20 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid of Station Junction Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStations.map((station) => {
          // Find next incoming train for this station
          const incomingTrain = trains.find(
            (t) =>
              t.destination.code === station.code ||
              t.stationsTimeline.some((s) => s.code === station.code && s.status === 'UPCOMING')
          );

          const isHighCongestion = station.congestion === 'CRITICAL' || station.congestion === 'HIGH';

          return (
            <div
              key={station.code}
              className="glass-card rounded-3xl p-6 border border-blue-500/15 hover:border-blue-400/40 flex flex-col justify-between"
            >
              <div>
                {/* Station Code Badge and Platform Count */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-black px-2 py-0.5 rounded-lg bg-blue-600/30 text-blue-300 border border-blue-400/30">
                      {station.code}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isHighCongestion
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {station.congestion} Traffic
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    {station.platforms} Platforms
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-0.5">
                  {station.name}
                </h3>
                <p className="text-xs text-slate-400 mb-4">{station.zone}</p>

                {/* KPI stats */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-rail-900/60 border border-blue-500/10 text-center mb-4">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Incoming</span>
                    <span className="font-mono text-sm font-bold text-white">
                      {station.incomingTrains}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Delayed</span>
                    <span className="font-mono text-sm font-bold text-amber-400">
                      {station.delayedTrains}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Avg Delay</span>
                    <span className="font-mono text-sm font-bold text-rose-400">
                      +{station.avgDelayMin}m
                    </span>
                  </div>
                </div>

                {/* Next Incoming Train Preview */}
                {incomingTrain && (
                  <div className="p-3 rounded-2xl bg-blue-950/30 border border-blue-500/15 text-xs mb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Next Train Approaching</span>
                      <span className="font-mono text-emerald-400 font-bold">{incomingTrain.eta}</span>
                    </div>
                    <p className="font-bold text-slate-200 truncate">{incomingTrain.name}</p>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-blue-500/15 mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  icon={ArrowRight}
                  onClick={() => navigate(`/trains?search=${station.code}`)}
                >
                  View Incoming Trains
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stations;
