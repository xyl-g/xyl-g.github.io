import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const exifSchema = z.object({
  camera: z.string().optional(),
  lens: z.string().optional(),
  focalLength: z.string().optional(),
  aperture: z.string().optional(),
  shutter: z.string().optional(),
  iso: z.union([z.string(), z.number()]).optional(),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['摄影笔记', '随笔', '技术记录']),
    summary: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    location: z.string().optional(),
    tags: z.array(z.string()).default([]),
    exif: exifSchema.optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string().optional(),
          exif: z.string().optional(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

const hikes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hikes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    region: z.string(),
    distanceKm: z.number(),
    elevationGainM: z.number(),
    maxElevationM: z.number().optional(),
    duration: z.string(),
    difficulty: z.enum(['轻松', '中等', '进阶', '挑战']),
    season: z.string().optional(),
    summary: z.string(),
    cover: z.string().optional(),
    gpxFile: z.string().optional(),
    gearIds: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, hikes };
