'use client';

import React, { useState } from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { Header } from '@/components/common/Header';
import { CanteenSelectorCard } from '@/components/student/CanteenSelectorCard';
import { MenuBrowser } from '@/components/student/MenuBrowser';
import { CartDrawer } from '@/components/student/CartDrawer';
import { OrderStatusTracker } from '@/components/student/OrderStatusTracker';
import { Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function StudentHomePage() {
  const {
    currentUser,
    canteens,
    selectedCanteenId,
    setSelectedCanteenId,
    activeStudentOrder,
    orders,
    cart,
    cartTotal,
  } = useMealPulse();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(null);

  const selectedCanteen = canteens.find(c => c.id === selectedCanteenId) || canteens[0];
  const activeOrderToTrack = trackedOrderId ? orders.find(o => o.id === trackedOrderId) : activeStudentOrder;

  return (
    <AuthGuard allowedRoles={['STUDENT']}>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16">
        
        {/* PRODUCTION HEADER */}
        <Header
          onOpenCart={() => setIsCartOpen(true)}
          onSelectActiveOrder={() => activeStudentOrder && setTrackedOrderId(activeStudentOrder.id)}
        />

        {/* MAIN STUDENT CONTENT */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          {trackedOrderId && activeOrderToTrack ? (
            <OrderStatusTracker
              order={activeOrderToTrack}
              onBackToHome={() => setTrackedOrderId(null)}
            />
          ) : (
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* GREETING HERO BANNER */}
              <div className="liquid-glass rounded-4xl p-6 sm:p-8 border border-slate-200/90 shadow-xl relative overflow-hidden bg-gradient-to-r from-emerald-900/5 via-emerald-50/40 to-white">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-800 text-xs font-bold border border-emerald-200">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Knowledge Park Campus Dining</span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                      Good evening, {currentUser?.fullName.split(' ')[0]} 👋
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                      Skip peak-hour dinner lines. Pre-select your 15-minute pickup window with real-time capacity management.
                    </p>
                  </div>

                  {activeStudentOrder && (
                    <div
                      onClick={() => setTrackedOrderId(activeStudentOrder.id)}
                      className="bg-white p-4 rounded-3xl border border-emerald-300 shadow-md cursor-pointer hover:shadow-lg transition-all shrink-0 w-full md:w-auto"
                    >
                      <div className="flex items-center justify-between space-x-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Your Active Order</span>
                          <div className="text-sm font-bold text-slate-900 font-mono">{activeStudentOrder.tokenCode}</div>
                          <p className="text-[11px] text-slate-500">{activeStudentOrder.canteenName}</p>
                        </div>
                        <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* CANTEEN OUTLETS ROW */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Campus Food Outlets</h3>
                    <p className="text-xs text-slate-500">Select an outlet to view live availability and book pickup slots.</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    4 Outlets Active
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {canteens.map(c => (
                    <CanteenSelectorCard
                      key={c.id}
                      canteen={c}
                      isSelected={selectedCanteen.id === c.id}
                      onSelect={setSelectedCanteenId}
                    />
                  ))}
                </div>
              </div>

              {/* MENU BROWSER & SLOTS */}
              <div className="space-y-4 pt-4 border-t border-slate-200/60">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{selectedCanteen.name} Menu</h3>
                  <p className="text-xs text-slate-500">Live operational menu with real-time portion stock.</p>
                </div>

                <MenuBrowser canteen={selectedCanteen} />
              </div>

            </div>
          )}
        </main>

        {/* FLOATING CART BAR FOR QUICK ACCESS */}
        {cart.length > 0 && !isCartOpen && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md animate-in fade-in slide-in-from-bottom-3 duration-200">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full py-3.5 px-5 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white rounded-3xl shadow-2xl shadow-emerald-950/40 flex items-center justify-between font-bold text-sm border border-slate-700/80 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-emerald-500 text-white">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-300">
                    <span className="font-bold text-emerald-400">{cart.reduce((acc, i) => acc + i.quantity, 0)} item(s)</span> in cart
                  </div>
                  <div className="text-sm font-extrabold text-white font-mono">
                    {formatCurrency(cartTotal)}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-2xl text-xs font-bold transition-colors">
                <span>View Cart</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        )}

        {/* CART DRAWER */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onOrderSuccess={(orderId) => setTrackedOrderId(orderId)}
        />
      </div>
    </AuthGuard>
  );
}
