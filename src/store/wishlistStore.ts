import { create } from 'zustand';
import type { Product } from '../types';

const WISHLIST_KEY = 'haptech_wishlist_v1';

function loadWishlist(): Product[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch {
    return [];
  }
}

function saveWishlist(items: Product[]): void {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

interface WishlistState {
  items: Product[];
  toggleWishlist: (product: Product) => boolean;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: loadWishlist(),

  toggleWishlist: (product) => {
    const exists = get().items.some((p) => p.id === product.id);
    const next = exists
      ? get().items.filter((p) => p.id !== product.id)
      : [product, ...get().items];
    saveWishlist(next);
    set({ items: next });
    return !exists;
  },

  removeFromWishlist: (productId) => {
    const next = get().items.filter((p) => p.id !== productId);
    saveWishlist(next);
    set({ items: next });
  },

  isInWishlist: (productId) => {
    return get().items.some((p) => p.id === productId);
  },

  clearWishlist: () => {
    saveWishlist([]);
    set({ items: [] });
  },
}));
