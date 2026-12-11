import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pages CMS may save an empty field as "" or null: treat that as "not set". */
const empty = (v: unknown) => (v === '' || v === null ? undefined : v);

const blog = defineCollection({
  // `slug` in each file's frontmatter keeps the exact WordPress slug (including emoji).
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.preprocess(empty, z.coerce.date().optional()),
      heroImage: z.preprocess(empty, image().optional()),
      heroAlt: z.preprocess(empty, z.string().default('')),
      categories: z.preprocess(empty, z.array(z.string()).default([])),
      tags: z.preprocess(empty, z.array(z.string()).default([])),
    }),
});

export const collections = { blog };
