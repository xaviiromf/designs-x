// node render.mjs land <month> <nights…> | water | smoke <month…> | fog | full <month> <nights> <t…>   → raw/
import { launch } from '../../../scripts/lib/cdp.mjs'; import { writeFileSync, mkdirSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), raw = join(here, 'raw'); mkdirSync(raw, { recursive: true }); const [what, ...a] = process.argv.slice(2), p = await launch({ width: 1000, height: 700 });
const png = (n, u) => writeFileSync(join(raw, n), Buffer.from(u.split(',')[1], 'base64')), bin = (n, b) => writeFileSync(join(raw, n), Buffer.from(b, 'base64'));
try { await p.goto('file://' + join(here, 'export.html')); for (let i = 0; i < 100 && !await p.evaluate('!!window.READY'); i++) await p.waitFor(100);
  if (what === 'land') for (const n of a.slice(1)) { const o = await p.evaluate(`LAND(${a[0]},${n})`); png(`land-${a[0]}-${n}.png`, o.png); bin(`mask-${a[0]}-${n}.u8`, o.mask); bin(`shade-${a[0]}.u8`, o.shade); }
  if (what === 'water') { await p.evaluate('LAND(8,4).then(()=>1)'); const o = await p.evaluate('WATER()'); for (const k in o) bin(`water-${k}.f32`, o[k]); }
  if (what === 'full') for (const t of a.slice(2)) png(`full-${a[0]}-${t}.png`, await p.evaluate(`FULL(${a[0]},${a[1]},${t})`));
  if (what === 'smoke') for (const m of a) { const o = await p.evaluate(`SMOKE_(${m},32)`); o.forEach((f, b) => f.forEach((u, k) => png(`smoke-${m}-${b}-${k}.png`, u))); }
  if (what === 'fog') { const o = await p.evaluate('FOG_()'); o.forEach((f, b) => f.forEach((u, k) => png(`fog-${b}-${k}.png`, u))); }
  for (const e of p.errors.slice(0, 4)) console.log('ERR', e.text.slice(0, 500));
} finally { await p.close(); }
