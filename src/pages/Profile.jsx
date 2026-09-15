import React, { useState } from 'react';
import { User, Mail, Phone, ShieldCheck, Building2, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export const Profile = () => {
  const { user, role } = useAuth();
  const [name, setName] = useState(user?.name || 'Controller');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const recentActivity = [
    { action: 'Injected Test Disruption', target: 'Sawai Madhopur Section', time: '18 mins ago', status: 'Success' },
    { action: 'Monitored Arrival Forecast', target: 'Mumbai Tejas Rajdhani (12951)', time: '42 mins ago', status: 'On Time' },
    { action: 'Acknowledged Caution Order', target: 'Itarsi-Betul Ghat Section', time: '1 hr ago', status: 'Resolved' },
    { action: 'Session Login', target: 'CRIS Authentication Gateway', time: '3 hrs ago', status: 'Verified' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
          Operator &amp; User Profile
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Identity credentials, zonal assignment, and operational access logs
        </p>
      </div>

      {/* Main Profile Header Card */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-blue-500/30 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 p-1 shadow-glow-blue/30">
          <div className="w-full h-full bg-rail-900 rounded-[20px] flex items-center justify-center text-3xl font-black text-white font-sans">
            {user?.name?.charAt(0) || 'R'}
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/40">
              {role} Role
            </span>
          </div>

          <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-1.5">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>{user?.email}</span>
          </p>

          <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>{user?.stationAssigned || 'Northern Railway Operations Command'}</span>
          </p>
        </div>
      </div>

      {/* Profile Details Form */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-6">
        <h3 className="text-base font-bold text-white pb-3 border-b border-blue-500/15">
          Personal Information
        </h3>

        {isSaved && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile details updated successfully.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={User}
              required
            />

            <Input
              label="Email (CRIS SSO)"
              id="email"
              value={user?.email || ''}
              disabled
              icon={Mail}
              helperText="Managed by Railway Board Directory"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              icon={Phone}
            />

            <Input
              label="Assigned Operations Division"
              id="zone"
              value={user?.zone || 'Northern Railway'}
              disabled
              icon={Building2}
            />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="primary" size="md">
              Save Profile Changes
            </Button>
          </div>
        </form>
      </div>

      {/* Recent Activity Log */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20">
        <h3 className="text-base font-bold text-white mb-4">
          Recent Activity &amp; Audit Trail
        </h3>

        <div className="space-y-3">
          {recentActivity.map((act, i) => (
            <div
              key={i}
              className="p-3.5 rounded-2xl bg-rail-900/60 border border-blue-500/10 flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-white">{act.action}</span>
                <span className="text-slate-400 block text-[11px] mt-0.5">{act.target}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 font-mono text-[11px] block">{act.time}</span>
                <span className="text-emerald-400 font-semibold">{act.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
