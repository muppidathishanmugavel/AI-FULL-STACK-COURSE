import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge, Button, Card, DemoModeNotice, Input } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { customerService } from '../../services/customerService';
import type { StoreSettings } from '../../types';

export function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings>(() => customerService.getSettings());
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    customerService.updateSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <Badge variant="primary">Store Configuration</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            Admin Settings
          </h1>
        </div>

        <DemoModeNotice description="Secret keys (Cashfree API secrets, Google Drive OAuth secrets, Gemini/Groq API keys) are NEVER stored or exposed in frontend settings." />

        <form onSubmit={handleSave} className="space-y-6">
          <Card className="p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-[#172033]">
              Brand & Localization
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Store Name"
                value={settings.storeName}
                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              />
              <Input
                label="Currency"
                value={`${settings.currency} (${settings.currencySymbol})`}
                disabled
              />
            </div>
            <Input
              label="Main Tagline"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="Timezone" value={settings.timezone} disabled />
              <Input
                label="Contact Email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-[#172033]">
              Phase 2 Integration Placeholders
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8F9FC] p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#172033]">Cashfree Payment Gateway</span>
                  <Badge variant="amber">Placeholder</Badge>
                </div>
                <p className="text-xs text-[#64748B]">
                  Server-side credentials will be configured via backend environment variables in Phase 2.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8F9FC] p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#172033]">Google Drive Storage</span>
                  <Badge variant="rose">Not Connected</Badge>
                </div>
                <p className="text-xs text-[#64748B]">
                  Requires server-side OAuth 2.0 setup in Phase 2.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <ShieldAlert className="h-4 w-4 text-[#5B45E8]" />
              <span>No API secrets are stored in browser localStorage.</span>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-[#172033]">SEO Defaults</h2>
            <Input
              label="Default SEO Title"
              value={settings.seoDefaultTitle}
              onChange={(e) => setSettings({ ...settings, seoDefaultTitle: e.target.value })}
            />
            <Input
              label="Default Meta Description"
              value={settings.seoDefaultDescription}
              onChange={(e) => setSettings({ ...settings, seoDefaultDescription: e.target.value })}
            />
          </Card>

          <div className="flex items-center justify-between">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" /> Settings saved locally (Phase 1 Demo)
              </span>
            ) : (
              <span />
            )}
            <Button type="submit" size="lg">
              Save Store Settings
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
