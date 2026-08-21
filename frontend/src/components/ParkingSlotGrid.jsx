import React, { useState } from 'react';
import { Zap, ShieldCheck, Accessibility, Car, CheckCircle2, Lock, Clock, AlertCircle } from 'lucide-react';

export default function ParkingSlotGrid({ slots = [], onSelectSlot, selectedSlotId }) {
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  const zones = ['ALL', 'Zone A', 'Zone B', 'Zone C', 'Zone D'];
  const statuses = ['ALL', 'AVAILABLE', 'OCCUPIED', 'RESERVED'];

  const filteredSlots = slots.filter((slot) => {
    const zoneMatch = selectedZone === 'ALL' || slot.zone === selectedZone;
    const statusMatch = selectedStatus === 'ALL' || slot.status === selectedStatus;
    return zoneMatch && statusMatch;
  });

  const availableCount = slots.filter((s) => s.status === 'AVAILABLE').length;
  const occupiedCount = slots.filter((s) => s.status === 'OCCUPIED').length;
  const reservedCount = slots.filter((s) => s.status === 'RESERVED').length;

  const getTypeIcon = (type) => {
    switch (type) {
      case 'EV Charging':
        return <Zap className="w-3.5 h-3.5 text-emerald-400" />;
      case 'VIP':
        return <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />;
      case 'Handicapped':
        return <Accessibility className="w-3.5 h-3.5 text-blue-400" />;
      default:
        return <Car className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Filter and Legend Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-cardBg border border-slate-800">
        {/* Zone Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-400 mr-2">Zones:</span>
          {zones.map((zone) => (
            <button
              key={zone}
              onClick={() => setSelectedZone(zone)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedZone === zone
                  ? 'bg-brandPrimary text-slate-950 shadow-glow-teal'
                  : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              {zone}
            </button>
          ))}
        </div>

        {/* Legend / Status counts */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <div 
            onClick={() => setSelectedStatus(selectedStatus === 'AVAILABLE' ? 'ALL' : 'AVAILABLE')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
              selectedStatus === 'AVAILABLE' ? 'bg-emerald-950/80 border border-emerald-500 text-emerald-300' : 'text-emerald-400 bg-emerald-950/30'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Available ({availableCount})</span>
          </div>

          <div 
            onClick={() => setSelectedStatus(selectedStatus === 'OCCUPIED' ? 'ALL' : 'OCCUPIED')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
              selectedStatus === 'OCCUPIED' ? 'bg-rose-950/80 border border-rose-500 text-rose-300' : 'text-rose-400 bg-rose-950/30'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span>Occupied ({occupiedCount})</span>
          </div>

          <div 
            onClick={() => setSelectedStatus(selectedStatus === 'RESERVED' ? 'ALL' : 'RESERVED')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
              selectedStatus === 'RESERVED' ? 'bg-amber-950/80 border border-amber-500 text-amber-300' : 'text-amber-400 bg-amber-950/30'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Reserved ({reservedCount})</span>
          </div>
        </div>
      </div>

      {/* Grid of Slots */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {filteredSlots.map((slot) => {
          const isAvailable = slot.status === 'AVAILABLE';
          const isOccupied = slot.status === 'OCCUPIED';
          const isReserved = slot.status === 'RESERVED';
          const isSelected = selectedSlotId === slot.id;

          let statusStyle = 'border-slate-700 bg-slate-900/60 text-slate-400 cursor-not-allowed';
          let badgeColor = 'bg-slate-800 text-slate-400';

          if (isAvailable) {
            statusStyle = isSelected
              ? 'border-brandPrimary bg-teal-950/40 text-teal-200 ring-2 ring-brandPrimary shadow-glow-teal cursor-pointer'
              : 'border-emerald-500/30 hover:border-brandPrimary bg-slate-900/80 hover:bg-teal-950/20 text-slate-100 cursor-pointer hover:shadow-glow-teal';
            badgeColor = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
          } else if (isOccupied) {
            statusStyle = 'border-rose-500/30 bg-rose-950/20 text-rose-200/80 cursor-not-allowed opacity-80';
            badgeColor = 'bg-rose-500/20 text-rose-300 border border-rose-500/30';
          } else if (isReserved) {
            statusStyle = 'border-amber-500/30 bg-amber-950/20 text-amber-200/80 cursor-not-allowed opacity-85';
            badgeColor = 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
          }

          return (
            <div
              key={slot.id}
              onClick={() => isAvailable && onSelectSlot && onSelectSlot(slot)}
              className={`relative rounded-2xl border p-4 transition-all duration-200 flex flex-col justify-between min-h-[140px] group ${statusStyle}`}
            >
              {/* Top slot header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xl font-black tracking-tight text-white">{slot.slot_number}</span>
                  <p className="text-[11px] text-slate-400 font-medium">{slot.zone}</p>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
                    {slot.status}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-300 mt-1" title={slot.slot_type}>
                    {getTypeIcon(slot.slot_type)}
                    <span className="hidden sm:inline">{slot.slot_type}</span>
                  </div>
                </div>
              </div>

              {/* Bottom details & action */}
              <div className="mt-4 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-teal-400">${slot.hourly_rate}</span>
                  <span className="text-[10px] text-slate-400">/hr</span>
                </div>

                {isAvailable ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSlot(slot);
                    }}
                    className="text-xs font-bold px-3 py-1 rounded-lg bg-brandPrimary hover:bg-brandAccent text-slate-950 transition-all group-hover:scale-105"
                  >
                    Book
                  </button>
                ) : isOccupied ? (
                  <span className="text-[11px] font-semibold text-rose-400 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> In Use
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Hold
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredSlots.length === 0 && (
        <div className="text-center py-12 bg-cardBg rounded-2xl border border-slate-800">
          <AlertCircle className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-semibold">No parking slots matched your filter criteria.</p>
          <p className="text-xs text-slate-500 mt-1">Try selecting ALL zones or ALL statuses.</p>
        </div>
      )}
    </div>
  );
}
