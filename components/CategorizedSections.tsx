'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Heart, Zap, Flame } from 'lucide-react';
import { restaurants } from '@/data/restaurants';
import { useWishlistStore } from '@/store/wishlistStore';

const StarIcon = () => <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />;

interface CategoryListProps {
  title: string;
  icon: React.ReactNode;
  items: typeof restaurants;
  iconBg: string;
}

function CategoryList({ title, icon, items, iconBg }: CategoryListProps) {
  const toggle = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted);

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-8 h-8 ${iconBg} rounded-full flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="font-bold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-3">
        {items.slice(0, 4).map((r) => (
          <div key={r.id} className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
              <Image src={r.image} alt={r.name} fill className="object-cover" sizes="48px" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{r.name}</p>
              <p className="text-xs text-gray-500 truncate">{r.cuisine}</p>
              <div className="flex items-center gap-1">
                <StarIcon />
                <span className="text-xs text-gray-600">{r.rating}</span>
              </div>
            </div>
            <button onClick={() => toggle(r.id)}>
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted(r.id) ? 'fill-primary text-primary' : 'text-gray-300'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
      <Link
        href="/restaurants"
        className="mt-4 block text-center border border-primary text-primary text-xs py-2 rounded-full font-medium hover:bg-red-50 transition-colors"
      >
        View All
      </Link>
    </div>
  );
}

export default function CategorizedSections() {
  const trending = restaurants.filter((r) => r.trending);
  const hot = restaurants.filter((r) => r.hotOnMaiz);
  const reviewed = restaurants.filter((r) => r.mostReviewed);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-gray-900">Great food is closer than you think</h2>
        <p className="text-sm text-gray-500 mt-1">Explore delicious eateries and order from top-rated tables.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <CategoryList
          title="Going On Top"
          icon={<Zap className="w-4 h-4 text-white" />}
          items={trending}
          iconBg="bg-orange-500"
        />
        <div className="hidden md:block w-px bg-gray-200" />
        <CategoryList
          title="Hot On Maiz"
          icon={<Flame className="w-4 h-4 text-white" />}
          items={hot}
          iconBg="bg-red-500"
        />
        <div className="hidden md:block w-px bg-gray-200" />
        <CategoryList
          title="Most Reviewed"
          icon={<StarIcon />}
          items={reviewed}
          iconBg="bg-yellow-400"
        />
      </div>
    </section>
  );
}
