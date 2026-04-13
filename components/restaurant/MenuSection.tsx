'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { menuItems, menuCategories } from '@/data/menu';
import { useCartStore } from '@/store/cartStore';

export default function MenuSection({ restaurantId }: { restaurantId: string }) {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  const filteredItems = menuItems.filter(
    (item) => item.restaurantId === restaurantId && item.category === activeCategory
  );

  const getCartQuantity = (itemId: string) => {
    const cartItem = items.find((i) => i.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div>
      {/* Category Tabs */}
      <div className="flex gap-4 border-b mb-6 overflow-x-auto scrollbar-hide">
        {menuCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`pb-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Category Title */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">{activeCategory}</h2>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => {
          const qty = getCartQuantity(item.id);
          return (
            <div key={item.id} className="flex items-center gap-3 p-3 border rounded-xl hover:border-gray-300 transition-colors">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-900">{item.name}</h4>
                <p className="text-xs text-gray-500 line-clamp-2 mb-1">{item.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">Rs. {item.price.toLocaleString()}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">Rs. {item.originalPrice.toLocaleString()}</span>
                  )}
                </div>
              </div>
              <div className="flex-shrink-0">
                {qty === 0 ? (
                  <button
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        quantity: 1,
                        image: item.image,
                        restaurantId: item.restaurantId,
                      })
                    }
                    className="w-7 h-7 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, qty - 1)}
                      className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{qty}</span>
                    <button
                      onClick={() =>
                        addItem({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          quantity: 1,
                          image: item.image,
                          restaurantId: item.restaurantId,
                        })
                      }
                      className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {filteredItems.length === 0 && (
          <div className="col-span-2 text-center py-10 text-gray-400">
            No items in this category.
          </div>
        )}
      </div>
    </div>
  );
}
