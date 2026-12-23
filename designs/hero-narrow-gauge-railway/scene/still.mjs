// node still.mjs <hour> <name> : what the page's own player draws at its first frame, without the valley -> out/n-<hour>-<name>.png
import { launch } from '../../../scripts/lib/cdp.mjs'; import { spawn } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const [,, hour, name] = process.argv, root = new URL('..', import.meta.url).pathname, port = 8300 + Math.floor(Math.random() * 500), tmp = 'still-tmp.html', bare = name === 'raw';
let html = readFileSync(root + 'index.html', 'utf8').replace('pause(v) {', 'peek() { paused = true; clock = T0 = 0; X0 = 590; start = false; for (const f of parts()) f(); }, pause(v) {').replace('valley = (() =>', 'valley = window.V = (() =>'); if (bare) html = html.replace('if (set.lamp)', 'if (0)');
writeFileSync(root + tmp, html); const server = spawn('python3', ['-m', 'http.server', String(port), '-d', root], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700));
const page = await launch({ width: 1440, height: 900 });
try { await page.goto(`http://127.0.0.1:${port}/${tmp}`, 20000); await page.waitFor(1500); await page.evaluate(`document.getElementById('t-${hour}').click()`); await page.waitFor(1500);
  const u = await page.evaluate(`(() => { V.peek(); const c = document.createElement('canvas'); c.width = 960; c.height = 500; const g = c.getContext('2d'); ${bare ? `g.drawImage(document.querySelector('.s-${hour}'), 0, 0);` : ''} for (const [id, row] of [['far', 100], ['near', 100], ['line', 240]]) g.drawImage(document.getElementById(id), 0, row); return c.toDataURL(); })()`);
  writeFileSync(`${root}scene/out/n-${hour}-${name}.png`, Buffer.from(u.split(',')[1], 'base64'));
} finally { await page.close(); server.kill(); rmSync(root + tmp); }
