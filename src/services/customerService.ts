import { initialCustomers } from '../data/customers';
import { initialReviews } from '../data/reviews';
import type { Customer, Review, ReviewStatus, StoreSettings } from '../types';

const CUSTOMERS_KEY = 'haptech_customers_v1';
const REVIEWS_KEY = 'haptech_reviews_v1';
const SETTINGS_KEY = 'haptech_settings_v1';

const defaultSettings: StoreSettings = {
  storeName: 'HAPTECH DIGITAL',
  tagline: 'Digital Products. Smarter Solutions. Better Possibilities.',
  secondaryTagline: 'Discover, Download and Grow with HAPTECH DIGITAL.',
  description:
    'Single-seller Indian digital products marketplace offering practical eBooks, Excel dashboards, Canva kits, ATS resumes, and productivity planners in INR.',
  contactEmail: 'support@haptechdigital.in',
  contactPhone: '+91 98400 00000 (Demo)',
  supportHours: 'Mon–Sat, 10:00 AM – 6:30 PM IST',
  currency: 'INR',
  currencySymbol: '₹',
  timezone: 'Asia/Kolkata',
  defaultLanguage: 'en',
  enableTamilPreview: true,
  cashfreeEnvironment: 'sandbox_placeholder',
  googleDriveConnected: false,
  seoDefaultTitle: 'HAPTECH DIGITAL — Digital Products Marketplace India',
  seoDefaultDescription:
    'Explore practical eBooks, templates, planners, spreadsheets, creative resources and digital tools in INR.',
};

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

export const customerService = {
  getCustomers(): Customer[] {
    return readStorage<Customer[]>(CUSTOMERS_KEY, initialCustomers);
  },

  getReviews(): Review[] {
    return readStorage<Review[]>(REVIEWS_KEY, initialReviews);
  },

  updateReviewStatus(id: string, status: ReviewStatus): Review[] {
    const reviews = this.getReviews();
    const next = reviews.map((r) => (r.id === id ? { ...r, status } : r));
    writeStorage(REVIEWS_KEY, next);
    return next;
  },

  getSettings(): StoreSettings {
    return readStorage<StoreSettings>(SETTINGS_KEY, defaultSettings);
  },

  updateSettings(patch: Partial<StoreSettings>): StoreSettings {
    const current = this.getSettings();
    const next: StoreSettings = {
      ...current,
      ...patch,
      googleDriveConnected: false, // Phase 1 strictly non-connected
    };
    writeStorage(SETTINGS_KEY, next);
    return next;
  },
};
