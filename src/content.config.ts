import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // `slug` in each file's frontmatter keeps the exact WordPress slug (including emoji).
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
      heroAlt: z.string().default(''),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
    }),
});

export const collections = { blog };
