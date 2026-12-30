import {
  CheckCircle2,
  Clock,
  FileEdit,
  IndianRupee,
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge, Button, Card, DemoModeNotice } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { customerService } from '../../services/customerService';
import { orderService } from '../../services/orderService';
import { productService } from '../../services/productService';
import { formatINR } from '../../utils/format';

const COLORS = ['#5B45E8', '#8066F5', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'];

const dailySalesSeed = {
  '7d': [
    { day: '24 Dec', sales: 1490, orders: 5 },
    { day: '25 Dec', sales: 1840, orders: 6 },
    { day: '26 Dec', sales: 2390, orders: 8 },
    { day: '27 Dec', sales: 1650, orders: 5 },
    { day: '28 Dec', sales: 2980, orders: 10 },
    { day: '29 Dec', sales: 2140, orders: 7 },
    { day: '30 Dec', sales: 3120, orders: 11 },
  ],
  '30d': [
    { day: 'Week 1', sales: 8450, orders: 29 },
    { day: 'Week 2', sales: 11200, orders: 38 },
    { day: 'Week 3', sales: 13890, orders: 46 },
    { day: 'Week 4', sales: 15610, orders: 52 },
  ],
  '90d': [
    { day: 'Oct', sales: 34200, orders: 118 },
    { day: 'Nov', sales: 41800, orders: 142 },
    { day: 'Dec', sales: 49150, orders: 165 },
  ],
};

const monthlyRevenueData = [
  { month: 'Jul', revenue: 18400 },
  { month: 'Aug', revenue: 23900 },
  { month: 'Sep', revenue: 29500 },
  { month: 'Oct', revenue: 34200 },
  { month: 'Nov', revenue: 41800 },
  { month: 'Dec', revenue: 49150 },
];

export function AdminOverviewPage() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('7d');

  const products = productService.getAllProducts({ includeDrafts: true });
  const categories = productService.getCategories();
  const orders = orderService.getOrders();
  const customers = customerService.getCustomers();

  const stats = useMemo(() => {
    const published = products.filter((p) => p.status === 'published').length;
    const drafts = products.filter((p) => p.status === 'draft').length;
    const pendingOrders = orders.filter((o) => o.orderStatus === 'Pending').length;
    const completedOrders = orders.filter((o) => o.orderStatus === 'Completed').length;
    const demoOrderRevenue = orders
      .filter((o) => o.orderStatus === 'Completed' || o.orderStatus === 'Paid')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    return {
      totalProducts: products.length,
      published,
      drafts,
      totalOrders: orders.length,
      pendingOrders,
      completedOrders,
      totalRevenue: 196950 + demoOrderRevenue,
      monthlyRevenue: 49150,
      totalCustomers: customers.length,
    };
  }, [products, orders, customers]);

  const categoryDistribution = useMemo(
    () =>
      categories.slice(0, 6).map((c) => ({
        name: c.name.split(' ')[0],
        count: c.productCount,
      })),
    [categories]
  );

  const orderStatusDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach((o) => {
      counts[o.orderStatus] = (counts[o.orderStatus] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const topSellingProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.salesCount - a.salesCount)
        .slice(0, 5)
        .map((p) => ({
          name: p.title.length > 22 ? `${p.title.slice(0, 22)}...` : p.title,
          sales: p.salesCount,
        })),
    [products]
  );

  const kpis = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-[#5B45E8] bg-[#5B45E8]/10' },
    { label: 'Published Products', value: stats.published, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Draft Products', value: stats.drafts, icon: FileEdit, color: 'text-amber-600 bg-amber-50' },
    { label: 'Total Orders (Demo)', value: stats.totalOrders, icon: ShoppingBag, color: 'text-[#8066F5] bg-[#8066F5]/10' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: Clock, color: 'text-amber-600 bg-amber-50' },
    { label: 'Completed Orders', value: stats.completedOrders, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Total Demo Revenue', value: formatINR(stats.totalRevenue), icon: IndianRupee, color: 'text-[#5B45E8] bg-[#5B45E8]/10' },
    { label: 'Monthly Demo Revenue', value: formatINR(stats.monthlyRevenue), icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Total Customers', value: stats.totalCustomers, icon: Users, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="amber">Demonstration Analytics</Badge>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
              Store Overview
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <Button
                key={range}
                size="sm"
                variant={dateRange === range ? 'primary' : 'outline'}
                onClick={() => setDateRange(range)}
              >
                {range === '7d' ? 'Last 7 Days' : range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
              </Button>
            ))}
          </div>
        </div>

        <DemoModeNotice description="All KPIs, revenue figures, and charts below use realistic demonstration data for Phase 1." />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label} className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
                    {kpi.value}
                  </p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Daily Sales Trend (Demo INR)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySalesSeed[dateRange]}>
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5B45E8" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#5B45E8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#5B45E8"
                    strokeWidth={2.5}
                    fill="url(#salesGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Monthly Revenue (Demo INR)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#8066F5" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Category Distribution
            </h2>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {categoryDistribution.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-base font-bold text-[#172033] mb-4">
              Order Status Distribution
            </h2>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={80}
                    label
                  >
                    {orderStatusDistribution.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[(idx + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-bold text-[#172033]">
                Top-Selling Products
              </h2>
              <Link to="/admin/products" className="text-xs font-semibold text-[#5B45E8] hover:underline">
                Manage →
              </Link>
            </div>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topSellingProducts} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#10B981" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
