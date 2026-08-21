import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { 
  ShieldCheck, 
  Plus, 
  RotateCcw, 
  Users, 
  Grid, 
  History, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  Edit2
} from 'lucide-react';

export default function AdminPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('slots'); // 'slots', 'users', 'bookings', 'logs'
  
  const [slots, setSlots] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [logs, setLogs] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [resetting, setResetting] = useState(false);

  // New Slot Form State
  const [newSlotNumber, setNewSlotNumber] = useState('');
  const [newZone, setNewZone] = useState('Zone A');
  const [newFloor, setNewFloor] = useState('Ground Floor');
  const [newType, setNewType] = useState('Standard');
  const [newRate, setNewRate] = useState(5.0);
  const [creatingSlot, setCreatingSlot] = useState(false);

  const fetchAdminData = async () => {
    try {
      const [slotsData, usersData, bookingsData, logsData] = await Promise.all([
        api.getSlots(),
        api.getAdminUsers().catch(() => []),
        api.getBookings(),
        api.getSystemLogs().catch(() => [])
      ]);

      setSlots(slotsData);
      setUsers(usersData);
      setBookings(bookingsData);
      setLogs(logsData);
    } catch (err) {
      showToast('Error loading administrator data', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAdminData();
  };

  const handleResetSlots = async () => {
    if (!window.confirm('Reset all parking bays to standard demonstration baseline?')) return;
    setResetting(true);
    try {
      await api.resetSlots();
      showToast('Slots reset to standard demonstration baseline', 'success');
      fetchAdminData();
    } catch (err) {
      showToast(err.message || 'Failed to reset slots', 'error');
    } finally {
      setResetting(false);
    }
  };

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    if (!newSlotNumber.trim()) return;

    setCreatingSlot(true);
    try {
      await api.createSlot({
        slot_number: newSlotNumber.trim().toUpperCase(),
        zone: newZone,
        floor: newFloor,
        slot_type: newType,
        hourly_rate: parseFloat(newRate),
        status: 'AVAILABLE'
      });
      showToast(`Slot ${newSlotNumber.toUpperCase()} created successfully!`, 'success');
      setNewSlotNumber('');
      fetchAdminData();
    } catch (err) {
      showToast(err.message || 'Failed to create slot', 'error');
    } finally {
      setCreatingSlot(false);
    }
  };

  const handleToggleSlotStatus = async (slotId, currentStatus) => {
    const nextStatus = currentStatus === 'AVAILABLE' ? 'OCCUPIED' : (currentStatus === 'OCCUPIED' ? 'MAINTENANCE' : 'AVAILABLE');
    try {
      await api.updateSlot(slotId, { status: nextStatus });
      showToast(`Slot updated to ${nextStatus}`, 'success');
      fetchAdminData();
    } catch (err) {
      showToast(err.message || 'Failed to update slot', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading Administrator Console...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Master Administration Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">System Management</h1>
          <p className="text-xs text-slate-400">Configure bays, manage user accounts, inspect logs, and reset demo states.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleResetSlots}
            disabled={resetting}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/40 border border-amber-500/40 hover:bg-amber-900/40 text-xs font-bold text-amber-300 transition-all"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
            <span>{resetting ? 'Resetting...' : 'Reset Demo Slots'}</span>
          </button>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-brandAccent' : ''}`} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'slots', label: `Manage Slots (${slots.length})`, icon: Grid },
          { id: 'users', label: `Users (${users.length})`, icon: Users },
          { id: 'bookings', label: `All Bookings (${bookings.length})`, icon: History },
          { id: 'logs', label: `System Logs (${logs.length})`, icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-card'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Slots Management */}
      {activeTab === 'slots' && (
        <div className="space-y-6">
          
          {/* Add Slot Form */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-400" />
              <span>Add New Parking Slot</span>
            </h3>

            <form onSubmit={handleCreateSlot} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              <div>
                <input
                  type="text"
                  required
                  value={newSlotNumber}
                  onChange={(e) => setNewSlotNumber(e.target.value)}
                  placeholder="Slot (e.g. E01)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white uppercase focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <select
                  value={newZone}
                  onChange={(e) => setNewZone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Zone A">Zone A</option>
                  <option value="Zone B">Zone B</option>
                  <option value="Zone C">Zone C</option>
                  <option value="Zone D">Zone D</option>
                  <option value="Zone E">Zone E</option>
                </select>
              </div>

              <div>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Standard">Standard</option>
                  <option value="EV Charging">EV Charging</option>
                  <option value="VIP">VIP</option>
                  <option value="Handicapped">Handicapped</option>
                </select>
              </div>

              <div>
                <input
                  type="number"
                  step="0.5"
                  required
                  value={newRate}
                  onChange={(e) => setNewRate(e.target.value)}
                  placeholder="Rate ($/hr)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={creatingSlot}
                  className="w-full py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow disabled:opacity-50"
                >
                  {creatingSlot ? 'Creating...' : '+ Add Bay'}
                </button>
              </div>
            </form>
          </div>

          {/* Slots Table */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
            <div className="overflow-x-auto max-h-[500px]">
              <table className="w-full text-left text-xs">
                <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800 sticky top-0 bg-cardBg">
                  <tr>
                    <th className="pb-3 px-3">Slot Number</th>
                    <th className="pb-3 px-3">Zone & Floor</th>
                    <th className="pb-3 px-3">Type</th>
                    <th className="pb-3 px-3">Hourly Rate</th>
                    <th className="pb-3 px-3">Current Status</th>
                    <th className="pb-3 px-3 text-right">Quick Toggle Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {slots.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-3 font-black text-white text-sm">{s.slot_number}</td>
                      <td className="py-3 px-3 text-slate-300">{s.zone} ({s.floor})</td>
                      <td className="py-3 px-3 text-slate-300">{s.slot_type}</td>
                      <td className="py-3 px-3 font-bold text-teal-400">${s.hourly_rate}/hr</td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          s.status === 'AVAILABLE'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : s.status === 'OCCUPIED'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => handleToggleSlotStatus(s.id, s.status)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-amber-400 text-[10px] font-semibold text-slate-200 transition-colors"
                        >
                          Change Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Users Management */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="pb-3 px-3">User ID</th>
                  <th className="pb-3 px-3">Full Name</th>
                  <th className="pb-3 px-3">Email Address</th>
                  <th className="pb-3 px-3">Phone</th>
                  <th className="pb-3 px-3">Role</th>
                  <th className="pb-3 px-3">Member Since</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-3 font-mono text-slate-500">USR-{u.id}</td>
                    <td className="py-3 px-3 font-bold text-white">{u.full_name}</td>
                    <td className="py-3 px-3 text-slate-300">{u.email}</td>
                    <td className="py-3 px-3 text-slate-400">{u.phone || 'N/A'}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.role === 'admin'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase'
                          : 'bg-teal-500/20 text-brandAccent border border-teal-500/30 capitalize'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{u.created_at ? new Date(u.created_at).toLocaleDateString() : 'Active'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: All Bookings */}
      {activeTab === 'bookings' && (
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="pb-3 px-3">Booking ID</th>
                  <th className="pb-3 px-3">Slot</th>
                  <th className="pb-3 px-3">Vehicle Plate</th>
                  <th className="pb-3 px-3">Date & Time</th>
                  <th className="pb-3 px-3">Duration</th>
                  <th className="pb-3 px-3">Fee</th>
                  <th className="pb-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-brandAccent">{b.booking_code}</td>
                    <td className="py-3 px-3 font-black text-white">{b.slot?.slot_number || `Slot #${b.slot_id}`}</td>
                    <td className="py-3 px-3 font-mono uppercase text-slate-300">{b.vehicle_number}</td>
                    <td className="py-3 px-3 text-slate-300">{b.booking_date} @ {b.start_time}</td>
                    <td className="py-3 px-3 text-slate-300">{b.duration_hours} hrs</td>
                    <td className="py-3 px-3 font-bold text-white">${b.total_amount?.toFixed(2)}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        b.status === 'CONFIRMED'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : b.status === 'COMPLETED'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: System Logs */}
      {activeTab === 'logs' && (
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-3">
          <div className="space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {log.action}
                  </span>
                  <span className="text-slate-200">{log.details}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-500 text-[11px]">
                  <span>{log.user_email || 'System'}</span>
                  <span>{log.created_at ? new Date(log.created_at).toLocaleTimeString() : ''}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
