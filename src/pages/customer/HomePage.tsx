import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileCheck2,
  IndianRupee,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { ProductCard } from '../../components/products/ProductCard';
import { productService } from '../../services/productService';
import { useAuthStore } from '../../store/authStore';
import { formatINR } from '../../utils/format';
import { translations } from '../../utils/i18n';

const sampleTestimonials = [
  {
    name: 'Priya Nair',
    city: 'Chennai, TN',
    role: 'Freelance Designer',
    quote:
      'Sample Testimonial: The Canva bundle and INR invoice pack saved me hours of client setup work.',
    product: 'Social Media Canva Bundle',
  },
  {
    name: 'Aarav Sharma',
    city: 'Bengaluru, KA',
    role: 'Software Engineer',
    quote:
      'Sample Testimonial: Cleanest personal finance Excel dashboard I have used—everything is formatted in ₹.',
    product: 'Personal Finance Excel Dashboard',
  },
  {
    name: 'Rohan Kulkarni',
    city: 'Pune, MH',
    role: 'MBA Graduate',
    quote:
      'Sample Testimonial: The ATS Resume Bundle gave me crisp, recruiter-ready templates in minutes.',
    product: 'ATS Resume Bundle',
  },
];

export function HomePage() {
  const language = useAuthStore((s) => s.language);
  const t = translations[language];

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const categories = productService.getCategories(true);
  const allProducts = productService.getAllProducts();

  const trendingProducts = [...allProducts]
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 4);
  const bestSellers = allProducts.filter((p) => p.bestseller).slice(0, 4);
  const newArrivals = [...allProducts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);
  const specialOffers = allProducts.filter((p) => p.discountPercent >= 45).slice(0, 4);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <CustomerLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F9FC] via-white to-[#EEF2FF] pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5B45E8]/20 bg-[#5B45E8]/8 px-3.5 py-1.5 text-xs font-semibold text-[#5B45E8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Discover, Download and Grow with HAPTECH DIGITAL</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#172033] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
                {t.heroHeading}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
                {t.heroSubheading}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to="/shop">
                  <Button size="lg" variant="primary">
                    {t.exploreProducts}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#featured-categories">
                  <Button size="lg" variant="outline">
                    {t.browseCategories}
                  </Button>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 sm:max-w-lg">
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#172033]">60+</p>
                  <p className="text-xs text-[#64748B]">Sample Digital Kits</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#5B45E8]">₹99+</p>
                  <p className="text-xs text-[#64748B]">Affordable INR Pricing</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#10B981]">Instant</p>
                  <p className="text-xs text-[#64748B]">Digital Library Access</p>
                </div>
              </div>
            </div>

            {/* Digital Product Mockup Illustration */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#5B45E8]/20 via-[#8066F5]/15 to-[#10B981]/20 blur-2xl" />
                <div className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xl shadow-indigo-500/10">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs font-semibold text-[#5B45E8]">FEATURED BUNDLE</p>
                      <h3 className="font-display text-lg font-bold text-[#172033]">
                        Creator & Finance Kit
                      </h3>
                    </div>
                    <Badge variant="emerald">Instant Access</Badge>
                  </div>

                  <div className="mt-4 space-y-3">
                    {trendingProducts.slice(0, 3).map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#F8F9FC] p-3 transition-colors hover:border-[#5B45E8]/30 hover:bg-white"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-14 w-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-[#172033]">{item.title}</p>
                          <p className="text-xs text-[#64748B]">
                            {item.fileFormat} • {item.fileSize}
                          </p>
                        </div>
                        <span className="font-display text-sm font-extrabold text-[#5B45E8]">
                          {formatINR(item.price)}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#172033] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs">
                      <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                      <span>Demo Checkout • INR Currency</span>
                    </div>
                    <Link
                      to="/shop"
                      className="text-xs font-bold text-[#8066F5] hover:text-white"
                    >
                      Browse All →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Featured Categories */}
      <section id="featured-categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="primary">12 Curated Categories</Badge>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              {t.featuredCategories}
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E8] hover:underline"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5B45E8]/40 hover:shadow-md"
            >
              <div>
                <div className="overflow-hidden rounded-xl bg-slate-50 mb-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-display text-sm font-bold text-[#172033] group-hover:text-[#5B45E8]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{cat.description}</p>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#5B45E8]">
                <span>{cat.productCount} Products</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Trending Products */}
      <section className="bg-white py-14 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <Badge variant="violet">Popular Across India</Badge>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
                {t.trendingProducts}
              </h2>
            </div>
            <Link
              to="/shop?sort=popularity"
              className="text-sm font-semibold text-[#5B45E8] hover:underline"
            >
              Explore Trending →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="amber">Customer Favorites</Badge>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              {t.bestSellers}
            </h2>
          </div>
          <Link
            to="/shop?bestseller=true"
            className="text-sm font-semibold text-[#5B45E8] hover:underline"
          >
            View All Best Sellers →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. New Arrivals & 5. Special Offers */}
      <section className="bg-white py-14 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <Badge variant="emerald">Fresh Releases</Badge>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
                  {t.newArrivals}
                </h2>
              </div>
              <Link
                to="/shop?sort=newest"
                className="text-sm font-semibold text-[#5B45E8] hover:underline"
              >
                View New Arrivals →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#5B45E8] to-[#8066F5] p-6 sm:p-10 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {t.specialOffers} • Demo Coupons Available
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                  Save up to 60% on Digital Bundles
                </h2>
                <p className="mt-1 text-sm text-indigo-100">
                  Try demo coupon codes <code className="rounded bg-white/20 px-1.5 py-0.5 font-bold">HAPTECH10</code> or{' '}
                  <code className="rounded bg-white/20 px-1.5 py-0.5 font-bold">BUNDLE20</code> in your cart!
                </p>
              </div>
              <Link to="/shop?featured=true">
                <Button variant="emerald" size="lg">
                  Grab Bundle Deals
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {specialOffers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose HAPTECH DIGITAL? */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
            {t.whyChooseTitle}
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Built for Indian learners, creators, freelancers, and growing businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: IndianRupee,
              title: 'Transparent INR Pricing',
              desc: 'Affordable digital products priced in Indian Rupees (₹) with zero hidden fees.',
            },
            {
              icon: Download,
              title: 'Instant Digital Library',
              desc: 'Access your purchased templates and guides anytime from your personal library.',
            },
            {
              icon: FileCheck2,
              title: 'Practical & Ready-to-Use',
              desc: 'Every spreadsheet, resume, and planner is structured for real-world Indian workflows.',
            },
            {
              icon: Award,
              title: 'Trusted Single-Seller Quality',
              desc: 'Curated, consistent quality with dedicated customer support in IST.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B45E8]/10 text-[#5B45E8]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#172033]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{item.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 7. Customer Testimonials (Clearly marked as sample/demo content) */}
      <section className="bg-white py-14 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <Badge variant="amber">Sample / Demo Content</Badge>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
                What Learners & Creators Say
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">
              Note: Testimonials shown below are sample demonstration entries for Phase 1.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {sampleTestimonials.map((item) => (
              <Card key={item.name} className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#172033]">"{item.quote}"</p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-[#172033]">{item.name}</p>
                  <p className="text-xs text-[#64748B]">
                    {item.role} • {item.city}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#5B45E8]">{item.product}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter Subscription UI */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm text-center max-w-4xl mx-auto">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5B45E8]/10 text-[#5B45E8]">
            <Mail className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
            Get New Digital Releases & Bundle Alerts
          </h2>
          <p className="mt-2 text-sm text-[#64748B] max-w-lg mx-auto">
            Join our newsletter for productivity tips, free sample templates, and new INR digital
            launches. (Phase 1 UI demonstration)
          </p>

          {newsletterSubscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
              Subscribed! (Demo confirmation — no email was sent)
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3 text-sm text-[#172033] focus:border-[#5B45E8] focus:bg-white focus:outline-none"
              />
              <Button type="submit" size="lg" className="w-full sm:w-auto shrink-0">
                <Zap className="h-4 w-4" />
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>
    </CustomerLayout>
  );
}
