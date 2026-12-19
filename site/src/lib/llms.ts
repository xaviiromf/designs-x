import type { Design } from './site';
import { readDesignFile, urls } from './site';

// A fence longer than any backtick run inside the content, so nested fences never close it early.
const fence = (body: string, lang: string) => {
  const longest = Math.max(2, ...(body.match(/`+/g) ?? []).map((m) => m.length));
  const f = '`'.repeat(longest + 1);
  return `${f}${lang}\n${body.replace(/\n$/, '')}\n${f}`;
};

/** Every design's design.md and index.html, fenced, for llms-full.txt and llms/<section>.txt. */
export const fullDesigns = (designs: Design[]) =>
  designs.flatMap((d) => {
    const u = urls(d);
    return [
      `## ${d.data.title} (${d.id})`,
      '',
      `Source: ${u.html}`,
      `Notes: ${u.notes}`,
      '',
      `### ${d.id}/design.md`,
      '',
      fence(readDesignFile(d, 'design.md'), 'markdown'),
      '',
      `### ${d.id}/index.html`,
      '',
      fence(readDesignFile(d, 'index.html'), 'html'),
      '',
    ];
  });

export const text = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
