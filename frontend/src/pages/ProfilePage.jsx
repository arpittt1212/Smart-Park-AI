import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Calendar, 
  Car, 
  LogOut, 
  History, 
  DollarSign,
  CheckCircle2
} from 'lucide-react';

export default function ProfilePage({ onNavigate }) {
  const { user, logout, isAdmin } = useAuth();
  const { showToast } = useToast();
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const bookings = await api.getBookings();
        setUserBookings(bookings);
      } catch (err) {
        console.error('Error fetching user stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserStats();
  }, []);

  const handleLogout = () => {
    logout();
    showToast('Signed out of SmartPark AI', 'info');
    onNavigate('/');
  };

  const totalSpent = userBookings
    .filter((b) => b.status !== 'CANCELLED')
    .reduce((sum, b) => sum + (b.total_amount || 0), 0);

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brandPrimary to-brandAccent flex items-center justify-center text-slate-950 font-black text-3xl shadow-glow-teal">
            {user?.full_name?.charAt(0) || 'U'}
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-white">{user?.full_name}</h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                isAdmin ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-teal-500/20 text-brandAccent border border-teal-500/30'
              }`}>
                {isAdmin ? 'System Administrator' : 'Standard Member'}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Booking Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Bookings</p>
            <History className="w-4 h-4 text-brandAccent" />
          </div>
          <p className="text-2xl font-black text-white">{userBookings.length}</p>
          <p className="text-[11px] text-teal-400">Reservations Created</p>
        </div>

        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400 font-semibold uppercase">Active Passes</p>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">
            {userBookings.filter((b) => b.status === 'CONFIRMED').length}
          </p>
          <p className="text-[11px] text-slate-400">Currently Valid</p>
        </div>

        <div className="p-5 rounded-2xl bg-cardBg border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Expenditure</p>
            <DollarSign className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-white">${totalSpent.toFixed(2)}</p>
          <p className="text-[11px] text-slate-400">Across All Sessions</p>
        </div>
      </div>

      {/* Account Details Form */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-6">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <User className="w-4 h-4 text-brandAccent" />
          <span>Account Profile Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-slate-500 font-medium">Full Name</p>
            <p className="font-bold text-slate-200 text-sm">{user?.full_name}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-slate-500 font-medium">Email Address</p>
            <p className="font-bold text-slate-200 text-sm">{user?.email}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-slate-500 font-medium">Phone Number</p>
            <p className="font-bold text-slate-200 text-sm">{user?.phone || '+1 (555) 019-2834'}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-slate-500 font-medium">Account Role</p>
            <p className="font-bold text-teal-300 text-sm capitalize">{user?.role || 'user'}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onNavigate('/bookings')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-bold text-slate-200 hover:text-white transition-all flex items-center gap-2"
          >
            <Car className="w-4 h-4 text-brandAccent" />
            <span>Manage My Reservations</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 hover:bg-rose-900 text-rose-200 text-xs font-bold transition-all flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

      </div>

    </div>
  );
}
