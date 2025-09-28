'use client';

import React from 'react';
import { analytics } from '@/lib/mockData';
import { formatPrice, formatNumber } from '@/lib/utils';
import { 
  CurrencyDollarIcon, 
  ShoppingBagIcon, 
  CubeIcon, 
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';

export default function DashboardStats() {
  const stats = [
    {
      name: 'Total Sales',
      value: formatPrice(analytics.totalSales),
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: CurrencyDollarIcon,
      color: 'bg-primary-500',
    },
    {
      name: 'Total Orders',
      value: formatNumber(analytics.totalOrders),
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: ShoppingBagIcon,
      color: 'bg-secondary-500',
    },
    {
      name: 'Products',
      value: formatNumber(analytics.totalProducts),
      change: '+2',
      changeType: 'positive' as const,
      icon: CubeIcon,
      color: 'bg-success-500',
    },
    {
      name: 'Customers',
      value: formatNumber(analytics.totalCustomers),
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: UserGroupIcon,
      color: 'bg-warning-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Overview</h2>
        <div className="space-y-4">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg border border-neutral-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center space-x-1 text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-success-600' : 'text-error-600'
                  }`}>
                    {stat.changeType === 'positive' ? (
                      <ArrowTrendingUpIcon className="h-4 w-4" />
                    ) : (
                      <ArrowTrendingDownIcon className="h-4 w-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                  <p className="text-xs text-neutral-500">vs last month</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Performance */}
      <div className="bg-white rounded-lg border border-neutral-200 p-4">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">This Month</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-600">Sales</span>
            <span className="font-semibold text-neutral-900">
              {formatPrice(analytics.monthlySales)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-600">Orders</span>
            <span className="font-semibold text-neutral-900">
              {formatNumber(analytics.monthlyOrders)}
            </span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full" 
              style={{ width: '75%' }}
            ></div>
          </div>
          <p className="text-xs text-neutral-500">75% of monthly goal</p>
        </div>
      </div>
    </div>
  );
}
