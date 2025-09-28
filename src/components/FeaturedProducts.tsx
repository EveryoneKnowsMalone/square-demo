'use client';

import React from 'react';
import Link from 'next/link';
import { StarIcon, HeartIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { getFeaturedProducts } from '@/lib/mockData';
import { Product } from '@/lib/types';
import { useCart } from '@/contexts/CartContext';
import { useAirdrop } from '@/contexts/AirdropContext';
import { formatPrice, calculateDiscount } from '@/lib/utils';

export default function FeaturedProducts() {
  const { addToCart, isInCart } = useCart();
  const { trackInteraction } = useAirdrop();
  const featuredProducts = getFeaturedProducts();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    trackInteraction('add_to_cart', product.id);
  };

  const handleViewProduct = (product: Product) => {
    trackInteraction('view_product', product.id);
    // TODO: Navigate to product detail page
    console.log('Viewing product:', product.name);
  };

  return (
    <section className="py-16 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Handpicked products from our verified sellers, guaranteed quality and authenticity
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-neutral-100">
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
                  <span className="text-4xl">📱</span>
                </div>
                
                {/* Discount Badge */}
                {product.originalPrice && (
                  <div className="absolute top-3 left-3 bg-error-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    -{calculateDiscount(product.originalPrice, product.price)}%
                  </div>
                )}
                
                {/* Wishlist Button */}
                <button className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full transition-colors">
                  <HeartIcon className="h-5 w-5 text-neutral-600 hover:text-error-500" />
                </button>
                
                {/* Quick Actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewProduct(product)}
                      className="p-2 bg-white rounded-full hover:bg-neutral-100 transition-colors"
                    >
                      <span className="text-sm font-medium">👁️</span>
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
                    >
                      <ShoppingCartIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide">
                    {product.brand}
                  </span>
                </div>
                
                <h3 className="font-semibold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-warning-400 fill-current'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-neutral-600">
                    ({product.reviewCount})
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-neutral-900">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-neutral-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  
                  {product.isOriginal && (
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full font-medium">
                      Original
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-neutral-200 rounded-full"></div>
                    <div>
                      <p className="text-xs font-medium text-neutral-900">
                        {product.seller.businessName}
                      </p>
                      <div className="flex items-center space-x-1">
                        <StarIcon className="h-3 w-3 text-warning-400 fill-current" />
                        <span className="text-xs text-neutral-600">
                          {product.seller.rating}
                        </span>
                        {product.seller.isVerified && (
                          <span className="text-xs text-success-600">✓</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={isInCart(product.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isInCart(product.id)
                        ? 'bg-success-100 text-success-700 cursor-not-allowed'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
