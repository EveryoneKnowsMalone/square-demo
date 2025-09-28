'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useAirdrop } from '@/contexts/AirdropContext';
import { formatPrice } from '@/lib/utils';
import { 
  CreditCardIcon, 
  CurrencyDollarIcon,
  CheckCircleIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, itemCount, totalPrice, clearCart } = useCart();
  const { trackInteraction } = useAirdrop();
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'crypto'>('paystack');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const subtotal = totalPrice;
  const shipping = subtotal > 50000 ? 0 : 5000;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Track completion for airdrop
    items.forEach(item => {
      trackInteraction('complete_order', item.product.id);
    });
    
    setIsCompleted(true);
    setIsProcessing(false);
    
    // Clear cart after successful checkout
    setTimeout(() => {
      clearCart();
      router.push('/');
    }, 3000);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <CheckCircleIcon className="mx-auto h-16 w-16 text-success-500 mb-4" />
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">Order Successful!</h1>
          <p className="text-neutral-600 mb-6">
            Thank you for your order. You&apos;ll receive a confirmation email shortly.
          </p>
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-primary-800">
              <strong>Beta Test Reward:</strong> You&apos;ve earned {items.length * 100} SQT tokens for completing this demo order!
            </p>
          </div>
          <p className="text-sm text-neutral-500">
            Redirecting to home page...
          </p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">Your cart is empty</h1>
          <p className="text-neutral-600 mb-6">Add some items to your cart before checking out.</p>
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Cart
          </button>
          <h1 className="text-3xl font-bold text-neutral-900">Checkout</h1>
          <p className="text-neutral-600 mt-2">
            Complete your order with secure payment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-8">
            {/* Shipping Information */}
            <div className="bg-white rounded-lg border border-neutral-200 p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Shipping Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="John"
                      defaultValue="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Doe"
                      defaultValue="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="john@example.com"
                    defaultValue="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+234 800 000 0000"
                    defaultValue="+234 800 000 0000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Address
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                    placeholder="123 Main Street, Victoria Island, Lagos"
                    defaultValue="123 Main Street, Victoria Island, Lagos"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Lagos"
                      defaultValue="Lagos"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      State
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>Lagos</option>
                      <option>Abuja</option>
                      <option>Kano</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="101241"
                      defaultValue="101241"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg border border-neutral-200 p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Payment Method</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPaymentMethod('paystack')}
                    className={`p-4 border rounded-lg flex items-center space-x-3 transition-colors ${
                      paymentMethod === 'paystack'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <CreditCardIcon className="h-6 w-6 text-primary-600" />
                    <div className="text-left">
                      <p className="font-medium text-neutral-900">Paystack</p>
                      <p className="text-sm text-neutral-500">Card, Bank Transfer, USSD</p>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-4 border rounded-lg flex items-center space-x-3 transition-colors ${
                      paymentMethod === 'crypto'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <CurrencyDollarIcon className="h-6 w-6 text-secondary-600" />
                    <div className="text-left">
                      <p className="font-medium text-neutral-900">Crypto</p>
                      <p className="text-sm text-neutral-500">Bitcoin, Ethereum, USDT</p>
                    </div>
                  </button>
                </div>
                
                {paymentMethod === 'paystack' && (
                  <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                    <p className="text-sm text-primary-800">
                      <strong>Demo Mode:</strong> This is a simulated payment. No real money will be charged.
                    </p>
                  </div>
                )}
                
                {paymentMethod === 'crypto' && (
                  <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
                    <p className="text-sm text-secondary-800">
                      <strong>Demo Mode:</strong> Crypto payments are simulated. You&apos;ll receive SQT tokens as a reward.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-neutral-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Order Summary</h2>
              
              {/* Order Items */}
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-neutral-200 rounded-lg flex items-center justify-center">
                      <span className="text-lg">📱</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-neutral-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Pricing Breakdown */}
              <div className="space-y-3 border-t border-neutral-200 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Subtotal ({itemCount} items)</span>
                  <span className="font-medium text-neutral-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Shipping</span>
                  <span className="font-medium text-neutral-900">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Tax</span>
                  <span className="font-medium text-neutral-900">
                    {formatPrice(tax)}
                  </span>
                </div>
                
                <div className="border-t border-neutral-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-neutral-900">Total</span>
                    <span className="text-neutral-900">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Beta Test Notice */}
              <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
                <p className="text-sm text-primary-800">
                  <strong>Beta Test:</strong> Complete this demo order to earn {items.length * 100} SQT tokens!
                </p>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full mt-6 bg-primary-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  `Complete Order - ${formatPrice(total)}`
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
