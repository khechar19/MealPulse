'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { Header } from '@/components/common/Header';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default function AdminDashboardPage() {
  return (
    <AuthGuard allowedRoles={['COLLEGE_ADMIN']}>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <AdminDashboard />
        </main>
      </div>
    </AuthGuard>
  );
}
