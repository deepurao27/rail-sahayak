import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Train, Lock, Mail, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const res = await login({ email, password });
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.message || 'Authentication failed');
      }
    } catch {
      setError('An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick 1-click Demo Login for SIH Judges
  const handleQuickLogin = (role) => {
    switchRole(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-rail-950 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 rail-grid-pattern">
      <div className="w-full max-w-5xl glass-panel-glow rounded-3xl border border-blue-500/30 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-rail-900 to-indigo-950 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-blue-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-glow-blue/40">
                <Train className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white font-sans">
                Rail<span className="text-blue-400">Sahayak</span>
              </span>
            </Link>

            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-2">
              SIH26028 Operations Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              AI-Powered Real-Time Dynamic Train Operations
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Sign in to monitor live coaching train telemetry, model confidence intervals, and section disruption propagation across Indian Railways.
            </p>
          </div>

          {/* Quick Demo Selector for Judges */}
          <div className="mt-8 pt-6 border-t border-blue-500/20">
            <p className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Judge Demo Logins</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('operator')}
                className="p-2 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 border border-blue-400/40 text-center transition-all text-xs font-bold text-white shadow"
              >
                Operator
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('passenger')}
                className="p-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-400/40 text-center transition-all text-xs font-bold text-white shadow"
              >
                Passenger
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="p-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/40 text-center transition-all text-xs font-bold text-white shadow"
              >
                Admin
              </button>
            </div>
          </div>
        </div>

        {/* Right Authentication Form Column */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-rail-950/90">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
                Welcome Back
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Sign in to continue to Rail Sahayak Command Portal
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Official Email / CRIS ID"
                id="email"
                type="email"
                placeholder="controller@railsahayak.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                required
              />

              <Input
                label="Password"
                id="password"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                required
              />

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-300 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-rail-900 border-blue-500/30 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Remember session</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-blue-400 hover:text-blue-300 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                icon={ArrowRight}
                className="w-full mt-2"
              >
                Sign In to Dashboard
              </Button>
            </form>

            <div className="mt-6 text-center text-xs text-slate-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-400 hover:text-blue-300 font-bold">
                Create account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
