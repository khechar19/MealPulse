'use client';

import React, { useState } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { ShoppingBag, Clock, MapPin, Activity, Bell, LogOut, User, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onOpenCart?: () => void;
  onSelectActiveOrder?: () => void;
}

export function Header({ onOpenCart, onSelectActiveOrder }: HeaderProps) {
  const { currentUser, logout, cart, activeStudentOrder } = useMealPulse();
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const totalCartQty = cart.reduce((acc, i) => acc + i.quantity, 0);

  const handleSignOut = () => {
    logout();
    router.push('/login');
  };

  const getSubHeaderInfo = () => {
    if (!currentUser) return { location: 'Apex Institute of Technology', subtitle: 'Smart Campus Dining, in Sync' };

    switch (currentUser.role) {
      case 'STUDENT':
        return { location: 'Apex Institute • Knowledge Park', subtitle: 'Smart Campus Dining, in Sync' };
      case 'CANTEEN_MANAGER':
        return { location: 'Main Central Canteen', subtitle: 'Canteen Operations Console' };
      case 'STAFF':
        return { location: 'Main Canteen • Counter 1', subtitle: 'Kitchen Display & Pickup Operations' };
      case 'COLLEGE_ADMIN':
        return { location: 'Apex Institute of Technology', subtitle: 'Campus Food Operations Administration' };
      default:
        return { location: 'Apex Institute of Technology', subtitle: 'Smart Campus Dining, in Sync' };
    }
  };

  const info = getSubHeaderInfo();

  return (
    <header className="sticky top-0 z-40 liquid-glass-header px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LOGO & BRAND */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => router.push('/')}>
          <div className="relative w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/30 text-white font-black text-xl tracking-tighter">
            <Activity className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">MealPulse</h1>
              <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Live Campus
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">{info.subtitle}</p>
          </div>
        </div>

        {/* LOCATION BADGE */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-100/80 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs text-slate-600">
          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
          <span className="font-semibold text-slate-800">{info.location}</span>
        </div>

        {/* ACTIONS & PROFILE AVATAR */}
        <div className="flex items-center space-x-3 relative">
          
          {/* LIVE ACTIVE ORDER PILL FOR STUDENT */}
          {currentUser?.role === 'STUDENT' && activeStudentOrder && (
            <button
              onClick={onSelectActiveOrder}
              className="flex items-center space-x-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-all animate-pulse-subtle"
            >
              <Clock className="w-3.5 h-3.5 text-emerald-600 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="font-mono">{activeStudentOrder.tokenCode}</span>
              <span className="hidden sm:inline">({activeStudentOrder.status})</span>
            </button>
          )}

          {/* NOTIFICATIONS */}
          <button className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
          </button>

          {/* CART BUTTON FOR STUDENT */}
          {currentUser?.role === 'STUDENT' && (
            <button
              onClick={() => {
                setIsProfileOpen(false);
                onOpenCart?.();
              }}
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-2xl text-xs font-semibold shadow-md transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span>Cart</span>
              {totalCartQty > 0 && (
                <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-full text-[11px] font-bold">
                  {totalCartQty}
                </span>
              )}
            </button>
          )}

          {/* PROFILE AVATAR & DROPDOWN MENU */}
          {currentUser && (
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt={currentUser.fullName}
                  className="w-8 h-8 rounded-full border-2 border-emerald-500 object-cover shadow-sm"
                />
              </button>

              {/* PROFILE DROPDOWN SHEET */}
              {isProfileOpen && (
                <>
                  {/* CLICK-OUTSIDE OVERLAY */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <div className="absolute right-0 top-12 w-64 bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-4 space-y-3 z-50 animate-in fade-in duration-150">
                    <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
                      <img
                        src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                        alt={currentUser.fullName}
                        className="w-10 h-10 rounded-full border border-emerald-400 object-cover"
                      />
                      <div className="overflow-hidden">
                        <h4 className="text-xs font-bold text-slate-900 truncate">{currentUser.fullName}</h4>
                        <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                        <span className="inline-block mt-1 text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                          {currentUser.role.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-slate-600">
                      {currentUser.studentIdNumber && (
                        <div className="flex justify-between py-1">
                          <span className="text-slate-400">Student ID</span>
                          <span className="font-mono font-semibold text-slate-800">{currentUser.studentIdNumber}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-1">
                        <span className="text-slate-400">Campus</span>
                        <span className="font-semibold text-slate-800">Apex Institute</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <button
                        onClick={handleSignOut}
                        className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all flex items-center justify-center space-x-2"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

        </div>

      </div>
    </header>
  );
}
