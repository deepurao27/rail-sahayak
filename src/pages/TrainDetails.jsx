import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Radio,
  Share2,
  Bell,
  Gauge,
  Clock,
  Compass,
  MapPin,
  Calendar,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import LiveRailwayMap from '../components/maps/LiveRailwayMap';
import ETAPanel from '../components/trains/ETAPanel';
import StationTimeline from '../components/trains/StationTimeline';
import MLExplanationCard from '../components/trains/MLExplanationCard';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import LoadingSkeleton from '../components/common/LoadingSkeleton';

export const TrainDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trains, connectionStatus, setIsDisruptionModalOpen } = useTrains();

  // Find train by ID or number
  const train = trains.find((t) => t.id === id || t.number === id) || trains[0];
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!train) {
    return (
      <div className="py-12 text-center">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Navigation & Train Title Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-blue-500/20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/trains')}
            className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-400/30">
                #{train.number}
              </span>
              <StatusBadge status={train.status} delay={train.currentDelay} size="sm" />
              <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping-slow" />
                <span>● LIVE TELEMETRY</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
              {train.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              {train.source.name} ({train.source.code}) → {train.destination.name} ({train.destination.code}) &bull; {train.type}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          <Button
            variant="ghost"
            size="sm"
            icon={Share2}
            onClick={handleShare}
          >
            {copied ? 'Link Copied!' : 'Share Live Tracking'}
          </Button>

          <Button
            variant="amber"
            size="sm"
            icon={Sparkles}
            onClick={() => setIsDisruptionModalOpen(true)}
          >
            Inject Disruption on Route
          </Button>
        </div>
      </div>

      {/* Main Grid: Map on Left, ETAPanel on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Full-bleed Live Interactive Map */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              <span>Live Geographic Route Position &amp; Waypoints</span>
            </h2>
            <span className="text-xs font-mono text-slate-400">
              Bearing: {train.bearing}&deg; &bull; Speed: {train.speed} km/h
            </span>
          </div>

          <LiveRailwayMap
            height="h-[520px]"
            trains={[train]}
            selectedTrain={train}
            interactive={true}
          />
        </div>

        {/* Live ETA Card & Weather Context */}
        <div className="lg:col-span-4 space-y-6">
          <ETAPanel train={train} />
        </div>
      </div>

      {/* Lower Grid: Station Timeline and Explainable AI Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
        {/* Station-by-Station Timetable vs Predicted */}
        <div className="lg:col-span-7">
          <StationTimeline stationsTimeline={train.stationsTimeline} />
        </div>

        {/* Explainable AI ("Why did the ETA change?") */}
        <div className="lg:col-span-5">
          <MLExplanationCard
            mlInsights={train.mlInsights}
            currentDelay={train.currentDelay}
          />
        </div>
      </div>
    </div>
  );
};

export default TrainDetails;
