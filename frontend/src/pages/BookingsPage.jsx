import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import ReceiptModal from '../components/ReceiptModal';
import { 
  History, 
  Search, 
  Filter, 
  Eye, 
  XCircle, 
  CheckCircle2, 
  Clock, 
  Car, 
  Calendar, 
  DollarSign, 
  AlertCircle,
  RefreshCw
} from 'lucide-react';

export default function BookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [cancellingId, setCancellingId] = useState(null);

  // Digital Pass Receipt Modal
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const fetchBookings = async () => {
    try {
      const data = await api.getBookings();
      setBookings(data);
    } catch (err) {
      showToast('Error loading booking history', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  const handleCancelBooking = async (bookingId, slotNumber) => {
    if (!window.confirm(`Are you sure you want to cancel the reservation for Slot ${slotNumber}?`)) {
      return;
    }

    setCancellingId(bookingId);
    try {
      await api.cancelBooking(bookingId);
      showToast(`Reservation for Slot ${slotNumber} cancelled successfully`, 'success');
      fetchBookings();
    } catch (err) {
      showToast(err.message || 'Failed to cancel reservation', 'error');
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const statusMatch = statusFilter === 'ALL' || b.status === statusFilter;
    const query = searchQuery.toLowerCase();
    const searchMatch = 
      b.booking_code.toLowerCase().includes(query) ||
      b.vehicle_number.toLowerCase().includes(query) ||
      (b.slot?.slot_number && b.slot.slot_number.toLowerCase().includes(query));
    return statusMatch && searchMatch;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading Parking History & Bookings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <History className="w-4 h-4" />
            <span>Reservation History</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">My Parking Bookings</h1>
          <p className="text-xs text-slate-400">View active parking passes, cancel reservations, or check past history.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search code or plate..."
              className="px-3.5 py-2 pl-9 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brandPrimary w-56"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-brandAccent' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {['ALL', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              statusFilter === tab
                ? 'bg-brandPrimary text-slate-950 shadow-glow-teal'
                : 'bg-cardBg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings Table Card */}
      <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
        {filteredBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="pb-3 px-3">Booking ID</th>
                  <th className="pb-3 px-3">Slot</th>
                  <th className="pb-3 px-3">Vehicle Details</th>
                  <th className="pb-3 px-3">Date & Time</th>
                  <th className="pb-3 px-3">Duration</th>
                  <th className="pb-3 px-3">Fee</th>
                  <th className="pb-3 px-3">Status</th>
                  <th className="pb-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-4 px-3 font-mono font-bold text-brandAccent">{b.booking_code}</td>
                    <td className="py-4 px-3">
                      <span className="font-black text-white text-sm">{b.slot?.slot_number || `Slot #${b.slot_id}`}</span>
                      <p className="text-[10px] text-slate-400">{b.slot?.zone || 'Ground'} • {b.slot?.slot_type || 'Standard'}</p>
                    </td>
                    <td className="py-4 px-3">
                      <p className="font-mono uppercase font-bold text-slate-200">{b.vehicle_number}</p>
                      <p className="text-[10px] text-slate-400">{b.vehicle_type}</p>
                    </td>
                    <td className="py-4 px-3 text-slate-300">
                      <p className="font-semibold">{b.booking_date}</p>
                      <p className="text-[10px] text-slate-400">{b.start_time}</p>
                    </td>
                    <td className="py-4 px-3 text-slate-300">{b.duration_hours} Hours</td>
                    <td className="py-4 px-3 font-extrabold text-white text-sm">${b.total_amount?.toFixed(2)}</td>
                    <td className="py-4 px-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        b.status === 'CONFIRMED'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : b.status === 'COMPLETED'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setActiveReceipt(b);
                            setIsReceiptOpen(true);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-teal-500/40 text-slate-300 hover:text-brandAccent text-xs font-semibold flex items-center gap-1.5 transition-colors"
                          title="View Digital Pass Receipt"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Pass</span>
                        </button>

                        {b.status === 'CONFIRMED' && (
                          <button
                            disabled={cancellingId === b.id}
                            onClick={() => handleCancelBooking(b.id, b.slot?.slot_number || b.slot_id)}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-950/60 border border-rose-500/40 hover:bg-rose-900/60 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                            title="Cancel Reservation"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>{cancellingId === b.id ? 'Cancelling...' : 'Cancel'}</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">
            <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-300">No bookings match your current criteria.</p>
            <p className="text-xs text-slate-500 mt-1">Book an available slot from the Parking Slots page to see it here.</p>
          </div>
        )}
      </div>

      {/* Digital Pass Modal */}
      <ReceiptModal
        booking={activeReceipt}
        isOpen={isReceiptOpen}
        onClose={() => {
          setIsReceiptOpen(false);
          setActiveReceipt(null);
        }}
      />

    </div>
  );
}
