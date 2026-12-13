import { defineCollection, z } from 'astro:content';

const treatments = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number(),
    title: z.string(),
    category: z.string(),
    shortSummary: z.string(),
    whenRecommended: z.string(),
    whatToExpect: z.string(),
    confirmationStatus: z.enum(['confirmed', 'needs-owner-input']).default('needs-owner-input'),
    locale: z.enum(['en']).default('en'),
  }),
});

const scans = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number(),
    code: z.string(),
    title: z.string(),
    subtitle: z.string(),
    whatItShows: z.array(z.string()),
    preparation: z.array(z.string()),
    scanTime: z.string(),
    reportDelivery: z.string(),
    referralNotes: z.string(),
    confirmationStatus: z.enum(['confirmed', 'needs-owner-input']).default('needs-owner-input'),
    locale: z.enum(['en']).default('en'),
  }),
});

export const collections = {
  treatments,
  scans,
};
