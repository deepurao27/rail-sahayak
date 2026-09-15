import React, { useState } from 'react';
import {
  ShieldCheck,
  Server,
  RefreshCw,
  Cpu,
  Database,
  Radio,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import Button from '../components/common/Button';

export const Admin = () => {
  const { disruptions, clearDisruptions, trains } = useTrains();
  const [confidenceThreshold, setConfidenceThreshold] = useState(75);
  const [cacheClearSuccess, setCacheClearSuccess] = useState(false);

  const handleResetCache = () => {
    clearDisruptions();
    setCacheClearSuccess(true);
    setTimeout(() => setCacheClearSuccess(false), 2000);
  };

  const usersList = [
    { name: "Rajesh Sharma", role: "Operator", email: "controller@railsahayak.gov.in", division: "NR / Delhi", status: "Active" },
    { name: "Pooja Deshmukh", role: "Admin", email: "admin@railsahayak.gov.in", division: "Railway Board", status: "Active" },
    { name: "Aakash Verma", role: "Passenger", email: "passenger@gmail.com", division: "Public Portal", status: "Active" },
    { name: "Sanjay Singhania", role: "Operator", email: "singhania@cr.railnet.gov.in", division: "CR / Mumbai", status: "Active" },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-400/30">
              CHIEF CONTROLLER ACCESS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            System Administration &amp; Model Governance
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage CRIS server health, model confidence cutoffs, and simulated failure states
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          icon={RefreshCw}
          onClick={handleResetCache}
        >
          Flush Anomaly State
        </Button>
      </div>

      {cacheClearSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Telemetry cache flushed and model baseline restored.</span>
        </div>
      )}

      {/* System Health Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Server className="w-4 h-4 text-emerald-400" />
            <span>Inference Server</span>
          </div>
          <p className="text-xl font-bold text-white font-mono">100% Operational</p>
          <span className="text-[10px] text-slate-400">P99 Latency: 42ms</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Radio className="w-4 h-4 text-blue-400" />
            <span>WebSocket Fleet Ticks</span>
          </div>
          <p className="text-xl font-bold text-white font-mono">Connected (Live)</p>
          <span className="text-[10px] text-slate-400">Active Rakes: {trains.length}</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Model Weights</span>
          </div>
          <p className="text-xl font-bold text-white font-mono">RandomForest-v4</p>
          <span className="text-[10px] text-slate-400">7 Active Estimators</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Active Disruptions</span>
          </div>
          <p className="text-xl font-bold text-rose-400 font-mono">{disruptions.length}</p>
          <span className="text-[10px] text-slate-400">Simulated Anomalies</span>
        </div>
      </div>

      {/* Model Governance Sliders */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-5">
        <h3 className="text-base font-bold text-white pb-2 border-b border-blue-500/15 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-blue-400" />
          <span>Dynamic Inference Thresholds</span>
        </h3>

        <div className="space-y-4 max-w-2xl">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-300 font-semibold">Minimum Confidence Cutoff for Display</span>
              <span className="font-mono text-blue-400 font-bold">{confidenceThreshold}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="95"
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(e.target.value)}
              className="w-full accent-blue-500 bg-slate-800 rounded-lg cursor-pointer h-2"
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Forecasts below this cutoff are labeled as "High Variance / Calculating"
            </span>
          </div>
        </div>
      </div>

      {/* User Directory */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-blue-500/15">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Authorized Operators &amp; Zonal Personnel</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">{usersList.length} Accounts</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] uppercase text-slate-400 border-b border-blue-500/10">
              <tr>
                <th className="py-2.5 px-3">Name</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Division</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-500/10">
              {usersList.map((u, i) => (
                <tr key={i} className="hover:bg-rail-900/50">
                  <td className="py-3 px-3 font-semibold text-white">{u.name}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 font-mono font-bold text-[10px]">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-300">{u.email}</td>
                  <td className="py-3 px-3 text-slate-400">{u.division}</td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-emerald-400 font-semibold">{u.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
