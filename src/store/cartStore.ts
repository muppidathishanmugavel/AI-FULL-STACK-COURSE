import { create } from 'zustand';
import { orderService } from '../services/orderService';
import type { CartItem, Product } from '../types';

const CART_KEY = 'haptech_cart_v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

interface CartState {
  items: CartItem[];
  couponCode: string;
  discountAmount: number;
  couponMessage: string;
  addToCart: (product: Product) => { added: boolean; message: string };
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => { valid: boolean; message: string };
  clearCoupon: () => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
  isInCart: (productId: string) => boolean;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: loadCart(),
  couponCode: '',
  discountAmount: 0,
  couponMessage: '',

  addToCart: (product) => {
    const { items } = get();
    // Prevent duplicate cart entries for the same digital product
    if (items.some((item) => item.product.id === product.id)) {
      return { added: false, message: 'This digital product is already in your cart.' };
    }
    // Digital product quantity defaults to 1
    const next = [...items, { product, quantity: 1 }];
    saveCart(next);
    set({ items: next });

    // Re-evaluate active coupon if any
    const { couponCode } = get();
    if (couponCode) {
      const subtotal = next.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      const res = orderService.validateCoupon(couponCode, subtotal);
      set({
        discountAmount: res.valid ? res.discount : 0,
        couponMessage: res.message,
      });
    }

    return { added: true, message: 'Added to cart.' };
  },

  removeFromCart: (productId) => {
    const next = get().items.filter((i) => i.product.id !== productId);
    saveCart(next);
    const subtotal = next.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const { couponCode } = get();
    if (couponCode && subtotal > 0) {
      const res = orderService.validateCoupon(couponCode, subtotal);
      set({
        items: next,
        discountAmount: res.valid ? res.discount : 0,
        couponMessage: res.valid ? res.message : '',
        couponCode: res.valid ? couponCode : '',
      });
    } else {
      set({ items: next, discountAmount: 0, couponMessage: '', couponCode: '' });
    }
  },

  updateQuantity: (productId, quantity) => {
    const safeQty = Math.max(1, Math.min(10, quantity));
    const next = get().items.map((i) =>
      i.product.id === productId ? { ...i, quantity: safeQty } : i
    );
    saveCart(next);
    set({ items: next });

    const { couponCode } = get();
    if (couponCode) {
      const subtotal = next.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      const res = orderService.validateCoupon(couponCode, subtotal);
      set({
        discountAmount: res.valid ? res.discount : 0,
        couponMessage: res.message,
      });
    }
  },

  applyCoupon: (code) => {
    const subtotal = get().getSubtotal();
    const res = orderService.validateCoupon(code, subtotal);
    if (res.valid) {
      set({
        couponCode: code.trim().toUpperCase(),
        discountAmount: res.discount,
        couponMessage: res.message,
      });
    } else {
      set({
        couponCode: '',
        discountAmount: 0,
        couponMessage: res.message,
      });
    }
    return { valid: res.valid, message: res.message };
  },

  clearCoupon: () => {
    set({ couponCode: '', discountAmount: 0, couponMessage: '' });
  },

  clearCart: () => {
    saveCart([]);
    set({ items: [], couponCode: '', discountAmount: 0, couponMessage: '' });
  },

  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    return Math.max(0, subtotal - get().discountAmount);
  },

  isInCart: (productId) => {
    return get().items.some((item) => item.product.id === productId);
  },
}));
