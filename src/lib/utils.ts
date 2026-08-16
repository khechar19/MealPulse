import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTimeSlot(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`;
}

export function getFulfillmentBadge(type: string): { label: string; bgClass: string; textClass: string } {
  switch (type) {
    case 'READY_TO_SERVE':
      return { label: 'Instant Pickup', bgClass: 'bg-emerald-50 text-emerald-700 border-emerald-200', textClass: 'text-emerald-700' };
    case 'QUICK':
      return { label: 'Quick 5m Prep', bgClass: 'bg-blue-50 text-blue-700 border-blue-200', textClass: 'text-blue-700' };
    case 'MEDIUM':
      return { label: '10-15m Cook', bgClass: 'bg-amber-50 text-amber-700 border-amber-200', textClass: 'text-amber-700' };
    case 'BATCH':
      return { label: 'Batch Prep', bgClass: 'bg-purple-50 text-purple-700 border-purple-200', textClass: 'text-purple-700' };
    default:
      return { label: 'Standard Prep', bgClass: 'bg-slate-50 text-slate-700 border-slate-200', textClass: 'text-slate-700' };
  }
}

export function getOrderStatusBadge(status: string): { label: string; bgClass: string; borderClass: string } {
  switch (status) {
    case 'CREATED':
      return { label: 'Received', bgClass: 'bg-sky-100 text-sky-800', borderClass: 'border-sky-300' };
    case 'CONFIRMED':
      return { label: 'Confirmed', bgClass: 'bg-blue-100 text-blue-800', borderClass: 'border-blue-300' };
    case 'QUEUED':
      return { label: 'In Kitchen Queue', bgClass: 'bg-indigo-100 text-indigo-800', borderClass: 'border-indigo-300' };
    case 'PREPARING':
      return { label: 'Preparing Now', bgClass: 'bg-amber-100 text-amber-800 animate-pulse-subtle', borderClass: 'border-amber-300' };
    case 'READY':
      return { label: 'Ready for Pickup', bgClass: 'bg-emerald-100 text-emerald-800 font-semibold', borderClass: 'border-emerald-300' };
    case 'PICKED_UP':
      return { label: 'Picked Up', bgClass: 'bg-slate-100 text-slate-700', borderClass: 'border-slate-300' };
    case 'CANCELLED':
      return { label: 'Cancelled', bgClass: 'bg-rose-100 text-rose-800', borderClass: 'border-rose-300' };
    default:
      return { label: status, bgClass: 'bg-slate-100 text-slate-700', borderClass: 'border-slate-300' };
  }
}

export function generateTokenCode(): string {
  const letters = 'MP';
  const numbers = Math.floor(100 + Math.random() * 900);
  return `${letters}-${numbers}`;
}
