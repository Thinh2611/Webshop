import create from 'zustand';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image?: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  add: (product: Omit<CartItem, "qty">) => void;
  remove: (id: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],

  add: (p) =>
    set((state) => {
      const exists = state.items.find((item) => item.id === p.id);

      if (exists) {
        return {
          items: state.items.map((item) =>
            item.id === p.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }

      return {
        items: [...state.items, { ...p, qty: 1 }],
      };
    }),

  remove: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  clear: () => set({ items: [] }),
}));
