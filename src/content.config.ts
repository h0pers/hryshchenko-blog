import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// One Markdown file per post: src/content/blog/<slug>.md. The file name is
// the URL slug, so a post lives at /blog/<slug>/ just like on the old site.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      excerpt: z.string().max(500).optional(),
      tags: z.array(z.string()).default([]),
      heroImage: image().optional(),
      // Search-engine overrides; fall back to title / excerpt / heroImage.
      seoTitle: z.string().optional(),
      description: z.string().optional(),
      draft: z.boolean().default(false),
    }),
})

// The landing page: a single file, src/content/home/index.md, whose body is
// the bio shown next to the picture.
const home = defineCollection({
  loader: glob({ base: './src/content/home', pattern: 'index.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      name: z.string().optional(),
      picture: image().optional(),
      // Social-preview image; falls back to the picture.
      shareImage: image().optional(),
      description: z.string().optional(),
    }),
})

// One Markdown file per project: src/content/projects/<slug>.md. The body is
// the optional case study; only projects with one get /projects/<slug>/
// (see hasCaseStudy() in src/lib/projects.js).
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Shown on the card; also the fallback SEO description.
      summary: z.string().max(280),
      tech: z.array(z.string()).default([]),
      role: z.string().optional(),
      status: z.enum(['active', 'maintained', 'archived']),
      startDate: z.coerce.date().optional(),
      // Empty means ongoing ("present").
      endDate: z.coerce.date().optional(),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      // Lower numbers first; projects without one sort after those with one.
      order: z.number().int().optional(),
      seoTitle: z.string().optional(),
      description: z.string().optional(),
      draft: z.boolean().default(false),
    }),
})

export const collections = { blog, home, projects }
