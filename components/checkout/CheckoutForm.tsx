'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

interface CheckoutFormProps {
  orderType: 'delivery' | 'dine-in' | 'pickup';
}

export default function CheckoutForm({ orderType }: CheckoutFormProps) {
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const [paymentMethod, setPaymentMethod] = useState<'mastercard' | 'cash'>('cash');
  const [saveInfo, setSaveInfo] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    cardNo: '',
    expiry: '',
    cvc: '',
    cardHolder: '',
    address: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      clearCart();
      setLoading(false);
      router.push('/');
      alert('Order placed successfully! 🎉');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="border-2 border-dashed border-blue-300 rounded-xl p-6 space-y-6">
      {/* Personal Details */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Personal Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Enter Number</label>
            <input
              type="tel"
              placeholder="+92 313 6589 569"
              value={form.phone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>
        </div>
        <div className="mb-3">
          <label className="block text-xs text-gray-500 mb-1">Email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={form.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            required
          />
        </div>
        {orderType === 'delivery' && (
          <div className="mb-3">
            <label className="block text-xs text-gray-500 mb-1">Delivery Address</label>
            <input
              type="text"
              placeholder="Enter your delivery address"
              value={form.address}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>
        )}
        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
          <input
            type="checkbox"
            checked={saveInfo}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)}
            className="accent-primary"
          />
          Save my information for next time. or{' '}
          <span className="text-primary underline cursor-pointer">Sign in</span>
        </label>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Select A Payment Method</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3 cursor-pointer hover:border-primary">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="payment"
                value="mastercard"
                checked={paymentMethod === 'mastercard'}
                onChange={() => setPaymentMethod('mastercard')}
                className="accent-primary"
              />
              <span className="text-sm font-medium">Mastercard</span>
              <span className="text-xs text-gray-400">1234 **** **** ***</span>
            </div>
            <span className="text-lg">💳</span>
          </label>
          <label className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 cursor-pointer hover:border-primary">
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={() => setPaymentMethod('cash')}
              className="accent-primary"
            />
            <span className="text-sm font-medium">Pay In Cash</span>
          </label>
        </div>
      </div>

      {/* Card Details */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Add Credit/Debit Card</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Card No</label>
            <input
              type="text"
              placeholder="John Doe"
              value={form.cardNo}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, cardNo: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Expiry Date</label>
            <input
              type="text"
              placeholder="+92 313 6589 569"
              value={form.expiry}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, expiry: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">CVC</label>
            <input
              type="text"
              placeholder="256"
              value={form.cvc}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, cvc: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Card Holder Name</label>
            <input
              type="text"
              placeholder="Abdul Salam"
              value={form.cardHolder}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, cardHolder: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
          <input
            type="checkbox"
            checked={saveCard}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveCard(e.target.checked)}
            className="accent-primary"
          />
          Save this card for faster checkout next time.
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-70"
      >
        {loading ? 'Processing...' : 'Proceed'}
      </button>
    </form>
  );
}
