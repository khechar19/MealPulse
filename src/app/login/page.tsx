'use client';

import React, { useState } from 'react';
import { useMealPulse, DEMO_USERS } from '@/lib/store/mealpulse-store';
import { Activity, Lock, Mail, ArrowRight, ShieldCheck, Sparkles, GraduationCap, Store, Utensils, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const { login } = useMealPulse();
  const router = useRouter();

  const [emailInput, setEmailInput] = useState('student@ait.edu');
  const [passwordInput, setPasswordInput] = useState('password123');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const res = await login(emailInput, passwordInput);
      if (res.success && res.role) {
        switch (res.role) {
          case 'STUDENT':
            router.push('/student/home');
            break;
          case 'STAFF':
            router.push('/staff/dashboard');
            break;
          case 'CANTEEN_MANAGER':
            router.push('/manager/dashboard');
            break;
          case 'COLLEGE_ADMIN':
            router.push('/admin/dashboard');
            break;
          default:
            router.push('/student/home');
        }
      } else {
        setErrorMessage(res.message || 'Authentication failed.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemoUser = (email: string) => {
    setEmailInput(email);
    setPasswordInput('password123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6 font-sans relative overflow-hidden">
      
      {/* BACKGROUND DECORATIVE BLURS */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-6 relative z-10">
        
        {/* LOGO & BRAND */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-emerald-600 shadow-xl shadow-emerald-600/30 text-white mb-2">
            <Activity className="w-8 h-8 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">MealPulse</h1>
          <p className="text-xs text-slate-500 font-medium">Smart campus dining, in sync.</p>
        </div>

        {/* SINGLE SIGN-IN CONTAINER CARD */}
        <div className="liquid-glass rounded-4xl p-6 sm:p-8 border border-slate-200/90 shadow-2xl space-y-6">
          
          <div className="space-y-1 text-center">
            <h2 className="text-lg font-bold text-slate-900">Campus Sign In</h2>
            <p className="text-xs text-slate-500">Sign in with your official college credentials</p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            
            {/* EMAIL / STUDENT ID INPUT */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">College Email / Student ID</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="student@ait.edu"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm"
                />
              </div>
            </div>

            {/* PASSWORD INPUT */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Password</label>
                <a href="#" className="text-[11px] font-semibold text-emerald-700 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm"
                />
              </div>
            </div>

            {/* ERROR DISPLAY */}
            {errorMessage && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to MealPulse</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

        </div>

        {/* FACULTY EVALUATION PRESET HELPER CARD (CONVENIENCE QUICK-FILL) */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-slate-200/80 shadow-md space-y-3">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Faculty Evaluator Quick-Fill Credentials</span>
          </div>

          <p className="text-[11px] text-slate-500">
            Select a test account below to populate credentials and test role-based navigation:
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => fillDemoUser('student@ait.edu')}
              className={cn(
                "p-2.5 rounded-2xl border text-left transition-all flex items-center space-x-2",
                emailInput === 'student@ait.edu'
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              )}
            >
              <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
              <div className="truncate">
                <div className="font-bold text-[11px]">Student</div>
                <div className="text-[9px] text-slate-400 truncate">Arjun Mehta</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => fillDemoUser('manager@ait.edu')}
              className={cn(
                "p-2.5 rounded-2xl border text-left transition-all flex items-center space-x-2",
                emailInput === 'manager@ait.edu'
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              )}
            >
              <Store className="w-4 h-4 text-indigo-600 shrink-0" />
              <div className="truncate">
                <div className="font-bold text-[11px]">Manager</div>
                <div className="text-[9px] text-slate-400 truncate">Ramesh Kumar</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => fillDemoUser('staff@ait.edu')}
              className={cn(
                "p-2.5 rounded-2xl border text-left transition-all flex items-center space-x-2",
                emailInput === 'staff@ait.edu'
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              )}
            >
              <Utensils className="w-4 h-4 text-amber-600 shrink-0" />
              <div className="truncate">
                <div className="font-bold text-[11px]">Staff KDS</div>
                <div className="text-[9px] text-slate-400 truncate">Priya Sharma</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => fillDemoUser('admin@ait.edu')}
              className={cn(
                "p-2.5 rounded-2xl border text-left transition-all flex items-center space-x-2",
                emailInput === 'admin@ait.edu'
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              )}
            >
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <div className="truncate">
                <div className="font-bold text-[11px]">College Admin</div>
                <div className="text-[9px] text-slate-400 truncate">Dr. V. K. Sharma</div>
              </div>
            </button>
          </div>
        </div>

        <div className="text-center text-[11px] text-slate-400">
          Apex Institute of Technology • Smart Campus Operations
        </div>

      </div>
    </div>
  );
}
