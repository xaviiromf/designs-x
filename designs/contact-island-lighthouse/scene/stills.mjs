// the twelve still pictures, taken from the page itself at the first moment of the loop -> raw/still-N.png
import { launch } from '../../../scripts/lib/cdp.mjs'; import { spawn } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), s = spawn('python3', ['-m', 'http.server', '9871', '-d', join(here, '..')], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700));
const p = await launch({ width: 1920, height: 1080 });
try { await p.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false }); await p.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await p.goto('http://127.0.0.1:9871/'); await p.waitFor(2500);
  for (let m = 0; m < 12; m++) { await p.evaluate(`(()=>{const e=document.getElementById('month');e.value='${m}';e.onchange()})()`); await p.waitFor(1600); writeFileSync(join(here, `raw/still-${m + 1}.png`), Buffer.from((await p.evaluate("document.getElementById('view').toDataURL()")).split(',')[1], 'base64')); } } finally { await p.close(); s.kill(); }
