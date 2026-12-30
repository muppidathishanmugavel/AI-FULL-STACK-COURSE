/**
 * PHASE 1 AI PRODUCT LISTING ASSISTANT (DEMO)
 * ------------------------------------------
 * Future Phase 2 Integration:
 * - Connect to Gemini or Groq APIs through secure backend endpoints (/api/ai/generate-listing).
 * - Never store Gemini or Groq API keys in frontend environment variables.
 */

export interface AIListingInput {
  productName: string;
  category: string;
  features: string;
  fileType: string;
  keywords: string;
}

export interface AIListingDemoOutput {
  generatedTitle: string;
  generatedDescription: string;
  seoTitle: string;
  metaDescription: string;
  suggestedKeywords: string[];
  suggestedCategory: string;
  suggestedTags: string[];
  isDemoOutput: true;
}

export const aiService = {
  async generateDemoListing(input: AIListingInput): Promise<AIListingDemoOutput> {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const name = input.productName.trim() || 'Smart Digital Productivity Kit';
    const category = input.category.trim() || 'Productivity Tools';
    const fileType = input.fileType.trim() || 'PDF';
    const rawKeywords = input.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const baseKeywords =
      rawKeywords.length > 0
        ? rawKeywords
        : [name.toLowerCase(), category.toLowerCase(), `${fileType.toLowerCase()} template`, 'india digital download'];

    const featureBullets = input.features
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const featureSummary =
      featureBullets.length > 0
        ? featureBullets.map((f) => `• ${f}`).join('\n')
        : `• Ready-to-use ${fileType} format\n• Clean layout tailored for Indian workflows\n• Instant digital access after purchase`;

    return {
      generatedTitle: `${name} (${fileType} Edition) — Ready-to-Use Digital Kit`,
      generatedDescription: `[DEMO AI OUTPUT] Elevate your workflow with ${name}, crafted for creators, students, and professionals across India.\n\nKey Highlights:\n${featureSummary}\n\nCompatible across desktop, tablet, and mobile devices. Note: This copy is a Phase 1 demonstration sample.`,
      seoTitle: `${name} | Buy ${fileType} Template in India — HAPTECH DIGITAL`,
      metaDescription: `Download ${name} (${fileType}) from HAPTECH DIGITAL. Practical, affordable digital resource in INR designed to help you learn, work, and grow.`,
      suggestedKeywords: [...new Set([...baseKeywords, 'haptech digital', 'inr digital product'])].slice(0, 8),
      suggestedCategory: category,
      suggestedTags: [...new Set([...baseKeywords.slice(0, 4), fileType.toLowerCase(), 'instant-download'])],
      isDemoOutput: true,
    };
  },
};
