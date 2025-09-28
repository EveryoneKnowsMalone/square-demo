'use client';

import React from 'react';
import Link from 'next/link';
import { analytics } from '@/lib/mockData';
import { formatPrice } from '@/lib/utils';
import { StarIcon, EyeIcon } from '@heroicons/react/24/outline';

export default function TopProducts() {
  const topProducts = analytics.topSellingProducts.slice(0, 5);

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Top Products</h3>
        <Link
          href="/seller/products"
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="space-y-4">
        {topProducts.map((product, index) => (
          <div key={product.id} className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg">
            <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">
              {index + 1}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-900 truncate">
                {product.name}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(product.rating)
                          ? 'text-warning-400 fill-current'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-neutral-500">
                  {product.rating} ({product.reviewCount})
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-neutral-900">
                  {formatPrice(product.price)}
                </p>
                <p className="text-xs text-neutral-500">
                  {product.stock} in stock
                </p>
              </div>
              
              <button className="p-1 text-neutral-400 hover:text-primary-600 transition-colors">
                <EyeIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {topProducts.length === 0 && (
        <div className="text-center py-8">
          <p className="text-neutral-500">No products yet</p>
        </div>
      )}
    </div>
  );
}
