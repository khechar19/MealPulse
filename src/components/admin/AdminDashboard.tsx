'use client';

import React from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { formatCurrency } from '@/lib/utils';
import { ShieldAlert, TrendingUp, Users, Clock, AlertTriangle, PieChart, BarChart3, CheckCircle2, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function AdminDashboard() {
  const { analytics, canteens } = useMealPulse();

  return (
    <div className="space-y-6">
      
      {/* COLLEGE ADMIN EXECUTIVE HEADER */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-wider uppercase border border-emerald-500/30">
              Campus Administration Hub
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Apex Institute of Technology — Food Operations
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time demand throttling, multi-canteen analytics, and peak congestion management.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700 text-xs text-slate-300">
          <Building2 className="w-4 h-4 text-emerald-400" />
          <span>4 Operational Outlets Monitored</span>
        </div>
      </div>

      {/* CRITICAL PRODUCT Differentiator: PEAK HOUR DEMAND MANAGEMENT BANNER */}
      <div className="liquid-glass rounded-3xl p-6 border-2 border-emerald-500/40 shadow-xl bg-gradient-to-r from-emerald-900/10 via-emerald-50/50 to-white relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-2xl bg-amber-100 text-amber-800">
                <Clock className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-slate-900">
                Peak Hour Congestion Detection Engine
              </h3>
            </div>

            <p className="text-sm font-semibold text-slate-800">
              “{analytics.peakHourStatusMessage}”
            </p>
            <p className="text-xs text-slate-500">
              MealPulse capacity scheduling has prevented 200+ students from queuing simultaneously by spreading pickups across 15-minute windows.
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm shrink-0 text-center min-w-[200px]">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Peak Window</span>
            <div className="text-base font-mono font-bold text-amber-600 mt-0.5">{analytics.peakHourWindow}</div>
            <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
              Slot Throttling Active
            </span>
          </div>
        </div>
      </div>

      {/* CAMPUS FINANCIAL & OPERATIONAL STAT CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Orders Today</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black font-mono text-slate-900">{analytics.totalOrdersToday}</div>
          <span className="text-[11px] text-emerald-600 font-semibold">+14.2% vs yesterday</span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Gross Revenue</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black font-mono text-slate-900">{formatCurrency(analytics.totalRevenueToday)}</div>
          <span className="text-[11px] text-slate-500">{analytics.upiPaymentPct}% Digital UPI / {analytics.cashPaymentPct}% Counter</span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Avg Kitchen Prep Time</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black font-mono text-slate-900">{analytics.averagePrepTimeMins} mins</div>
          <span className="text-[11px] text-emerald-600 font-semibold">Down from 24m manual avg</span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Fulfillment Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black font-mono text-slate-900">{analytics.fulfillmentRatePct}%</div>
          <span className="text-[11px] text-slate-500">Only {analytics.cancellationRatePct}% cancellation</span>
        </div>

      </div>

      {/* HOURLY DEMAND DISTRIBUTION CHART */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-emerald-600" />
              <span>Campus Hourly Demand Profile (240+ Peak Dinner Rush)</span>
            </h3>
            <p className="text-xs text-slate-500">Compares hourly student order volume against canteen max prep capacity.</p>
          </div>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.hourlyDemand} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                cursor={{ fill: 'rgba(241, 245, 249, 0.6)' }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {analytics.hourlyDemand.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.level === 'VERY_HIGH' ? '#f43f5e' : entry.level === 'HIGH' ? '#f59e0b' : '#10b981'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* MULTI-CANTEEN PERFORMANCE COMPARISON TABLE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900">Multi-Canteen Outlet Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3">Canteen Outlet</th>
                <th className="pb-3 text-right">Orders Today</th>
                <th className="pb-3 text-right">Revenue</th>
                <th className="pb-3 text-right">Avg Prep Time</th>
                <th className="pb-3 text-right">Student Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {analytics.canteenPerformance.map(cp => (
                <tr key={cp.canteenId} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-bold text-slate-900">{cp.canteenName}</td>
                  <td className="py-3.5 text-right font-mono font-semibold">{cp.orderCount}</td>
                  <td className="py-3.5 text-right font-mono font-bold text-slate-900">{formatCurrency(cp.revenue)}</td>
                  <td className="py-3.5 text-right font-mono">{cp.avgPrepMins} mins</td>
                  <td className="py-3.5 text-right font-bold text-emerald-600">★ {cp.satisfactionRating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
