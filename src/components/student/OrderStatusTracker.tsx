'use client';

import React from 'react';
import { Order } from '@/types/mealpulse';
import { getOrderStatusBadge, formatCurrency } from '@/lib/utils';
import { Clock, CheckCircle2, QrCode, MapPin, AlertCircle, Sparkles, PhoneCall } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderStatusTrackerProps {
  order: Order;
  onBackToHome?: () => void;
}

export function OrderStatusTracker({ order, onBackToHome }: OrderStatusTrackerProps) {
  const steps = [
    { status: 'CREATED', label: 'Order Received', desc: 'Sent to Canteen Kitchen' },
    { status: 'CONFIRMED', label: 'Slot Reserved', desc: `Window: ${order.pickupSlotDisplay}` },
    { status: 'PREPARING', label: 'Kitchen Cooking', desc: 'Preparing hot batch' },
    { status: 'READY', label: 'Ready at Counter', desc: 'Show QR code to collect' },
    { status: 'PICKED_UP', label: 'Picked Up', desc: 'Meal fulfilled' },
  ];

  const getStepIndex = (currentStatus: string) => {
    switch (currentStatus) {
      case 'CREATED': return 0;
      case 'CONFIRMED': return 1;
      case 'QUEUED': return 1;
      case 'PREPARING': return 2;
      case 'READY': return 3;
      case 'PICKED_UP': return 4;
      default: return 0;
    }
  };

  const currentIndex = getStepIndex(order.status);
  const badge = getOrderStatusBadge(order.status);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* HEADER BAR */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm"
        >
          ← Back to Campus Menu
        </button>
        <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", badge.bgClass)}>
          {badge.label}
        </span>
      </div>

      {/* LIVE TOKEN & QR HERO CARD */}
      <div className="liquid-glass rounded-4xl p-6 sm:p-8 border border-slate-200/90 shadow-xl text-center space-y-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pickup Token Number</span>
          <h2 className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-slate-900 mt-1 text-emerald-600">
            {order.tokenCode}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Order #{order.orderNumber} • {order.canteenName}
          </p>
        </div>

        {/* QR CODE DISPLAY BOX */}
        <div className="inline-block p-4 bg-white rounded-3xl border border-slate-200 shadow-md">
          <div className="w-44 h-44 bg-slate-900 rounded-2xl flex flex-col items-center justify-center p-3 text-white relative">
            {/* SIMULATED HIGH-RES QR PATTERN */}
            <QrCode className="w-32 h-32 text-emerald-400" />
            <span className="text-[10px] font-mono text-slate-400 mt-1">SCAN AT PICKUP COUNTER</span>
          </div>
        </div>

        {/* PICKUP WINDOW & COUNTER INFO */}
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-left">
          <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 font-medium">Pickup Time Window</span>
            <div className="font-bold font-mono text-xs text-slate-900 mt-0.5 flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1 text-emerald-600" />
              {order.pickupSlotDisplay}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80">
            <span className="text-[10px] text-slate-400 font-medium">Fulfillment Counter</span>
            <div className="font-bold text-xs text-slate-900 mt-0.5 flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-amber-600" />
              {order.counterName || 'Counter 1'}
            </div>
          </div>
        </div>
      </div>

      {/* ANIMATED PREPARATION TIMELINE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-6">
        <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Live Order Fulfillment Journey</span>
        </h3>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {steps.map((step, idx) => {
            const isDone = idx <= currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div key={step.status} className="relative flex items-start space-x-3">
                <div
                  className={cn(
                    "absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all",
                    isDone
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-400 border border-slate-300"
                  )}
                >
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                </div>

                <div className="flex-1">
                  <h4 className={cn("text-xs font-bold", isCurrent ? "text-emerald-700" : isDone ? "text-slate-900" : "text-slate-400")}>
                    {step.label}
                  </h4>
                  <p className="text-[11px] text-slate-500">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ORDERED ITEMS SUMMARY */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ordered Items</h4>
        <div className="divide-y divide-slate-100">
          {order.items.map(item => (
            <div key={item.id} className="py-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800">
                {item.quantity}x {item.itemName}
              </span>
              <span className="font-mono font-bold text-slate-900">{formatCurrency(item.subtotal)}</span>
            </div>
          ))}
        </div>
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-sm font-bold">
          <span>Total Paid</span>
          <span className="font-mono text-emerald-700">{formatCurrency(order.totalAmount)}</span>
        </div>
      </div>

    </div>
  );
}
