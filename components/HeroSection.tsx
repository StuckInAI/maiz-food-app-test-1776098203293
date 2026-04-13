'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { restaurants } from '@/data/restaurants';

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 0) {
      const filtered = restaurants
        .filter(
          (r) =>
            r.name.toLowerCase().includes(val.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(val.toLowerCase())
        )
        .slice(0, 5)
        .map((r) => r.name);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      setSuggestions([]);
      router.push(`/restaurants?q=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <section
      className="relative h-72 md:h-96 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&h=600&fit=crop')",
      }}
    >
      <div className="text-center px-4 w-full max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
          Discover Restaurants, Order Food, Reserve Tables.
        </h1>
        <div className="relative bg-white rounded-full flex items-center shadow-lg overflow-visible">
          <input
            type="text"
            value={query}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Find Restaurants, Cuisines, or Reserve Table Near You..."
            className="flex-1 px-5 py-3.5 text-sm text-gray-700 rounded-l-full focus:outline-none bg-transparent"
          />
          <button
            onClick={handleSearch}
            className="bg-primary text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors m-1"
          >
            Search
          </button>
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-lg mt-2 z-50 overflow-hidden">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    setSuggestions([]);
                    router.push(`/restaurants?q=${encodeURIComponent(s)}`);
                  }}
                  className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Search className="w-3.5 h-3.5 text-gray-400" />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
