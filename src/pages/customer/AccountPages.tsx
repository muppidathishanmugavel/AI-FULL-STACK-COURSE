import { CheckCircle2, Download, FolderDown, LogOut, PackageCheck, User } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Badge, Button, Card, DemoModeNotice } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { orderService } from '../../services/orderService';
import { useAuthStore } from '../../store/authStore';
import type { LibraryItem } from '../../types';
import { formatINR, formatISTDate } from '../../utils/format';

function AccountTabs({ active }: { active: 'profile' | 'library' | 'orders' }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-6">
      <Link to="/my-account">
        <Button variant={active === 'profile' ? 'primary' : 'outline'} size="sm">
          <User className="h-4 w-4" />
          My Profile
        </Button>
      </Link>
      <Link to="/my-library">
        <Button variant={active === 'library' ? 'primary' : 'outline'} size="sm">
          <FolderDown className="h-4 w-4" />
          My Digital Library
        </Button>
      </Link>
      <Link to="/my-orders">
        <Button variant={active === 'orders' ? 'primary' : 'outline'} size="sm">
          <PackageCheck className="h-4 w-4" />
          My Orders
        </Button>
      </Link>
    </div>
  );
}

export function MyAccountPage() {
  const { customerUser, logoutCustomer } = useAuthStore();
  const navigate = useNavigate();

  if (!customerUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <AccountTabs active="profile" />
        <DemoModeNotice description="You are viewing a Phase 1 simulated customer profile. Real authentication and profile persistence will be powered by the Phase 2 backend." />

        <Card className="mt-6 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B45E8] to-[#8066F5] font-display text-xl font-extrabold text-white">
                {customerUser.avatarInitials}
              </div>
              <div>
                <Badge variant="primary">Demo Customer</Badge>
                <h1 className="mt-1 font-display text-2xl font-bold text-[#172033]">
                  {customerUser.name}
                </h1>
                <p className="text-sm text-[#64748B]">{customerUser.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                logoutCustomer();
                navigate('/');
              }}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#F8F9FC] p-4">
              <p className="text-xs text-[#64748B]">Registered Phone</p>
              <p className="mt-1 font-semibold text-[#172033]">{customerUser.phone}</p>
            </div>
            <div className="rounded-xl bg-[#F8F9FC] p-4">
              <p className="text-xs text-[#64748B]">Preferred Currency</p>
              <p className="mt-1 font-semibold text-[#172033]">Indian Rupees (INR ₹)</p>
            </div>
            <div className="rounded-xl bg-[#F8F9FC] p-4">
              <p className="text-xs text-[#64748B]">Timezone</p>
              <p className="mt-1 font-semibold text-[#172033]">Asia/Kolkata (IST)</p>
            </div>
          </div>
        </Card>
      </div>
    </CustomerLayout>
  );
}

export function MyLibraryPage() {
  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>(() =>
    orderService.getLibraryItems()
  );
  const [downloadNotice, setDownloadNotice] = useState<string>('');

  const handleDemoDownload = (item: LibraryItem) => {
    const updated = orderService.incrementLibraryDownload(item.id);
    setLibraryItems(updated);
    setDownloadNotice(
      `Demo download simulated for "${item.productTitle}" (${item.fileFormat}, ${item.fileSize}). Real Google Drive file delivery will be implemented in Phase 2.`
    );
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <AccountTabs active="library" />

        <div className="mb-6">
          <Badge variant="emerald">My Digital Library</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
            Purchased Digital Products
          </h1>
        </div>

        <DemoModeNotice description="Sample purchased records are shown below. Download buttons trigger a Phase 1 demonstration interaction — real Google Drive signed delivery will be added in Phase 2." />

        {downloadNotice && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{downloadNotice}</span>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {libraryItems.map((item) => (
            <Card key={item.id} className="p-4 flex gap-4 items-center">
              <img
                src={item.coverImage}
                alt={item.productTitle}
                className="h-24 w-28 rounded-xl object-cover shrink-0 border border-slate-100"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="violet">{item.fileFormat}</Badge>
                  <span className="text-[11px] text-[#64748B]">{item.fileSize}</span>
                </div>
                <Link to={`/product/${item.productSlug}`}>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#172033] hover:text-[#5B45E8] line-clamp-1">
                    {item.productTitle}
                  </h3>
                </Link>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  Order: <span className="font-semibold">{item.orderReference}</span> •{' '}
                  {formatISTDate(item.purchaseDate)}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <Button size="sm" variant="emerald" onClick={() => handleDemoDownload(item)}>
                    <Download className="h-3.5 w-3.5" />
                    Demo Download
                  </Button>
                  <span className="text-[11px] text-slate-400">
                    {item.downloadCount} demo clicks
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}

export function MyOrdersPage() {
  const orders = orderService.getOrders();

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <AccountTabs active="orders" />

        <div className="mb-6">
          <Badge variant="primary">Order History</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
            My Orders (Demo Records)
          </h1>
        </div>

        <div className="space-y-4">
          {orders.slice(0, 5).map((order) => (
            <Card key={order.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="font-display text-sm font-bold text-[#5B45E8]">
                    {order.orderReference}
                  </span>
                  <span className="ml-3 text-xs text-[#64748B]">
                    {formatISTDate(order.createdAt, 'dd MMM yyyy, hh:mm a')} IST
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={order.orderStatus === 'Completed' ? 'emerald' : 'amber'}>
                    {order.orderStatus}
                  </Badge>
                  <Badge variant="slate">{order.paymentStatus}</Badge>
                </div>
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 text-sm">
                  {order.items.map((item) => (
                    <p key={item.productId} className="font-medium text-[#172033]">
                      {item.title} <span className="text-xs text-[#64748B]">({item.fileFormat})</span>
                    </p>
                  ))}
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#64748B]">Total Amount</p>
                  <p className="font-display text-lg font-extrabold text-[#172033]">
                    {formatINR(order.totalAmount)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}
