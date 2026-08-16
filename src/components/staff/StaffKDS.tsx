'use client';

import React, { useState } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { QrCode, CheckCircle2, Search, Utensils, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StaffKDS() {
  const { canteens, selectedCanteenId, orders, updateOrderStatus, verifyOrderPickup } = useMealPulse();

  const [verifyInput, setVerifyInput] = useState<string>('');
  const [verifyFeedback, setVerifyFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const canteen = canteens.find(c => c.id === selectedCanteenId) || canteens[0];
  const activeOrders = orders.filter(o => o.canteenId === canteen.id && ['CONFIRMED', 'QUEUED', 'PREPARING', 'READY'].includes(o.status));

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyInput.trim()) return;
    const res = verifyOrderPickup(verifyInput);
    setVerifyFeedback({ success: res.success, message: res.message });
    if (res.success) setVerifyInput('');
  };

  return (
    <div className="space-y-6">
      
      {/* KITCHEN DISPLAY SYSTEM TOP BAR */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/30">
              Kitchen Display & Verification (KDS)
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-1">{canteen.name} - Counter 1</h2>
        </div>

        {/* QUICK VERIFY TOKEN / QR SCANNER FORM */}
        <form onSubmit={handleVerify} className="flex items-center space-x-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Enter Token (e.g. MP-412)..."
              value={verifyInput}
              onChange={e => setVerifyInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md shrink-0 flex items-center space-x-1"
          >
            <QrCode className="w-4 h-4" />
            <span>Verify</span>
          </button>
        </form>
      </div>

      {/* VERIFICATION FEEDBACK BANNER */}
      {verifyFeedback && (
        <div className={cn(
          "p-4 rounded-2xl border text-xs font-bold flex items-center justify-between animate-in fade-in duration-200",
          verifyFeedback.success ? "bg-emerald-50 border-emerald-300 text-emerald-900" : "bg-rose-50 border-rose-300 text-rose-900"
        )}>
          <div className="flex items-center space-x-2">
            {verifyFeedback.success ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
            <span>{verifyFeedback.message}</span>
          </div>
          <button onClick={() => setVerifyFeedback(null)} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>
      )}

      {/* KITCHEN ORDER TILES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeOrders.map(order => {
          const isReady = order.status === 'READY';
          const isPreparing = order.status === 'PREPARING';

          return (
            <div
              key={order.id}
              className={cn(
                "rounded-3xl p-5 border shadow-md space-y-4 transition-all",
                isReady
                  ? "bg-emerald-50/90 border-emerald-300 ring-2 ring-emerald-400/30"
                  : isPreparing
                  ? "bg-amber-50/90 border-amber-300"
                  : "bg-white border-slate-200"
              )}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pickup Window</span>
                  <div className="font-mono font-bold text-xs text-slate-900">{order.pickupSlotDisplay}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Token</span>
                  <div className="font-mono font-black text-xl text-slate-900">{order.tokenCode}</div>
                </div>
              </div>

              {/* ITEMS LIST */}
              <div className="space-y-2">
                {order.items.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-sm font-bold text-slate-900">
                    <span>{item.quantity}x {item.itemName}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-100 font-normal">{item.fulfillmentType}</span>
                  </div>
                ))}
              </div>

              {/* ACTION BUTTONS FOR STAFF */}
              <div className="pt-2 flex gap-2">
                {!isPreparing && !isReady && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                    className="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all"
                  >
                    Start Cooking
                  </button>
                )}

                {isPreparing && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'READY')}
                    className="flex-1 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-all"
                  >
                    Mark Ready for Pickup
                  </button>
                )}

                {isReady && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'PICKED_UP')}
                    className="flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-md"
                  >
                    Confirm Student Handover ✓
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
