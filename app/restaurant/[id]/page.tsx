'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import RestaurantHeader from '@/components/restaurant/RestaurantHeader';
import RestaurantTabs from '@/components/restaurant/RestaurantTabs';
import MenuSection from '@/components/restaurant/MenuSection';
import CartPanel from '@/components/restaurant/CartPanel';
import ReserveTable from '@/components/restaurant/ReserveTable';
import RestaurantInfo from '@/components/restaurant/RestaurantInfo';
import { restaurants } from '@/data/restaurants';

export default function RestaurantPage() {
  const params = useParams();
  const id = params.id as string;
  const restaurant = restaurants.find((r) => r.id === id) || restaurants[0];
  const [activeTab, setActiveTab] = useState<'menu' | 'reserve' | 'info'>('menu');

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-sm text-gray-500 mb-4">
          <span className="hover:underline cursor-pointer">Home</span>
          <span className="mx-2">›</span>
          <span className="text-gray-800 font-medium">{restaurant.name}</span>
        </div>
        <RestaurantHeader restaurant={restaurant} />
        <RestaurantTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 'menu' && (
          <div className="flex gap-6 mt-6">
            <div className="flex-1">
              <MenuSection restaurantId={restaurant.id} />
            </div>
            <div className="w-80 flex-shrink-0">
              <CartPanel />
            </div>
          </div>
        )}
        {activeTab === 'reserve' && (
          <div className="flex gap-6 mt-6">
            <div className="flex-1">
              <ReserveTable restaurant={restaurant} />
            </div>
            <div className="w-80 flex-shrink-0">
              <div className="bg-white border rounded-lg p-5">
                <h3 className="font-semibold text-gray-900 mb-3">What to know before you go</h3>
                <h4 className="font-semibold text-sm mb-2">Restaurant&apos;s terms and conditions</h4>
                <p className="text-xs text-gray-600 mb-4">
                  All reservations are subject to our cancellation policy which you can find below. Parties of 2-5 guests: 24hr cancellation policy applies. In case of late cancellation or no-show we will charge a fee of Rs. 100 per person to the card on file.
                </p>
                <h4 className="font-semibold text-sm mb-2">Important dining information</h4>
                <p className="text-xs text-gray-600">
                  We have a 15 minute grace period. Please call us if you are running later than 15 minutes after your booked time.
                </p>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'info' && (
          <div className="mt-6">
            <RestaurantInfo restaurant={restaurant} />
          </div>
        )}
      </div>
    </div>
  );
}
