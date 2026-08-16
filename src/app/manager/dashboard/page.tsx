'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { Header } from '@/components/common/Header';
import { ManagerDashboard } from '@/components/manager/ManagerDashboard';

export default function ManagerDashboardPage() {
  return (
    <AuthGuard allowedRoles={['CANTEEN_MANAGER']}>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ManagerDashboard />
        </main>
      </div>
    </AuthGuard>
  );
}
