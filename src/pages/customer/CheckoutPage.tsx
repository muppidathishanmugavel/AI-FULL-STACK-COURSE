import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Lock, ShieldAlert, Tag } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { Badge, Button, Card, DemoModeNotice, Input } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { orderService } from '../../services/orderService';
import { paymentService } from '../../services/paymentService';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import type { Order } from '../../types';
import { formatINR } from '../../utils/format';

const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Please enter your full name'),
  customerEmail: z.string().email('Please enter a valid email address'),
  customerPhone: z
    .string()
    .regex(/^[+]?[0-9\s-]{10,15}$/, 'Please enter a valid 10-digit Indian mobile number'),
  billingState: z.string().min(2, 'Please enter your state (e.g., Tamil Nadu, Karnataka)'),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export function CheckoutPage() {
  const { items, couponCode, discountAmount, applyCoupon, getSubtotal, getTotal, clearCart } =
    useCartStore();
  const customerUser = useAuthStore((s) => s.customerUser);

  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponFeedback, setCouponFeedback] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const subtotal = getSubtotal();
  const total = getTotal();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: customerUser?.name.replace(' (Demo)', '') ?? '',
      customerEmail: customerUser?.email ?? '',
      customerPhone: customerUser?.phone ?? '',
      billingState: 'Tamil Nadu',
    },
  });

  const handleApplyCoupon = () => {
    const res = applyCoupon(couponInput);
    setCouponFeedback(res.message);
  };

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) return;
    setIsSimulating(true);
    try {
      await paymentService.simulateDemoCheckout({
        amountINR: total,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
      });

      const order = orderService.createDemoOrder({
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        billingState: data.billingState,
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          title: product.title,
          slug: product.slug,
          thumbnail: product.thumbnail,
          price: product.price,
          quantity,
          fileFormat: product.fileFormat,
          fileSize: product.fileSize,
        })),
        subtotal,
        discountAmount,
        couponCode: couponCode || undefined,
        totalAmount: total,
      });

      clearCart();
      setConfirmedOrder(order);
    } finally {
      setIsSimulating(false);
    }
  };

  if (confirmedOrder) {
    return (
      <CustomerLayout>
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
          <Card className="p-8 text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <Badge variant="amber">Simulated Order Confirmation (Phase 1 Demo)</Badge>
            <h1 className="font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Demo Order Confirmed!
            </h1>
            <p className="text-sm text-[#64748B]">
              Thank you, <span className="font-semibold text-[#172033]">{confirmedOrder.customerName}</span>.
              Your simulated order reference is{' '}
              <span className="font-bold text-[#5B45E8]">{confirmedOrder.orderReference}</span>.
              No real payment was processed.
            </p>

            <div className="rounded-2xl bg-[#F8F9FC] p-4 text-left text-sm space-y-2 border border-slate-200">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Payment Provider</span>
                <span className="font-semibold text-[#172033]">Cashfree (Demo Mode)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Simulated Total</span>
                <span className="font-bold text-[#172033]">
                  {formatINR(confirmedOrder.totalAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Digital Library</span>
                <span className="font-semibold text-emerald-600">Added to My Library (Demo)</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/my-library">
                <Button size="lg">Go to My Digital Library</Button>
              </Link>
              <Link to="/shop">
                <Button variant="outline" size="lg">
                  Continue Browsing
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="amber">Demonstration Checkout</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
            Checkout
          </h1>
        </div>

        <DemoModeNotice
          title="Demonstration Payment Experience — No Real Money Charged"
          description="Cashfree is the planned Phase 2 payment gateway. In Phase 1, do NOT enter card numbers, CVVs, UPI PINs, or banking credentials. Submitting this form creates a simulated demo order."
        />

        {items.length === 0 ? (
          <Card className="mt-8 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#172033]">Your cart is empty</p>
            <Link to="/shop" className="mt-4 inline-block">
              <Button>Browse Products</Button>
            </Link>
          </Card>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Billing & Customer Details */}
            <div className="lg:col-span-7 space-y-6">
              <Card className="p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#172033]">
                  Customer & Billing Information
                </h2>

                <Input
                  label="Full Name"
                  placeholder="e.g., Aarav Sharma"
                  error={errors.customerName?.message}
                  {...register('customerName')}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Email Address (for digital receipt)"
                    type="email"
                    placeholder="you@example.in"
                    error={errors.customerEmail?.message}
                    {...register('customerEmail')}
                  />
                  <Input
                    label="Mobile Number (India)"
                    placeholder="+91 98765 43210"
                    error={errors.customerPhone?.message}
                    {...register('customerPhone')}
                  />
                </div>

                <Input
                  label="State / UT"
                  placeholder="e.g., Tamil Nadu"
                  error={errors.billingState?.message}
                  {...register('billingState')}
                />
              </Card>

              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#172033]">
                    Payment Provider (Planned Phase 2)
                  </h2>
                  <Badge variant="primary">Cashfree</Badge>
                </div>

                <div className="rounded-2xl border border-dashed border-[#5B45E8]/40 bg-[#5B45E8]/5 p-4 text-xs leading-relaxed text-[#172033]">
                  <div className="flex items-center gap-2 font-bold text-[#5B45E8] mb-1">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Cashfree Payment Gateway Placeholder</span>
                  </div>
                  <p className="text-[#64748B]">
                    Phase 2 will support UPI, RuPay/Visa/Mastercard, and NetBanking via Cashfree
                    server-side sessions. For Phase 1 safety, no card or UPI credentials are
                    requested here.
                  </p>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <Card className="p-6 space-y-5 sticky top-28">
                <h2 className="font-display text-lg font-bold text-[#172033]">Order Summary</h2>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex items-center justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#172033]">{product.title}</p>
                        <p className="text-xs text-[#64748B]">
                          Qty: {quantity} • {product.fileFormat}
                        </p>
                      </div>
                      <span className="font-bold text-[#172033] shrink-0">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 border-t border-slate-100 pt-4">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (HAPTECH10)"
                      className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-xs font-semibold uppercase focus:border-[#5B45E8] focus:outline-none"
                    />
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={handleApplyCoupon}>
                    Apply
                  </Button>
                </div>
                {couponFeedback && (
                  <p className="text-xs font-medium text-[#5B45E8]">{couponFeedback}</p>
                )}

                <div className="space-y-2 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between text-[#64748B]">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#64748B]">
                    <span>Discount</span>
                    <span className="text-emerald-600">-{formatINR(discountAmount)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-[#172033]">
                    <span>Final Amount (Demo)</span>
                    <span className="font-display text-xl text-[#5B45E8]">{formatINR(total)}</span>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSimulating}>
                  <Lock className="h-4 w-4" />
                  {isSimulating ? 'Simulating Order...' : 'Simulate Demo Order'}
                </Button>
              </Card>
            </div>
          </form>
        )}
      </div>
    </CustomerLayout>
  );
}
