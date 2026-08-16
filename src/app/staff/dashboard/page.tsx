'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { Header } from '@/components/common/Header';
import { StaffKDS } from '@/components/staff/StaffKDS';

export default function StaffDashboardPage() {
  return (
    <AuthGuard allowedRoles={['STAFF']}>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <StaffKDS />
        </main>
      </div>
    </AuthGuard>
  );
}
