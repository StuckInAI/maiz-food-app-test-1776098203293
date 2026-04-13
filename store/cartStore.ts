import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  restaurantId: string;
}

interface CartState {
  items: CartItem[];
  orderType: 'delivery' | 'dine-in' | 'pickup';
  tip: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setOrderType: (type: 'delivery' | 'dine-in' | 'pickup') => void;
  setTip: (amount: number) => void;
  getSubtotal: () => number;
  getServiceFee: () => number;
  getVAT: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  orderType: 'delivery',
  tip: 0,

  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...item, quantity: 1 }] };
    }),

  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

  updateQuantity: (id, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.id !== id) };
      }
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      };
    }),

  clearCart: () => set({ items: [] }),

  setOrderType: (type) => set({ orderType: type }),

  setTip: (amount) => set({ tip: amount }),

  getSubtotal: () => {
    const state = get();
    return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getServiceFee: () => {
    const state = get();
    return state.orderType === 'dine-in' ? 50 : 10;
  },

  getVAT: () => {
    const state = get();
    const subtotal = state.getSubtotal();
    return Math.round(subtotal * 0.05);
  },

  getTotal: () => {
    const state = get();
    return state.getSubtotal() + state.getServiceFee() + state.getVAT() + state.tip;
  },
}));
