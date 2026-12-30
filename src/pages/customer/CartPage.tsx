import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { useCartStore } from '../../store/cartStore';
import { formatINR } from '../../utils/format';

export function CartPage() {
  const {
    items,
    couponCode,
    discountAmount,
    couponMessage,
    removeFromCart,
    updateQuantity,
    applyCoupon,
    clearCoupon,
    getSubtotal,
    getTotal,
  } = useCartStore();

  const [codeInput, setCodeInput] = useState(couponCode);
  const subtotal = getSubtotal();
  const total = getTotal();

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    applyCoupon(codeInput);
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="primary">Shopping Cart</Badge>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Your Digital Cart ({items.length})
            </h1>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-[#5B45E8] hover:underline">
            ← Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <Card className="p-12 text-center max-w-xl mx-auto">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5B45E8]/10 text-[#5B45E8]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#172033]">
              Your cart is empty
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Explore eBooks, Excel dashboards, Canva bundles, and digital planners in INR.
            </p>
            <Link to="/shop" className="mt-6 inline-block">
              <Button size="lg">Browse Digital Products</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {items.map(({ product, quantity }) => (
                <Card key={product.id} className="p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Link to={`/product/${product.slug}`} className="shrink-0">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-24 w-32 rounded-xl object-cover border border-slate-100"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge variant="violet">{product.fileFormat}</Badge>
                        <span className="text-xs text-[#64748B]">{product.fileSize}</span>
                      </div>
                      <Link to={`/product/${product.slug}`}>
                        <h3 className="mt-1 font-display text-base font-bold text-[#172033] hover:text-[#5B45E8]">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#64748B] mt-0.5">{product.categoryName}</p>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="flex items-center rounded-xl border border-slate-200 bg-[#F8F9FC]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-2 text-slate-600 hover:text-[#5B45E8] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#172033]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-2 text-slate-600 hover:text-[#5B45E8] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[76px]">
                        <p className="font-display text-base font-extrabold text-[#172033]">
                          {formatINR(product.price * quantity)}
                        </p>
                        {product.originalPrice > product.price && (
                          <p className="text-xs text-slate-400 line-through">
                            {formatINR(product.originalPrice * quantity)}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        aria-label="Remove product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <Card className="p-6 space-y-5 sticky top-28">
                <h2 className="font-display text-lg font-bold text-[#172033]">Order Summary</h2>

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="block text-xs font-semibold text-[#64748B]">
                    Demo Coupon Code (Try: HAPTECH10, WELCOME50, BUNDLE20)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Enter coupon"
                        className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-xs font-semibold uppercase focus:border-[#5B45E8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <Button type="submit" variant="secondary" size="sm">
                      Apply
                    </Button>
                  </div>
                  {couponMessage && (
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          discountAmount > 0
                            ? 'font-semibold text-emerald-600'
                            : 'font-medium text-rose-600'
                        }
                      >
                        {couponMessage}
                      </span>
                      {couponCode && (
                        <button
                          type="button"
                          onClick={() => {
                            clearCoupon();
                            setCodeInput('');
                          }}
                          className="text-slate-400 underline hover:text-slate-600 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  )}
                </form>

                <div className="space-y-2.5 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between text-[#64748B]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#172033]">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#64748B]">
                    <span>Demo Coupon Discount</span>
                    <span className="font-semibold text-emerald-600">
                      -{formatINR(discountAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-[#172033]">
                    <span>Final Total</span>
                    <span className="font-display text-xl text-[#5B45E8]">{formatINR(total)}</span>
                  </div>
                </div>

                <Link to="/checkout" className="block">
                  <Button size="lg" className="w-full">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        )}
      </div>
    </CustomerLayout>
  );
}
