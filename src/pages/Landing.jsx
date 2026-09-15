import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Train,
  Radio,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  BarChart3,
  Clock,
  Compass,
  CloudSun,
  Layers,
  CheckCircle2,
  Cpu,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';

export const Landing = () => {
  const navigate = useNavigate();

  // Metrics counters
  const metrics = [
    { label: 'High-Priority Coaching Trains', value: '10+', sub: 'Real-time telemetry' },
    { label: 'Junctions & Stations Covered', value: '50+', sub: 'Interlinked networks' },
    { label: 'ML Prediction Confidence', value: '95%', sub: 'Dynamic gradient trees' },
    { label: 'Continuous Operations', value: '24/7', sub: 'Sub-second updates' },
  ];

  // Features list
  const features = [
    {
      title: 'AI Dynamic ETA Prediction',
      desc: 'Continuously forecast train arrival times instead of static timetable guesses using machine learning models trained on millions of historical runs.',
      icon: Cpu,
      color: 'blue',
    },
    {
      title: 'Live Train Telemetry & GPS',
      desc: 'Real-time position, instantaneous speed, and active delay tracking with sub-second WebSocket telemetry updates across all zones.',
      icon: Radio,
      color: 'emerald',
    },
    {
      title: 'Smart Disruption Propagation',
      desc: 'Simulate and understand how signal failures, track work, fog, and yard congestion propagate downstream across subsequent stations.',
      icon: Sparkles,
      color: 'amber',
    },
    {
      title: 'Confidence-Aware Forecasts',
      desc: 'Display transparent prediction confidence intervals rather than presenting single uncertain values as unquestionable truths.',
      icon: ShieldCheck,
      color: 'purple',
    },
    {
      title: 'Railway Operations Control Center',
      desc: 'Empower station masters and section controllers with a unified live operations overview, route congestion maps, and alert feeds.',
      icon: Layers,
      color: 'cyan',
    },
    {
      title: 'Explainable AI Analytics',
      desc: 'Inspect feature importance weights (headway, weather, slack, distance) to clearly see why an ETA changed dynamically.',
      icon: BarChart3,
      color: 'rose',
    },
  ];

  // 4-step workflow
  const workflowSteps = [
    {
      step: '01',
      title: 'Live Telemetry Ingestion',
      desc: 'GPS sensors, track circuit signals, speed limits, atmospheric weather, and junction occupancy streams.',
      icon: Radio,
    },
    {
      step: '02',
      title: 'Feature Engineering',
      desc: 'Calculation of section headway, driver historical slack, track curvature, and dynamic disruption vectors.',
      icon: Layers,
    },
    {
      step: '03',
      title: 'ML ETA Forecasting',
      desc: 'Gradient boosting model computes downstream station arrivals with probabilistic confidence bounds.',
      icon: Cpu,
    },
    {
      step: '04',
      title: 'Real-time Distribution',
      desc: 'Instant push updates to passenger displays and control room dashboards via WebSockets with zero lag.',
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-rail-950 text-slate-100 selection:bg-blue-600 selection:text-white overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rail-grid-pattern">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Left Column: Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Project Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-xs font-semibold text-blue-300 shadow-glow-blue/20"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Smart India Hackathon SIH26028 &bull; Dynamic Train ETA Forecasting</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-sans leading-[1.1]"
            >
              Know the Arrival{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
                Before the Train Arrives.
              </span>
            </motion.h1>

            {/* Secondary Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg sm:text-xl font-bold text-slate-200"
            >
              AI-Powered Dynamic ETA Forecasting for Indian Railways
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Rail Sahayak continuously analyzes live train movement, historical delays, weather, track congestion, and emergency disruptions to deliver accurate, continuously updated arrival predictions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/trains')}
                icon={Train}
                className="shadow-glow-blue/40"
              >
                Track a Train
              </Button>

              <Button
                variant="amber"
                size="lg"
                onClick={() => navigate('/control-center')}
                icon={Radio}
              >
                Control Center Demo
              </Button>

              <a
                href="#how-it-works"
                className="text-sm font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors pl-2"
              >
                <span>See how it works</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Hero Visual with interactive live cards */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Main Live Preview Mockup Card */}
              <div className="glass-panel-glow rounded-3xl p-6 border border-blue-500/30 shadow-2xl relative z-10 overflow-hidden">
                {/* Header inside preview */}
                <div className="flex items-center justify-between pb-4 border-b border-blue-500/20 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-xs font-mono font-bold text-slate-200">LIVE TELEMETRY</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                    KOTA - NDLS
                  </span>
                </div>

                {/* Train Info */}
                <div className="mb-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-mono font-bold text-amber-400">#12951</span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      On Time
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Mumbai Tejas Rajdhani Express
                  </h3>
                  <p className="text-xs text-slate-400">
                    Mumbai Central → New Delhi (NDLS)
                  </p>
                </div>

                {/* Graphic Simulated Mini Track Line */}
                <div className="my-5 p-4 rounded-2xl bg-rail-900/80 border border-blue-500/20 relative">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                    <span>Kota Jn</span>
                    <span className="text-amber-400 font-bold">118 km/h</span>
                    <span>New Delhi</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 relative">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 w-[66%]" />
                    {/* Pulsing train location indicator */}
                    <div className="absolute top-1/2 left-[66%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-blue-400 border-2 border-slate-950 shadow-glow-blue animate-pulse" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Next: <strong className="text-white">Sawai Madhopur</strong></span>
                    <span className="text-blue-400 font-mono font-semibold">465 km left</span>
                  </div>
                </div>

                {/* Primary ETA Forecast Box */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/80 to-indigo-950/80 border border-blue-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      AI Dynamic Predicted Arrival
                    </span>
                    <span className="text-2xl font-black font-mono text-white tracking-tight">
                      08:32 AM
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      Confidence
                    </span>
                    <span className="text-lg font-extrabold font-mono text-emerald-400">
                      96%
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Delay Risk Low */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 z-20 glass-panel rounded-2xl p-3 border border-emerald-500/40 shadow-xl items-center gap-3 animate-float-slow">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Delay Risk
                  </span>
                  <span className="text-xs font-bold text-emerald-400">
                    Low &bull; Clear Section
                  </span>
                </div>
              </div>

              {/* Floating Badge 2: Weather Clear */}
              <div className="hidden sm:flex absolute -top-5 -right-4 z-20 glass-panel rounded-2xl p-3 border border-amber-500/30 shadow-xl items-center gap-3 animate-float-delayed">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                  <CloudSun className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Corridor Weather
                  </span>
                  <span className="text-xs font-bold text-white">
                    Clear Sky &bull; 26°C
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST / IMPACT METRICS SECTION */}
      <section className="border-y border-blue-500/20 bg-rail-900/40 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((item, idx) => (
            <div key={idx} className="text-center">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-sans tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
                {item.value}
              </span>
              <h4 className="text-sm font-bold text-slate-200 mt-1">{item.label}</h4>
              <p className="text-xs text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
            Intelligent Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything You Need for Smarter Train Operations
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Engineered specifically for the demands of the Indian Railways high-density coaching network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title + index}
                className="glass-card rounded-3xl p-7 border border-blue-500/15 hover:border-blue-400/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-blue-500/20">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Explainable AI Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How Dynamic Forecasting Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From raw locomotive GPS telemetry and track sensors to passenger departure boards in 4 automated stages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="glass-panel rounded-3xl p-6 border border-blue-500/20 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-mono text-blue-400/40">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HACKATHON LIVE DEMO CALLOUT */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 border border-blue-500/30 text-center space-y-6 relative overflow-hidden">
          <div className="w-16 h-16 rounded-3xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto shadow-glow-amber/20">
            <Radio className="w-8 h-8 animate-pulse" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experience the Live Railway Operations Simulator
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Test the dynamic model live by injecting disruptions (signal failures, weather caution orders, track work) and watch downstream station ETAs recalculate in real-time.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="amber"
              size="lg"
              onClick={() => navigate('/control-center')}
              icon={Sparkles}
            >
              Launch Control Center
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/trains/12951')}
              icon={Train}
            >
              Track Rajdhani Express
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-blue-500/20 bg-rail-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Train className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">Rail Sahayak</span>
              <p className="text-xs text-slate-400">"Smarter Railways. Predictable Journeys."</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <Link to="/trains" className="hover:text-white transition-colors">Live Trains</Link>
            <Link to="/control-center" className="hover:text-white transition-colors">Control Center</Link>
            <Link to="/analytics" className="hover:text-white transition-colors">Analytics</Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">Operator Portal</Link>
          </div>

          <p className="text-xs text-slate-400">
            Smart India Hackathon SIH26028 &bull; Dynamic ETA Prediction Platform
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
