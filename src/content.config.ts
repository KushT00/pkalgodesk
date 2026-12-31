import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.enum([
      'Portfolio Theory',
      'Options Mechanics',
      'System Architecture',
      'Risk & Greeks',
      'Algo Engineering',
      'Market Structure',
      'Future Roadmap',
    ]),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    readTime: z.string(),
    coverImage: z.string().optional(),
    coverCaption: z.string().optional(),
    featured: z.boolean().default(false),
    authors: z.array(z.string()).default(['Parshva Shah', 'Kush Tejani']),
    tags: z.array(z.string()).default([]),
    relatedModules: z.array(z.string()).default([]),
    relatedGlossary: z.array(z.string()).default([]),
    takeaways: z.array(z.string()).default([]),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glossary' }),
  schema: z.object({
    term: z.string(),
    shortDef: z.string(),
    category: z.enum(['Greeks', 'Volatility', 'OI & Positioning', 'Strategies', 'Risk & Costs', 'Futures & Market']),
    formula: z.string().optional(),
    indiaContext: z.string().optional(),
    watchOut: z.string().optional(),
    relatedTerms: z.array(z.string()).default([]),
    relatedModule: z.string().optional(),
  }),
});

const strategies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/strategies' }),
  schema: z.object({
    name: z.string(),
    code: z.string(),
    branch: z.enum(['Option Selling', 'Option Buying', 'Indicator-Based', 'Index Futures', 'Multi-Horizon Portfolio']),
    underlyings: z.array(z.string()),
    horizon: z.string(),
    status: z.enum(['Sandbox Active', 'Backtested', 'Paper Testing', 'R&D']),
    summary: z.string(),
    riskProfile: z.enum(['Defined Risk', 'Dynamic Hedged', 'Tight Stop-Loss', 'Tail Convexity']),
    targetRegime: z.string(),
    order: z.number().default(10),
  }),
});

const terminalModules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/terminal-modules' }),
  schema: z.object({
    title: z.string(),
    group: z.string(),
    tagline: z.string(),
    badge: z.enum(['Core', 'New', 'Beta']).default('Core'),
    routesCount: z.number(),
    shortcuts: z.array(z.string()).default([]),
    highlights: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { posts, glossary, strategies, 'terminal-modules': terminalModules };
