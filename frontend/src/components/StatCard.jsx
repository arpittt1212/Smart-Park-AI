import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'teal', trend }) {
  const colorMap = {
    teal: {
      bg: 'from-teal-500/10 to-transparent',
      border: 'border-teal-500/30',
      iconBg: 'bg-teal-500/20 text-brandAccent',
      glow: 'shadow-glow-teal',
    },
    blue: {
      bg: 'from-blue-500/10 to-transparent',
      border: 'border-blue-500/30',
      iconBg: 'bg-blue-500/20 text-blue-400',
      glow: '',
    },
    red: {
      bg: 'from-rose-500/10 to-transparent',
      border: 'border-rose-500/30',
      iconBg: 'bg-rose-500/20 text-rose-400',
      glow: '',
    },
    amber: {
      bg: 'from-amber-500/10 to-transparent',
      border: 'border-amber-500/30',
      iconBg: 'bg-amber-500/20 text-amber-400',
      glow: '',
    },
    purple: {
      bg: 'from-purple-500/10 to-transparent',
      border: 'border-purple-500/30',
      iconBg: 'bg-purple-500/20 text-purple-400',
      glow: '',
    },
  };

  const scheme = colorMap[color] || colorMap.teal;

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-cardBg border ${scheme.border} p-5 shadow-glow-card transition-all duration-300 hover:translate-y-[-2px]`}>
      <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${scheme.bg} rounded-full blur-2xl pointer-events-none`} />

      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl ${scheme.iconBg} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{value}</h3>
        {trend && (
          <span className="text-xs font-bold text-teal-400">{trend}</span>
        )}
      </div>

      {subtitle && (
        <p className="mt-1 text-xs text-slate-400 font-medium">{subtitle}</p>
      )}
    </div>
  );
}
