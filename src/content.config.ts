import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lang: z.enum(['zh', 'en']),
    routeSlug: z.string(),
    category: z.enum(['memory', 'mcp', 'security', 'notes']),
    tags: z.array(z.string()).default([]),
    readingMinutes: z.number().int().positive().default(5),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    relatedProjects: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
