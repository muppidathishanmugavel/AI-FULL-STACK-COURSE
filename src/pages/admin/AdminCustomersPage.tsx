import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge, Card } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { customerService } from '../../services/customerService';
import { formatINR, formatISTDate } from '../../utils/format';

export function AdminCustomersPage() {
  const customers = customerService.getCustomers();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [customers, search, statusFilter]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <Badge variant="amber">Demo Customer Records</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            Customer Management ({filtered.length})
          </h1>
        </div>

        <Card className="p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, or phone..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Registered</th>
                  <th className="px-4 py-3">Orders</th>
                  <th className="px-4 py-3">Total Spent</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#172033]">{cust.name}</p>
                      <p className="text-xs text-[#64748B]">{cust.email}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">{cust.phone}</td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">
                      {formatISTDate(cust.registeredAt)}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#172033]">{cust.orderCount}</td>
                    <td className="px-4 py-3 font-bold text-[#5B45E8]">
                      {formatINR(cust.totalSpent)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={cust.status === 'active' ? 'emerald' : 'slate'}>
                        {cust.status}
                      </Badge>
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
