import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const quizQuestion = z.object({
  q: z.string(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().nonnegative(),
  explain: z.string().optional(),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/labs' }),
  schema: z.object({
    title: z.string(),
    /** Label shown on badges, e.g. "1" or "8A". */
    number: z.string(),
    order: z.number(),
    summary: z.string(),
    track: z.enum(['Foundations', 'Sensing', 'Actuation', 'Data', 'Capstone']),
    duration: z.string(),
    level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    skills: z.array(z.string()),
    goals: z.array(z.string()),
    materials: z.array(z.string()),
    quiz: z.array(quizQuestion).default([]),
  }),
});

export const collections = { labs };
