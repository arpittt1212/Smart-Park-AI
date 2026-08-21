import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, Legend 
} from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieIcon, RefreshCw, Car, DollarSign, Calendar, ShieldCheck } from 'lucide-react';

export default function AnalyticsPage() {
  const { showToast } = useToast();
  const [overview, setOverview] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnalytics = async () => {
    try {
      const [ovData, chData] = await Promise.all([
        api.getAnalyticsOverview(),
        api.getAnalyticsCharts()
      ]);
      setOverview(ovData);
      setCharts(chData);
    } catch (err) {
      showToast('Error loading analytics data', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAnalytics();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading Analytics Intelligence...</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl shadow-xl text-xs">
          <p className="font-bold text-white mb-1">{label || payload[0].name}</p>
          {payload.map((entry, index) => (
            <p key={`item-${index}`} className="text-slate-300">
              <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5" style={{ backgroundColor: entry.color || entry.fill }} />
              {entry.name}: <strong className="text-white">{entry.value}</strong>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <BarChart3 className="w-4 h-4" />
            <span>Operations & Capacity Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">Parking Analytics</h1>
          <p className="text-xs text-slate-400">Deep performance metrics, occupancy distributions, and revenue charts.</p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-bold text-slate-200 hover:text-white transition-all shadow"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-brandAccent ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Metrics'}</span>
        </button>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold uppercase">Total Revenue</p>
          <p className="text-2xl sm:text-3xl font-black text-brandAccent">${overview?.total_revenue?.toFixed(2) || '0.00'}</p>
          <p className="text-[11px] text-teal-400">Cumulative Bookings</p>
        </div>
        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold uppercase">Active Bookings</p>
          <p className="text-2xl sm:text-3xl font-black text-white">{overview?.active_bookings || 0}</p>
          <p className="text-[11px] text-emerald-400">Current Occupants</p>
        </div>
        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold uppercase">Occupancy Rate</p>
          <p className="text-2xl sm:text-3xl font-black text-amber-400">{overview?.occupancy_rate || 0}%</p>
          <p className="text-[11px] text-slate-400">Across 40 Bays</p>
        </div>
        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold uppercase">Registered Users</p>
          <p className="text-2xl sm:text-3xl font-black text-blue-400">{overview?.total_users || 2}</p>
          <p className="text-[11px] text-blue-400">System Accounts</p>
        </div>
      </div>

      {/* Row 1: Occupancy Status Donut + Daily Bookings Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Slot Status Distribution */}
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-brandAccent" />
              <span>Parking Slot Status Allocation</span>
            </h3>
            <span className="text-xs text-slate-400">40 Total Slots</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts?.status_distribution || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(charts?.status_distribution || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value, entry) => <span className="text-xs text-slate-300">{value} ({entry.payload.value})</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 7-Day Trend Area Chart */}
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-400" />
              <span>Daily Booking Trend (Past 7 Days)</span>
            </h3>
            <span className="text-xs text-brandAccent font-bold">Activity Log</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts?.daily_trends || []}>
                <defs>
                  <linearGradient id="bookingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="bookings" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#bookingGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Row 2: Zone Utilization & Vehicle Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Zone Utilization (7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-400" />
              <span>Zone-wise Capacity & Utilization</span>
            </h3>
            <span className="text-xs text-slate-400">Zone A to D</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts?.zone_utilization || []}>
                <XAxis dataKey="zone" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="available" name="Available" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="occupied" name="Occupied" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vehicle Distribution (5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Car className="w-4 h-4 text-amber-400" />
              <span>Vehicle Classification</span>
            </h3>
            <span className="text-xs text-slate-400">Fleet Mix</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts?.vehicle_distribution || []}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {(charts?.vehicle_distribution || []).map((entry, index) => (
                    <Cell key={`veh-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
