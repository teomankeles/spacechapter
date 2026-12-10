import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const ARTICLE_CATEGORIES = [
  'RF & Antennas',
  'Signal Processing',
  'Radio Astronomy',
] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(ARTICLE_CATEGORIES),
    summary: z.string(),
    thumbnail: z.string(),
    thumbnailAlt: z.string().optional(),
    heroCaption: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Lab Bench'),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    thumbnail: z.string(),
    thumbnailAlt: z.string().optional(),
    heroCaption: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, lab };
