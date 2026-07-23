import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const seo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seo' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    section: z.enum(['alternatives', 'compare', 'use-cases', 'guides', 'blog']),
    lang: z.enum(['en', 'cn']).default('en'),
    slug: z.string().optional(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    ctaVariant: z
      .enum(['download-mobile', 'extension-pro', 'byos-deploy', 'lifetime-pro'])
      .default('lifetime-pro'),
    ctaTitle: z.string().optional(),
    ctaDesc: z.string().optional(),
    cnPath: z.string().nullable().optional(),
    enPath: z.string().nullable().optional(),
    verdict: z.object({
      headline: z.string(),
      summary: z.string(),
      bestFor: z.string(),
      highlights: z.array(z.string()).min(1),
    }),
    comparison: z
      .object({
        title: z.string().optional(),
        columns: z.array(z.string()).min(2),
        rows: z
          .array(
            z.object({
              feature: z.string(),
              values: z.array(z.string()).min(2),
            }),
          )
          .min(1),
      })
      .optional(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        }),
      )
      .default([]),
    relatedPaths: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { seo };
