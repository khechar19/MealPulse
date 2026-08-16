'use client';

import React from 'react';
import { DEMO_USERS } from '@/lib/store/mealpulse-store';
import { Activity, GraduationCap, Store, Utensils, ShieldAlert, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMealPulse } from '@/lib/store/mealpulse-store';

export default function DemoSandboxPage() {
  const { login } = useMealPulse();
  const router = useRouter();

  const handleLaunch = async (email: string) => {
    const res = await login(email, 'password123');
    if (res.success && res.role) {
      switch (res.role) {
        case 'STUDENT': router.push('/student/home'); break;
        case 'STAFF': router.push('/staff/dashboard'); break;
        case 'CANTEEN_MANAGER': router.push('/manager/dashboard'); break;
        case 'COLLEGE_ADMIN': router.push('/admin/dashboard'); break;
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-6 flex flex-col justify-center items-center">
      <div className="max-w-xl w-full space-y-6 text-center">
        
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-600 shadow-lg text-white mb-2">
          <Activity className="w-6 h-6" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight">MealPulse Demo Sandbox Portal</h1>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Isolated demonstration launchpad for faculty evaluators. Select a test role to authenticate and enter the real, un-emulated role application.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          
          <button
            onClick={() => handleLaunch('student@ait.edu')}
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between text-emerald-400">
              <GraduationCap className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Student Portal</h4>
              <p className="text-[11px] text-slate-400">Arjun Mehta • CS Dept</p>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('manager@ait.edu')}
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-500 transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between text-indigo-400">
              <Store className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Canteen Manager</h4>
              <p className="text-[11px] text-slate-400">Ramesh Kumar • Main Canteen</p>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('staff@ait.edu')}
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-amber-500 transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Utensils className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Kitchen Staff KDS</h4>
              <p className="text-[11px] text-slate-400">Priya Sharma • Counter 1</p>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('admin@ait.edu')}
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-rose-500 transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">College Administration</h4>
              <p className="text-[11px] text-slate-400">Dr. V. K. Sharma • Director</p>
            </div>
          </button>

        </div>

        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={() => router.push('/login')}
            className="text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            ← Return to Standard MealPulse Login Screen
          </button>
        </div>

      </div>
    </div>
  );
}
