import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CheckCircle2, FileUp, PackagePlus, UploadCloud } from 'lucide-react';
import { useState, type DragEvent } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import { Badge, Button, Card, DemoModeNotice, Input, Select } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { productService } from '../../services/productService';
import type { DigitalFileFormat, PublicationStatus } from '../../types';
import { formatFileSize, slugify } from '../../utils/format';

const productSchema = z.object({
  title: z.string().min(3, 'Product name is required'),
  slug: z.string().min(3, 'Slug is required'),
  shortDescription: z.string().min(10, 'Short description must be at least 10 characters'),
  description: z.string().min(20, 'Full description must be at least 20 characters'),
  categoryId: z.string().min(1, 'Select a category'),
  price: z.coerce.number().min(1, 'Price must be at least ₹1'),
  originalPrice: z.coerce.number().min(1, 'Original price must be at least ₹1'),
  thumbnail: z.string().optional(),
  digitalFileName: z.string().min(2, 'Digital file name is required'),
  fileFormat: z.enum(['PDF', 'XLSX', 'XLS', 'DOCX', 'PPTX', 'ZIP', 'PNG', 'JPG', 'CANVA', 'NOTION']),
  fileSize: z.string().min(1, 'File size is required'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  tags: z.string().optional(),
  featured: z.boolean().optional(),
  bestseller: z.boolean().optional(),
  status: z.enum(['published', 'draft']),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface BulkQueuedFile {
  id: string;
  name: string;
  format: DigitalFileFormat;
  size: string;
  price: number;
}

function detectFormat(fileName: string): DigitalFileFormat {
  const ext = fileName.split('.').pop()?.toUpperCase() ?? 'PDF';
  const supported: DigitalFileFormat[] = ['PDF', 'XLSX', 'XLS', 'DOCX', 'PPTX', 'ZIP', 'PNG', 'JPG'];
  return supported.includes(ext as DigitalFileFormat) ? (ext as DigitalFileFormat) : 'ZIP';
}

export function AdminProductFormPage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const existing = id ? productService.getProductById(id) : undefined;
  const categories = productService.getCategories();

  const [mode, setMode] = useState<'single' | 'bulk'>('single');
  const [bulkFiles, setBulkFiles] = useState<BulkQueuedFile[]>([]);
  const [bulkCategoryId, setBulkCategoryId] = useState(categories[0]?.id ?? 'cat-1');
  const [bulkMessage, setBulkMessage] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: existing
      ? {
          title: existing.title,
          slug: existing.slug,
          shortDescription: existing.shortDescription,
          description: existing.description,
          categoryId: existing.categoryId,
          price: existing.price,
          originalPrice: existing.originalPrice,
          thumbnail: existing.thumbnail,
          digitalFileName: existing.digitalFileName,
          fileFormat: existing.fileFormat,
          fileSize: existing.fileSize,
          seoTitle: existing.seoTitle,
          seoDescription: existing.seoDescription,
          seoKeywords: existing.seoKeywords.join(', '),
          tags: existing.tags.join(', '),
          featured: existing.featured,
          bestseller: existing.bestseller,
          status: existing.status,
        }
      : {
          categoryId: categories[0]?.id ?? 'cat-1',
          price: 199,
          originalPrice: 399,
          fileFormat: 'PDF',
          fileSize: '4.5 MB',
          digitalFileName: 'sample-digital-kit.pdf',
          status: 'published',
          featured: false,
          bestseller: false,
        },
  });

  const watchedTitle = watch('title');

  const onSubmit = (data: ProductFormValues) => {
    const cat = categories.find((c) => c.id === data.categoryId) ?? categories[0];
    const tagsArr = (data.tags ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const seoKeywordsArr = (data.seoKeywords ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (isEdit && existing) {
      productService.updateProduct(existing.id, {
        ...data,
        categoryName: cat.name,
        categorySlug: cat.slug,
        tags: tagsArr,
        seoKeywords: seoKeywordsArr,
        seoTitle: data.seoTitle || `${data.title} | HAPTECH DIGITAL`,
        seoDescription: data.seoDescription || data.shortDescription,
      });
    } else {
      productService.createProduct({
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        categoryId: cat.id,
        categorySlug: cat.slug,
        categoryName: cat.name,
        price: data.price,
        originalPrice: data.originalPrice,
        thumbnail: data.thumbnail ?? '',
        gallery: data.thumbnail ? [data.thumbnail] : [],
        fileFormat: data.fileFormat,
        fileSize: data.fileSize,
        digitalFileName: data.digitalFileName,
        whatsIncluded: [`Primary ${data.fileFormat} file (${data.fileSize})`, 'Quick-start guide'],
        benefits: ['Ready-to-use digital resource', 'Built for Indian workflows'],
        compatibility: ['Windows, macOS, Android, iOS'],
        tags: tagsArr.length ? tagsArr : ['digital', data.fileFormat.toLowerCase()],
        featured: Boolean(data.featured),
        bestseller: Boolean(data.bestseller),
        status: data.status,
        seoTitle: data.seoTitle || `${data.title} | HAPTECH DIGITAL`,
        seoDescription: data.seoDescription || data.shortDescription,
        seoKeywords: seoKeywordsArr,
      });
    }
    navigate('/admin/products');
  };

  const enqueueFiles = (files: FileList | null) => {
    if (!files) return;
    const mapped: BulkQueuedFile[] = Array.from(files).map((f, idx) => ({
      id: `blk-${Date.now()}-${idx}`,
      name: f.name,
      format: detectFormat(f.name),
      size: formatFileSize(f.size || 2400000),
      price: 199,
    }));
    setBulkFiles((prev) => [...prev, ...mapped]);
    setBulkMessage('');
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    enqueueFiles(e.dataTransfer.files);
  };

  const processBulkCreate = (status: PublicationStatus) => {
    if (bulkFiles.length === 0) return;
    const cat = categories.find((c) => c.id === bulkCategoryId) ?? categories[0];

    bulkFiles.forEach((f) => {
      const cleanName = f.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      const title = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
      productService.createProduct({
        title,
        slug: slugify(`${title}-${Date.now().toString().slice(-4)}`),
        shortDescription: `Bulk-prepared ${f.format} digital resource (${f.size}) in ${cat.name}.`,
        description: `Locally simulated Phase 1 bulk product record for ${f.name}. Real Google Drive upload and file storage will be integrated in Phase 2.`,
        categoryId: cat.id,
        categorySlug: cat.slug,
        categoryName: cat.name,
        price: f.price,
        originalPrice: f.price * 2,
        thumbnail: '',
        gallery: [],
        fileFormat: f.format,
        fileSize: f.size,
        digitalFileName: f.name,
        whatsIncluded: [`Primary ${f.format} file (${f.size})`],
        benefits: ['Instant digital access'],
        compatibility: ['All modern devices'],
        tags: [f.format.toLowerCase(), 'bulk-demo'],
        featured: false,
        bestseller: false,
        status,
        seoTitle: `${title} | HAPTECH DIGITAL`,
        seoDescription: `Download ${title} from HAPTECH DIGITAL.`,
        seoKeywords: [title.toLowerCase()],
      });
    });

    setBulkMessage(
      `Created ${bulkFiles.length} ${status} product(s) locally in Phase 1 demo mode.`
    );
    setBulkFiles([]);
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#5B45E8]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Products
            </Link>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
              {isEdit ? `Edit Product: ${existing?.title ?? ''}` : 'Add & Bulk Upload Products'}
            </h1>
          </div>

          {!isEdit && (
            <div className="flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mode === 'single' ? 'bg-[#5B45E8] text-white' : 'text-[#64748B]'
                }`}
              >
                Single Product
              </button>
              <button
                type="button"
                onClick={() => setMode('bulk')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mode === 'bulk' ? 'bg-[#5B45E8] text-white' : 'text-[#64748B]'
                }`}
              >
                Bulk Upload (Demo)
              </button>
            </div>
          )}
        </div>

        {mode === 'bulk' && !isEdit ? (
          <div className="space-y-6">
            <DemoModeNotice
              title="Phase 1 Local Bulk Processing Simulation"
              description="Files selected here are processed locally in your browser to extract filenames, formats, and sizes. Files are NOT uploaded to Google Drive in Phase 1."
            />

            <Card className="p-6 space-y-5">
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#5B45E8]/40 bg-[#5B45E8]/5 p-10 text-center"
              >
                <UploadCloud className="h-10 w-10 text-[#5B45E8]" />
                <p className="mt-3 font-display text-base font-bold text-[#172033]">
                  Drag & drop multiple digital files, ZIPs, or images here
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Supports PDF, XLSX, XLS, DOCX, PPTX, ZIP, PNG, JPG
                </p>
                <label className="mt-4 cursor-pointer">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-[#5B45E8] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#4934D4]">
                    <FileUp className="h-4 w-4" />
                    Select Multiple Files
                  </span>
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => enqueueFiles(e.target.files)}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Select
                  label="Assign Category to Bulk Items"
                  value={bulkCategoryId}
                  onChange={(e) => setBulkCategoryId(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>

              {bulkFiles.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#172033]">
                    Queued Files ({bulkFiles.length})
                  </h3>
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                    {bulkFiles.map((bf) => (
                      <div key={bf.id} className="flex flex-wrap items-center justify-between gap-3 p-3 text-xs">
                        <div>
                          <p className="font-semibold text-[#172033]">{bf.name}</p>
                          <p className="text-[#64748B]">Size: {bf.size}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="violet">{bf.format}</Badge>
                          <span className="font-bold text-[#172033]">₹{bf.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button variant="outline" onClick={() => processBulkCreate('draft')}>
                      Create All as Drafts
                    </Button>
                    <Button onClick={() => processBulkCreate('published')}>
                      <PackagePlus className="h-4 w-4" />
                      Bulk Publish Products
                    </Button>
                  </div>
                </div>
              )}

              {bulkMessage && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{bulkMessage}</span>
                </div>
              )}
            </Card>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#172033]">Basic Information</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Product Name"
                  placeholder="e.g., Monthly Budget Planner"
                  error={errors.title?.message}
                  {...register('title')}
                />
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-[#172033]">Slug</label>
                    <button
                      type="button"
                      onClick={() => setValue('slug', slugify(watchedTitle || ''))}
                      className="text-xs font-semibold text-[#5B45E8] hover:underline cursor-pointer"
                    >
                      Auto-generate
                    </button>
                  </div>
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    {...register('slug')}
                  />
                  {errors.slug && <p className="text-xs text-rose-600">{errors.slug.message}</p>}
                </div>
              </div>

              <Input
                label="Short Description"
                placeholder="One-line summary shown on product cards"
                error={errors.shortDescription?.message}
                {...register('shortDescription')}
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#172033]">Full Description</label>
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#5B45E8] focus:outline-none"
                  {...register('description')}
                />
                {errors.description && (
                  <p className="text-xs text-rose-600">{errors.description.message}</p>
                )}
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#172033]">
                Pricing, Category & Digital File
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Select label="Category" error={errors.categoryId?.message} {...register('categoryId')}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                <Input
                  label="Selling Price (INR ₹)"
                  type="number"
                  error={errors.price?.message}
                  {...register('price')}
                />
                <Input
                  label="Original Price (INR ₹)"
                  type="number"
                  error={errors.originalPrice?.message}
                  {...register('originalPrice')}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Input
                  label="Digital File Name"
                  placeholder="product-file.pdf"
                  error={errors.digitalFileName?.message}
                  {...register('digitalFileName')}
                />
                <Select label="File Format" {...register('fileFormat')}>
                  {['PDF', 'XLSX', 'XLS', 'DOCX', 'PPTX', 'ZIP', 'PNG', 'JPG', 'CANVA', 'NOTION'].map(
                    (fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    )
                  )}
                </Select>
                <Input
                  label="File Size"
                  placeholder="e.g., 4.2 MB"
                  error={errors.fileSize?.message}
                  {...register('fileSize')}
                />
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#172033]">
                SEO, Tags & Publication Status
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input label="SEO Title" {...register('seoTitle')} />
                <Input label="Tags (comma-separated)" placeholder="planner, inr, pdf" {...register('tags')} />
              </div>
              <Input label="SEO Description" {...register('seoDescription')} />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2 items-center">
                <Select label="Publication Status" {...register('status')}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </Select>
                <label className="flex items-center gap-2 text-sm font-medium text-[#172033] pt-5 cursor-pointer">
                  <input type="checkbox" {...register('featured')} className="h-4 w-4 rounded" />
                  Featured Product
                </label>
                <label className="flex items-center gap-2 text-sm font-medium text-[#172033] pt-5 cursor-pointer">
                  <input type="checkbox" {...register('bestseller')} className="h-4 w-4 rounded" />
                  Best Seller
                </label>
              </div>
            </Card>

            <div className="flex justify-end gap-3">
              <Link to="/admin/products">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" size="lg">
                {isEdit ? 'Save Product Changes' : 'Create Product'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
}
