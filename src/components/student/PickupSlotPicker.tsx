'use client';

import React from 'react';
import { PickupSlot } from '@/types/mealpulse';
import { Clock, ShieldAlert, CheckCircle2, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PickupSlotPickerProps {
  slots: PickupSlot[];
  selectedSlotId?: string;
  onSelectSlot: (slotId: string) => void;
}

export function PickupSlotPicker({ slots, selectedSlotId, onSelectSlot }: PickupSlotPickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>Capacity-Aware Pickup Slot</span>
          </h4>
          <p className="text-xs text-slate-500">Pick a 15-min pickup window to guarantee zero waiting line.</p>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
          Peak Rush Throttled
        </span>
      </div>

      {/* SLOT SELECTION GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {slots.map(slot => {
          const isSelected = selectedSlotId === slot.id;
          const isClosed = slot.status === 'CLOSED' || slot.currentReserved >= slot.maxCapacity;
          const isAlmostFull = slot.status === 'ALMOST_FULL' || slot.currentReserved >= slot.maxCapacity * 0.85;
          const fillPct = Math.min(100, Math.round((slot.currentReserved / slot.maxCapacity) * 100));

          return (
            <button
              key={slot.id}
              disabled={isClosed}
              onClick={() => onSelectSlot(slot.id)}
              className={cn(
                "relative p-3 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between overflow-hidden",
                isClosed
                  ? "bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed"
                  : isSelected
                  ? "bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/30 shadow-md"
                  : "bg-white hover:bg-slate-50 border-slate-200 shadow-sm"
              )}
            >
              {/* TOP SLOT BAR */}
              <div className="flex items-center justify-between w-full mb-1">
                <span className={cn(
                  "font-mono font-bold text-xs tracking-tight",
                  isClosed ? "text-slate-400 line-through" : isSelected ? "text-emerald-900" : "text-slate-800"
                )}>
                  {slot.startTime} – {slot.endTime}
                </span>

                {isClosed ? (
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                ) : isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                ) : isAlmostFull ? (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">
                    Almost Full
                  </span>
                ) : null}
              </div>

              {/* CAPACITY PROGRESS METER */}
              <div className="w-full mt-2">
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                  <span>Capacity</span>
                  <span className="font-mono font-medium">
                    {slot.currentReserved}/{slot.maxCapacity}
                  </span>
                </div>

                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full transition-all duration-500 rounded-full",
                      isClosed
                        ? "bg-slate-400"
                        : fillPct >= 85
                        ? "bg-rose-500"
                        : fillPct >= 60
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                    )}
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* PEAK WINDOW ALERT NOTE */}
      <div className="flex items-start space-x-2 bg-amber-50/70 border border-amber-200/80 rounded-2xl p-2.5 text-[11px] text-amber-900">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Peak Hour Dinner Period (7:00 – 8:00 PM):</span> Slots fill rapidly. Picking a slot reserves your kitchen prep queue position in advance.
        </div>
      </div>
    </div>
  );
}
