import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localeEnum = z.enum(['en', 'ja', 'zh', 'ko', 'ru', 'pt', 'fr']);

export const BLOG_CATEGORIES = [
  'development',
  'design',
  'engineering',
  'ai-tools',
  'privacy',
  'product-thinking',
  'documentation',
  'internationalization',
] as const;

const makeEntryId = ({ entry }: { entry: string }) => entry.replace(/\.[^.]+$/, '');

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog', generateId: makeEntryId }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(4),
      description: z.string().min(10),
      locale: localeEnum,
      translationKey: z.string().min(2),
      slug: z.string().min(2),
      author: z.literal('girish-lade'),
      category: z.enum(BLOG_CATEGORIES),
      tags: z.array(z.string().min(1)).min(1),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      cover: z.object({
        image: image(),
        alt: z.string().min(4),
      }),
      featured: z.boolean().default(false),
      draft: z.boolean().default(true),
      reviewStatus: z
        .enum(['pending-owner-review', 'approved'])
        .default('pending-owner-review'),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal', generateId: makeEntryId }),
  schema: z.object({
    title: z.string().min(2),
    description: z.string().min(10),
    locale: localeEnum,
    legalKey: z.enum([
      'privacy',
      'terms',
      'license',
      'cookies',
      'accessibility',
      'disclaimer',
    ]),
    effectiveDate: z.string(),
    updatedDate: z.string(),
    reviewRequired: z.boolean().default(true),
    reviewNotice: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects', generateId: makeEntryId }),
  schema: z.object({
    id: z.string().min(2),
    slug: z.string().min(2),
    locale: localeEnum,
    order: z.number().int().min(1),
    featured: z.boolean().default(false),
    name: z.string().min(2),
    tagline: z.string().min(4),
    categoryKey: z.enum([
      'platform',
      'developer-tools',
      'documents',
      'documentation',
      'measurement',
      'career',
      'image-utilities',
      'interactive',
      'file-management',
    ]),
    categoryLabel: z.string(),
    role: z.string(),
    statusKey: z.enum([
      'indexed-unverified',
      'landing-readable',
      'repo-documented',
      'published-unverified',
      'experimental-pending',
    ]),
    statusLabel: z.string(),
    verificationNote: z.string(),
    url: z.string().url(),
    repositoryUrl: z.string().url().optional(),
    summary: z.string().min(20),
    problem: z.string().min(20),
    audience: z.string().min(10),
    overview: z.string().min(40),
    useCases: z
      .array(
        z.object({
          title: z.string(),
          description: z.string(),
          proposed: z.boolean().default(false),
        }),
      )
      .length(3),
    documentedFunctionality: z.array(z.string()).min(2),
    architectureNotes: z.string(),
    architectureLayers: z.array(
      z.object({
        layer: z.string(),
        detail: z.string(),
      }),
    ),
    techStack: z.array(z.string()).min(1),
    designConsiderations: z.string(),
    privacyConsiderations: z.string(),
    knownLimitations: z.array(z.string()).min(1),
    futureDirections: z.array(z.string()),
    coverLabel: z.string(),
    coverMeta: z.string(),
    accentPalette: z.enum(['obsidian', 'forest', 'gold', 'slate']),
    relatedSlugs: z.array(z.string()),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/labs', generateId: makeEntryId }),
  schema: z.object({
    id: z.string().min(2),
    slug: z.string().min(2),
    locale: localeEnum,
    order: z.number().int().min(1),
    title: z.string().min(2),
    subtitle: z.string(),
    statusKey: z.enum([
      'concept',
      'research',
      'prototype',
      'in-development',
      'verification-pending',
    ]),
    statusLabel: z.string(),
    summary: z.string(),
    focusArea: z.string(),
    technicalChallenge: z.string(),
    nonGoalsOrBoundaries: z.string(),
    relatedTechnologies: z.array(z.string()),
    repositoryLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        }),
      )
      .default([]),
  }),
});

export const collections = { blog, legal, projects, labs };
