import { Plus, Power, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge, Button, Card, Input, Modal, Select } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { orderService } from '../../services/orderService';
import type { Coupon } from '../../types';
import { formatINR } from '../../utils/format';

export function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(() => orderService.getCoupons());
  const [modalOpen, setModalOpen] = useState(false);

  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState(15);
  const [minOrderAmount, setMinOrderAmount] = useState(199);
  const [maxDiscount, setMaxDiscount] = useState(150);
  const [usageLimit, setUsageLimit] = useState(100);

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    orderService.createCoupon({
      code,
      description: description || 'Demo Promotional Coupon',
      discountType,
      discountValue: Number(discountValue),
      minOrderAmount: Number(minOrderAmount),
      maxDiscount: discountType === 'percentage' ? Number(maxDiscount) : undefined,
      startDate: '2026-01-01',
      expiryDate: '2027-12-31',
      usageLimit: Number(usageLimit),
      active: true,
    });
    setCoupons(orderService.getCoupons());
    setModalOpen(false);
    setCode('');
    setDescription('');
  };

  const toggleActive = (c: Coupon) => {
    setCoupons(orderService.updateCoupon(c.id, { active: !c.active }));
  };

  const handleDelete = (id: string) => {
    setCoupons(orderService.deleteCoupon(id));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="primary">Promotions</Badge>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
              Coupon Management ({coupons.length})
            </h1>
          </div>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Create Demo Coupon
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Min Order</th>
                  <th className="px-4 py-3">Usage</th>
                  <th className="px-4 py-3">Expiry</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {coupons.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-display font-bold text-[#5B45E8]">{c.code}</p>
                      <p className="text-xs text-[#64748B]">{c.description}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#172033]">
                      {c.discountType === 'percentage'
                        ? `${c.discountValue}%`
                        : formatINR(c.discountValue)}
                      {c.maxDiscount ? ` (Max ₹${c.maxDiscount})` : ''}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">
                      {formatINR(c.minOrderAmount)}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-[#172033]">
                      {c.usedCount} / {c.usageLimit}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">{c.expiryDate}</td>
                    <td className="px-4 py-3">
                      <Badge variant={c.active ? 'emerald' : 'slate'}>
                        {c.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleActive(c)}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8] cursor-pointer"
                          title="Toggle status"
                        >
                          <Power className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c.id)}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Demo Coupon">
          <form onSubmit={handleCreate} className="space-y-4">
            <Input
              label="Coupon Code"
              required
              placeholder="e.g., SAVE25"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
            />
            <Input
              label="Description"
              placeholder="Demo discount for festive season"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Discount Type"
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (₹)</option>
              </Select>
              <Input
                label="Discount Value"
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Input
                label="Min Order (₹)"
                type="number"
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(Number(e.target.value))}
              />
              <Input
                label="Max Discount (₹)"
                type="number"
                value={maxDiscount}
                onChange={(e) => setMaxDiscount(Number(e.target.value))}
              />
              <Input
                label="Usage Limit"
                type="number"
                value={usageLimit}
                onChange={(e) => setUsageLimit(Number(e.target.value))}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Coupon</Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminLayout>
  );
}
