import { create } from 'zustand';

interface WishlistState {
  items: string[];
  toggle: (restaurantId: string) => void;
  isWishlisted: (restaurantId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  toggle: (id) =>
    set((state) => ({
      items: state.items.includes(id)
        ? state.items.filter((i) => i !== id)
        : [...state.items, id],
    })),
  isWishlisted: (id) => get().items.includes(id),
}));
