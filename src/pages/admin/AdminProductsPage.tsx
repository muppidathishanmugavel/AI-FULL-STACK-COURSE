import { Copy, Edit, Eye, EyeOff, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { productService } from '../../services/productService';
import type { Product } from '../../types';
import { formatINR } from '../../utils/format';

export function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(() =>
    productService.getAllProducts({ includeDrafts: true })
  );
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'popularity'>('newest');

  const categories = productService.getCategories();

  const refresh = () => {
    setProducts(productService.getAllProducts({ includeDrafts: true }));
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.fileFormat.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== 'all') {
      list = list.filter((p) => p.categorySlug === categoryFilter);
    }
    if (statusFilter !== 'all') {
      list = list.filter((p) => p.status === statusFilter);
    }
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'popularity':
        list.sort((a, b) => b.salesCount - a.salesCount);
        break;
      default:
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [products, search, categoryFilter, statusFilter, sortBy]);

  const handleToggleStatus = (product: Product) => {
    productService.togglePublishStatus(
      product.id,
      product.status === 'published' ? 'draft' : 'published'
    );
    refresh();
  };

  const handleDuplicate = (id: string) => {
    productService.duplicateProduct(id);
    refresh();
  };

  const handleDelete = (id: string) => {
    productService.deleteProduct(id);
    refresh();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#172033]">
              Product Management ({filtered.length})
            </h1>
            <p className="text-xs text-[#64748B]">
              Add, edit, publish, duplicate, or manage your digital catalogue.
            </p>
          </div>
          <Link to="/admin/products/add">
            <Button>
              <Plus className="h-4 w-4" />
              Add New / Bulk Upload
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pl-9 pr-3 text-sm focus:border-[#5B45E8] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="popularity">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Format</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="h-11 w-14 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#172033] truncate max-w-xs">
                            {product.title}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {product.salesCount} demo sales
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">{product.categoryName}</td>
                    <td className="px-4 py-3">
                      <Badge variant="violet">{product.fileFormat}</Badge>
                    </td>
                    <td className="px-4 py-3 font-bold text-[#172033]">
                      {formatINR(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={product.status === 'published' ? 'emerald' : 'amber'}>
                        {product.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(product)}
                          title={product.status === 'published' ? 'Unpublish' : 'Publish'}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8] cursor-pointer"
                        >
                          {product.status === 'published' ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8]"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(product.id)}
                          title="Duplicate"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8] cursor-pointer"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          title="Delete"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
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
      </div>
    </AdminLayout>
  );
}
