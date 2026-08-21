import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Grid, 
  History, 
  Sparkles, 
  BarChart3, 
  Gauge, 
  User, 
  ShieldCheck, 
  BookOpen,
  Car
} from 'lucide-react';

export default function Sidebar({ currentPath, onNavigate }) {
  const { isAdmin } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Parking Slots', path: '/parking', icon: Grid },
    { label: 'My Bookings', path: '/bookings', icon: History },
    { label: 'AI Vision Analysis', path: '/ai-analysis', icon: Sparkles, badge: 'AI' },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'AI Performance', path: '/performance', icon: Gauge, badge: 'CUDA' },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'About & Viva', path: '/about', icon: BookOpen },
  ];

  if (isAdmin) {
    navItems.push({ label: 'Admin Console', path: '/admin', icon: ShieldCheck, badge: 'Admin' });
  }

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col bg-cardBg/90 border-r border-slate-800 min-h-[calc(100vh-4rem)] p-4 justify-between">
      <div className="space-y-6">
        
        {/* Navigation List */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Main Navigation</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;

            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-brandPrimary text-slate-950 shadow-glow-teal font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-slate-950 text-brandAccent'
                        : item.badge === 'AI' || item.badge === 'CUDA'
                        ? 'bg-teal-500/20 text-brandAccent border border-teal-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Footer Info Card */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2 h-2 rounded-full bg-brandAccent animate-ping" />
          <p className="text-xs font-bold text-slate-200">SmartPark Core v1.0</p>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          FastAPI + React + PyTorch Computer Vision Architecture
        </p>
      </div>
    </aside>
  );
}
