import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Train,
  Radio,
  BarChart3,
  Bell,
  Building2,
  User,
  Settings,
  ShieldCheck,
  LogOut,
  Zap,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTrains } from '../../context/TrainContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, role, logout } = useAuth();
  const { alerts, isDemoMode, toggleDemoMode } = useTrains();
  const navigate = useNavigate();

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Trains', path: '/trains', icon: Train },
    { name: 'Control Center', path: '/control-center', icon: Radio, highlight: true },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Alerts', path: '/alerts', icon: Bell, badge: unreadAlertsCount },
    { name: 'Stations', path: '/stations', icon: Building2 },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  // If role is admin, show Admin control item
  if (role === 'admin') {
    navItems.push({ name: 'Admin Console', path: '/admin', icon: ShieldCheck });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-rail-950 border-r border-blue-500/20 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="p-6 border-b border-blue-500/20 flex items-center justify-between">
            <NavLink to="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 p-0.5 shadow-glow-blue/40 transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-rail-900 rounded-[14px] flex items-center justify-center">
                  <Train className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-extrabold text-white tracking-tight font-sans">
                    Rail<span className="text-blue-400">Sahayak</span>
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block">
                  Operations Suite
                </span>
              </div>
            </NavLink>
          </div>

          {/* Role Status Tag */}
          <div className="px-5 py-3 border-b border-blue-500/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs text-slate-300 font-medium capitalize">
                {role} Mode
              </span>
            </div>
            <button
              onClick={toggleDemoMode}
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-all ${
                isDemoMode
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400/40 shadow-glow-amber/20'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              Demo: {isDemoMode ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-280px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/30 to-indigo-600/20 text-white border border-blue-400/30 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    } ${item.highlight ? 'text-amber-300/90' : ''}`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-current" />
                    <span>{item.name}</span>
                  </div>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white shadow-glow-red/30">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-blue-500/20 space-y-3">
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-rail-900/60 border border-blue-500/15">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Operator'}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
