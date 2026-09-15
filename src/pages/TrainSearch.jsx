import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, Train, Radio, ArrowUpDown } from 'lucide-react';
import { useTrains } from '../context/TrainContext';
import TrainCard from '../components/trains/TrainCard';
import EmptyState from '../components/common/EmptyState';

export const TrainSearch = () => {
  const { trains, loading } = useTrains();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [sortBy, setSortBy] = useState('DEFAULT'); // DEFAULT | DELAY_DESC | CONFIDENCE_DESC

  const filteredTrains = useMemo(() => {
    let result = [...trains];

    // Filter by search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.number.toLowerCase().includes(q) ||
          t.name.toLowerCase().includes(q) ||
          t.source.name.toLowerCase().includes(q) ||
          t.source.code.toLowerCase().includes(q) ||
          t.destination.name.toLowerCase().includes(q) ||
          t.destination.code.toLowerCase().includes(q) ||
          t.currentStation.name.toLowerCase().includes(q) ||
          t.stationsTimeline.some((s) => s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
      );
    }

    // Filter by status
    if (selectedStatus !== 'ALL') {
      result = result.filter((t) => t.status === selectedStatus);
    }

    // Sort
    if (sortBy === 'DELAY_DESC') {
      result.sort((a, b) => b.currentDelay - a.currentDelay);
    } else if (sortBy === 'CONFIDENCE_DESC') {
      result.sort((a, b) => b.confidence - a.confidence);
    }

    return result;
  }, [trains, searchTerm, selectedStatus, sortBy]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    if (val.trim()) {
      setSearchParams({ search: val.trim() });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Live Trains Fleet Directory
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Search coaching trains by train number, name, junction code, or route corridor.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 self-start sm:self-auto">
          {filteredTrains.length} Trains Showing
        </span>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="glass-panel rounded-3xl p-5 border border-blue-500/20 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main Search Input */}
          <div className="md:col-span-7 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by train number (e.g. 12951), name (Rajdhani), or station (NDLS)..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-rail-900 border border-blue-500/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Status Filter Buttons */}
          <div className="md:col-span-3 flex items-center gap-1.5 overflow-x-auto">
            {[
              { id: 'ALL', label: 'All' },
              { id: 'ON_TIME', label: 'On Time' },
              { id: 'MINOR_DELAY', label: 'Minor' },
              { id: 'MAJOR_DELAY', label: 'Delayed' },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStatus(st.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all whitespace-nowrap ${
                  selectedStatus === st.id
                    ? 'bg-blue-600 text-white border-blue-400 shadow-sm'
                    : 'bg-rail-900/60 text-slate-400 border-blue-500/15 hover:text-white'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full h-full py-2.5 px-3 rounded-xl bg-rail-900 border border-blue-500/20 text-xs font-semibold text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="DEFAULT">Sort: Standard</option>
              <option value="DELAY_DESC">Highest Delay</option>
              <option value="CONFIDENCE_DESC">Highest Confidence</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Train Cards */}
      {filteredTrains.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrains.map((train) => (
            <TrainCard
              key={train.id}
              train={train}
              onTrack={(t) => navigate(`/trains/${t.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Trains Match Your Query"
          description={`We couldn't find any coaching trains matching "${searchTerm}". Try searching for Rajdhani, Vande Bharat, or a major station code like NDLS or HWH.`}
          actionText="Reset Filters"
          onAction={() => {
            setSearchTerm('');
            setSelectedStatus('ALL');
            setSortBy('DEFAULT');
            setSearchParams({});
          }}
        />
      )}
    </div>
  );
};

export default TrainSearch;
