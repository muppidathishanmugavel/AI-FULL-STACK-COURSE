import { Copy, Sparkles, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card, DemoModeNotice, Input, Select } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { aiService, type AIListingDemoOutput } from '../../services/aiService';
import { productService } from '../../services/productService';

export function AdminAIAssistantPage() {
  const categories = productService.getCategories();

  const [productName, setProductName] = useState('GST & Monthly Expense Tracker');
  const [category, setCategory] = useState(categories[1]?.name ?? 'Excel and Google Sheets Templates');
  const [features, setFeatures] = useState(
    'Automated CGST/SGST calculation\nMonthly INR cashflow dashboard\nWorks in Excel and Google Sheets'
  );
  const [fileType, setFileType] = useState('XLSX');
  const [keywords, setKeywords] = useState('gst tracker, excel india, monthly expense');

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<AIListingDemoOutput | null>(null);
  const [activeFieldHint, setActiveFieldHint] = useState('');

  const runDemoGeneration = async (hint: string) => {
    setLoading(true);
    setActiveFieldHint(hint);
    try {
      const res = await aiService.generateDemoListing({
        productName,
        category,
        features,
        fileType,
        keywords,
      });
      setOutput(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl">
        <div>
          <Badge variant="violet">Demo AI Assistant</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            AI Product Listing Assistant
          </h1>
          <p className="text-xs text-[#64748B]">
            Prepare titles, descriptions, SEO metadata, and tags. Designed for Gemini or Groq
            backend integration in Phase 2.
          </p>
        </div>

        <DemoModeNotice
          title="Phase 1 Sample AI Output (No External AI API Connected)"
          description="All generated results below are deterministic Phase 1 demonstration samples. Gemini / Groq API keys must stay server-side in Phase 2."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-5 space-y-4">
            <h2 className="font-display text-base font-bold text-[#172033]">
              Product Input Details
            </h2>

            <Input
              label="Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </Select>
              <Select
                label="File Type"
                value={fileType}
                onChange={(e) => setFileType(e.target.value)}
              >
                {['PDF', 'XLSX', 'XLS', 'DOCX', 'PPTX', 'ZIP', 'PNG', 'JPG', 'CANVA'].map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#172033]">
                Product Features (one per line)
              </label>
              <textarea
                rows={4}
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#5B45E8] focus:outline-none"
              />
            </div>

            <Input
              label="Target Keywords (comma-separated)"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />

            <div className="pt-2 space-y-2">
              <Button
                className="w-full"
                size="lg"
                disabled={loading}
                onClick={() => runDemoGeneration('Full Listing')}
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Generating Demo Copy...' : 'Generate Complete Demo Listing'}
              </Button>

              <div className="grid grid-cols-2 gap-2">
                {[
                  'Generate Title',
                  'Generate Description',
                  'Generate SEO Title',
                  'Generate Meta Description',
                  'Generate Keywords',
                  'Suggest Category & Tags',
                ].map((label) => (
                  <Button
                    key={label}
                    variant="outline"
                    size="sm"
                    disabled={loading}
                    onClick={() => runDemoGeneration(label)}
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    {label}
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-6 lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-base font-bold text-[#172033]">
                Demonstration Output {activeFieldHint ? `(${activeFieldHint})` : ''}
              </h2>
              <Badge variant="amber">Demo Sample</Badge>
            </div>

            {!output ? (
              <div className="py-16 text-center text-sm text-[#64748B]">
                Enter your product details on the left and click any demo action to preview
                AI-assisted listing copy.
              </div>
            ) : (
              <div className="space-y-4 text-sm">
                <div className="rounded-xl bg-[#F8F9FC] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase text-[#5B45E8]">
                      Generated Product Title
                    </span>
                    <button
                      type="button"
                      onClick={() => navigator.clipboard?.writeText(output.generatedTitle)}
                      className="text-xs text-slate-500 hover:text-[#5B45E8] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="h-3 w-3" /> Copy
                    </button>
                  </div>
                  <p className="font-semibold text-[#172033]">{output.generatedTitle}</p>
                </div>

                <div className="rounded-xl bg-[#F8F9FC] p-4">
                  <span className="text-xs font-bold uppercase text-[#5B45E8]">
                    Generated Description
                  </span>
                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#172033]">
                    {output.generatedDescription}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F8F9FC] p-4">
                    <span className="text-xs font-bold uppercase text-[#5B45E8]">SEO Title</span>
                    <p className="mt-1 text-xs font-semibold text-[#172033]">{output.seoTitle}</p>
                  </div>
                  <div className="rounded-xl bg-[#F8F9FC] p-4">
                    <span className="text-xs font-bold uppercase text-[#5B45E8]">
                      Suggested Category
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#172033]">
                      {output.suggestedCategory}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F8F9FC] p-4">
                  <span className="text-xs font-bold uppercase text-[#5B45E8]">
                    Meta Description
                  </span>
                  <p className="mt-1 text-xs text-[#172033]">{output.metaDescription}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F8F9FC] p-4">
                    <span className="text-xs font-bold uppercase text-[#5B45E8]">Keywords</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {output.suggestedKeywords.map((k) => (
                        <Badge key={k} variant="slate">
                          {k}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F8F9FC] p-4">
                    <span className="text-xs font-bold uppercase text-[#5B45E8]">Product Tags</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {output.suggestedTags.map((t) => (
                        <Badge key={t} variant="violet">
                          #{t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
