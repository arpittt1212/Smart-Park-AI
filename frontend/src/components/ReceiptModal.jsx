import React from 'react';
import { X, CheckCircle2, QrCode, Printer, ShieldCheck, Car, Calendar, Clock, MapPin } from 'lucide-react';

export default function ReceiptModal({ booking, isOpen, onClose }) {
  if (!isOpen || !booking) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl bg-cardBg border border-slate-700 shadow-2xl p-6 sm:p-8 overflow-hidden text-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Success Banner */}
        <div className="text-center pt-2">
          <div className="w-14 h-14 rounded-2xl bg-teal-500/20 border border-teal-500/40 text-brandAccent flex items-center justify-center mx-auto mb-3 shadow-glow-teal">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400">Digital Parking Pass</span>
          <h3 className="text-xl font-black text-white mt-0.5">Booking Confirmed</h3>
          <p className="text-xs font-mono text-slate-400 mt-1">{booking.booking_code}</p>
        </div>

        {/* Pass Card Container */}
        <div className="mt-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Assigned Slot</p>
              <p className="text-2xl font-black text-brandAccent">{booking.slot?.slot_number || 'Slot'}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-slate-400">Zone & Floor</p>
              <p className="text-sm font-bold text-white">{booking.slot?.zone || 'Ground'} ({booking.slot?.floor || 'L1'})</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-[10px] text-slate-400">Vehicle Plate</p>
              <p className="font-mono font-bold text-slate-200 uppercase">{booking.vehicle_number}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Vehicle Type</p>
              <p className="font-semibold text-slate-200">{booking.vehicle_type}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Date & Time</p>
              <p className="font-semibold text-slate-200">{booking.booking_date} @ {booking.start_time}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Duration</p>
              <p className="font-semibold text-teal-300">{booking.duration_hours} Hours</p>
            </div>
          </div>

          {/* QR Code Demo */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Scan for Gate Access</p>
              <p className="text-xs font-bold text-emerald-400">Active • Verified</p>
            </div>
            <div className="p-2 rounded-xl bg-white text-slate-950">
              <QrCode className="w-10 h-10" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-400">Total Fee:</span>
            <span className="text-lg font-black text-white">${booking.total_amount?.toFixed(2) || '10.00'}</span>
          </div>

        </div>

        {/* Action buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={handlePrint}
            className="py-2.5 px-4 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-900 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4" />
            Print Pass
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl bg-brandPrimary hover:bg-brandAccent text-slate-950 text-xs font-bold shadow-glow-teal transition-all"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
