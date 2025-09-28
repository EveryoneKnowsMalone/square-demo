'use client';

import React from 'react';
import Link from 'next/link';
import { StarIcon, CheckBadgeIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { getTopSellers } from '@/lib/mockData';
import { formatNumber } from '@/lib/utils';

export default function TopSellers() {
  const topSellers = getTopSellers();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Top Sellers
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Meet our most successful entrepreneurs and discover their amazing products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topSellers.map((seller, index) => (
            <div
              key={seller.id}
              className="group bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold">
                      {seller.businessName.charAt(0)}
                    </div>
                    {seller.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success-500 rounded-full flex items-center justify-center">
                        <CheckBadgeIcon className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                      {seller.businessName}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      by {seller.name}
                    </p>
                  </div>
                </div>
                
                {index < 3 && (
                  <div className="flex items-center justify-center w-8 h-8 bg-secondary-500 text-white text-sm font-bold rounded-full">
                    {index + 1}
                  </div>
                )}
              </div>

              <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                {seller.businessDescription}
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-600">Rating</span>
                  <div className="flex items-center space-x-1">
                    <StarIcon className="h-4 w-4 text-warning-400 fill-current" />
                    <span className="text-sm font-medium text-neutral-900">
                      {seller.rating}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-600">Total Sales</span>
                  <span className="text-sm font-medium text-neutral-900">
                    {formatNumber(seller.totalSales)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-600">Products</span>
                  <span className="text-sm font-medium text-neutral-900">
                    {seller.totalProducts}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-600">Member since</span>
                  <span className="text-sm font-medium text-neutral-900">
                    {seller.joinDate.toLocaleDateString('en-US', { 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100">
                <Link
                  href={`/seller/${seller.id}`}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <ShoppingBagIcon className="h-4 w-4" />
                  <span>Visit Store</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/sellers"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            View All Sellers
          </Link>
        </div>
      </div>
    </section>
  );
}
