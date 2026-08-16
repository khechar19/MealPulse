'use client';

import React from 'react';
import { Canteen } from '@/types/mealpulse';
import { MapPin, Users, Clock, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CanteenSelectorCardProps {
  canteen: Canteen;
  isSelected: boolean;
  onSelect: (canteenId: string) => void;
}

export function CanteenSelectorCard({ canteen, isSelected, onSelect }: CanteenSelectorCardProps) {
  const getCrowdBadge = (level?: string) => {
    switch (level) {
      case 'LOW':
        return { label: 'Quiet / Fast', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
      case 'MEDIUM':
        return { label: 'Moderate Flow', bg: 'bg-blue-100 text-blue-800 border-blue-200' };
      case 'HIGH':
        return { label: 'Busy (Peak Hour)', bg: 'bg-amber-100 text-amber-800 border-amber-200' };
      case 'VERY_HIGH':
        return { label: 'Heavy Rush', bg: 'bg-rose-100 text-rose-800 border-rose-200' };
      default:
        return { label: 'Normal', bg: 'bg-slate-100 text-slate-800 border-slate-200' };
    }
  };

  const crowd = getCrowdBadge(canteen.currentCrowdLevel);

  return (
    <div
      onClick={() => onSelect(canteen.id)}
      className={cn(
        "group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 border",
        isSelected
          ? "liquid-glass shadow-lg ring-2 ring-emerald-500 border-emerald-400 scale-[1.01]"
          : "bg-white hover:bg-slate-50 border-slate-200/80 shadow-sm hover:shadow-md"
      )}
    >
      <div className="relative h-36 w-full overflow-hidden bg-slate-100">
        <img
          src={canteen.imageUrl}
          alt={canteen.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
        
        {/* CROWD LEVEL BADGE */}
        <div className="absolute top-3 right-3">
          <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-sm", crowd.bg)}>
            <Users className="w-3 h-3 mr-1" />
            {crowd.label}
          </span>
        </div>

        {/* DISTANCE BADGE */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-2 text-white">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-medium border border-white/20">
            <MapPin className="w-3 h-3 mr-1 text-emerald-400" />
            {canteen.distanceMeter}m away
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-medium border border-white/20">
            <Clock className="w-3 h-3 mr-1 text-amber-400" />
            {canteen.openingTime} - {canteen.closingTime}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
              {canteen.name}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{canteen.description}</p>
          </div>

          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0",
            isSelected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-700"
          )}>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="text-[11px]">15-min Slot Booking Active</span>
          <span className="font-semibold text-emerald-600">Capacity Managed</span>
        </div>
      </div>
    </div>
  );
}
