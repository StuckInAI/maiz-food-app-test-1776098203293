'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import CheckoutCart from '@/components/checkout/CheckoutCart';

export default function CheckoutPage() {
  const [orderType, setOrderType] = useState<'delivery' | 'dine-in' | 'pickup'>('delivery');

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-sm text-gray-500 mb-4">
          <span className="hover:underline cursor-pointer">Home</span>
          <span className="mx-2">›</span>
          <span className="hover:underline cursor-pointer">Fuòco</span>
          <span className="mx-2">›</span>
          <span className="text-gray-800 font-medium">Checkout</span>
        </div>

        <div className="flex gap-2 mb-6">
          {(['delivery', 'dine-in', 'pickup'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setOrderType(type)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                orderType === type
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type === 'dine-in' ? 'Dine In' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          <div className="flex-1">
            <div className="bg-white border rounded-lg p-5 mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{orderType === 'delivery' ? '🛵' : orderType === 'dine-in' ? '🍽️' : '🥡'}</div>
                <div>
                  <p className="text-xs text-gray-500">Estimated Serving time</p>
                  <p className="text-2xl font-bold text-primary">45 mins</p>
                </div>
              </div>
            </div>
            <CheckoutForm orderType={orderType} />
          </div>
          <div className="w-80 flex-shrink-0">
            <CheckoutCart />
          </div>
        </div>
      </div>
    </div>
  );
}
