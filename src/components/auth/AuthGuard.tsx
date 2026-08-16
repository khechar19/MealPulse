'use client';

import React, { useEffect } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { UserRole } from '@/types/mealpulse';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { currentUser } = useMealPulse();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="animate-pulse flex items-center space-x-2 text-slate-500 font-medium text-sm">
          <Lock className="w-4 h-4" />
          <span>Verifying campus authentication session...</span>
        </div>
      </div>
    );
  }

  if (!allowedRoles.includes(currentUser.role)) {
    const getMyDashboardRoute = () => {
      switch (currentUser.role) {
        case 'STUDENT': return '/student/home';
        case 'STAFF': return '/staff/dashboard';
        case 'CANTEEN_MANAGER': return '/manager/dashboard';
        case 'COLLEGE_ADMIN': return '/admin/dashboard';
        default: return '/login';
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full liquid-glass rounded-4xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto shadow-sm">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900">Access Restricted</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your authenticated account (<span className="font-semibold text-slate-900">{currentUser.email}</span>) holds the role <span className="font-mono font-bold uppercase text-slate-800">{currentUser.role}</span>, which does not have permission to view this section.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => router.push(getMyDashboardRoute())}
              className="w-full py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>Return to My Authorized Dashboard</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
