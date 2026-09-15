import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Gauge, Clock, ShieldCheck, MapPin } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';

export const TrainCard = ({ train, onTrack }) => {
  const navigate = useNavigate();

  const handleTrackClick = () => {
    if (onTrack) {
      onTrack(train);
    } else {
      navigate(`/trains/${train.id}`);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-5 border border-blue-500/20 flex flex-col justify-between hover:border-blue-400/40">
      <div>
        {/* Top bar with Train Number and Status Badge */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="font-mono text-xs font-bold text-amber-400">
              #{train.number}
            </span>
            <h3 className="text-base font-bold text-white leading-snug">
              {train.name}
            </h3>
          </div>
          <StatusBadge status={train.status} delay={train.currentDelay} size="sm" />
        </div>

        {/* Route Source -> Destination */}
        <div className="flex items-center gap-2 text-xs text-slate-300 my-3">
          <span className="font-semibold text-white">{train.source.code}</span>
          <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold text-white">{train.destination.code}</span>
          <span className="text-slate-500">&bull;</span>
          <span className="text-slate-400 truncate">{train.type}</span>
        </div>

        {/* Next Station & Speed metrics */}
        <div className="grid grid-cols-2 gap-2 my-3 p-2.5 rounded-2xl bg-rail-900/60 border border-blue-500/10 text-xs">
          <div>
            <span className="text-[10px] uppercase text-slate-400 block flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-400" /> Next Station
            </span>
            <span className="font-semibold text-slate-200 truncate block">
              {train.nextStation.name}
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase text-slate-400 block flex items-center gap-1">
              <Gauge className="w-3 h-3 text-blue-400" /> Live Speed
            </span>
            <span className="font-mono font-bold text-slate-200">
              {train.speed} km/h
            </span>
          </div>
        </div>
      </div>

      {/* Footer with ETA and Track CTA */}
      <div className="pt-3 border-t border-blue-500/15 flex items-center justify-between mt-2">
        <div>
          <span className="text-[10px] uppercase text-slate-400 block">AI Predicted ETA</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold font-mono text-emerald-400">
              {train.eta}
            </span>
            <span className="text-[10px] font-mono text-blue-400">
              ({train.confidence}%)
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleTrackClick}
          icon={ArrowRight}
        >
          Track Train
        </Button>
      </div>
    </div>
  );
};

export default TrainCard;
