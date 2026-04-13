'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Star, MapPin, Share2, Heart } from 'lucide-react';
import { Restaurant } from '@/data/restaurants';
import { useWishlistStore } from '@/store/wishlistStore';

export default function RestaurantHeader({ restaurant }: { restaurant: Restaurant }) {
  const toggle = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(restaurant.id));
  const [imgError, setImgError] = useState(false);
  const fullStars = Math.floor(restaurant.rating);
  const hasHalf = restaurant.rating % 1 >= 0.5;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: restaurant.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-5 mb-4">
      <div className="relative w-full sm:w-44 h-36 rounded-xl overflow-hidden flex-shrink-0">
        {!imgError ? (
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
            sizes="176px"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-1 mb-1">
          {Array.from({ length: fullStars }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
          {hasHalf && <Star className="w-4 h-4 fill-yellow-200 text-yellow-400" />}
          <span className="text-sm font-medium text-gray-600 ml-1">Awesome ({restaurant.rating})</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
        <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine}</p>
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4" />
          <span>{restaurant.location}</span>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <button
            onClick={() => toggle(restaurant.id)}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-primary text-primary' : ''
              }`}
            />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
