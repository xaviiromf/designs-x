import type { APIRoute } from 'astro';
import { abs, getDesigns, runtime, SECTIONS, SECTION_NAMES, urls } from '../lib/site';
import { text } from '../lib/llms';

const sentence = (s: string) => s.trim().replace(/\.$/, '') + '.';
const RUNTIME = { none: () => 'HTML and CSS only.', vanilla: () => 'Uses plain JavaScript.', library: (l: string[]) => `Uses JavaScript with ${l.join(', ')}.` };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const GET: APIRoute = async () => {
  const designs = await getDesigns();
  const present = SECTIONS.filter((s) => designs.some((d) => d.data.section === s));
  const out = [
    '# designs-x',
    '',
    `> Original front-end sections (${present.map((s) => SECTION_NAMES[s]).map((n) => (n === n.toUpperCase() ? n : n.toLowerCase())).join(', ')}), each one self-contained HTML file with a design.md that explains what it is for, why it works, what must not change, and how to adapt it.`,
    '',
    'Pick a design by its section, then by the use_when and avoid_when lists in its design.md. Each entry below shows the first use_when; designs.json has every field, including the full use_when and avoid_when lists, fonts and libraries. If the target cannot load GSAP or Lenis, pick a design that says "HTML and CSS only" or "Uses plain JavaScript". Map the target brand onto the `:root` CSS custom properties first, replace the copy, and translate to the target stack last.',
    '',
    '## Principles and metadata',
    '',
    `- [Principles](${abs('PRINCIPLES.md')}): The taste behind the collection, the generated-design defaults it avoids, and the quality floor. Read it before using or making a design.`,
    `- [designs.json](${abs('designs.json')}): Every design's metadata as JSON (section, style, mode, fonts, js, libraries, runtime, tags, use_when, avoid_when, URLs).`,
    `- [Motion techniques](${abs('motion-techniques.md')}): The catalogue that technique codes in design.md (MI1, HV2, SC16…) refer to.`,
    '',
    '## Full text by section',
    '',
    ...present.map((s) => `- [${SECTION_NAMES[s]}](${abs(`llms/${s}.txt`)}): every ${SECTION_NAMES[s]} design's design.md and index.html in one file.`),
    `- [Everything](${abs('llms-full.txt')}): the principles and every design in one file. It is large (about 10 MB); prefer a section file.`,
  ];
  for (const s of present) {
    out.push('', `## ${SECTION_NAMES[s]}`, '');
    for (const d of designs.filter((d) => d.data.section === s)) {
      const u = urls(d);
      out.push(`- [${d.data.title}](${u.html}): ${sentence(d.data.subject)} ${cap(d.data.mode)} mode. Style: ${d.data.style}. ${RUNTIME[runtime(d)](d.data.libraries)} Use when: ${sentence(d.data.use_when[0] ?? '')} Notes: ${u.notes}`);
    }
  }
  return text(out.join('\n') + '\n');
};
