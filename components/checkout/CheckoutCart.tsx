'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

const tips = [50, 100, 150, 200];

export default function CheckoutCart() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const tip = useCartStore((s) => s.tip);
  const setTip = useCartStore((s) => s.setTip);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getServiceFee = useCartStore((s) => s.getServiceFee);
  const getVAT = useCartStore((s) => s.getVAT);
  const getTotal = useCartStore((s) => s.getTotal);

  return (
    <div className="bg-white border rounded-xl p-5 sticky top-20">
      <h3 className="font-semibold text-gray-900 mb-4">Your Items</h3>

      <div className="space-y-4 mb-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{item.name}</p>
              <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
              <p className="text-xs font-medium">Rs. {(item.price * item.quantity).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center hover:border-primary hover:text-primary"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No items in cart</p>
        )}
      </div>

      {/* Tip */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Would You Like to Add a Tip?</p>
        <div className="flex gap-2 flex-wrap">
          {tips.map((t) => (
            <button
              key={t}
              onClick={() => setTip(tip === t ? 0 : t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                tip === t
                  ? 'bg-red-100 border-primary text-primary'
                  : 'border-gray-200 text-gray-600 hover:border-primary'
              }`}
            >
              PKR {t}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="border-t pt-3 space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium text-primary">PKR {getSubtotal().toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Service Fee</span>
          <span className="font-medium text-primary">PKR {getServiceFee()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">VAT</span>
          <span className="font-medium text-primary">PKR {getVAT().toLocaleString()}</span>
        </div>
        {tip > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tip</span>
            <span className="font-medium text-primary">PKR {tip}</span>
          </div>
        )}
        <div className="flex justify-between text-sm font-bold pt-1 border-t">
          <span>Total</span>
          <span className="text-primary">PKR {getTotal().toLocaleString()}</span>
        </div>
      </div>

      <button className="w-full bg-primary text-white py-3 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
        Proceed To Checkout
      </button>
    </div>
  );
}
