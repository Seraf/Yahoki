import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    region: z.string(),
    country: z.enum(['france', 'suisse']).default('france'),
    distance: z.number().optional(),
    elevation: z.number().optional(),
    duration: z.string().optional(),
    gpxFile: z.string().optional(),
    garminLink: z.string().url().optional(),
    youtubeId: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
