import { format, parseISO } from 'date-fns';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatISTDate(isoDate: string, pattern = 'dd MMM yyyy'): string {
  try {
    return format(parseISO(isoDate), pattern);
  } catch {
    return isoDate;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function calculateDiscountPercent(price: number, originalPrice: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Generates an attractive SVG data URI cover image for sample digital products
 * so every product has a distinct, crisp, fast-loading visual without broken external URLs.
 */
export function buildProductCoverSvg(
  title: string,
  category: string,
  formatLabel: string,
  paletteIndex: number
): string {
  const palettes = [
    ['#5B45E8', '#8066F5', '#EEF2FF'],
    ['#4F46E5', '#7C3AED', '#F5F3FF'],
    ['#059669', '#10B981', '#ECFDF5'],
    ['#2563EB', '#60A5FA', '#EFF6FF'],
    ['#7C3AED', '#EC4899', '#FDF2F8'],
    ['#0F766E', '#14B8A6', '#F0FDFA'],
    ['#4338CA', '#6366F1', '#EEF2FF'],
    ['#6D28D9', '#A855F7', '#FAF5FF'],
  ];
  const [c1, c2, bg] = palettes[paletteIndex % palettes.length];
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeCategory = category.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const words = safeTitle.split(' ');
  const line1 = words.slice(0, 3).join(' ');
  const line2 = words.slice(3, 6).join(' ');
  const line3 = words.slice(6, 9).join(' ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="${bg}"/>
    <circle cx="710" cy="90" r="170" fill="${c2}" opacity="0.12"/>
    <circle cx="90" cy="520" r="150" fill="${c1}" opacity="0.10"/>
    <rect x="64" y="56" width="672" height="488" rx="28" fill="#FFFFFF" stroke="${c1}" stroke-opacity="0.16" stroke-width="2"/>
    <rect x="64" y="56" width="672" height="148" rx="28" fill="url(#g)"/>
    <rect x="64" y="160" width="672" height="44" fill="url(#g)"/>
    <rect x="104" y="92" width="110" height="32" rx="16" fill="#FFFFFF" fill-opacity="0.2"/>
    <text x="159" y="113" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" text-anchor="middle">${formatLabel}</text>
    <text x="696" y="113" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="600" fill="#FFFFFF" fill-opacity="0.88" text-anchor="end">HAPTECH DIGITAL</text>
    <text x="104" y="166" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF" fill-opacity="0.92">${safeCategory}</text>
    <text x="104" y="272" font-family="Plus Jakarta Sans, Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#172033">${line1}</text>
    ${line2 ? `<text x="104" y="318" font-family="Plus Jakarta Sans, Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#172033">${line2}</text>` : ''}
    ${line3 ? `<text x="104" y="364" font-family="Plus Jakarta Sans, Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#172033">${line3}</text>` : ''}
    <rect x="104" y="408" width="220" height="12" rx="6" fill="#E2E8F0"/>
    <rect x="104" y="432" width="320" height="12" rx="6" fill="#F1F5F9"/>
    <rect x="104" y="472" width="164" height="40" rx="12" fill="url(#g)"/>
    <text x="186" y="497" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" text-anchor="middle">Instant Download</text>
    <text x="696" y="497" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="600" fill="#64748B" text-anchor="end">Sample Preview</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
