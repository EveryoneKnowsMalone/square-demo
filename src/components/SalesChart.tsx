'use client';

import React from 'react';
import { analytics } from '@/lib/mockData';
import { formatPrice } from '@/lib/utils';

export default function SalesChart() {
  const maxSales = Math.max(...analytics.salesChart.map(d => d.sales));

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-900">Sales Overview</h3>
        <div className="flex space-x-4">
          <button className="px-3 py-1 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg">
            7 Days
          </button>
          <button className="px-3 py-1 text-sm font-medium text-neutral-600 hover:bg-neutral-50 rounded-lg">
            30 Days
          </button>
          <button className="px-3 py-1 text-sm font-medium text-neutral-600 hover:bg-neutral-50 rounded-lg">
            90 Days
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 flex items-end space-x-2">
        {analytics.salesChart.map((data) => (
          <div key={data.date} className="flex-1 flex flex-col items-center">
            <div className="w-full flex flex-col items-center space-y-1">
              <div
                className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t"
                style={{ height: `${(data.sales / maxSales) * 200}px` }}
              ></div>
              <div className="text-xs text-neutral-500">
                {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-neutral-600">Sales</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary-500 rounded-full"></div>
            <span className="text-sm text-neutral-600">Orders</span>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-neutral-600">Total Sales</p>
          <p className="text-lg font-semibold text-neutral-900">
            {formatPrice(analytics.salesChart.reduce((sum, d) => sum + d.sales, 0))}
          </p>
        </div>
      </div>
    </div>
  );
}
