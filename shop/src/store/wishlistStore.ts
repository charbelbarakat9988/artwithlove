import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

interface WishlistState {
  items: Product[];

  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem(product) {
        const exists = get().items.some((i) => i.id === product.id);
        if (!exists) {
          set((state) => ({ items: [...state.items, product] }));
        }
      },

      removeItem(productId) {
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }));
      },

      toggleItem(product) {
        const wishlisted = get().isWishlisted(product.id);
        if (wishlisted) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      isWishlisted(productId) {
        return get().items.some((i) => i.id === productId);
      },
    }),
    {
      name: 'art-with-love-wishlist',
    }
  )
);
