import { Check, Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import type { Product } from '../../types';
import { formatINR } from '../../utils/format';
import { Badge, Button } from '../common/UIPrimitives';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addToCart, isInCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  if (viewMode === 'list') {
    return (
      <div className="group flex flex-col sm:flex-row gap-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#8066F5]/40 hover:shadow-md">
        <Link
          to={`/product/${product.slug}`}
          className="relative w-full sm:w-56 shrink-0 overflow-hidden rounded-xl bg-slate-50"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.discountPercent > 0 && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#10B981] px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
              {product.discountPercent}% OFF
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                to={`/category/${product.categorySlug}`}
                className="text-xs font-semibold text-[#5B45E8] hover:underline"
              >
                {product.categoryName}
              </Link>
              <div className="flex items-center gap-1.5">
                <Badge variant="violet">{product.fileFormat}</Badge>
                {product.bestseller && <Badge variant="amber">Best Seller</Badge>}
              </div>
            </div>

            <Link to={`/product/${product.slug}`}>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#172033] group-hover:text-[#5B45E8] transition-colors">
                {product.title}
              </h3>
            </Link>
            <p className="mt-1 text-sm text-[#64748B] line-clamp-2">{product.shortDescription}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-xl font-extrabold text-[#172033]">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-xs text-[#64748B]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-[#172033]">{product.rating}</span>
                  <span>({product.reviewCount} sample reviews)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleWishlist(product)}
                className={`rounded-xl border p-2.5 transition-colors cursor-pointer ${
                  inWishlist
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-rose-500'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
              <Link to={`/product/${product.slug}`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                  View
                </Button>
              </Link>
              <Button
                variant={inCart ? 'emerald' : 'primary'}
                size="sm"
                onClick={() => addToCart(product)}
              >
                {inCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                {inCart ? 'In Cart' : 'Add to Cart'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8066F5]/40 hover:shadow-lg hover:shadow-slate-200/70">
      <div className="relative overflow-hidden bg-slate-50">
        <Link to={`/product/${product.slug}`} className="block">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.discountPercent > 0 && (
            <span className="rounded-full bg-[#10B981] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
              -{product.discountPercent}%
            </span>
          )}
          {product.bestseller && (
            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
              Best Seller
            </span>
          )}
        </div>

        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-xs transition-colors cursor-pointer ${
            inWishlist ? 'text-rose-600' : 'text-slate-500 hover:text-rose-500'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        <span className="absolute bottom-3 right-3 rounded-lg bg-[#172033]/80 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
          {product.fileFormat}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          to={`/category/${product.categorySlug}`}
          className="text-xs font-semibold text-[#5B45E8] hover:underline line-clamp-1"
        >
          {product.categoryName}
        </Link>

        <Link to={`/product/${product.slug}`} className="mt-1">
          <h3 className="font-display text-base font-bold leading-snug text-[#172033] line-clamp-2 group-hover:text-[#5B45E8] transition-colors">
            {product.title}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-lg font-extrabold text-[#172033]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-[#64748B]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-[#172033]">{product.rating}</span>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to={`/product/${product.slug}`} className="w-full">
              <Button variant="outline" size="sm" className="w-full">
                View Product
              </Button>
            </Link>
            <Button
              variant={inCart ? 'emerald' : 'primary'}
              size="sm"
              className="w-full"
              onClick={() => addToCart(product)}
            >
              {inCart ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
              {inCart ? 'Added' : 'Add'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
