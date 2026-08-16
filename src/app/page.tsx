'use client';

import { useEffect } from 'react';
import { useMealPulse } from '@/lib/store/mealpulse-store';
import { useRouter } from 'next/navigation';
import { Activity } from 'lucide-react';

export default function RootPage() {
  const { currentUser } = useMealPulse();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    } else {
      switch (currentUser.role) {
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
    }
  }, [currentUser, router]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg animate-pulse">
          <Activity className="w-6 h-6" />
        </div>
        <p className="text-xs font-semibold text-slate-500">Routing to authorized campus dashboard...</p>
      </div>
    </div>
  );
}
