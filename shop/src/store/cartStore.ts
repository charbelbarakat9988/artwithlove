import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;

  // Computed
  total: number;
  itemCount: number;

  // Actions
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
}

function computeTotals(items: CartItem[]) {
  return {
    total: items.reduce((sum, item) => {
      const price = item.product.salePrice ?? item.product.price;
      return sum + price * item.quantity;
    }, 0),
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      total: 0,
      itemCount: 0,

      addItem(product, qty = 1) {
        const items = get().items;
        const existing = items.find((i) => i.product.id === product.id);

        let updated: CartItem[];
        if (existing) {
          updated = items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + qty }
              : i
          );
        } else {
          updated = [...items, { product, quantity: qty }];
        }

        set({ items: updated, ...computeTotals(updated) });
      },

      removeItem(productId) {
        const updated = get().items.filter((i) => i.product.id !== productId);
        set({ items: updated, ...computeTotals(updated) });
      },

      updateQuantity(productId, qty) {
        if (qty <= 0) {
          get().removeItem(productId);
          return;
        }
        const updated = get().items.map((i) =>
          i.product.id === productId ? { ...i, quantity: qty } : i
        );
        set({ items: updated, ...computeTotals(updated) });
      },

      clearCart() {
        set({ items: [], total: 0, itemCount: 0 });
      },

      toggleCart() {
        set((state) => ({ isOpen: !state.isOpen }));
      },
    }),
    {
      name: 'art-with-love-cart',
      // Only persist items; recompute totals on rehydration
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const { total, itemCount } = computeTotals(state.items);
          state.total = total;
          state.itemCount = itemCount;
        }
      },
    }
  )
);
