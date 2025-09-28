'use client';

import React from 'react';
import { getActivePromotions } from '@/lib/mockData';
import { ClockIcon, TagIcon, GiftIcon } from '@heroicons/react/24/outline';

export default function PromotionsSection() {
  const promotions = getActivePromotions();

  if (promotions.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-r from-secondary-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Special Promotions
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Don&apos;t miss out on these limited-time offers from our verified sellers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions.map((promotion) => (
            <div
              key={promotion.id}
              className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-secondary-100 rounded-lg">
                    <TagIcon className="h-6 w-6 text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">
                      {promotion.title}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {promotion.description}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {promotion.type === 'percentage' ? `${promotion.value}%` : 
                     promotion.type === 'fixed' ? `₦${promotion.value.toLocaleString()}` :
                     'BOGO'}
                  </div>
                  <div className="text-xs text-neutral-500">OFF</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Valid until:</span>
                  <span className="font-medium text-neutral-900">
                    {promotion.endDate.toLocaleDateString()}
                  </span>
                </div>
                
                {promotion.minOrderAmount && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600">Min. order:</span>
                    <span className="font-medium text-neutral-900">
                      ₦{promotion.minOrderAmount.toLocaleString()}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Usage:</span>
                  <span className="font-medium text-neutral-900">
                    {promotion.usedCount}/{promotion.usageLimit || '∞'}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-neutral-600">
                    <ClockIcon className="h-4 w-4" />
                    <span>
                      {Math.ceil((promotion.endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                    </span>
                  </div>
                  
                  <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Promotion Banner */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <GiftIcon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  New User Bonus
                </h3>
                <p className="text-primary-100">
                  Get 10% off your first order + 100 SQT tokens
                </p>
              </div>
            </div>
            
            <button className="px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors">
              Claim Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
