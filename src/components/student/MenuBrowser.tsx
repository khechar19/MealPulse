'use client';

import React, { useState } from 'react';
import { MenuItem, MenuCategory, Canteen } from '@/types/mealpulse';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { formatCurrency, getFulfillmentBadge } from '@/lib/utils';
import { Search, Plus, Minus, Leaf, Clock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MenuBrowserProps {
  canteen: Canteen;
}

export function MenuBrowser({ canteen }: MenuBrowserProps) {
  const { menuCategories, menuItems, cart, addToCart, updateCartQuantity } = useMealPulse();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [vegOnly, setVegOnly] = useState<boolean>(false);

  const canteenCategories = menuCategories.filter(c => c.canteenId === canteen.id);
  const canteenItems = menuItems.filter(m => m.canteenId === canteen.id);

  const filteredItems = canteenItems.filter(item => {
    if (selectedCategory !== 'ALL' && item.categoryId !== selectedCategory) return false;
    if (vegOnly && !item.isVegetarian) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* SEARCH & FILTERS HEADER */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* SEARCH INPUT */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={`Search in ${canteen.name}...`}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm"
            />
          </div>

          {/* VEG ONLY TOGGLE */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={cn(
              "flex items-center space-x-1.5 px-3.5 py-2.5 rounded-2xl border text-xs font-semibold transition-all shrink-0",
              vegOnly
                ? "bg-emerald-50 text-emerald-800 border-emerald-300 ring-2 ring-emerald-400/30"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            )}
          >
            <Leaf className={cn("w-4 h-4", vegOnly ? "text-emerald-600 fill-emerald-100" : "text-slate-400")} />
            <span>Pure Veg</span>
          </button>
        </div>

        {/* CATEGORY PILL TABS */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap",
              selectedCategory === 'ALL'
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            )}
          >
            All Items ({canteenItems.length})
          </button>

          {canteenCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap",
                selectedCategory === cat.id
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* MENU ITEMS GRID */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-slate-200/80 p-6">
          <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-700">No items match your filters</h4>
          <p className="text-xs text-slate-500 mt-1">Try resetting the search query or dietary toggles.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map(item => {
            const fulfillment = getFulfillmentBadge(item.fulfillmentType);
            const cartItem = cart.find(ci => ci.menuItem.id === item.id);
            const qtyInCart = cartItem ? cartItem.quantity : 0;

            return (
              <div
                key={item.id}
                className="liquid-glass-card rounded-3xl p-4 flex gap-4 border border-slate-200/80 relative overflow-hidden group"
              >
                {/* ITEM IMAGE */}
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* VEG/NON-VEG BADGE */}
                  <div className="absolute top-2 left-2 w-4 h-4 rounded bg-white/90 backdrop-blur-sm p-0.5 flex items-center justify-center border border-slate-300">
                    <div className={cn("w-2 h-2 rounded-full", item.isVegetarian ? "bg-emerald-600" : "bg-rose-600")} />
                  </div>
                </div>

                {/* ITEM DETAILS */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-sm font-black text-slate-900">{formatCurrency(item.price)}</span>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>

                    {/* FULFILLMENT BADGE & PREP TIME */}
                    <div className="flex items-center space-x-2 mt-2">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border", fulfillment.bgClass)}>
                        {fulfillment.label}
                      </span>
                      <span className="flex items-center text-[10px] text-slate-500 font-medium">
                        <Clock className="w-3 h-3 mr-0.5 text-slate-400" />
                        ~{item.prepTimeMins}m prep
                      </span>
                    </div>
                  </div>

                  {/* BOTTOM ACTION & STOCK */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                    <span className="text-[10px] text-slate-400">
                      Stock: <span className="font-mono font-semibold text-slate-700">{item.currentStockQty} left</span>
                    </span>

                    {/* QUANTITY CONTROL OR ADD BUTTON */}
                    {qtyInCart > 0 ? (
                      <div className="flex items-center space-x-2 bg-emerald-600 text-white rounded-xl px-2 py-1 shadow-sm">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="p-1 hover:bg-emerald-700 rounded-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono font-bold text-xs px-1">{qtyInCart}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="p-1 hover:bg-emerald-700 rounded-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item, canteen)}
                        className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
