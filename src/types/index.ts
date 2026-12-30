export type LanguageCode = 'en' | 'ta';

export type DigitalFileFormat =
  | 'PDF'
  | 'XLSX'
  | 'XLS'
  | 'DOCX'
  | 'PPTX'
  | 'ZIP'
  | 'PNG'
  | 'JPG'
  | 'CANVA'
  | 'NOTION';

export type PublicationStatus = 'published' | 'draft';

export interface Product {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  price: number; // INR
  originalPrice: number; // INR
  discountPercent: number;
  thumbnail: string;
  gallery: string[];
  fileFormat: DigitalFileFormat;
  fileSize: string;
  digitalFileName: string;
  driveFileId?: string;
  whatsIncluded: string[];
  benefits: string[];
  compatibility: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  salesCount: number;
  featured: boolean;
  bestseller: boolean;
  status: PublicationStatus;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  iconName: string;
  active: boolean;
  productCount: number;
  displayOrder: number;
}

export type OrderStatus =
  | 'Pending'
  | 'Paid'
  | 'Processing'
  | 'Completed'
  | 'Failed'
  | 'Refunded'
  | 'Cancelled';

export type PaymentStatus = 'Demo Paid' | 'Pending' | 'Failed' | 'Refunded';

export interface OrderItem {
  productId: string;
  title: string;
  slug: string;
  thumbnail: string;
  price: number;
  quantity: number;
  fileFormat: DigitalFileFormat;
  fileSize: string;
}

export interface Order {
  id: string;
  orderReference: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  billingState?: string;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  totalAmount: number;
  paymentMethod: 'Cashfree (Demo Mode)';
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
  isDemoRecord: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  state?: string;
  registeredAt: string;
  orderCount: number;
  totalSpent: number;
  status: 'active' | 'inactive';
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  startDate: string;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  active: boolean;
}

export type ReviewStatus = 'approved' | 'pending' | 'rejected' | 'hidden';

export interface Review {
  id: string;
  productId: string;
  productTitle: string;
  customerName: string;
  customerCity: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: ReviewStatus;
  isDemoSample: boolean;
}

export interface LibraryItem {
  id: string;
  productId: string;
  productTitle: string;
  productSlug: string;
  coverImage: string;
  purchaseDate: string;
  fileFormat: DigitalFileFormat;
  fileSize: string;
  orderReference: string;
  downloadCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  avatarInitials: string;
  isDemoAccount: true;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  secondaryTagline: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  supportHours: string;
  currency: 'INR';
  currencySymbol: '₹';
  timezone: 'Asia/Kolkata';
  defaultLanguage: LanguageCode;
  enableTamilPreview: boolean;
  cashfreeEnvironment: 'sandbox_placeholder' | 'not_configured';
  googleDriveConnected: false;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
}

export interface DriveFileRecord {
  id: string;
  name: string;
  format: DigitalFileFormat;
  size: string;
  associatedProductId?: string;
  associatedProductTitle?: string;
  lastModified: string;
  status: 'unconnected_placeholder';
}
