import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import ParkingSlotGrid from '../components/ParkingSlotGrid';
import BookingModal from '../components/BookingModal';
import ReceiptModal from '../components/ReceiptModal';
import { Grid, Search, Filter, RefreshCw, Zap, ShieldCheck, Accessibility, Layers } from 'lucide-react';

export default function ParkingPage() {
  const { showToast } = useToast();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  const fetchSlots = async () => {
    try {
      const data = await api.getSlots();
      setSlots(data);
    } catch (err) {
      showToast('Failed to load parking slots', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchSlots();
  };

  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot);
    setIsBookingModalOpen(true);
  };

  const handleBookingSuccess = (booking) => {
    fetchSlots();
    setActiveReceipt(booking);
    setIsReceiptModalOpen(true);
  };

  const searchedSlots = slots.filter((s) => 
    s.slot_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.slot_type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group stats by Zone
  const zoneStats = ['Zone A', 'Zone B', 'Zone C', 'Zone D'].map((z) => {
    const zSlots = slots.filter((s) => s.zone === z);
    const avail = zSlots.filter((s) => s.status === 'AVAILABLE').length;
    return {
      zone: z,
      total: zSlots.length,
      available: avail,
      occupied: zSlots.length - avail
    };
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading Parking Lot Bay Layout...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <Layers className="w-4 h-4" />
            <span>Interactive Parking Bay Map</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">Parking Slot Management</h1>
          <p className="text-xs text-slate-400">Select any green available bay to reserve instantly.</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search slot (e.g. A01, EV)..."
              className="px-3.5 py-2 pl-9 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brandPrimary w-56"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-colors"
            title="Refresh Slots"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-brandAccent' : ''}`} />
          </button>
        </div>
      </div>

      {/* Zone Overview Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {zoneStats.map((zs, idx) => (
          <div key={zs.zone} className="p-4 rounded-2xl bg-cardBg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{zs.zone}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/15 text-brandAccent border border-teal-500/30">
                {zs.available} Free
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div
                className="bg-brandPrimary h-full rounded-full transition-all duration-500"
                style={{ width: `${zs.total > 0 ? (zs.occupied / zs.total) * 100 : 0}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>{zs.occupied} Occupied</span>
              <span>{zs.total} Total</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Interactive Slot Grid */}
      <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-6">
        <ParkingSlotGrid
          slots={searchedSlots}
          onSelectSlot={handleSelectSlot}
          selectedSlotId={selectedSlot?.id}
        />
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
