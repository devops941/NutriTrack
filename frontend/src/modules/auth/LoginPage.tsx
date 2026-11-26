import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Leaf,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  ScanLine,
  Activity,
  Database,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await authService.login({ email, password });
      if (res.success && res.data) {
        setAuth(res.data.user, res.data.accessToken);
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid administrator credentials. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillAdmin = () => {
    setEmail('admin@gmail.com');
    setPassword('admin123');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-4 sm:p-6 lg:p-10 relative overflow-hidden font-sans">
      {/* Background Decorative Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sage-light/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-forest-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container Card */}
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-mutedGrey-border shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* ============================================================== */}
        {/* LEFT PANEL: Rich Brand, Vision & Feature Intelligence Showcase */}
        {/* ============================================================== */}
        <div className="lg:col-span-7 bg-gradient-to-br from-forest-900 via-forest to-forest-800 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle geometric pattern overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-terracotta/20 rounded-full blur-2xl pointer-events-none" />

          {/* Header & Logo */}
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner">
                <Leaf className="w-6 h-6 text-sage-light" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-sage-light font-semibold block">
                  NutriTrack Intelligence
                </span>
                <span className="text-xl font-bold tracking-tight text-white font-editorial">
                  Admin Master Console
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight font-editorial mb-3">
              Clinical Food Analysis & Nutritional Vision Engine
            </h1>
            <p className="text-sm text-sage-light/90 leading-relaxed max-w-lg">
              Enterprise portal for automated packaged label extraction, deterministic Atwater macronutrient calculations, and authoritative ICMR-NIN & WHO dietary baseline tracking.
            </p>

            {/* Feature Highlights Grid */}
            <div className="mt-8 space-y-3.5">
              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <div className="p-2 rounded-xl bg-forest-600/80 text-sage-light mt-0.5">
                  <ScanLine className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wide flex items-center gap-1.5">
                    Assistive Vision OCR Pipeline
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">OpenCV</span>
                  </h4>
                  <p className="text-[11px] text-sage-200 mt-0.5 leading-normal">
                    Automated contrast enhancement, deskewing, and field-level confidence parsing for packaged food labels.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <div className="p-2 rounded-xl bg-forest-600/80 text-sage-light mt-0.5">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wide flex items-center gap-1.5">
                    Deterministic Nutrient Aggregations
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono">Atwater 4-4-9</span>
                  </h4>
                  <p className="text-[11px] text-sage-200 mt-0.5 leading-normal">
                    Precise unit conversions, serving scalers, and side-by-side delta matrix normalizations (100g vs per serving).
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <div className="p-2 rounded-xl bg-forest-600/80 text-sage-light mt-0.5">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wide flex items-center gap-1.5">
                    Clinical Standards & Taxonomy Master
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono">ICMR / WHO</span>
                  </h4>
                  <p className="text-[11px] text-sage-200 mt-0.5 leading-normal">
                    Direct controls over Indian NIN 2020 RDA baselines, WHO parameters, verified food catalogs, and clinical dossier reports.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust & Compliance Ribbon */}
          <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-sage-light/80 relative z-10 gap-2">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Role-Based Access Control • 256-Bit JWT</span>
            </div>
            <div className="flex items-center space-x-1.5 font-mono text-[11px] text-sage-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>System Online v1.0.0</span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT PANEL: Dedicated Administrator Sign In Form              */}
        {/* ============================================================== */}
        <div className="lg:col-span-5 bg-white p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            
            {/* Top Admin Badge */}
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-forest-50 border border-forest/20 text-forest text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                <span>Admin Portal Only</span>
              </div>
              <h2 className="text-2xl font-bold font-editorial text-charcoal">
                Sign In to Console
              </h2>
              <p className="text-xs text-mutedGrey mt-1">
                Enter your administrative credentials to manage NutriTrack platform services.
              </p>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-5 p-3 rounded-xl bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs flex items-start space-x-2.5 animate-fadeIn">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span className="leading-tight">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-mutedGrey absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-ivory/60 rounded-xl border border-mutedGrey-border text-sm text-charcoal focus:outline-none focus:border-forest focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-mutedGrey absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-ivory/60 rounded-xl border border-mutedGrey-border text-sm text-charcoal focus:outline-none focus:border-forest focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-mutedGrey hover:text-charcoal transition-colors"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-forest hover:bg-forest-dark text-white rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-70 mt-2"
              >
                <span>{loading ? 'Authenticating Admin...' : 'Enter Admin Console'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick 1-Click Admin Fill & Launch */}
            <div className="mt-6 pt-5 border-t border-mutedGrey-border/60">
              <button
                type="button"
                onClick={handleFillAdmin}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-forest/40 bg-forest-50/50 hover:bg-forest-50 text-forest text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
                title="1-Click Auto-fill Admin Credentials"
              >
                <Sparkles className="w-3.5 h-3.5 text-forest" />
                <span>Quick Fill Admin Credentials</span>
              </button>
              <p className="text-[11px] text-mutedGrey text-center mt-2">
                Default: <span className="font-mono text-charcoal font-medium">admin@gmail.com</span> / <span className="font-mono text-charcoal font-medium">admin123</span>
              </p>
            </div>

            {/* Security Guard Notice */}
            <div className="mt-6 p-3 rounded-xl bg-ivory border border-mutedGrey-border/60 text-[11px] text-mutedGrey flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Full administrator privilege with food composition, user audits, and reporting engines.</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
