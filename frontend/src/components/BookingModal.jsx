import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { X, Car, Calendar, Clock, DollarSign, Shield, CheckCircle, AlertCircle } from 'lucide-react';

export default function BookingModal({ slot, isOpen, onClose, onBookingSuccess }) {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const todayStr = new Date().toISOString().split('T')[0];
  const currentHour = new Date().getHours();
  const defaultStartTime = `${String(currentHour).padStart(2, '0')}:00`;

  const [vehicleNumber, setVehicleNumber] = useState('CA-99-SP-4020');
  const [vehicleType, setVehicleType] = useState('Car');
  const [bookingDate, setBookingDate] = useState(todayStr);
  const [startTime, setStartTime] = useState(defaultStartTime);
  const [durationHours, setDurationHours] = useState(2);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !slot) return null;

  const totalAmount = (slot.hourly_rate * durationHours).toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!vehicleNumber.trim()) {
      setError('Please enter a valid vehicle registration number');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        slot_id: slot.id,
        vehicle_number: vehicleNumber.trim().toUpperCase(),
        vehicle_type: vehicleType,
        booking_date: bookingDate,
        start_time: startTime,
        duration_hours: parseInt(durationHours, 10),
        notes: notes.trim() || undefined
      };

      const booking = await api.createBooking(payload);
      showToast(`Slot ${slot.slot_number} reserved successfully! Booking Code: ${booking.booking_code}`, 'success');
      if (onBookingSuccess) {
        onBookingSuccess(booking);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to complete booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-cardBg border border-slate-700 shadow-2xl p-6 sm:p-8 overflow-hidden">
        
        {/* Glow effect */}
        <div className="absolute -right-12 -top-12 w-40 h-40 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brandAccent">Instant Reservation</span>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              Book Slot <span className="text-brandAccent">#{slot.slot_number}</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-950/50 border border-red-500/50 text-red-200 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Slot Info Summary */}
        <div className="mt-4 grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <div>
            <p className="text-[10px] text-slate-400 font-medium">Zone & Floor</p>
            <p className="text-xs font-bold text-slate-200">{slot.zone} ({slot.floor})</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-medium">Slot Category</p>
            <p className="text-xs font-bold text-teal-300">{slot.slot_type}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-medium">Rate</p>
            <p className="text-xs font-bold text-white">${slot.hourly_rate}/hr</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Vehicle Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Vehicle License Plate *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                placeholder="e.g. CA-88-NX-4412"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brandPrimary focus:ring-1 focus:ring-brandPrimary font-mono uppercase tracking-wider text-sm"
              />
              <Car className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>

          {/* Vehicle Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Vehicle Type
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['Car', 'SUV', 'Motorcycle', 'Other'].map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setVehicleType(type)}
                  className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-all text-center ${
                    vehicleType === type
                      ? 'bg-brandPrimary text-slate-950 border-brandPrimary shadow-glow-teal'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Date
              </label>
              <input
                type="date"
                required
                value={bookingDate}
                min={todayStr}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-brandPrimary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Start Time
              </label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-brandPrimary"
              />
            </div>
          </div>

          {/* Duration Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Duration: <span className="text-brandAccent font-bold">{durationHours} Hours</span>
              </label>
              <span className="text-xs text-slate-400">${slot.hourly_rate} × {durationHours}h</span>
            </div>
            <input
              type="range"
              min="1"
              max="12"
              step="1"
              value={durationHours}
              onChange={(e) => setDurationHours(e.target.value)}
              className="w-full accent-teal-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>1 hr</span>
              <span>6 hrs</span>
              <span>12 hrs</span>
            </div>
          </div>

          {/* Price Calculation & Confirmation */}
          <div className="p-3.5 rounded-2xl bg-teal-950/30 border border-teal-500/30 flex items-center justify-between">
            <div>
              <p className="text-xs text-teal-300/80 font-medium">Estimated Total Fee</p>
              <p className="text-xl font-black text-brandAccent">${totalAmount}</p>
            </div>
            <span className="text-[10px] text-slate-400 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
              Pay at Exit / Free Demo
            </span>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-brandPrimary hover:bg-brandAccent text-slate-950 font-bold text-sm shadow-glow-teal hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Processing Reservation...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Confirm Parking Reservation</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
