import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    idLabel: z.string(),
    title: z.string(),
    metric: z.string(),
    category: z.string(),
    context: z.string(),
    did: z.string(),
    result: z.string(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    caseStudySlug: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    runbookId: z.string(),
    company: z.string(),
    period: z.string(),
    location: z.string(),
    title: z.string(),
    subtitle: z.string().optional(),
    headline: z.string().optional(),
    description: z.string().optional(),
    impactLabel: z.string().optional(),
    impactValue: z.string().optional(),
    bullets: z.array(z.string()),
    tech: z.array(z.string()),
    order: z.number(),
    earlier: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/certifications' }),
  schema: z.object({
    name: z.string(),
    meta: z.string(),
    status: z.enum(['earned', 'in-progress', 'award', 'education']),
    order: z.number(),
    panel: z.enum(['certs', 'recognition', 'education']),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kicker: z.string(),
    lede: z.string(),
    stack: z.string(),
    outcome: z.string(),
    role: z.string(),
    workId: z.string().optional(),
  }),
});

export const collections = { work, experience, certifications, caseStudies };
