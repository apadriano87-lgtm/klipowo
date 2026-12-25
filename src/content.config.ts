import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.md',
    // Path IDs so PL and EN can share a public slug such as "submagic".
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    lang: z.enum(['pl', 'en']),
    keyword: z.string(),
    date: z.coerce.date(),
    disclosure: z.string(),
    category: z.enum(['tutorial', 'comparison', 'guide', 'trend']),
    motif: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
    updated: z.coerce.date().optional(),
    clip: z.string().optional(),
    howto: z
      .array(z.object({ name: z.string(), text: z.string() }))
      .default([]),
  }),
});

export const collections = { blog };
