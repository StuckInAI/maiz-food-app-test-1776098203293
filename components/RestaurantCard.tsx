'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart } from 'lucide-react';
import { Restaurant } from '@/data/restaurants';
import { useWishlistStore } from '@/store/wishlistStore';

interface RestaurantCardProps {
  restaurant: Restaurant;
  showCategory?: boolean;
}

export default function RestaurantCard({ restaurant, showCategory }: RestaurantCardProps) {
  const toggle = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(restaurant.id));
  const [imgError, setImgError] = useState(false);

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        {!imgError ? (
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
        {showCategory && restaurant.category[0] && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-md font-medium">
            {restaurant.category[0]}
          </span>
        )}
        <button
          onClick={() => toggle(restaurant.id)}
          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-primary text-primary' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-center gap-1 mb-1">
          <span className="text-xs text-gray-500">{restaurant.location}</span>
        </div>
        <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{restaurant.name}</h3>
        <p className="text-xs text-gray-500 mb-1">{restaurant.cuisine}</p>
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium text-gray-700">{restaurant.rating}</span>
          <span className="text-xs text-gray-400">({restaurant.reviews})</span>
        </div>
        <p className="text-xs text-gray-500 mb-3">{restaurant.priceRange}</p>
        <div className="flex gap-2">
          <Link
            href={`/restaurant/${restaurant.id}`}
            className="flex-1 bg-primary text-white text-xs py-1.5 rounded-full text-center font-medium hover:bg-primary-dark transition-colors"
          >
            Order Now
          </Link>
          <Link
            href={`/restaurant/${restaurant.id}?tab=reserve`}
            className="flex-1 border border-primary text-primary text-xs py-1.5 rounded-full text-center font-medium hover:bg-red-50 transition-colors"
          >
            Reserve Table
          </Link>
        </div>
      </div>
    </div>
  );
}
