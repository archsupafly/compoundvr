import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lastUpdated: z.coerce.date().optional(),
    author: z.string().default('Richard'),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    category: z.enum(['news', 'guide', 'comparison', 'opinion']).default('guide'),
    listicle: z.boolean().default(false),
    // Trailer listicles embed a YouTube trailer per ranked entry instead of a thumbnail.
    trailer_listicle: z.boolean().default(false),
    featured: z.boolean().default(false),
    // Same contract as the games collection; lets an article link to a mod
    // download outside the body. Rendered by the article template.
    modDownload: z.object({
      url: z.string(),
      label: z.string().optional(),
      note: z.string().optional(),
    }).optional(),
    // Secondary VR routes. The primary stays in modDownload above; each
    // secondary must state when to choose it over the primary.
    secondaryMods: z.array(z.object({
      url: z.string(),
      label: z.string().min(1),
      note: z.string().min(1),
    })).default([]),
    heroImage: z.string().optional(),
    // Contextual related links rendered below the body. Editorial only — never
    // a reason to rewrite prose. See components/RelatedPages.astro.
    relatedPages: z.array(z.object({
      id: z.string(),
      kind: z.enum(['article', 'game']).optional(),
      note: z.string().max(120).optional(),
    })).default([]),
    // FAQ rendered below the body by the article template. Editorial only.
    faq: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).default([]),
    // Sources/citations rendered below the body. Same contract as games.
    sources: z.string().optional(),
    history: z.array(z.object({
      date: z.coerce.date(),
      note: z.string(),
    })).default([]),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lastUpdated: z.coerce.date(),
    featured: z.boolean().default(false),
    routeType: z.enum(['Native VR', 'Official Hybrid', 'Full VR Mod', 'Framework Only', 'Multi-Route Coverage']),
    recommendation: z.enum([
      'Recommended',
      'Recommended with Caveats',
      'Enthusiasts/Tinkerers Only',
      'Wait for Updates',
      'Not Recommended',
    ]),
    playability: z.enum(['Fully Playable', 'Mostly Playable', 'Partially Playable', 'Experimental', 'Broken']),
    setupBurden: z.enum(['Beginner Friendly', 'Moderate Setup', 'Advanced Setup', 'Expert Only']),
    // 2026-09-10 founder rule: swing/shoot with controllers = Full; gamepad-bound = Gamepad Preferred. No in-between values.
    inputStyle: z.enum(['Full Motion Controls', 'Gamepad Preferred', 'KBM Required']),
    comfort: z.enum(['Comfortable', 'Moderate Intensity', 'Intense', 'Highly Variable']),
    performance: z.enum(['Efficient', 'Moderate Demand', 'Heavy Demand', 'Inconsistent / Unpredictable']),
    // System requirements from Steam (flat) + estimated VR requirements.
    // VR translation process: GPU ~2x (two-eye 90fps render), CPU +1 tier (tracking overhead),
    // RAM minimum bumped to 16GB (VR runtime), storage same, OS Windows 10/11 64-bit.
    systemRequirements: z.object({
      source: z.string().default('Steam'),
      translationNote: z.string().optional(),
      rows: z.array(z.object({
        spec: z.string(),
        flatMin: z.string(),
        flatRec: z.string(),
        vrMin: z.string(),
        vrRec: z.string(),
      })).default([]),
    }).optional(),
    // Official trailer embed (deterministic fetch: publisher channel preferred,
    // else "official trailer" title match; recorded for audit + VideoObject use).
    trailer: z.object({
      youtube: z.string(),
      source: z.string(),
    }).optional(),
    supportStatus: z.enum(['Active', 'Recently Updated', 'Stable but Quiet', 'Uncertain', 'Abandoned', 'Broken by Update']),
    genres: z.array(z.string()).default([]),
    technicalTags: z.array(z.string()).default([]),
    experienceTags: z.array(z.string()).default([]),
    platforms: z.array(z.enum(['PCVR', 'PSVR', 'PSVR2', 'Quest', 'Pico', 'Rift', 'Rift S', 'Index', 'Vive', 'Windows Mixed Reality'])).default(['PCVR']),
    score: z.number().min(0).max(100).optional(), // deprecated, use tier
    tier: z.enum(['S', 'A', 'B', 'C', 'D', 'F']).optional(),
    verdict: z.string(),
    heroImage: z.string().optional(),
    // NOTE: coerce.date() runs new Date(value); new Date(null) === Unix epoch 1970-01-01.
    // Preprocess null/'' (legit for VR-native games with no flat release) to undefined
    // so .optional() passes them through instead of coercing to epoch 0.
    flatReleaseDate: z.preprocess(
      (v) => (v === null || v === '' ? undefined : v),
      z.coerce.date().optional()
    ),
    vrReleaseDate: z.preprocess(
      (v) => (v === null || v === '' ? undefined : v),
      z.coerce.date().optional()
    ),
    sources: z.string().optional(),
    modDownload: z.object({
      url: z.string(),
      label: z.string().optional(),
      note: z.string().optional(),
    }).optional(),
    // Secondary VR routes. The primary stays in modDownload above; each
    // secondary must state when to choose it over the primary.
    secondaryMods: z.array(z.object({
      url: z.string(),
      label: z.string().min(1),
      note: z.string().min(1),
    })).default([]),
    // Same contract as the articles collection; lets a game page point back to
    // its modding guide without editing body copy.
    relatedPages: z.array(z.object({
      id: z.string(),
      kind: z.enum(['article', 'game']).optional(),
      note: z.string().max(120).optional(),
    })).default([]),
    // FAQ rendered below the body by the article template.
    faq: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).default([]),
    history: z.array(z.object({
      date: z.coerce.date(),
      note: z.string(),
    })).default([]),
  }),
});

export const collections = { articles, games };
