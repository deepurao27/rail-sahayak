import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Radio,
  Bell,
  Sun,
  Moon,
  Shield,
  Menu,
  Sparkles,
  ChevronDown,
  Train,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTrains } from '../../context/TrainContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../common/Button';

export const Topbar = ({ onOpenSidebar }) => {
  const { user, role, switchRole } = useAuth();
  const { connectionStatus, alerts, setIsDisruptionModalOpen, trains } = useTrains();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);

  const unreadAlerts = alerts.filter((a) => !a.acknowledged);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/trains?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-rail-950/80 backdrop-blur-md border-b border-blue-500/20 py-3 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Sidebar Hamburger & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-lg">
        <button
          onClick={onOpenSidebar}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Train Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search train #, name, or station (e.g. 12951, Rajdhani, NDLS)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-rail-900/90 border border-blue-500/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </form>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Live Telemetry Indicator Badge */}
        <div
          className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-bold ${
            connectionStatus === 'LIVE'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-glow-green/20'
              : connectionStatus === 'RECONNECTING'
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              connectionStatus === 'LIVE'
                ? 'bg-emerald-400 animate-ping-slow'
                : 'bg-amber-400'
            }`}
          />
          <span>● {connectionStatus} FEED</span>
        </div>

        {/* Prominent Quick Disruption Demo button */}
        {(role === 'operator' || role === 'admin') && (
          <Button
            variant="amber"
            size="sm"
            onClick={() => setIsDisruptionModalOpen(true)}
            icon={Sparkles}
            className="hidden md:inline-flex shadow-glow-amber/20"
          >
            + Inject Disruption
          </Button>
        )}

        {/* Notifications Icon with count */}
        <button
          onClick={() => navigate('/alerts')}
          className="relative p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Operational Alerts"
        >
          <Bell className="w-5 h-5" />
          {unreadAlerts.length > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
              {unreadAlerts.length}
            </span>
          )}
        </button>

        {/* Dark / Light Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Role Switcher Dropdown (Crucial for SIH presentation) */}
        <div className="relative">
          <button
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-rail-900 border border-blue-500/20 hover:border-blue-500/40 text-xs font-semibold text-white transition-all"
          >
            <div className="w-7 h-7 rounded-xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center font-bold text-blue-300">
              {role.charAt(0).toUpperCase()}
            </div>
            <span className="capitalize hidden md:inline-block">{role}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isRoleMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 glass-panel-glow rounded-2xl border border-blue-500/30 p-2 shadow-2xl z-50">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
                Switch Demo Persona
              </p>
              {['passenger', 'operator', 'admin'].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    switchRole(r);
                    setIsRoleMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                    role === r
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{r}</span>
                  {role === r && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
