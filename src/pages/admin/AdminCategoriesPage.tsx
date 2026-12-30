import { Edit, Plus, Power, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge, Button, Card, Input, Modal } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { productService } from '../../services/productService';
import type { Category } from '../../types';
import { slugify } from '../../utils/format';

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(() => productService.getCategories());
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');

  const refresh = () => setCategories(productService.getCategories());

  const openAdd = () => {
    setEditing(null);
    setName('');
    setSlug('');
    setDescription('');
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description);
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      productService.updateCategory(editing.id, {
        name: name.trim(),
        slug: slugify(slug || name),
        description: description.trim(),
      });
    } else {
      productService.createCategory({
        name: name.trim(),
        slug: slugify(slug || name),
        description: description.trim(),
        image: '',
        iconName: 'Folder',
        active: true,
        displayOrder: categories.length + 1,
      });
    }
    setModalOpen(false);
    refresh();
  };

  const toggleActive = (cat: Category) => {
    productService.updateCategory(cat.id, { active: !cat.active });
    refresh();
  };

  const handleDelete = (id: string) => {
    productService.deleteCategory(id);
    refresh();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#172033]">
              Category Management ({categories.length})
            </h1>
            <p className="text-xs text-[#64748B]">
              Create, edit, activate, or deactivate marketplace categories.
            </p>
          </div>
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Card key={cat.id} className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-14 w-20 rounded-xl object-cover border border-slate-100"
                  />
                  <Badge variant={cat.active ? 'emerald' : 'slate'}>
                    {cat.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#172033]">{cat.name}</h3>
                <p className="text-xs text-[#5B45E8]">/{cat.slug}</p>
                <p className="mt-1.5 text-xs text-[#64748B] line-clamp-2">{cat.description}</p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs font-semibold text-[#172033]">
                  {cat.productCount} Products
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleActive(cat)}
                    title={cat.active ? 'Deactivate' : 'Activate'}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8] cursor-pointer"
                  >
                    <Power className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    title="Edit"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#5B45E8] cursor-pointer"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    title="Delete"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editing ? 'Edit Category' : 'Add New Category'}
        >
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Category Name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editing) setSlug(slugify(e.target.value));
              }}
            />
            <Input
              label="Category Slug"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#172033]">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">{editing ? 'Update Category' : 'Create Category'}</Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminLayout>
  );
}
