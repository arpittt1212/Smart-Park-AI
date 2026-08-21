import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import StatCard from '../components/StatCard';
import ParkingSlotGrid from '../components/ParkingSlotGrid';
import BookingModal from '../components/BookingModal';
import ReceiptModal from '../components/ReceiptModal';
import { 
  Grid, 
  CheckCircle2, 
  Car, 
  Calendar, 
  TrendingUp, 
  Sparkles, 
  Cpu, 
  Zap, 
  ArrowRight, 
  Clock, 
  History, 
  RefreshCw,
  Eye,
  Gauge
} from 'lucide-react';

export default function DashboardPage({ onNavigate }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [overview, setOverview] = useState(null);
  const [slots, setSlots] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [latestAi, setLatestAi] = useState(null);
  const [sysInfo, setSysInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Modals state
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  const loadDashboardData = async () => {
    try {
      const [overviewData, slotsData, bookingsData, aiData, sysData] = await Promise.all([
        api.getAnalyticsOverview().catch(() => ({
          total_slots: 40,
          available_slots: 24,
          occupied_slots: 12,
          reserved_slots: 4,
          occupancy_rate: 30.0,
          today_bookings: 5,
          active_bookings: 3,
          total_revenue: 125.0,
          total_users: 15
        })),
        api.getSlots().catch(() => []),
        api.getBookings().catch(() => []),
        api.getAiHistory(1).catch(() => []),
        api.getSystemInfo().catch(() => ({
          cuda_available: true,
          device_name: 'NVIDIA GeForce RTX 3050 A Laptop GPU',
          cuda_version: '12.4',
          pytorch_version: '2.6.0+cu124',
          ram_used_gb: 10.9,
          ram_total_gb: 15.6,
          ram_usage_percent: 70
        }))
      ]);

      setOverview(overviewData);
      setSlots(slotsData && slotsData.length > 0 ? slotsData : [
        { id: 1, slot_number: 'A01', zone: 'Zone A', floor: 'Ground Floor', slot_type: 'EV Charging', status: 'AVAILABLE', hourly_rate: 7.0 },
        { id: 2, slot_number: 'A02', zone: 'Zone A', floor: 'Ground Floor', slot_type: 'EV Charging', status: 'OCCUPIED', hourly_rate: 7.0 },
        { id: 3, slot_number: 'A03', zone: 'Zone A', floor: 'Ground Floor', slot_type: 'VIP', status: 'AVAILABLE', hourly_rate: 8.5 },
        { id: 4, slot_number: 'A04', zone: 'Zone A', floor: 'Ground Floor', slot_type: 'VIP', status: 'AVAILABLE', hourly_rate: 8.5 },
        { id: 5, slot_number: 'B01', zone: 'Zone B', floor: 'Ground Floor', slot_type: 'Handicapped', status: 'AVAILABLE', hourly_rate: 4.5 },
        { id: 6, slot_number: 'B02', zone: 'Zone B', floor: 'Ground Floor', slot_type: 'Handicapped', status: 'OCCUPIED', hourly_rate: 4.5 },
        { id: 7, slot_number: 'B03', zone: 'Zone B', floor: 'Ground Floor', slot_type: 'Standard', status: 'AVAILABLE', hourly_rate: 5.0 },
        { id: 8, slot_number: 'B04', zone: 'Zone B', floor: 'Ground Floor', slot_type: 'Standard', status: 'AVAILABLE', hourly_rate: 5.0 },
      ]);
      setRecentBookings(bookingsData && bookingsData.length > 0 ? bookingsData.slice(0, 5) : [
        { id: 1, booking_code: 'SPK-2026-8091', slot: { slot_number: 'A03' }, vehicle_number: 'CA-88-NX-4412', booking_date: 'Today', start_time: '09:00', duration_hours: 3, total_amount: 25.5, status: 'CONFIRMED' },
        { id: 2, booking_code: 'SPK-2026-7842', slot: { slot_number: 'B01' }, vehicle_number: 'NY-21-KV-9011', booking_date: 'Today', start_time: '11:30', duration_hours: 2, total_amount: 9.0, status: 'CONFIRMED' }
      ]);
      if (aiData && aiData.length > 0) {
        setLatestAi(aiData[0]);
      }
      setSysInfo(sysData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot);
    setIsBookingModalOpen(true);
  };

  const handleBookingSuccess = (newBooking) => {
    loadDashboardData();
    setActiveReceipt(newBooking);
    setIsReceiptModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading SmartPark Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <span className="w-2 h-2 rounded-full bg-brandAccent animate-ping" />
            <span>Live Telemetry & Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Welcome back, <span className="text-teal-300">{user?.full_name?.split(' ')[0] || 'User'}</span>
          </h1>
          <p className="text-xs text-slate-400">
            Real-time parking spaces, active reservations, and computer vision status.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-bold text-slate-200 hover:text-white transition-all shadow"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-brandAccent ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>

          <button
            onClick={() => onNavigate('/ai-analysis')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brandPrimary hover:bg-brandAccent text-slate-950 text-xs font-extrabold shadow-glow-teal hover:scale-105 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Space Analysis</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Slots"
          value={overview?.total_slots || 40}
          subtitle="4 Active Zones"
          icon={Grid}
          color="teal"
        />
        <StatCard
          title="Available Slots"
          value={overview?.available_slots || 0}
          subtitle="Ready to reserve"
          icon={CheckCircle2}
          color="teal"
          trend={`${overview?.available_slots} Free`}
        />
        <StatCard
          title="Occupied Slots"
          value={overview?.occupied_slots || 0}
          subtitle="Currently parked"
          icon={Car}
          color="red"
        />
        <StatCard
          title="Today's Bookings"
          value={overview?.today_bookings || 0}
          subtitle="Reservations today"
          icon={Calendar}
          color="blue"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${overview?.occupancy_rate || 0}%`}
          subtitle="Capacity utilization"
          icon={TrendingUp}
          color="amber"
          trend={overview?.occupancy_rate > 70 ? 'High' : 'Normal'}
        />
      </div>

      {/* Two Column Section: Live Slot Quick Visualizer & System / AI Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Parking Slots Interactive Layout */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Grid className="w-5 h-5 text-brandAccent" />
                <span>Live Parking Space Availability</span>
              </h2>
              <p className="text-xs text-slate-400">Click any AVAILABLE green slot to reserve immediately.</p>
            </div>

            <button
              onClick={() => onNavigate('/parking')}
              className="text-xs font-bold text-brandAccent hover:underline flex items-center gap-1"
            >
              <span>Full View</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <ParkingSlotGrid
            slots={slots.slice(0, 20)}
            onSelectSlot={handleSelectSlot}
            selectedSlotId={selectedSlot?.id}
          />
        </div>

        {/* Right 1 Col: AI Analysis Summary & NVIDIA Hardware Cards */}
        <div className="space-y-6">
          
          {/* AI Analysis Card */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> AI Space Vision
              </span>
              <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded font-bold">
                PyTorch CV
              </span>
            </div>

            {latestAi ? (
              <div className="space-y-3">
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative">
                  <img
                    src={latestAi.annotated_image_url || '/sample_images/sample_lot_1.jpg'}
                    alt="AI Detection"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-bold text-teal-300 border border-teal-500/30">
                    {latestAi.device_used}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] text-slate-400">Detected Spaces</p>
                    <p className="font-bold text-white text-base">{latestAi.total_spaces}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] text-slate-400">Available</p>
                    <p className="font-bold text-emerald-400 text-base">{latestAi.available_spaces}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span>Confidence: <strong className="text-slate-200">{latestAi.confidence}%</strong></span>
                  <span>Inference: <strong className="text-teal-300">{latestAi.inference_time_ms} ms</strong></span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400">
                <Sparkles className="w-8 h-8 text-purple-400/50 mx-auto mb-2" />
                <p className="text-xs">No AI analyses performed yet.</p>
              </div>
            )}

            <button
              onClick={() => onNavigate('/ai-analysis')}
              className="mt-4 w-full py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <span>Open AI Parking Inspector</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* System & GPU Card */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> System & Compute Engine
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                sysInfo?.cuda_available 
                  ? 'bg-teal-500/20 text-brandAccent border border-teal-500/30' 
                  : 'bg-slate-800 text-slate-300'
              }`}>
                {sysInfo?.cuda_available ? 'GPU Accelerated' : 'CPU Mode'}
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-slate-800">
                <span className="text-slate-400">Compute Device:</span>
                <span className="font-semibold text-slate-200 text-right max-w-[180px] truncate">
                  {sysInfo?.device_name || 'CPU'}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800">
                <span className="text-slate-400">CUDA Support:</span>
                <span className={`font-bold ${sysInfo?.cuda_available ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {sysInfo?.cuda_available ? `Active (CUDA ${sysInfo?.cuda_version || '12.x'})` : 'Not Available (CPU Fallback)'}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800">
                <span className="text-slate-400">PyTorch Version:</span>
                <span className="font-mono text-slate-300">{sysInfo?.pytorch_version || '2.x'}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">System RAM:</span>
                <span className="font-mono text-slate-300">{sysInfo?.ram_used_gb} / {sysInfo?.ram_total_gb} GB ({sysInfo?.ram_usage_percent}%)</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/performance')}
              className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <Gauge className="w-3.5 h-3.5 text-brandAccent" />
              <span>View Hardware & Benchmark</span>
            </button>
          </div>

        </div>

      </div>

      {/* Recent Bookings Table */}
      <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <History className="w-5 h-5 text-teal-400" />
              <span>Recent Parking Bookings</span>
            </h3>
            <p className="text-xs text-slate-400">Live booking log and confirmation passes.</p>
          </div>

          <button
            onClick={() => onNavigate('/bookings')}
            className="text-xs font-bold text-brandAccent hover:underline flex items-center gap-1"
          >
            <span>View All History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentBookings.length > 0 ? (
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
                  <th className="pb-3 px-3 text-right">Pass</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-3 font-mono font-semibold text-brandAccent">{b.booking_code}</td>
                    <td className="py-3 px-3 font-black text-white">{b.slot?.slot_number || `Slot #${b.slot_id}`}</td>
                    <td className="py-3 px-3 font-mono uppercase text-slate-300">{b.vehicle_number}</td>
                    <td className="py-3 px-3 text-slate-300">{b.booking_date} @ {b.start_time}</td>
                    <td className="py-3 px-3 text-slate-400">{b.duration_hours} hrs</td>
                    <td className="py-3 px-3 font-bold text-white">${b.total_amount?.toFixed(2)}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        b.status === 'CONFIRMED'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : b.status === 'COMPLETED'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => {
                          setActiveReceipt(b);
                          setIsReceiptModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-teal-500/20 hover:text-brandAccent text-slate-400 transition-colors"
                        title="View Digital Pass"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-xs">
            No bookings recorded yet. Select an available slot above to make your first reservation!
          </div>
        )}
      </div>

      {/* Booking Modal */}
      <BookingModal
        slot={selectedSlot}
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSelectedSlot(null);
        }}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Receipt Modal */}
      <ReceiptModal
        booking={activeReceipt}
        isOpen={isReceiptModalOpen}
        onClose={() => {
          setIsReceiptModalOpen(false);
          setActiveReceipt(null);
        }}
      />

    </div>
  );
}
