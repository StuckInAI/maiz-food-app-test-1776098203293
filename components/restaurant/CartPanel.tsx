'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function CartPanel() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const orderType = useCartStore((s) => s.orderType);
  const setOrderType = useCartStore((s) => s.setOrderType);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getServiceFee = useCartStore((s) => s.getServiceFee);
  const getVAT = useCartStore((s) => s.getVAT);
  const getTotal = useCartStore((s) => s.getTotal);

  return (
    <div className="bg-white border rounded-xl p-4 sticky top-20">
      {/* Order Type Toggle */}
      <div className="flex gap-1 mb-4">
        {(['delivery', 'dine-in', 'pickup'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type)}
            className={`flex-1 py-2 text-xs font-medium rounded-lg capitalize transition-colors ${
              orderType === type
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type === 'dine-in' ? 'Dine In' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <h3 className="font-semibold text-gray-900 mb-3">Your Items</h3>

      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">
          <div className="text-3xl mb-2">🛒</div>
          <p>Your cart is empty</p>
          <p className="text-xs mt-1">Add items from the menu</p>
        </div>
      ) : (
        <div className="space-y-3 mb-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                <p className="text-xs font-medium text-gray-800">Rs. {(item.price * item.quantity).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-5 h-5 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary"
                >
                  <Minus className="w-2.5 h-2.5" />
                </button>
                <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark"
                >
                  <Plus className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <>
          <div className="border-t pt-3 space-y-1.5 mb-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">Rs. {getSubtotal().toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service Fee</span>
              <span className="font-medium">Rs. {getServiceFee()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">VAT</span>
              <span className="font-medium">Rs. {getVAT().toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm font-bold pt-1 border-t">
              <span>Total</span>
              <span className="text-primary">Rs. {getTotal().toLocaleString()}</span>
            </div>
          </div>
          <button
            onClick={() => router.push('/checkout')}
            className="w-full bg-primary text-white py-3 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            Confirm Payment &amp; Address
          </button>
        </>
      )}
    </div>
  );
}
