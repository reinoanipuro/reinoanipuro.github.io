/**
 * Content model: every fact about the site owner lives in these collections.
 * Pages only read from them, so adding a project / job / certificate is
 * "add one file", with no code changes. The same files are also the intended
 * knowledge base for a future chatbot (see docs/chatbot-plan.md).
 *
 * Dates are `YYYY-MM` strings (month precision is enough for a CV, sorts
 * correctly as text, and avoids timezone surprises).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the format YYYY-MM, e.g. 2025-09');

/** Marks template entries so they render with a visible "Placeholder" badge. Remove it when you fill in real data. */
const placeholder = z.boolean().default(false);

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short card text, 1–2 sentences. Longer write-up goes in the Markdown body (not shown on the card). */
      description: z.string().max(240),
      category: z.enum(['school', 'hackathon', 'personal']),
      tags: z.array(z.string()).default([]),
      /**
       * Screenshots in src/assets/projects/. One or many: with several, the card becomes a
       * swipeable gallery. The first image is the cover. Optional; a generic placeholder is
       * shown if omitted.
       */
      images: z.array(z.object({ src: image(), alt: z.string().min(1) })).default([]),
      /** `cover` fills the 16:9 frame (photos, screenshots). `contain` shows the whole image (charts, diagrams). */
      imageFit: z.enum(['cover', 'contain']).default('cover'),
      /** Which part of the image stays visible when `cover` crops it to 16:9. */
      imagePosition: z.enum(['top', 'center', 'bottom']).default('center'),
      /** GitHub repository. Optional, since a school repo may be private. */
      repo: z.url().optional(),
      demo: z.url().optional(),
      /** Link to a demo video (e.g. YouTube). Shown as a "Demo video" link on the card. */
      video: z.url().optional(),
      date: month,
      featured: z.boolean().default(false),
      /** `draft: true` hides the project from the site. */
      draft: z.boolean().default(false),
      placeholder,
    }),
});

const experience = defineCollection({
  loader: md('experience'),
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    type: z.enum(['internship', 'summer-job', 'part-time', 'full-time']),
    start: month,
    /** Omit for a current position. */
    end: month.optional(),
    /** Free-text period shown instead of start–end, e.g. "Summers 2019–2020". `start` is still used for sorting. */
    periodLabel: z.string().optional(),
    location: z.string().optional(),
    url: z.url().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    placeholder,
  }),
});

const education = defineCollection({
  loader: md('education'),
  schema: z.object({
    institution: z.string(),
    /** Degree/programme name, or the exchange/course title. */
    title: z.string(),
    kind: z.enum(['degree', 'exchange', 'course']).default('degree'),
    start: month,
    /** Graduation, or planned end. Omit while open-ended. */
    end: month.optional(),
    location: z.string().optional(),
    url: z.url().optional(),
    summary: z.string(),
    placeholder,
  }),
});

const military = defineCollection({
  loader: md('military'),
  schema: z.object({
    /** Write for an international reader: plain-English role, not only the Finnish term. */
    role: z.string(),
    /** e.g. "Finnish Defence Forces". */
    organization: z.string().default('Finnish Defence Forces'),
    unit: z.string().optional(),
    start: month,
    end: month.optional(),
    location: z.string().optional(),
    summary: z.string(),
    placeholder,
  }),
});

const certificates = defineCollection({
  loader: md('certificates'),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    /** Optional: month the credential was earned. Omit if unknown. */
    date: month.optional(),
    /** Link to the online credential (Credly, Coursera, ...). */
    credentialUrl: z.url().optional(),
    /** Path to a PDF you placed in public/certificates/, e.g. "/certificates/aws-cloud-practitioner.pdf". */
    pdf: z
      .string()
      .regex(/^\/certificates\/.+\.pdf$/, 'Use a path like /certificates/name.pdf')
      .optional(),
    skills: z.array(z.string()).default([]),
    placeholder,
  }),
});

const sports = defineCollection({
  loader: md('sports'),
  schema: z.object({
    sport: z.string(),
    /** e.g. "Competitive", "Club level", "Recreational". */
    level: z.string(),
    /** Years, e.g. 2012. Both are optional; omit `to` if you still do it. */
    from: z.number().int().optional(),
    to: z.number().int().optional(),
    summary: z.string(),
    achievements: z.array(z.string()).default([]),
    placeholder,
  }),
});

export const collections = { projects, experience, education, military, certificates, sports };
