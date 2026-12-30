import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge, Card, DemoModeNotice } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { orderService } from '../../services/orderService';
import type { Order, OrderStatus } from '../../types';
import { formatINR, formatISTDate } from '../../utils/format';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Paid',
  'Processing',
  'Completed',
  'Failed',
  'Refunded',
  'Cancelled',
];

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(() => orderService.getOrders());
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'all' || o.orderStatus === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        o.orderReference.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = (id: string, nextStatus: OrderStatus) => {
    orderService.updateOrderStatus(id, nextStatus);
    setOrders(orderService.getOrders());
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <Badge variant="amber">Demo Order Records</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            Order Management ({filtered.length})
          </h1>
        </div>

        <DemoModeNotice description="All orders below are Phase 1 demonstration records. Simulated Cashfree payments are clearly marked and do not represent real transactions." />

        <Card className="p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Order ID, customer name, email..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Order Statuses</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Products</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Order Status</th>
                  <th className="px-4 py-3">Date (IST)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-[#5B45E8]">{order.orderReference}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#172033]">{order.customerName}</p>
                      <p className="text-xs text-[#64748B]">{order.customerEmail}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#172033]">
                      {order.items.map((i) => i.title).join(', ')}
                    </td>
                    <td className="px-4 py-3 font-bold text-[#172033]">
                      {formatINR(order.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-[#172033]">{order.paymentMethod}</p>
                      <Badge
                        variant={
                          order.paymentStatus === 'Demo Paid'
                            ? 'emerald'
                            : order.paymentStatus === 'Failed'
                              ? 'rose'
                              : 'amber'
                        }
                      >
                        {order.paymentStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value as OrderStatus)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">
                      {formatISTDate(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
