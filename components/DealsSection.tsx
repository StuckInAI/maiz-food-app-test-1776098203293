'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const deals = [
  {
    id: '1',
    title: 'Upto 40% off with categories',
    subtitle: 'Get amazing deals on selected restaurants',
    discount: '40%',
    bgColor: 'bg-green-800',
    cta: 'Order Now',
  },
  {
    id: '2',
    title: 'Exclusive discounts on meals for just Rs. 899',
    subtitle: 'Limited time offer',
    discount: 'Rs. 899',
    bgColor: 'bg-gray-900',
    cta: 'Order Now',
  },
  {
    id: '3',
    title: 'Eid ka 899',
    subtitle: 'Special Eid offers on all restaurants',
    discount: 'Rs. 899',
    bgColor: 'bg-red-600',
    cta: 'Claim Offer',
  },
  {
    id: '4',
    title: 'MyCoint matters menu stay and get order through maiz',
    subtitle: 'Use coins for discounts',
    discount: 'Coins',
    bgColor: 'bg-green-600',
    cta: 'Order Now',
  },
];

export default function DealsSection() {
  return (
    <section className="bg-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900">Deals, Discounts &amp; Partner Offers</h2>
          <div className="flex items-center gap-2">
            <Link href="/restaurants" className="text-primary text-sm font-medium hover:underline">
              View All
            </Link>
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className={`${deal.bgColor} rounded-xl p-5 min-w-56 flex-shrink-0 text-white relative overflow-hidden`}
            >
              <div className="relative z-10">
                <p className="text-2xl font-bold mb-1">{deal.discount}</p>
                <p className="text-sm font-medium mb-3 line-clamp-2">{deal.title}</p>
                <Link
                  href="/restaurants"
                  className="bg-white text-gray-900 text-xs px-4 py-1.5 rounded-full font-medium hover:bg-gray-100 transition-colors inline-block"
                >
                  {deal.cta}
                </Link>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white opacity-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
