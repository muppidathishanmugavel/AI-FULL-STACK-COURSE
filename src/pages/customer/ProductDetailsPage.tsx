import {
  ArrowLeft,
  Check,
  CheckCircle2,
  FileText,
  HardDrive,
  Heart,
  Laptop,
  ShieldCheck,
  ShoppingCart,
  Star,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge, Button, Card, DemoModeNotice } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { ProductCard } from '../../components/products/ProductCard';
import { productService } from '../../services/productService';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { formatINR } from '../../utils/format';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = slug ? productService.getProductBySlug(slug) : undefined;
  const { addToCart, isInCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  if (!product) {
    return (
      <CustomerLayout>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-[#172033]">Product Not Found</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            The digital product you are looking for may have been moved or unpublished.
          </p>
          <Link to="/shop" className="mt-6 inline-block">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </CustomerLayout>
    );
  }

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const related = productService.getRelatedProducts(product, 4);
  const gallery = product.gallery.length ? product.gallery : [product.thumbnail];

  const handleBuyNow = () => {
    if (!inCart) {
      addToCart(product);
    }
    navigate('/checkout');
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#5B45E8]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Digital Marketplace
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img
                src={gallery[selectedImageIdx] ?? product.thumbnail}
                alt={product.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? 'border-[#5B45E8] shadow-md'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Preview ${idx + 1}`} className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link to={`/category/${product.categorySlug}`}>
                  <Badge variant="primary">{product.categoryName}</Badge>
                </Link>
                <Badge variant="violet">{product.fileFormat}</Badge>
                {product.bestseller && <Badge variant="amber">Best Seller</Badge>}
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
                {product.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#64748B]">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-[#172033]">{product.rating}</span>
                  <span>({product.reviewCount} sample reviews)</span>
                </div>
                <span>•</span>
                <span>{product.salesCount}+ demo downloads</span>
              </div>
            </div>

            {/* Pricing Box */}
            <Card className="p-5 bg-gradient-to-br from-white to-[#F8F9FC]">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-[#172033]">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-slate-400 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {product.discountPercent > 0 && (
                  <Badge variant="emerald">Save {product.discountPercent}%</Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Sample catalogue price in INR (₹). Instant digital access in Phase 1 demo mode.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant={inCart ? 'emerald' : 'primary'}
                  size="lg"
                  className="flex-1 min-w-[160px]"
                  onClick={() => addToCart(product)}
                >
                  {inCart ? <Check className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
                  {inCart ? 'Added to Cart' : 'Add to Cart'}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="flex-1 min-w-[150px]"
                  onClick={handleBuyNow}
                >
                  <Zap className="h-5 w-5" />
                  Buy Now (Demo)
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`h-5 w-5 ${inWishlist ? 'fill-rose-500 text-rose-500' : ''}`} />
                </Button>
              </div>
            </Card>

            {/* Quick File Specs */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <FileText className="h-4 w-4 text-[#5B45E8]" />
                  <span>Format</span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#172033]">
                  {product.fileFormat}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <HardDrive className="h-4 w-4 text-[#5B45E8]" />
                  <span>File Size</span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#172033]">
                  {product.fileSize}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  <span>Delivery</span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#172033]">
                  Digital Library
                </p>
              </div>
            </div>

            <DemoModeNotice description="Phase 1 Frontend Demo: Checkout and file downloads are simulated locally. Real Cashfree payments and Google Drive file delivery will be connected in Phase 2." />
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2 space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#172033]">Product Overview</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#64748B]">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2">
              <div>
                <h3 className="font-display text-base font-bold text-[#172033] mb-3">
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {product.whatsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#64748B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-[#172033] mb-3">
                  Key Benefits
                </h3>
                <ul className="space-y-2">
                  {product.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#64748B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5B45E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-5 h-fit">
            <div>
              <div className="flex items-center gap-2">
                <Laptop className="h-5 w-5 text-[#5B45E8]" />
                <h3 className="font-display text-base font-bold text-[#172033]">Compatibility</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                {product.compatibility.map((c) => (
                  <li key={c} className="rounded-xl bg-[#F8F9FC] px-3 py-2">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#172033] mb-2">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#64748B]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-extrabold text-[#172033] mb-6">
              Related Digital Products
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </CustomerLayout>
  );
}
