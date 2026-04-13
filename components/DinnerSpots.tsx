'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '@/data/restaurants';

export default function DinnerSpots() {
  const dinnerSpots = restaurants.filter((r) => r.dinnerSpot).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900">Dinner Spots</h2>
        <div className="flex items-center gap-2">
          <Link href="/restaurants" className="text-primary text-sm font-medium hover:underline">
            View All
          </Link>
          <button className="p-1 text-gray-400 hover:text-gray-600">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dinnerSpots.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} showCategory />
        ))}
      </div>
    </section>
  );
}
