'use client';

import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoryGrid from '@/components/CategoryGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import PromotionsSection from '@/components/PromotionsSection';
import TopSellers from '@/components/TopSellers';
import OriginalsSection from '@/components/OriginalsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main>
        <HeroSection />
        <CategoryGrid />
        <FeaturedProducts />
        <PromotionsSection />
        <TopSellers />
        <OriginalsSection />
      </main>
      <Footer />
    </div>
  );
}
