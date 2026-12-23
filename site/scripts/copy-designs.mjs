// Copies ../designs/<slug>/ (except "_*"), ../PRINCIPLES.md and ../research/motion-techniques.md into public/ so the raw files are served as-is.
// It also writes card.webp, a light copy of each preview.png for the catalogue (sharp comes with Astro; without it the catalogue uses preview.png).
// DESIGNS_DIR overrides the source folder (used to test the build against fake designs).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const site = resolve(import.meta.dirname, '..');
const src = resolve(site, process.env.DESIGNS_DIR ?? '../designs');
const out = resolve(site, 'public/designs');

rmSync(out, { recursive: true, force: true }); // drop designs that were removed or renamed
mkdirSync(out, { recursive: true });
const slugs = existsSync(src)
  ? readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name)
  : [];
for (const slug of slugs) cpSync(resolve(src, slug), resolve(out, slug), { recursive: true });
const sharp = await import('sharp').then((m) => m.default, () => null);
if (sharp) await Promise.all(slugs.filter((s) => existsSync(resolve(src, s, 'preview.png'))).map((s) =>
  sharp(resolve(src, s, 'preview.png')).resize({ width: 960 }).webp({ quality: 82 }).toFile(resolve(out, s, 'card.webp'))));
cpSync(resolve(site, '../PRINCIPLES.md'), resolve(site, 'public/PRINCIPLES.md'));
cpSync(resolve(site, '../research/motion-techniques.md'), resolve(site, 'public/motion-techniques.md'));
console.log(`copy-designs: ${slugs.length} design(s) from ${src}`);
