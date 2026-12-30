import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { BrandLogo } from '../common/BrandLogo';

export function Header() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const cartCount = useCartStore((s) => s.items.length);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { customerUser, language, setLanguage } = useAuthStore();

  const categories = productService.getCategories(true);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Subtle Phase 1 Info Strip */}
      <div className="bg-[#172033] px-4 py-1.5 text-center text-[11px] font-medium text-slate-200">
        <span>
          HAPTECH DIGITAL • Digital Products. Smarter Solutions. Better Possibilities.{' '}
          <span className="hidden sm:inline text-emerald-400 font-semibold">
            | Phase 1 Frontend Demo (Prices in INR ₹)
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#172033]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors hover:text-[#5B45E8] ${isActive ? 'text-[#5B45E8]' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `transition-colors hover:text-[#5B45E8] ${isActive ? 'text-[#5B45E8]' : ''}`
            }
          >
            Shop
          </NavLink>

          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCatDropdownOpen(true)}
            onMouseLeave={() => setCatDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1 py-1 transition-colors hover:text-[#5B45E8] cursor-pointer"
            >
              Categories
              <ChevronDown className="h-4 w-4" />
            </button>

            {catDropdownOpen && (
              <div className="absolute left-0 top-full w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                <div className="max-h-96 overflow-y-auto space-y-0.5">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setCatDropdownOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[#172033] hover:bg-[#5B45E8]/8 hover:text-[#5B45E8]"
                    >
                      <span>{cat.name}</span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {cat.productCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/shop?bestseller=true"
            className="transition-colors hover:text-[#5B45E8]"
          >
            Best Sellers
          </Link>
          <Link
            to="/shop?sort=newest"
            className="transition-colors hover:text-[#5B45E8]"
          >
            New Arrivals
          </Link>
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search templates, eBooks..."
              className="w-48 xl:w-64 rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-xs text-[#172033] placeholder:text-slate-400 focus:border-[#5B45E8] focus:bg-white focus:outline-none"
            />
          </form>

          {/* Language Toggle (English + Tamil-ready architecture) */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            title="Switch language (English / Tamil preview)"
            className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold text-[#64748B] hover:border-[#5B45E8]/40 hover:text-[#5B45E8] cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{language === 'en' ? 'EN' : 'தமிழ்'}</span>
          </button>

          <Link
            to="/wishlist"
            className="relative rounded-xl border border-slate-200 p-2 text-[#172033] transition-colors hover:border-[#5B45E8]/40 hover:text-[#5B45E8]"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative rounded-xl border border-slate-200 p-2 text-[#172033] transition-colors hover:border-[#5B45E8]/40 hover:text-[#5B45E8]"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#5B45E8] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to={customerUser ? '/my-account' : '/login'}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#5B45E8] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#4934D4]"
          >
            <User className="h-4 w-4" />
            <span>{customerUser ? customerUser.name.split(' ')[0] : 'Login'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl border border-slate-200 p-2 text-[#172033] lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4 flex items-center relative">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search digital products..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2.5 pl-9 pr-3 text-sm text-[#172033] focus:border-[#5B45E8] focus:outline-none"
            />
          </form>

          <div className="space-y-1 text-sm font-semibold text-[#172033]">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 hover:bg-slate-50"
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 hover:bg-slate-50"
            >
              All Products
            </Link>
            <Link
              to="/shop?bestseller=true"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 hover:bg-slate-50"
            >
              Best Sellers
            </Link>
            <Link
              to="/shop?sort=newest"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 hover:bg-slate-50"
            >
              New Arrivals
            </Link>
            <Link
              to={customerUser ? '/my-account' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 text-[#5B45E8] hover:bg-[#5B45E8]/5"
            >
              {customerUser ? 'My Account & Library' : 'Customer Login / Register'}
            </Link>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Categories
            </p>
            <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#64748B] hover:bg-slate-50 hover:text-[#5B45E8]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
