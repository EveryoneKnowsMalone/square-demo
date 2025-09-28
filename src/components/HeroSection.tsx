'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-y-1"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <SparklesIcon className="h-6 w-6 text-secondary-300" />
                <span className="text-sm font-medium text-secondary-200 uppercase tracking-wide">
                  Curated Marketplace
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Welcome to{' '}
                <span className="text-secondary-300">Square</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-primary-100 leading-relaxed">
                The future of e-commerce is here. Discover curated products from verified entrepreneurs, 
                powered by blockchain technology and built for the modern Nigerian market.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors group"
                >
                  Start Shopping
                  <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/login?invite=true"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition-colors"
                >
                  Join as Seller
                </Link>
              </div>

              {/* Airdrop Banner */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">SQT</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Beta Test Phase Active
                    </p>
                    <p className="text-xs text-primary-200">
                      Earn SquareToken (SQT) rewards for every interaction
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative z-10">
              {/* Mock Product Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 transform rotate-3 hover:rotate-0 transition-transform">
                  <div className="w-full h-32 bg-white/20 rounded-lg mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/30 rounded w-3/4"></div>
                    <div className="h-3 bg-white/20 rounded w-1/2"></div>
                    <div className="h-4 bg-secondary-300 rounded w-1/3"></div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 transform -rotate-2 hover:rotate-0 transition-transform mt-8">
                  <div className="w-full h-32 bg-white/20 rounded-lg mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/30 rounded w-4/5"></div>
                    <div className="h-3 bg-white/20 rounded w-2/3"></div>
                    <div className="h-4 bg-secondary-300 rounded w-2/5"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-secondary-400 rounded-full opacity-60 animate-bounce-gentle"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary-400 rounded-full opacity-60 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
