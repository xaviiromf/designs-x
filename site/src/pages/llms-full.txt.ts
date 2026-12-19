import { readFileSync } from 'node:fs';
import type { APIRoute } from 'astro';
import { getDesigns } from '../lib/site';
import { fullDesigns, text } from '../lib/llms';

export const GET: APIRoute = async () =>
  text([readFileSync('../PRINCIPLES.md', 'utf8').trim(), '', '# Designs', '', ...fullDesigns(await getDesigns())].join('\n'));
