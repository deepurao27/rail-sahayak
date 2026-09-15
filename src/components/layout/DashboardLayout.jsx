import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import DisruptionModal from '../control-center/DisruptionModal';
import { useTrains } from '../../context/TrainContext';
import { Sparkles, Info, X } from 'lucide-react';

export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDisruptionModalOpen, setIsDisruptionModalOpen, isDemoMode, toggleDemoMode } = useTrains();
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);

  return (
    <div className="min-h-screen bg-rail-950 text-slate-100 flex rail-grid-pattern">
      {/* Navigation Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Header Bar */}
        <Topbar onOpenSidebar={() => setIsSidebarOpen(true)} />

        {/* SIH Hackathon Demo Helper Banner */}
        {isDemoMode && !isBannerDismissed && (
          <div className="bg-gradient-to-r from-blue-900/60 via-indigo-900/60 to-purple-900/60 border-b border-blue-500/20 px-4 py-2 text-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="font-bold text-white">Judge Demo Mode Active:</span>
              <span className="text-slate-300 hidden sm:inline">
                Click <strong>"+ Inject Disruption"</strong> to simulate anomalies (e.g. Signal Failure) and watch downstream ETAs recalculate dynamically across Indian Railways corridors!
              </span>
            </div>
            <button
              onClick={() => setIsBannerDismissed(true)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Global Disruption Simulation Modal */}
        <DisruptionModal
          isOpen={isDisruptionModalOpen}
          onClose={() => setIsDisruptionModalOpen(false)}
        />
      </div>
    </div>
  );
};

export default DashboardLayout;
