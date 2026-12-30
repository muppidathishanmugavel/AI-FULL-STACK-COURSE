import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { Header } from '../navigation/Header';

export function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FC] text-[#172033]">
      <Header />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-white pt-12 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <BrandLogo />
              <p className="text-sm font-medium text-[#172033]">
                Digital Products. Smarter Solutions. Better Possibilities.
              </p>
              <p className="text-xs leading-relaxed text-[#64748B]">
                Discover, Download and Grow with HAPTECH DIGITAL. Single-seller Indian digital
                marketplace with all prices in INR (₹) and Asia/Kolkata timezone.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#172033]">Marketplace</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                <li>
                  <Link to="/shop" className="hover:text-[#5B45E8]">
                    All Digital Products
                  </Link>
                </li>
                <li>
                  <Link to="/shop?bestseller=true" className="hover:text-[#5B45E8]">
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link to="/shop?sort=newest" className="hover:text-[#5B45E8]">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="hover:text-[#5B45E8]">
                    Saved Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#172033]">Customer Area</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                <li>
                  <Link to="/my-account" className="hover:text-[#5B45E8]">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link to="/my-library" className="hover:text-[#5B45E8]">
                    My Digital Library
                  </Link>
                </li>
                <li>
                  <Link to="/my-orders" className="hover:text-[#5B45E8]">
                    My Orders
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="hover:text-[#5B45E8]">
                    Shopping Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#172033]">Company & Support</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                <li>
                  <Link to="/about" className="hover:text-[#5B45E8]">
                    About HAPTECH DIGITAL
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#5B45E8]">
                    Contact Support
                  </Link>
                </li>
                <li>
                  <span className="text-xs text-slate-400">
                    Payments: Cashfree (Planned Phase 2)
                  </span>
                </li>
                <li>
                  <span className="text-xs text-slate-400">
                    Delivery: Google Drive API (Planned Phase 2)
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-[#64748B] sm:flex-row">
            <p>© {new Date().getFullYear()} HAPTECH DIGITAL. Phase 1 Frontend Demonstration.</p>
            <p>Currency: INR (₹) • Timezone: Asia/Kolkata (IST)</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
