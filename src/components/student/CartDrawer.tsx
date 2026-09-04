'use client';

import React, { useState, useEffect } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { PickupSlotPicker } from './PickupSlotPicker';
import { formatCurrency } from '@/lib/utils';
import { PaymentMethod, OrderType } from '@/types/mealpulse';
import { X, ShoppingBag, Banknote, QrCode, ArrowRight, AlertTriangle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (orderId: string) => void;
}

export function CartDrawer({ isOpen, onClose, onOrderSuccess }: CartDrawerProps) {
  const { cart, cartTotal, updateCartQuantity, pickupSlots, placeOrder } = useMealPulse();

  const [orderType, setOrderType] = useState<OrderType>('IMMEDIATE');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('ONLINE_UPI');
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-2');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Group items by canteen
  const canteenGrouped = cart.reduce((acc, ci) => {
    if (!ci?.canteen?.id) return acc;
    const cid = ci.canteen.id;
    if (!acc[cid]) acc[cid] = { canteen: ci.canteen, items: [] };
    acc[cid].items.push(ci);
    return acc;
  }, {} as Record<string, { canteen: any; items: typeof cart }>);

  const canteenIds = Object.keys(canteenGrouped);
  const primaryCanteenId = canteenIds[0] || 'canteen-main';
  const availableSlots = pickupSlots.filter(s => s.canteenId === primaryCanteenId);

  // Automatically select first available slot for current canteen
  useEffect(() => {
    if (availableSlots.length > 0) {
      const isCurrentSlotValid = availableSlots.some(s => s.id === selectedSlotId);
      if (!isCurrentSlotValid) {
        const defaultOpen = availableSlots.find(s => s.status !== 'CLOSED') || availableSlots[0];
        if (defaultOpen) {
          setSelectedSlotId(defaultOpen.id);
        }
      }
    }
  }, [primaryCanteenId, availableSlots, selectedSlotId]);

  // Handle ESC key and scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await placeOrder(primaryCanteenId, selectedSlotId, orderType, paymentMethod);
      if (result.success && result.orderId) {
        onOrderSuccess(result.orderId);
        onClose();
      } else {
        setErrorMessage(result.message || 'Failed to place order.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred during payment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      
      {/* BACKDROP - CLICK OUTSIDE TO CLOSE */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer transition-opacity duration-200"
      />

      {/* DRAWER PANEL */}
      <div className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
            
            {/* DRAWER HEADER */}
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 sticky top-0 z-20 backdrop-blur-md">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-2xl bg-emerald-100 text-emerald-800">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Your MealPulse Cart</h3>
                  <p className="text-xs text-slate-500">{cart.length} item line(s) selected</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* DRAWER BODY */}
            <div className="p-4 sm:p-6 space-y-6 flex-1">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="text-sm font-bold text-slate-700">Your cart is empty</h4>
                  <p className="text-xs text-slate-500 mt-1">Add meals from your favorite campus canteens to proceed.</p>
                </div>
              ) : (
                <>
                  {/* MULTI-CANTEEN WARNING NOTICE */}
                  {canteenIds.length > 1 && (
                    <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Multi-Canteen Order:</span> Your cart contains items from multiple food outlets. MealPulse will fulfill items from <span className="font-bold underline">{canteenGrouped[primaryCanteenId]?.canteen?.name}</span> first.
                      </div>
                    </div>
                  )}

                  {/* CART ITEMS PER CANTEEN */}
                  {canteenIds.map(cid => {
                    const group = canteenGrouped[cid];
                    return (
                      <div key={cid} className="space-y-3">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Outlet: {group.canteen.name}
                        </div>

                        <div className="space-y-2">
                          {group.items.map(ci => (
                            <div
                              key={ci.menuItem.id}
                              className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/80"
                            >
                              <div className="flex items-center space-x-3">
                                <img
                                  src={ci.menuItem.imageUrl}
                                  alt={ci.menuItem.name}
                                  className="w-12 h-12 rounded-xl object-cover"
                                />
                                <div>
                                  <h5 className="text-xs font-bold text-slate-900">{ci.menuItem.name}</h5>
                                  <p className="text-[11px] text-slate-500">{formatCurrency(ci.menuItem.price)} each</p>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-1.5 bg-white border border-slate-200 rounded-lg px-2 py-0.5">
                                  <button
                                    onClick={() => updateCartQuantity(ci.menuItem.id, -1)}
                                    className="text-xs text-slate-600 hover:text-slate-900 px-1"
                                  >
                                    -
                                  </button>
                                  <span className="font-mono text-xs font-bold px-1">{ci.quantity}</span>
                                  <button
                                    onClick={() => updateCartQuantity(ci.menuItem.id, 1)}
                                    className="text-xs text-slate-600 hover:text-slate-900 px-1"
                                  >
                                    +
                                  </button>
                                </div>
                                <span className="font-bold text-xs font-mono text-slate-900 min-w-[50px] text-right">
                                  {formatCurrency(ci.menuItem.price * ci.quantity)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  {/* ORDER TYPE TOGGLE */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-800">Order Timing</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOrderType('IMMEDIATE')}
                        className={cn(
                          "p-3 rounded-2xl border text-xs font-bold transition-all text-left flex items-center justify-between",
                          orderType === 'IMMEDIATE'
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/30"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span>ASAP / Immediate</span>
                        {orderType === 'IMMEDIATE' && <Check className="w-4 h-4 text-emerald-600" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setOrderType('SCHEDULED')}
                        className={cn(
                          "p-3 rounded-2xl border text-xs font-bold transition-all text-left flex items-center justify-between",
                          orderType === 'SCHEDULED'
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/30"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span>Pre-Schedule Meal</span>
                        {orderType === 'SCHEDULED' && <Check className="w-4 h-4 text-emerald-600" />}
                      </button>
                    </div>
                  </div>

                  {/* PICKUP SLOT PICKER */}
                  {availableSlots.length > 0 && (
                    <PickupSlotPicker
                      slots={availableSlots}
                      selectedSlotId={selectedSlotId}
                      onSelectSlot={setSelectedSlotId}
                    />
                  )}

                  {/* PAYMENT METHOD SELECTION */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <label className="text-xs font-bold text-slate-800">Payment Option</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      
                      {/* ONLINE UPI */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('ONLINE_UPI')}
                        className={cn(
                          "p-3 rounded-2xl border text-xs font-bold transition-all flex items-center space-x-2 text-left",
                          paymentMethod === 'ONLINE_UPI'
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/30"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <QrCode className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <div>UPI Instant Pay</div>
                          <div className="text-[10px] text-slate-400 font-normal">GPay / PhonePe / Paytm</div>
                        </div>
                      </button>

                      {/* CASH / COUNTER FALLBACK */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('COUNTER_CASH')}
                        className={cn(
                          "p-3 rounded-2xl border text-xs font-bold transition-all flex items-center space-x-2 text-left",
                          paymentMethod === 'COUNTER_CASH'
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/30"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <Banknote className="w-4 h-4 text-amber-600 shrink-0" />
                        <div>
                          <div>Pay at Counter</div>
                          <div className="text-[10px] text-slate-400 font-normal">Cash / QR at Pickup</div>
                        </div>
                      </button>

                    </div>
                  </div>

                  {/* ERROR MESSAGE IF ANY */}
                  {errorMessage && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                      {errorMessage}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* DRAWER FOOTER & CHECKOUT */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/90 sticky bottom-0 z-20 backdrop-blur-md space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="font-mono font-bold text-slate-900">{formatCurrency(cartTotal)}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                  <span>Platform Service Fee</span>
                  <span className="text-emerald-600 font-semibold">FREE (Campus Subsidized)</span>
                </div>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleCheckout}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Reserving Slot & Securing Payment...</span>
                  ) : (
                    <>
                      <span>Confirm Order ({formatCurrency(cartTotal)})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
        </div>
      </div>
  );
}
