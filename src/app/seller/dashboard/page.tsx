'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import SellerHeader from '@/components/SellerHeader';
import DashboardStats from '@/components/DashboardStats';
import RecentOrders from '@/components/RecentOrders';
import SalesChart from '@/components/SalesChart';
import TopProducts from '@/components/TopProducts';

export default function SellerDashboard() {
  const { user, isSeller, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isSeller) {
      router.push('/login?invite=true');
    }
  }, [isLoading, isSeller, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isSeller) {
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <SellerHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-600 mt-2">
            Welcome back, {user?.name}! Here&apos;s what&apos;s happening with your business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Cards */}
          <div className="lg:col-span-1">
            <DashboardStats />
          </div>

          {/* Charts and Tables */}
          <div className="lg:col-span-2 space-y-8">
            <SalesChart />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentOrders />
              <TopProducts />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
