import React, { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import { useTrains } from '../../context/TrainContext';
import { AlertTriangle, Radio, ShieldAlert, CloudRain, Clock, MapPin, CheckCircle2 } from 'lucide-react';

export const DisruptionModal = ({ isOpen, onClose }) => {
  const { trains, injectDisruption } = useTrains();
  const [disruptionType, setDisruptionType] = useState('Signal Failure');
  const [selectedTrainId, setSelectedTrainId] = useState('12951'); // Mumbai Rajdhani by default
  const [location, setLocation] = useState('Kota - Sawai Madhopur Section');
  const [severity, setSeverity] = useState('HIGH');
  const [duration, setDuration] = useState('30');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [simulationSuccess, setSimulationSuccess] = useState(false);

  const disruptionTypes = [
    { id: 'Signal Failure', label: 'Signal Failure', icon: Radio, desc: 'Automatic signalling block red aspect' },
    { id: 'Track Work', label: 'Track Maintenance', icon: ShieldAlert, desc: 'Emergency speed restriction 20 kmph' },
    { id: 'Congestion', label: 'Yard Congestion', icon: Clock, desc: 'Freight rake junction deadlock' },
    { id: 'Weather', label: 'Extreme Weather', icon: CloudRain, desc: 'Torrential downpour / Dense fog' },
  ];

  const durations = [
    { value: '15', label: '15 min (+12m downstream)' },
    { value: '30', label: '30 min (+28m downstream)' },
    { value: '60', label: '60 min (+45m downstream)' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await injectDisruption({
        type: disruptionType,
        trainId: selectedTrainId === 'ALL' ? null : selectedTrainId,
        location,
        severity,
        duration: parseInt(duration, 10),
      });

      setSimulationSuccess(true);
      setTimeout(() => {
        setSimulationSuccess(false);
        onClose();
      }, 1600);
    } catch (err) {
      console.error('Disruption simulation error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Inject Demo Disruption"
      subtitle="Simulate real-time railway telemetry anomalies and observe dynamic ML ETA recalculations."
      maxWidth="max-w-2xl"
    >
      {simulationSuccess ? (
        <div className="py-8 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-white mb-2">
            Disruption Injected &amp; Propagated!
          </h4>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Downstream station ETAs have been dynamically recalculated by the ML model. The control room alert feed and map view have been updated.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Disruption Type selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              1. Disruption Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {disruptionTypes.map((item) => {
                const Icon = item.icon;
                const isSelected = disruptionType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDisruptionType(item.id)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white shadow-glow-amber/20'
                        : 'bg-rail-900/60 border-blue-500/20 text-slate-400 hover:border-blue-500/40 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                    <p className="text-xs font-bold text-white">{item.label}</p>
                    <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Train */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              2. Target Corridor / Train
            </label>
            <select
              value={selectedTrainId}
              onChange={(e) => setSelectedTrainId(e.target.value)}
              className="w-full rounded-xl bg-rail-900 border border-blue-500/30 text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="ALL">Entire Railway Division (Network-wide Cascade)</option>
              {trains.map((train) => (
                <option key={train.id} value={train.id}>
                  {train.number} - {train.name} ({train.source.code} → {train.destination.code})
                </option>
              ))}
            </select>
          </div>

          {/* Location & Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="3. Location / Block Section"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              icon={MapPin}
              required
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                4. Severity Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['LOW', 'MEDIUM', 'HIGH'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSeverity(lvl)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      severity === lvl
                        ? lvl === 'HIGH'
                          ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-glow-red/20'
                          : lvl === 'MEDIUM'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-glow-amber/20'
                          : 'bg-blue-500/20 border-blue-500 text-blue-300'
                        : 'bg-rail-900/60 border-blue-500/20 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              5. Estimated Anomaly Duration
            </label>
            <div className="grid grid-cols-3 gap-3">
              {durations.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDuration(d.value)}
                  className={`py-2.5 px-3 rounded-xl border text-center transition-all ${
                    duration === d.value
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                      : 'bg-rail-900/60 border-blue-500/20 text-slate-400 hover:text-white'
                  }`}
                >
                  <p className="text-xs font-bold">{d.value} Minutes</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{d.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-blue-500/20 flex items-center justify-end gap-3">
            <Button variant="ghost" size="md" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="amber"
              size="md"
              isLoading={isSubmitting}
              icon={AlertTriangle}
            >
              Simulate Disruption &amp; Recalculate
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default DisruptionModal;
