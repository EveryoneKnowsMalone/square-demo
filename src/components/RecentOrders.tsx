'use client';

import React from 'react';
import Link from 'next/link';
import { orders } from '@/lib/mockData';
import { formatPrice } from '@/lib/utils';
import { EyeIcon } from '@heroicons/react/24/outline';

export default function RecentOrders() {
  const recentOrders = orders.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-success-100 text-success-800';
      case 'shipped':
        return 'bg-primary-100 text-primary-800';
      case 'confirmed':
        return 'bg-warning-100 text-warning-800';
      case 'pending':
        return 'bg-neutral-100 text-neutral-800';
      case 'cancelled':
        return 'bg-error-100 text-error-800';
      default:
        return 'bg-neutral-100 text-neutral-800';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Recent Orders</h3>
        <Link
          href="/seller/orders"
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="space-y-4">
        {recentOrders.map((order) => (
          <div key={order.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    #{order.orderNumber}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {order.customer.name}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-neutral-900">
                  {formatPrice(order.total)}
                </p>
                <p className="text-xs text-neutral-500">
                  {order.createdAt.toLocaleDateString()}
                </p>
              </div>
              
              <button className="p-1 text-neutral-400 hover:text-primary-600 transition-colors">
                <EyeIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {recentOrders.length === 0 && (
        <div className="text-center py-8">
          <p className="text-neutral-500">No recent orders</p>
        </div>
      )}
    </div>
  );
}
