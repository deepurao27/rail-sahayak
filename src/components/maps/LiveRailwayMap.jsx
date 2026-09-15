import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useTrains } from '../../context/TrainContext';
import StatusBadge from '../common/StatusBadge';
import { Compass, Gauge, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

// Custom DivIcon generator for trains
const createTrainIcon = (train, isSelected) => {
  const isDelayed = train.status === 'MAJOR_DELAY';
  const isMinor = train.status === 'MINOR_DELAY';
  const color = isDelayed ? '#ef4444' : isMinor ? '#f59e0b' : '#10b981';
  const glow = isDelayed
    ? 'rgba(239, 68, 68, 0.6)'
    : isMinor
    ? 'rgba(245, 158, 11, 0.6)'
    : 'rgba(16, 185, 129, 0.6)';

  const html = `
    <div class="relative flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 ${
      isSelected ? 'scale-125 z-50' : 'hover:scale-110'
    }">
      <!-- Pulsing Beacon -->
      <div class="absolute w-10 h-10 rounded-full animate-ping opacity-40" style="background-color: ${color}"></div>
      
      <!-- Train Marker Body -->
      <div class="relative w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2" 
           style="background-color: #0b1736; border-color: ${color}; box-shadow: 0 0 15px ${glow};">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <rect width="16" height="16" x="4" y="3" rx="2"/>
          <path d="M4 11h16"/>
          <path d="M12 3v8"/>
          <path d="m8 19-2 3"/>
          <path d="m18 22-2-3"/>
          <circle cx="8" cy="15" r="1"/>
          <circle cx="16" cy="15" r="1"/>
        </svg>
      </div>

      <!-- Train Number Tag -->
      <div class="absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-[10px] font-mono font-bold text-white whitespace-nowrap shadow">
        ${train.number}
      </div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-train-marker',
    html,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

// Custom DivIcon for stations
const createStationIcon = (station) => {
  const html = `
    <div class="group relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2 cursor-pointer">
      <div class="w-3 h-3 rounded-full bg-blue-400 border-2 border-slate-950 ring-2 ring-blue-500/40 shadow-sm"></div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-station-marker',
    html,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

// Helper component to center map on selected train
const MapCenterController = ({ selectedTrain }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedTrain?.currentPosition) {
      map.flyTo(
        [selectedTrain.currentPosition.lat, selectedTrain.currentPosition.lng],
        6.5,
        { duration: 1.2 }
      );
    }
  }, [selectedTrain?.id, map]);

  return null;
};

export const LiveRailwayMap = ({
  trains: customTrains,
  selectedTrain: customSelected,
  onSelectTrain,
  height = 'h-[560px]',
  showAllRoutes = true,
  interactive = true,
}) => {
  const { trains: contextTrains, selectedTrain: contextSelected, stations } = useTrains();
  const activeTrains = customTrains || contextTrains;
  const currentSelected = customSelected || contextSelected;

  // Default center roughly over central/northern India
  const defaultCenter = [23.5, 78.5];
  const defaultZoom = 5.3;

  return (
    <div className={`relative w-full ${height} rounded-3xl overflow-hidden glass-panel border border-blue-500/25 shadow-2xl dark-leaflet-map z-0`}>
      {/* Map Header Floating Overlay */}
      <div className="absolute top-4 left-4 z-[400] glass-panel rounded-2xl p-3 border border-blue-500/20 backdrop-blur-md shadow-lg pointer-events-auto flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Live Telemetry Feed</span>
        </div>
        <span className="text-xs text-slate-400 font-mono">| {activeTrains.length} Active Trains</span>
      </div>

      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        scrollWheelZoom={interactive}
        zoomControl={interactive}
        className="w-full h-full"
      >
        {/* Modern dark cartographic tiles from CartoDB */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          maxZoom={18}
        />

        <MapCenterController selectedTrain={currentSelected} />

        {/* Railway Corridors (Polylines) */}
        {activeTrains.map((train) => {
          const isSelected = currentSelected?.id === train.id;
          if (!isSelected && !showAllRoutes) return null;

          return (
            <Polyline
              key={`route-${train.id}`}
              positions={train.routeCoordinates}
              pathOptions={{
                color: isSelected
                  ? train.status === 'MAJOR_DELAY'
                    ? '#ef4444'
                    : '#3b82f6'
                  : 'rgba(59, 130, 246, 0.25)',
                weight: isSelected ? 4 : 2,
                dashArray: train.disruption ? '6, 6' : undefined,
                opacity: isSelected ? 0.95 : 0.4,
              }}
            />
          );
        })}

        {/* Station Markers */}
        {stations.map((station) => (
          <Marker
            key={`stn-${station.code}`}
            position={[station.lat, station.lng]}
            icon={createStationIcon(station)}
          >
            <Popup>
              <div className="p-1 min-w-[170px]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-white">{station.name}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                    {station.code}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{station.zone}</p>
                <div className="mt-2 pt-2 border-t border-slate-700/60 flex justify-between text-[11px]">
                  <span className="text-slate-400">Incoming Trains:</span>
                  <span className="font-semibold text-emerald-400">{station.incomingTrains}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Moving Train Markers */}
        {activeTrains.map((train) => {
          const isSelected = currentSelected?.id === train.id;

          return (
            <Marker
              key={`train-${train.id}`}
              position={[train.currentPosition.lat, train.currentPosition.lng]}
              icon={createTrainIcon(train, isSelected)}
              eventHandlers={{
                click: () => {
                  if (onSelectTrain) onSelectTrain(train);
                },
              }}
            >
              <Popup>
                <div className="p-1.5 min-w-[240px]">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-amber-400">
                          #{train.number}
                        </span>
                        <StatusBadge status={train.status} delay={train.currentDelay} size="sm" />
                      </div>
                      <h4 className="text-sm font-bold text-white mt-0.5">{train.name}</h4>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1.5 border-y border-slate-700/60 my-2">
                    <span className="text-slate-400">Speed: <strong className="text-slate-200">{train.speed} km/h</strong></span>
                    <span className="text-slate-400">ETA: <strong className="text-emerald-400">{train.eta}</strong></span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <span>{train.source.code}</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                    <span>{train.destination.code}</span>
                    <span className="text-blue-400 font-medium">({train.confidence}% Conf.)</span>
                  </div>

                  {onSelectTrain && (
                    <button
                      onClick={() => onSelectTrain(train)}
                      className="w-full mt-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Open Train Telemetry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default LiveRailwayMap;
