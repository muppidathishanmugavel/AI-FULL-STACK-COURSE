import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge, Card, DemoModeNotice } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { orderService } from '../../services/orderService';
import { productService } from '../../services/productService';
import { formatINR } from '../../utils/format';

const revenueByCategoryDemo = [
  { category: 'Excel & Sheets', revenue: 58400 },
  { category: 'ZIP Bundles', revenue: 49200 },
  { category: 'Canva Kits', revenue: 36800 },
  { category: 'Planners', revenue: 28900 },
  { category: 'ATS Resumes', revenue: 24500 },
  { category: 'AI Prompts', revenue: 19800 },
];

const monthlySalesDemo = [
  { month: 'Jul', sales: 18400, orders: 64 },
  { month: 'Aug', sales: 23900, orders: 82 },
  { month: 'Sep', sales: 29500, orders: 98 },
  { month: 'Oct', sales: 34200, orders: 118 },
  { month: 'Nov', sales: 41800, orders: 142 },
  { month: 'Dec', sales: 49150, orders: 165 },
];

export function AdminAnalyticsPage() {
  const coupons = orderService.getCoupons();
  const bestSellers = productService
    .getAllProducts({ includeDrafts: true })
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 5);

  const grossSales = 196950;
  const orderCount = 669;
  const avgOrderValue = Math.round(grossSales / orderCount);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <Badge variant="amber">Demonstration Analytics Only</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            Business Analytics
          </h1>
        </div>

        <DemoModeNotice description="All sales metrics, category revenues, and coupon usage statistics shown on this page are Phase 1 demonstration figures." />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Gross Demo Sales</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
              {formatINR(grossSales)}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Total Demo Orders</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#5B45E8]">
              {orderCount}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Average Order Value (AOV)</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#10B981]">
              {formatINR(avgOrderValue)}
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Revenue by Category (Demo INR)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByCategoryDemo}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#5B45E8" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Monthly Sales & Order Activity (Demo)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlySalesDemo}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-3">
              Best-Selling Products (Demo)
            </h2>
            <div className="divide-y divide-slate-100">
              {bestSellers.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-medium text-[#172033] truncate pr-4">{p.title}</span>
                  <span className="font-bold text-[#5B45E8] shrink-0">{p.salesCount} sales</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-3">
              Coupon Usage Summary (Demo)
            </h2>
            <div className="divide-y divide-slate-100">
              {coupons.map((c) => (
                <div key={c.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <span className="font-bold text-[#5B45E8]">{c.code}</span>
                    <p className="text-xs text-[#64748B]">{c.description}</p>
                  </div>
                  <Badge variant="slate">
                    {c.usedCount} / {c.usageLimit} used
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
