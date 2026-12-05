import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const journal = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.date().optional(),
    description: z.string().optional(),
    hidden: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = {
  journal,
};
