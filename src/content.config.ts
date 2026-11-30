import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const members = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/members' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    featured: z.boolean().default(false),
    date: z.coerce.date().optional(),
    year: z.number().optional(),
    summary: z.string().optional(),
    image: z.string().optional(),
    video: z.string().nullish(),
    members: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    image: z.string().optional(),
    authors: z.array(z.string()).nullish().transform((v) => v ?? []),
  }),
});

export const collections = { members, projects, updates };