import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Bell,
  Clock,
  Map,
  Volume2,
  Globe,
  Lock,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

export const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { logout } = useAuth();

  const [updateFreq, setUpdateFreq] = useState('3s');
  const [audioAlerts, setAudioAlerts] = useState(true);
  const [browserPush, setBrowserPush] = useState(true);
  const [showAllRoutes, setShowAllRoutes] = useState(true);
  const [language, setLanguage] = useState('en');
  const [isSaved, setIsSaved] = useState(false);

  const handleSavePreferences = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
          Platform Preferences &amp; Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Customize telemetry refresh intervals, notification channels, and display options
        </p>
      </div>

      {isSaved && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>System preferences updated successfully.</span>
        </div>
      )}

      {/* Theme & Display */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-5">
        <h3 className="text-base font-bold text-white pb-2 border-b border-blue-500/15 flex items-center gap-2">
          {isDark ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
          <span>Theme &amp; Appearance</span>
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Visual Mode</p>
            <p className="text-xs text-slate-400">
              Select between dark control room theme and daylight mode
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rail-900 border border-blue-500/30 text-xs font-bold text-white hover:border-blue-400 transition-all"
          >
            {isDark ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
            <span>{isDark ? 'Dark Control Center' : 'Daylight Mode'}</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry Settings */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-5">
        <h3 className="text-base font-bold text-white pb-2 border-b border-blue-500/15 flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          <span>Telemetry &amp; WebSocket Frequency</span>
        </h3>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">Live Update Polling / Push Rate</p>
              <p className="text-xs text-slate-400">
                Frequency at which train positions and speed ticks synchronize
              </p>
            </div>
            <div className="flex items-center gap-2">
              {['1s (Ultra)', '3s (Optimal)', '5s (Eco)'].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setUpdateFreq(rate)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    updateFreq === rate
                      ? 'bg-blue-600 text-white border-blue-400'
                      : 'bg-rail-900 text-slate-400 border-blue-500/20 hover:text-white'
                  }`}
                >
                  {rate}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alerts & Audio */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-5">
        <h3 className="text-base font-bold text-white pb-2 border-b border-blue-500/15 flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-400" />
          <span>Operational Notifications &amp; Sound</span>
        </h3>

        <div className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer p-3 rounded-2xl bg-rail-900/60 border border-blue-500/10">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-amber-400" />
              <div>
                <span className="text-sm font-semibold text-white block">Audible Caution Tone</span>
                <span className="text-xs text-slate-400">Chime on critical disruption injection</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={audioAlerts}
              onChange={(e) => setAudioAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 bg-rail-950 border-blue-500/30 focus:ring-blue-500"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-3 rounded-2xl bg-rail-900/60 border border-blue-500/10">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-blue-400" />
              <div>
                <span className="text-sm font-semibold text-white block">Browser Desktop Notifications</span>
                <span className="text-xs text-slate-400">Push alert when delay exceeds 15 minutes</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={browserPush}
              onChange={(e) => setBrowserPush(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 bg-rail-950 border-blue-500/30 focus:ring-blue-500"
            />
          </label>
        </div>
      </div>

      {/* Language */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-5">
        <h3 className="text-base font-bold text-white pb-2 border-b border-blue-500/15 flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span>Regional Language</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'en', label: 'English' },
            { id: 'hi', label: 'हिन्दी (Hindi)' },
            { id: 'mr', label: 'मराठी (Marathi)' },
            { id: 'bn', label: 'বাংলা (Bengali)' },
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id)}
              className={`p-3 rounded-2xl border text-center transition-all ${
                language === lang.id
                  ? 'bg-blue-600/30 border-blue-400 text-white font-bold'
                  : 'bg-rail-900/60 border-blue-500/15 text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-xs block">{lang.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Security Actions */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Active Session</p>
          <p className="text-xs text-slate-400">Revoke tokens and sign out of all devices</p>
        </div>

        <Button variant="danger" size="sm" icon={LogOut} onClick={logout}>
          Log Out All Sessions
        </Button>
      </div>

      <div className="flex justify-end pt-2">
        <Button variant="primary" size="md" onClick={handleSavePreferences}>
          Save All Settings
        </Button>
      </div>
    </div>
  );
};

export default Settings;
