import { Filter, Grid3X3, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { ProductCard } from '../../components/products/ProductCard';
import { productService, type ProductQueryParams } from '../../services/productService';

const PAGE_SIZE = 12;

export function ShopPage() {
  const { slug: routeCategorySlug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') ?? '');
  const [categorySlug, setCategorySlug] = useState(routeCategorySlug ?? searchParams.get('category') ?? 'all');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<NonNullable<ProductQueryParams['sortBy']>>(
    (searchParams.get('sort') as ProductQueryParams['sortBy']) || 'newest'
  );
  const [featuredOnly, setFeaturedOnly] = useState(searchParams.get('featured') === 'true');
  const [bestsellerOnly, setBestsellerOnly] = useState(searchParams.get('bestseller') === 'true');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    if (routeCategorySlug) {
      setCategorySlug(routeCategorySlug);
    } else {
      setCategorySlug(searchParams.get('category') ?? 'all');
    }
    setSearch(searchParams.get('q') ?? '');
    setFeaturedOnly(searchParams.get('featured') === 'true');
    setBestsellerOnly(searchParams.get('bestseller') === 'true');
    const sortParam = searchParams.get('sort') as ProductQueryParams['sortBy'] | null;
    if (sortParam) setSortBy(sortParam);
    setVisibleCount(PAGE_SIZE);
  }, [routeCategorySlug, searchParams]);

  const categories = productService.getCategories(true);
  const activeCategory = categorySlug !== 'all' ? productService.getCategoryBySlug(categorySlug) : undefined;

  const filteredProducts = useMemo(() => {
    return productService.getAllProducts({
      search,
      categorySlug,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      featuredOnly,
      bestsellerOnly,
      sortBy,
    });
  }, [search, categorySlug, minPrice, maxPrice, featuredOnly, bestsellerOnly, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSearch('');
    setCategorySlug(routeCategorySlug ?? 'all');
    setMinPrice('');
    setMaxPrice('');
    setFeaturedOnly(false);
    setBestsellerOnly(false);
    setSortBy('newest');
    setSearchParams({});
  };

  const FiltersPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-sm font-bold text-[#172033] mb-2.5">Search</h3>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Keyword, eBook, Excel..."
            className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-sm focus:border-[#5B45E8] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm font-bold text-[#172033] mb-2.5">Categories</h3>
        <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setCategorySlug('all')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              categorySlug === 'all'
                ? 'bg-[#5B45E8] text-white'
                : 'text-[#64748B] hover:bg-slate-100 hover:text-[#172033]'
            }`}
          >
            <span>All Categories</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategorySlug(cat.slug)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                categorySlug === cat.slug
                  ? 'bg-[#5B45E8] text-white'
                  : 'text-[#64748B] hover:bg-slate-100 hover:text-[#172033]'
              }`}
            >
              <span className="truncate text-left">{cat.name}</span>
              <span
                className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] ${
                  categorySlug === cat.slug ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {cat.productCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm font-bold text-[#172033] mb-2.5">Price Range (INR ₹)</h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min ₹"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#5B45E8] focus:outline-none"
          />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max ₹"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#5B45E8] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-display text-sm font-bold text-[#172033]">Highlights</h3>
        <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] cursor-pointer">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#5B45E8] focus:ring-[#5B45E8]"
          />
          Featured Products Only
        </label>
        <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] cursor-pointer">
          <input
            type="checkbox"
            checked={bestsellerOnly}
            onChange={(e) => setBestsellerOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#5B45E8] focus:ring-[#5B45E8]"
          />
          Best Sellers Only
        </label>
      </div>

      <Button variant="outline" size="sm" onClick={resetFilters} className="w-full">
        Reset All Filters
      </Button>
    </div>
  );

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 border border-slate-200/80 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge variant="primary">HAPTECH DIGITAL Store</Badge>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              {activeCategory ? activeCategory.name : 'All Digital Products'}
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              {activeCategory
                ? activeCategory.description
                : 'Browse eBooks, Excel dashboards, Canva bundles, ATS resumes, and productivity kits in INR.'}
            </p>
          </div>
          <div className="text-sm font-semibold text-[#5B45E8]">
            Showing {visibleProducts.length} of {filteredProducts.length} products
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <Card className="p-5 sticky top-28">{FiltersPanel}</Card>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#172033] lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>

              <div className="flex items-center gap-2">
                <Filter className="hidden sm:block h-4 w-4 text-slate-400" />
                <span className="text-xs font-semibold text-[#64748B]">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as NonNullable<ProductQueryParams['sortBy']>)}
                  className="rounded-xl border border-slate-200 bg-[#F8F9FC] px-3 py-1.5 text-xs font-semibold text-[#172033] focus:border-[#5B45E8] focus:outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="popularity">Popularity</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-[#5B45E8] shadow-xs' : 'text-slate-500'
                  }`}
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-[#5B45E8] shadow-xs' : 'text-slate-500'
                  }`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="font-display text-lg font-bold text-[#172033]">
                  No digital products match your filters
                </p>
                <p className="mt-1 text-sm text-[#64748B]">
                  Try clearing some filters or searching with a broader keyword.
                </p>
                <Button onClick={resetFilters} className="mt-4">
                  Clear Filters
                </Button>
              </Card>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'
                      : 'space-y-4'
                  }
                >
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} viewMode={viewMode} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="mt-10 text-center">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-80 max-w-full bg-white p-5 overflow-y-auto shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-base font-bold">Filter Products</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-lg p-1 text-slate-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FiltersPanel}
          </div>
          <div
            className="flex-1 bg-slate-900/50"
            onClick={() => setMobileFilterOpen(false)}
          />
        </div>
      )}
    </CustomerLayout>
  );
}
