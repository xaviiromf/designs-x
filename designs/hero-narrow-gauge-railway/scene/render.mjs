// node render.mjs <pixelcore checkout> <hour> : bundles the engine, opens the scene in Chromium and writes its parts to out/
import { launch } from '../../../scripts/lib/cdp.mjs';
import { rolldown } from '../../../site/node_modules/rolldown/dist/index.mjs';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [,, engine, hour] = process.argv, here = new URL('.', import.meta.url).pathname, out = here + 'out/'; mkdirSync(out, { recursive: true });
const index = [engine + '/pixelcore.js', engine + '/engine/pixelcore.js', engine + '/assets/engine/pixelcore.js'].find(existsSync); if (!index) throw new Error('no pixelcore.js in ' + engine);
await (await rolldown({ input: index, onLog() {} })).write({ file: out + 'engine.js', format: 'iife', name: 'PX' });
writeFileSync(out + 'page.html', `<!doctype html><meta charset=utf-8><canvas id=c></canvas><script src="engine.js"></script><script src="../kit.js"></script><script src="../scene.js"></script><script>
(async () => { const S = window.SCENE, c = document.getElementById('c'); c.width = S.W; c.height = S.H; window.R = PX.createRenderer(c, { width: S.W, height: S.H, scale: 1, autoResize: false, quality: 'med' });
  window.SC = S.make(PX, R, {}); await SC.load('${hour}'); SC.show('${hour}'); window.READY = true; })().catch(e => console.error(e.stack || e));</script>`);
const page = await launch({ width: 1000, height: 700 });
try {
  await page.goto('file://' + out + 'page.html'); while (!await page.evaluate('!!window.READY') && !page.errors.length) await page.waitFor(200);
  const got = page.errors.length ? {} : await page.evaluate(`(async () => { const KEY = '${hour}', OUT = {}, shot = async n => { OUT[n] = await R.captureDataURL('final', 1); };
    const frame = t => { R.begin(SC.camera, t); SC.render(R, t); R.end(); }, settle = t => { for (let i = 0; i < 4; i++) frame(t + i / 60); R.finishLight(); frame(t); };\n${readFileSync(here + 'parts.js', 'utf8')}\nreturn OUT; })()`);
  for (const [n, u] of Object.entries(got)) typeof u === 'string' ? writeFileSync(`${out}${hour}-${n}.png`, Buffer.from(u.split(',')[1], 'base64')) : console.log(n, JSON.stringify(u));
  for (const e of page.errors) console.error(e.text);
} finally { await page.close(); }
