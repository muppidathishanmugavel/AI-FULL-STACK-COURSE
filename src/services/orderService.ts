import { initialCoupons } from '../data/coupons';
import { initialDemoLibrary, initialOrders } from '../data/orders';
import type { Coupon, LibraryItem, Order, OrderItem, OrderStatus } from '../types';

const ORDERS_KEY = 'haptech_orders_v1';
const COUPONS_KEY = 'haptech_coupons_v1';
const LIBRARY_KEY = 'haptech_library_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export const orderService = {
  getOrders(): Order[] {
    const orders = readStorage<Order[]>(ORDERS_KEY, initialOrders);
    return [...orders].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  updateOrderStatus(id: string, orderStatus: OrderStatus): Order | undefined {
    const orders = readStorage<Order[]>(ORDERS_KEY, initialOrders);
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) return undefined;
    const updated: Order = { ...orders[idx], orderStatus };
    const next = [...orders];
    next[idx] = updated;
    writeStorage(ORDERS_KEY, next);
    return updated;
  },

  createDemoOrder(params: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    billingState?: string;
    items: OrderItem[];
    subtotal: number;
    discountAmount: number;
    couponCode?: string;
    totalAmount: number;
  }): Order {
    const orders = readStorage<Order[]>(ORDERS_KEY, initialOrders);
    const refNumber = 1042 + orders.length;
    const now = new Date().toISOString();

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderReference: `HTD-2026-${refNumber}`,
      customerId: 'cust-demo',
      customerName: params.customerName,
      customerEmail: params.customerEmail,
      customerPhone: params.customerPhone,
      billingState: params.billingState,
      items: params.items,
      subtotal: params.subtotal,
      discountAmount: params.discountAmount,
      couponCode: params.couponCode,
      totalAmount: params.totalAmount,
      paymentMethod: 'Cashfree (Demo Mode)',
      paymentStatus: 'Demo Paid',
      orderStatus: 'Completed',
      createdAt: now,
      isDemoRecord: true,
    };

    writeStorage(ORDERS_KEY, [newOrder, ...orders]);

    // Also add purchased items into the demo digital library
    const library = readStorage<LibraryItem[]>(LIBRARY_KEY, initialDemoLibrary);
    const newLibraryEntries: LibraryItem[] = params.items.map((item) => ({
      id: `lib-${Date.now()}-${item.productId}`,
      productId: item.productId,
      productTitle: item.title,
      productSlug: item.slug,
      coverImage: item.thumbnail,
      purchaseDate: now,
      fileFormat: item.fileFormat,
      fileSize: item.fileSize,
      orderReference: newOrder.orderReference,
      downloadCount: 0,
    }));
    writeStorage(LIBRARY_KEY, [...newLibraryEntries, ...library]);

    return newOrder;
  },

  // Digital Library
  getLibraryItems(): LibraryItem[] {
    return readStorage<LibraryItem[]>(LIBRARY_KEY, initialDemoLibrary);
  },

  incrementLibraryDownload(id: string): LibraryItem[] {
    const items = readStorage<LibraryItem[]>(LIBRARY_KEY, initialDemoLibrary);
    const next = items.map((item) =>
      item.id === id ? { ...item, downloadCount: item.downloadCount + 1 } : item
    );
    writeStorage(LIBRARY_KEY, next);
    return next;
  },

  // Coupons
  getCoupons(): Coupon[] {
    return readStorage<Coupon[]>(COUPONS_KEY, initialCoupons);
  },

  validateCoupon(code: string, subtotal: number): { valid: boolean; discount: number; message: string; coupon?: Coupon } {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      return { valid: false, discount: 0, message: 'Enter a coupon code.' };
    }
    const coupons = this.getCoupons();
    const found = coupons.find((c) => c.code.toUpperCase() === clean);
    if (!found) {
      return { valid: false, discount: 0, message: 'Invalid coupon code.' };
    }
    if (!found.active) {
      return { valid: false, discount: 0, message: 'This demo coupon is currently inactive.' };
    }
    if (subtotal < found.minOrderAmount) {
      return {
        valid: false,
        discount: 0,
        message: `Minimum order of ₹${found.minOrderAmount} required for ${found.code}.`,
      };
    }

    let discount =
      found.discountType === 'percentage'
        ? Math.round((subtotal * found.discountValue) / 100)
        : found.discountValue;

    if (found.maxDiscount && discount > found.maxDiscount) {
      discount = found.maxDiscount;
    }
    if (discount > subtotal) {
      discount = subtotal;
    }

    return {
      valid: true,
      discount,
      message: `Demo coupon ${found.code} applied! You saved ₹${discount}.`,
      coupon: found,
    };
  },

  createCoupon(input: Omit<Coupon, 'id' | 'usedCount'>): Coupon {
    const coupons = this.getCoupons();
    const created: Coupon = {
      ...input,
      id: `coup-${Date.now()}`,
      code: input.code.trim().toUpperCase(),
      usedCount: 0,
    };
    writeStorage(COUPONS_KEY, [created, ...coupons]);
    return created;
  },

  updateCoupon(id: string, patch: Partial<Coupon>): Coupon[] {
    const coupons = this.getCoupons();
    const next = coupons.map((c) => (c.id === id ? { ...c, ...patch } : c));
    writeStorage(COUPONS_KEY, next);
    return next;
  },

  deleteCoupon(id: string): Coupon[] {
    const coupons = this.getCoupons().filter((c) => c.id !== id);
    writeStorage(COUPONS_KEY, coupons);
    return coupons;
  },
};
