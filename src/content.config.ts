import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const games = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/games' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      codeName: z.string(),
      tagline: z.string(),
      genre: z.array(z.string()),
      platform: z.array(z.enum(['Web', 'Android', 'CrazyGames', 'itch.io'])),
      status: z.enum(['live', 'production', 'release-ready', 'beta', 'polish']),
      stack: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().int().default(100),
      accent: z.enum(['yellow', 'cyan', 'alert']).default('yellow'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      screenshots: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
          })
        )
        .default([]),
      playUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      releaseYear: z.number().int().optional(),
      features: z.array(z.string()).default([]),
    }),
});

export const collections = { games };
