import { initialCategories } from '../data/categories';
import { initialProducts } from '../data/products';
import type { Category, Product, PublicationStatus } from '../types';
import { buildProductCoverSvg, calculateDiscountPercent, slugify } from '../utils/format';

const PRODUCTS_KEY = 'haptech_products_v1';
const CATEGORIES_KEY = 'haptech_categories_v1';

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
    // ignore quota errors in demo mode
  }
}

export interface ProductQueryParams {
  search?: string;
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  featuredOnly?: boolean;
  bestsellerOnly?: boolean;
  includeDrafts?: boolean;
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating';
}

export const productService = {
  getAllProducts(params: ProductQueryParams = {}): Product[] {
    let items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);

    if (!params.includeDrafts) {
      items = items.filter((p) => p.status === 'published');
    }

    if (params.search && params.search.trim()) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (params.categorySlug && params.categorySlug !== 'all') {
      items = items.filter((p) => p.categorySlug === params.categorySlug);
    }

    if (typeof params.minPrice === 'number') {
      items = items.filter((p) => p.price >= params.minPrice!);
    }

    if (typeof params.maxPrice === 'number') {
      items = items.filter((p) => p.price <= params.maxPrice!);
    }

    if (params.featuredOnly) {
      items = items.filter((p) => p.featured);
    }

    if (params.bestsellerOnly) {
      items = items.filter((p) => p.bestseller);
    }

    const sorted = [...items];
    switch (params.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'popularity':
        sorted.sort((a, b) => b.salesCount - a.salesCount);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return sorted;
  },

  getProductBySlug(slug: string): Product | undefined {
    const items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    return items.find((p) => p.slug === slug);
  },

  getProductById(id: string): Product | undefined {
    const items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    return items.find((p) => p.id === id);
  },

  getRelatedProducts(product: Product, limit = 4): Product[] {
    const items = this.getAllProducts();
    return items
      .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
      .slice(0, limit);
  },

  createProduct(
    input: Omit<Product, 'id' | 'discountPercent' | 'createdAt' | 'updatedAt' | 'rating' | 'reviewCount' | 'salesCount'>
  ): Product {
    const items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    const now = new Date().toISOString();
    const id = `prod-${Date.now()}`;
    const slug = input.slug ? slugify(input.slug) : slugify(input.title);
    const discountPercent = calculateDiscountPercent(input.price, input.originalPrice);
    const fallbackCover = buildProductCoverSvg(
      input.title,
      input.categoryName,
      input.fileFormat,
      items.length
    );

    const newProduct: Product = {
      ...input,
      id,
      slug,
      discountPercent,
      thumbnail: input.thumbnail || fallbackCover,
      gallery: input.gallery?.length ? input.gallery : [input.thumbnail || fallbackCover],
      rating: 4.8,
      reviewCount: 0,
      salesCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    writeStorage(PRODUCTS_KEY, [newProduct, ...items]);
    return newProduct;
  },

  updateProduct(id: string, patch: Partial<Product>): Product | undefined {
    const items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    const index = items.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    const existing = items[index];
    const nextPrice = patch.price ?? existing.price;
    const nextOrig = patch.originalPrice ?? existing.originalPrice;
    const updated: Product = {
      ...existing,
      ...patch,
      discountPercent: calculateDiscountPercent(nextPrice, nextOrig),
      updatedAt: new Date().toISOString(),
    };

    const nextItems = [...items];
    nextItems[index] = updated;
    writeStorage(PRODUCTS_KEY, nextItems);
    return updated;
  },

  deleteProduct(id: string): void {
    const items = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    writeStorage(
      PRODUCTS_KEY,
      items.filter((p) => p.id !== id)
    );
  },

  duplicateProduct(id: string): Product | undefined {
    const existing = this.getProductById(id);
    if (!existing) return undefined;
    return this.createProduct({
      ...existing,
      title: `${existing.title} (Copy)`,
      slug: `${existing.slug}-copy-${Date.now().toString().slice(-4)}`,
      status: 'draft',
    });
  },

  togglePublishStatus(id: string, status: PublicationStatus): Product | undefined {
    return this.updateProduct(id, { status });
  },

  // Categories
  getCategories(activeOnly = false): Category[] {
    const cats = readStorage<Category[]>(CATEGORIES_KEY, initialCategories);
    const products = readStorage<Product[]>(PRODUCTS_KEY, initialProducts);
    const enriched = cats
      .map((cat) => ({
        ...cat,
        productCount: products.filter((p) => p.categoryId === cat.id || p.categorySlug === cat.slug).length,
      }))
      .sort((a, b) => a.displayOrder - b.displayOrder);

    return activeOnly ? enriched.filter((c) => c.active) : enriched;
  },

  getCategoryBySlug(slug: string): Category | undefined {
    return this.getCategories().find((c) => c.slug === slug);
  },

  createCategory(input: Omit<Category, 'id' | 'productCount'>): Category {
    const cats = readStorage<Category[]>(CATEGORIES_KEY, initialCategories);
    const created: Category = {
      ...input,
      id: `cat-${Date.now()}`,
      slug: slugify(input.slug || input.name),
      image: input.image || buildProductCoverSvg(input.name, 'Category', 'DIR', cats.length),
      productCount: 0,
    };
    writeStorage(CATEGORIES_KEY, [...cats, created]);
    return created;
  },

  updateCategory(id: string, patch: Partial<Category>): Category | undefined {
    const cats = readStorage<Category[]>(CATEGORIES_KEY, initialCategories);
    const idx = cats.findIndex((c) => c.id === id);
    if (idx === -1) return undefined;
    const updated: Category = { ...cats[idx], ...patch };
    const next = [...cats];
    next[idx] = updated;
    writeStorage(CATEGORIES_KEY, next);
    return updated;
  },

  deleteCategory(id: string): void {
    const cats = readStorage<Category[]>(CATEGORIES_KEY, initialCategories);
    writeStorage(
      CATEGORIES_KEY,
      cats.filter((c) => c.id !== id)
    );
  },
};
