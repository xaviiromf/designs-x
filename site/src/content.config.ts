import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTIONS, STYLES } from './lib/sections';

const balanced = (s: string) => {
  let depth = 0;
  for (const c of s) if ((depth += c === '(' ? 1 : c === ')' ? -1 : 0) < 0) return false;
  return depth === 0;
};

const designs = defineCollection({
  // DESIGNS_DIR overrides the source folder (used to test the build against fake designs).
  loader: glob({
    base: process.env.DESIGNS_DIR ?? '../designs',
    pattern: ['*/design.md', '!_*/**'],
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    section: z.enum(SECTIONS),
    subject: z.string(),
    aesthetic: z.string(),
    mode: z.enum(['light', 'dark']),
    style: z.enum(STYLES),
    fonts: z.array(z.string()),
    js: z.string(),
    // Quote each item in design.md: an unquoted comma inside "(...)" splits one library into fragments.
    libraries: z.array(z.string().refine(balanced, 'unbalanced parentheses: quote each libraries item')).default([]),
    tags: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'tags are lowercase kebab-case')),
    use_when: z.array(z.string()),
    avoid_when: z.array(z.string()),
  }),
});

const principles = defineCollection({
  loader: glob({ base: '..', pattern: 'PRINCIPLES.md' }),
});

export const collections = { designs, principles };
