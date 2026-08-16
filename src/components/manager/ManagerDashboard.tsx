'use client';

import React, { useState } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { formatCurrency, getOrderStatusBadge } from '@/lib/utils';
import { OrderStatus } from '@/types/mealpulse';
import { Store, Clock, AlertTriangle, CheckCircle2, ChevronRight, Sliders, Layers, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ManagerDashboard() {
  const { canteens, selectedCanteenId, orders, updateOrderStatus, menuItems, toggleMenuItemAvailability, inventory, updateInventoryStock, pickupSlots } = useMealPulse();

  const [activeTab, setActiveTab] = useState<'KANBAN' | 'MENU' | 'INVENTORY' | 'SLOTS'>('KANBAN');

  const canteen = canteens.find(c => c.id === selectedCanteenId) || canteens[0];
  const canteenOrders = orders.filter(o => o.canteenId === canteen.id);
  const canteenMenu = menuItems.filter(m => m.canteenId === canteen.id);
  const canteenInventory = inventory.filter(i => i.canteenId === canteen.id);
  const canteenSlots = pickupSlots.filter(s => s.canteenId === canteen.id);

  // Operational stats
  const queuedOrders = canteenOrders.filter(o => ['CREATED', 'CONFIRMED', 'QUEUED'].includes(o.status));
  const preparingOrders = canteenOrders.filter(o => o.status === 'PREPARING');
  const readyOrders = canteenOrders.filter(o => o.status === 'READY');
  const pickedUpOrders = canteenOrders.filter(o => o.status === 'PICKED_UP');

  return (
    <div className="space-y-6">
      
      {/* CANTEEN MANAGER OPERATIONAL HEADER */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/30">
              Operations Console
            </span>
            <span className="text-xs text-slate-400">DINNER PERIOD (7:00 – 8:00 PM)</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">{canteen.name}</h2>
          <p className="text-xs text-slate-400">Real-time Kitchen Queue & Capacity Control Center</p>
        </div>

        {/* HIGH DENSITY STATS PILLS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full md:w-auto">
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Queued</span>
            <div className="text-lg font-mono font-bold text-indigo-400">{queuedOrders.length}</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Preparing</span>
            <div className="text-lg font-mono font-bold text-amber-400">{preparingOrders.length}</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Ready</span>
            <div className="text-lg font-mono font-bold text-emerald-400">{readyOrders.length}</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-2.5 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Fulfilled</span>
            <div className="text-lg font-mono font-bold text-slate-300">{pickedUpOrders.length}</div>
          </div>
        </div>
      </div>

      {/* CONSOLE NAVIGATION TABS */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'KANBAN', label: 'Live Order Queue', icon: Layers, count: canteenOrders.length },
          { id: 'MENU', label: 'Menu & Stock Toggle', icon: Package, count: canteenMenu.length },
          { id: 'INVENTORY', label: 'Ingredient Stock', icon: AlertTriangle, count: canteenInventory.filter(i => i.status !== 'OPTIMAL').length },
          { id: 'SLOTS', label: 'Pickup Capacity Config', icon: Clock, count: canteenSlots.length },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap",
                isActive
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span className={cn("px-1.5 py-0.5 rounded-full text-[10px] font-mono", isActive ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-700")}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: KANBAN ORDER QUEUE */}
      {activeTab === 'KANBAN' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* QUEUED / INCOMING */}
          <div className="bg-slate-100/70 rounded-3xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center">
                <span className="w-2 h-2 rounded-full bg-indigo-500 mr-2" />
                Incoming Queued ({queuedOrders.length})
              </h4>
            </div>

            <div className="space-y-3">
              {queuedOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-slate-900">{order.tokenCode}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      Slot: {order.pickupSlotDisplay}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    {order.items.map(item => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.quantity}x {item.itemName}</span>
                        <span className="font-mono font-semibold">{formatCurrency(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">{order.studentName}</span>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm"
                    >
                      Start Prep →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PREPARING IN KITCHEN */}
          <div className="bg-amber-50/50 rounded-3xl p-4 border border-amber-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center">
                <span className="w-2 h-2 rounded-full bg-amber-500 mr-2 animate-ping" />
                Cooking Now ({preparingOrders.length})
              </h4>
            </div>

            <div className="space-y-3">
              {preparingOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-200 space-y-3 ring-2 ring-amber-400/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-amber-700">{order.tokenCode}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                      Cooking
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1 font-medium">
                    {order.items.map(item => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.quantity}x {item.itemName}</span>
                        <span className="font-mono">{formatCurrency(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">{order.studentName}</span>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'READY')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm"
                    >
                      Mark Ready ✓
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* READY FOR PICKUP */}
          <div className="bg-emerald-50/50 rounded-3xl p-4 border border-emerald-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                Ready at Counter ({readyOrders.length})
              </h4>
            </div>

            <div className="space-y-3">
              {readyOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-emerald-800">{order.tokenCode}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      Awaiting QR
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    {order.items.map(item => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.quantity}x {item.itemName}</span>
                        <span className="font-mono">{formatCurrency(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">{order.studentName}</span>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'PICKED_UP')}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
                    >
                      Handover Complete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MENU AVAILABILITY MANAGER */}
      {activeTab === 'MENU' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Live Item Stock & Availability Toggle</h3>
          <div className="divide-y divide-slate-100">
            {canteenMenu.map(item => (
              <div key={item.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{item.name}</h5>
                    <p className="text-[11px] text-slate-500">{formatCurrency(item.price)} • {item.fulfillmentType}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-xs font-mono font-semibold text-slate-700">{item.currentStockQty} portions</span>
                  <button
                    onClick={() => toggleMenuItemAvailability(item.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-bold transition-all",
                      item.isAvailable
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : "bg-rose-100 text-rose-800 border border-rose-200"
                    )}
                  >
                    {item.isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INVENTORY INGREDIENT ALERTS */}
      {activeTab === 'INVENTORY' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Ingredient Stock Levels & Thresholds</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {canteenInventory.map(item => (
              <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-900">{item.name}</h5>
                  <p className="text-[11px] text-slate-500">Min Threshold: {item.minThreshold}{item.unit}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-black text-slate-900">{item.currentQuantity}{item.unit}</span>
                  <div className="mt-1">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                      item.status === 'CRITICAL' ? "bg-rose-100 text-rose-800" : item.status === 'LOW' ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                    )}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
