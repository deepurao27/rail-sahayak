import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Train,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Radio,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrains } from '../context/TrainContext';
import StatCard from '../components/common/StatCard';
import LiveRailwayMap from '../components/maps/LiveRailwayMap';
import ETAPanel from '../components/trains/ETAPanel';
import TrainCard from '../components/trains/TrainCard';
import Button from '../components/common/Button';

export const Dashboard = () => {
  const { user, role } = useAuth();
  const {
    trains,
    selectedTrain,
    setSelectedTrain,
    alerts,
    disruptions,
    setIsDisruptionModalOpen,
  } = useTrains();
  const navigate = useNavigate();

  // Compute live KPI metrics
  const totalTrains = trains.length;
  const onTimeTrains = trains.filter((t) => t.status === 'ON_TIME').length;
  const onTimePercentage = totalTrains ? Math.round((onTimeTrains / totalTrains) * 100) : 0;
  const delayedTrains = trains.filter((t) => t.status !== 'ON_TIME').length;
  const delayedPercentage = totalTrains ? Math.round((delayedTrains / totalTrains) * 100) : 0;
  const avgDelay = totalTrains
    ? Math.round(trains.reduce((acc, t) => acc + t.currentDelay, 0) / totalTrains)
    : 0;

  // Unacknowledged critical alerts
  const criticalAlerts = alerts.filter((a) => a.severity === 'CRITICAL' || a.severity === 'WARNING');

  return (
    <div className="space-y-8">
      {/* Top Greeting Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Good Evening, {user?.name?.split(' ')[0] || 'Operator'}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Here is your live railway network overview across coaching corridors.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {(role === 'operator' || role === 'admin') && (
            <Button
              variant="amber"
              size="md"
              onClick={() => setIsDisruptionModalOpen(true)}
              icon={Sparkles}
              className="shadow-glow-amber/25"
            >
              + Inject Demo Disruption
            </Button>
          )}

          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/trains')}
            icon={Train}
          >
            All Live Trains
          </Button>
        </div>
      </div>

      {/* 5 KPI Stat Cards (Section 15) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          title="Active Trains"
          value={totalTrains}
          subtitle="Monitored in real-time"
          icon={Train}
          color="blue"
        />

        <StatCard
          title="On Time"
          value={`${onTimePercentage}%`}
          subtitle={`${onTimeTrains} trains on schedule`}
          icon={CheckCircle2}
          color="green"
        />

        <StatCard
          title="Delayed"
          value={`${delayedPercentage}%`}
          subtitle={`${delayedTrains} trains with delay`}
          icon={Clock}
          color="amber"
        />

        <StatCard
          title="Active Disruptions"
          value={disruptions.length || '3'}
          subtitle="Propagating downstream"
          icon={ShieldAlert}
          color="red"
        />

        <StatCard
          title="Avg Delay"
          value={`${avgDelay} min`}
          subtitle="Network fleet average"
          icon={TrendingUp}
          color="purple"
        />
      </div>

      {/* Main Live Map & Selected Train Panel Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Large Leaflet Map */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span>National Live Railway Telemetry Map</span>
              </h2>
              <p className="text-xs text-slate-400">
                Click any train marker to inspect dynamic ETA recalculation &amp; telemetry
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">
              Selected: <strong className="text-amber-400">{selectedTrain?.number || '12951'}</strong>
            </span>
          </div>

          <LiveRailwayMap
            height="h-[520px]"
            selectedTrain={selectedTrain}
            onSelectTrain={(train) => setSelectedTrain(train)}
          />
        </div>

        {/* Selected Train Quick Telemetry / ETA Panel */}
        <div className="lg:col-span-4">
          {selectedTrain ? (
            <div className="space-y-4">
              <ETAPanel train={selectedTrain} />
              <Button
                variant="primary"
                size="md"
                className="w-full"
                icon={ArrowRight}
                onClick={() => navigate(`/trains/${selectedTrain.id}`)}
              >
                Deep-Dive Train Forecast &amp; Timeline
              </Button>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-8 text-center border border-blue-500/20 text-slate-400">
              Select a train on the map to view dynamic ETA telemetry.
            </div>
          )}
        </div>
      </div>

      {/* Quick Coaching Trains Carousel / Grid */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Priority Coaching Trains Fleet</h2>
            <p className="text-xs text-slate-400">
              Real-time telemetry and dynamic predicted arrival times
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/trains')}
            icon={ArrowRight}
          >
            View All ({trains.length})
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trains.slice(0, 3).map((train) => (
            <TrainCard key={train.id} train={train} />
          ))}
        </div>
      </div>

      {/* Critical Operational Disruption Feed */}
      {criticalAlerts.length > 0 && (
        <div className="glass-panel rounded-3xl p-6 border border-blue-500/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Active Network Disruption Broadcasts</span>
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/alerts')}
            >
              Alerts Center →
            </Button>
          </div>

          <div className="space-y-3">
            {criticalAlerts.slice(0, 2).map((alert) => (
              <div
                key={alert.id}
                className="p-3.5 rounded-2xl bg-rail-900/60 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-300">
                      {alert.trainName} (#{alert.trainNumber})
                    </span>
                    <span className="text-[10px] text-slate-400">&bull; {alert.location}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">{alert.problem}</p>
                </div>
                <span className="text-xs font-mono font-bold text-rose-400 whitespace-nowrap">
                  {alert.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
