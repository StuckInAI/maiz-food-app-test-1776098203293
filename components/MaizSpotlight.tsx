'use client';

import Link from 'next/link';
import Image from 'next/image';
import { restaurants } from '@/data/restaurants';

export default function MaizSpotlight() {
  const spotlightRestaurant = restaurants.find((r) => r.spotlight) || restaurants[0];
  const spotlightItems = restaurants.filter((r) => r.spotlight).slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900">Maiz Spotlight</h2>
        <Link href="/restaurants" className="text-primary text-sm font-medium hover:underline">
          View All
        </Link>
      </div>

      {/* Featured Banner */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 bg-gray-50 rounded-2xl overflow-hidden">
        <div className="relative w-full md:w-1/2 h-64">
          <Image
            src={spotlightRestaurant.image}
            alt={spotlightRestaurant.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex-1 p-6 flex flex-col justify-center">
          <span className="text-primary text-xs font-semibold uppercase tracking-wide mb-2">Maiz Spotlight</span>
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Discover restaurants to love in Islamabad, All in One Place.
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Our wonderful guide to places you&apos;ll want to visit for great tonight — every single night.
          </p>
          <Link
            href={`/restaurant/${spotlightRestaurant.id}`}
            className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors inline-block w-fit"
          >
            Explore Now
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {spotlightItems.map((r) => (
          <Link key={r.id} href={`/restaurant/${r.id}`} className="group">
            <div className="relative h-40 rounded-xl overflow-hidden mb-3">
              <Image
                src={r.image}
                alt={r.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <p className="text-xs text-primary font-semibold mb-1">Maiz Spotlight</p>
            <h4 className="text-sm font-semibold text-gray-900 mb-1">
              Discover restaurants to love in Islamabad, All in One Place.
            </h4>
            <p className="text-xs text-gray-500 line-clamp-2">
              Our guide to places you&apos;ll want to visit — every single night.
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
