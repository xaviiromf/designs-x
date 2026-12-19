import type { APIRoute, GetStaticPaths } from 'astro';
import { abs, getDesigns, SECTIONS, SECTION_NAMES, type Section } from '../../lib/site';
import { fullDesigns, text } from '../../lib/llms';

export const getStaticPaths = (async () => {
  const designs = await getDesigns();
  return SECTIONS.filter((s) => designs.some((d) => d.data.section === s)).map((section) => ({ params: { section } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const section = params.section as Section;
  const designs = (await getDesigns()).filter((d) => d.data.section === section);
  return text(
    [
      `# designs-x: ${SECTION_NAMES[section]}`,
      '',
      `> Every ${SECTION_NAMES[section]} design in full: design.md and index.html. Read the principles first: ${abs('PRINCIPLES.md')}`,
      '',
      ...fullDesigns(designs),
    ].join('\n'),
  );
};
