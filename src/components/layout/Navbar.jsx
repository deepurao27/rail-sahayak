import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Train, Radio, ArrowRight, ShieldCheck, Activity, Menu, X, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Live Tracking', href: '/trains' },
    { name: 'Control Center', href: '/control-center' },
    { name: 'Analytics', href: '/analytics' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-rail-950/85 backdrop-blur-md border-b border-blue-500/20 shadow-xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 p-0.5 shadow-glow-blue/40 transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-rail-900 rounded-[14px] flex items-center justify-center">
              <Train className="w-5 h-5 text-blue-400 group-hover:text-amber-400 transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold text-white tracking-tight font-sans">
                Rail<span className="text-blue-400">Sahayak</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
                SIH26028
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase block">
              Smarter Railways. Predictable Journeys.
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isInternal = link.href.startsWith('/');
            return isInternal ? (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA / Auth actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="text-sm font-semibold text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-xl hover:bg-blue-500/10 transition-colors"
              >
                Open Dashboard
              </Link>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/control-center')}
                icon={Radio}
              >
                Control Center
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/dashboard')}
                icon={ArrowRight}
              >
                Explore Platform
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-rail-800 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel-glow border-b border-blue-500/30 px-5 pt-3 pb-6 mt-3 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-200 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-blue-500/20 flex flex-col gap-2.5">
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate('/login');
              }}
            >
              Sign In
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate('/dashboard');
              }}
              icon={ArrowRight}
            >
              Launch Dashboard
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
