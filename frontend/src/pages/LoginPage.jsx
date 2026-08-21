import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Lock, Mail, Car, ArrowRight, ShieldCheck, UserCheck, AlertCircle, Sparkles } from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('user@smartpark.ai');
  const [password, setPassword] = useState('user123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      showToast('Welcome back! Signed in successfully.', 'success');
      onNavigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setLoading(true);

    try {
      await login(demoEmail, demoPassword);
      showToast(`Welcome! Signed in as ${demoEmail.split('@')[0]}.`, 'success');
      onNavigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Quick login failed. Please try manual login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Card */}
        <div className="rounded-3xl bg-cardBg border border-slate-700 shadow-2xl p-8 relative overflow-hidden">
          
          <div className="absolute -right-10 -top-10 w-36 h-36 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

          {/* Title */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brandPrimary to-brandAccent flex items-center justify-center mx-auto mb-3 shadow-glow-teal">
              <Car className="w-6 h-6 text-slate-950 font-black" />
            </div>
            <h2 className="text-2xl font-black text-white">SmartPark AI Sign In</h2>
            <p className="text-xs text-slate-400 mt-1">Smart Parking Management and Space Availability System</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* 1-Click Instant Demo Login Buttons on top */}
          <div className="mb-5 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brandAccent animate-pulse" />
                Instant 1-Click Access
              </p>
              <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-bold">No typing needed</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleQuickLogin('user@smartpark.ai', 'user123')}
                className="py-3 px-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-glow-teal hover:scale-105 disabled:opacity-50 cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-slate-950 font-black" />
                <span>Demo User (User)</span>
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleQuickLogin('admin@smartpark.ai', 'admin123')}
                className="py-3 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md hover:scale-105 disabled:opacity-50 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-slate-950 font-black" />
                <span>Admin User (Full)</span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex py-2 items-center mb-4">
            <div className="flex-grow border-t border-slate-800"></div>
            <span className="flex-shrink mx-3 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Or enter details</span>
            <div className="flex-grow border-t border-slate-800"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brandPrimary focus:ring-1 focus:ring-brandPrimary"
                />
                <Mail className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brandPrimary focus:ring-1 focus:ring-brandPrimary"
                />
                <Lock className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-brandPrimary hover:bg-brandAccent text-slate-950 font-bold text-sm shadow-glow-teal hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
            <span>Don't have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('/register')}
                className="text-brandAccent font-bold hover:underline"
              >
                Register
              </button>
            </span>

            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-slate-400 hover:text-slate-200 underline"
            >
              Viva & Docs
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
