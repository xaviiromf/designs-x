#!/usr/bin/env node
// Capture how a page moves, and optionally probe it. Node >=26 built-ins + system chromium, no dependencies.
//   node scripts/motion.mjs <url | design-slug | folder> <out-dir> [--width 1440] [--height 900] [--steps 10]
//     contact sheets of frames during load, wheel-scroll and hover: <out-dir>/load.png, scroll.png, hover.png,
//     plus report.json (libraries, console errors). Always exits 0 in this mode.
//   add any of these probes, or --audit for all of them (results in report.json "probes", summary on stdout):
//     --reduced      prefers-reduced-motion: reduce. Fails on text left at opacity 0, clipped, hidden or scaled to
//                    zero after load (closed menus, dialogs and details are excused), on Lenis classes or a live
//                    Lenis instance, on console errors; warns on looping tweens. Writes reduced-load.png, reduced-scroll.png.
//     --interrupt    each toggle ([aria-expanded], button[aria-controls], [aria-haspopup=dialog], summary): open, reverse
//                    at ~30% of its measured opening (--interrupt-at <ms> to force; Escape for dialogs), fail on a jump,
//                    on finishing the open first, on not ending closed, on focus not returning, and when a third press
//                    does not open it again. Up to --max-toggles 6, one fresh load each.
//     --cls          layout-shift observer from first paint: load CLS (fail > --cls-max 0.1) and shifts while hovering
//                    and pressing up to --max-targets 24 interactive elements with a fine pointer (any hover shift fails;
//                    press shifts warn). Clicks are blocked during the probe, so nothing navigates.
//     --dead-scroll  wheel down in steps of --step 0.35 viewports; flag --dead-steps 2+ consecutive steps where scrollY moves
//                    but under --dead-diff 0.1 % of a 288px-wide copy of the frame changes. Reports scrollY ranges with the
//                    pin or sticky element holding them; fails when a run spans a viewport or more, warns when shorter.
//     --contrast     at ~--contrast-steps 10 scroll positions, hide all text, screenshot, and measure each visible text
//                    line against the pixels behind it (the worst background covering 15% of its line boxes); keep the
//                    worst position; fail under 4.5:1 (3:1 for large text). Text not at full opacity there is not judged.
//   --report-only  exit 0 even when a probe fails; --no-sheets skips the default load/scroll/hover capture.
//   Exit 1 when any requested probe fails. --settle <ms> (default 3000) is the wait after load before probing.
//   node scripts/motion.mjs --self-test   assert every probe fails on fixtures/motion-bad and passes on fixtures/motion-good
import { mkdirSync, writeFileSync, existsSync, statSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, join, dirname, basename } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { launch } from './lib/cdp.mjs';
import { serve } from './lib/serve.mjs';
import { probeReduced, probeInterrupt, probeLayoutShift, probeScrollWalk } from './lib/probes.mjs';

const args = process.argv.slice(2);
const flag = k => args.includes(`--${k}`);
const here = dirname(fileURLToPath(import.meta.url));

// Self-test: every probe must fail on fixtures/motion-bad and pass on fixtures/motion-good.
if (flag('self-test')) {
  const tmp = mkdtempSync(join(tmpdir(), 'motion-')), got = {};
  for (const fx of ['motion-bad', 'motion-good']) {
    execFileSync(process.execPath, [fileURLToPath(import.meta.url), join(here, 'fixtures', fx), join(tmp, fx), '--audit', '--no-sheets', '--report-only', '--max-targets', '6'], { stdio: 'inherit' });
    got[fx] = JSON.parse(readFileSync(join(tmp, fx, 'report.json'), 'utf8')).probes;
  }
  rmSync(tmp, { recursive: true, force: true });
  const expect = { reduced: [/opacity 0 .*on .*p\.stuck/, /Lenis classes/], interrupt: [/Locked menu.*still open/, /Snapping menu.*snapped/],
    cls: [/hover on .*grow/, /load CLS/], deadScroll: [/of the frame changes/], contrast: [/p\.low/] };
  const missed = Object.entries(expect).flatMap(([k, res]) => res.filter(re => !(got['motion-bad'][k]?.fails || []).some(f => re.test(f))).map(re => `${k} ${re}`));
  const wrong = Object.entries(got['motion-good']).filter(([, p]) => !p.ok).map(([k]) => k);
  if (missed.length || wrong.length) {
    console.error(`\nSELF-TEST FAILED${missed.length ? `: bad fixture not caught by ${missed.join(', ')}` : ''}${wrong.length ? `; good fixture failed ${wrong.join(', ')}` : ''}`);
    process.exit(1);
  }
  console.log('\nSELF-TEST OK'); process.exit(0);
}
const VALUED = ['width', 'height', 'steps', 'interrupt-at', 'max-toggles', 'cls-max', 'max-targets', 'step', 'dead-diff', 'dead-steps', 'contrast-steps', 'max-text', 'settle'];
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? Number(args[i + 1]) : d; };
const positional = args.filter((a, i) => !a.startsWith('--') && !VALUED.includes(args[i - 1]?.slice(2)));
const [target, outArg] = positional;
if (!target || !outArg) { console.error('usage: node scripts/motion.mjs <url|slug|folder> <out-dir> [--audit | --reduced --interrupt --cls --dead-scroll --contrast] [--report-only]  (or --self-test)'); process.exit(2); }
const W = opt('width', 1440), H = opt('height', 900), STEPS = opt('steps', 10), SETTLE = opt('settle', 3000);
const audit = flag('audit');
const want = Object.fromEntries(['reduced', 'interrupt', 'cls', 'dead-scroll', 'contrast'].map(k => [k, audit || flag(k)]));
const probing = Object.values(want).some(Boolean);
const out = resolve(outArg); mkdirSync(out, { recursive: true });

let server, url = target;
if (/^https?:\/\//.test(target)) {}
else if (/^[\w-]+$/.test(target) && existsSync(join(here, '..', 'designs', target, 'index.html'))) {
  server = await serve(join(here, '..', 'designs')); url = `${server.url}/${target}/index.html`;
}
else if (existsSync(target)) { // a folder with index.html, or an .html file
  const file = statSync(target).isDirectory() ? join(resolve(target), 'index.html') : resolve(target);
  server = await serve(dirname(file)); url = `${server.url}/${basename(file)}`;
} else { console.error(`no design ${target}`); process.exit(2); }

// Compose frames into one image by rendering a grid page in the given browser page.
const sheet = async (page, name, frames) => {
  const html = `<meta charset="utf-8"><body style="margin:0;background:#222;font:14px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px">${frames.map(f => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${f.img}"><figcaption>${f.label}</figcaption></figure>`).join('')}</body>`;
  const file = join(out, `${name}.html`); writeFileSync(file, html);
  const rows = Math.ceil(frames.length / 3);
  await page.send('Emulation.setDeviceMetricsOverride', { width: 1500, height: Math.ceil(rows * (1500 / 3) * (H / W) + rows * 26 + 12), deviceScaleFactor: 1, mobile: false });
  await page.goto(pathToFileURL(file).href);
  writeFileSync(join(out, `${name}.png`), Buffer.from((await page.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
  await page.send('Emulation.clearDeviceMetricsOverride');
};

const report = { url, errors: [], libraries: [] };

if (!flag('no-sheets')) {
  const page = await launch({ width: W, height: H });
  const shot = async () => (await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 60 })).data;
  try {
    await page.goto(url, 30000).catch(e => report.errors.push(String(e)));
    const load = [];
    for (const t of [0, 300, 800, 1600, 3000]) { await page.waitFor(t - (load.at(-1)?.t ?? 0)); load.push({ t, label: `load +${t}ms`, img: await shot() }); }

    report.libraries = await page.evaluate(`[
      window.gsap && 'gsap ' + gsap.version, window.ScrollTrigger && 'ScrollTrigger', window.Lenis && 'Lenis',
      window.lenis && 'lenis instance', window.barba && 'barba', window.THREE && 'three', window.Swiper && 'swiper',
      window.LocomotiveScroll && 'locomotive', window.Splitting && 'splitting', window.SplitType && 'split-type',
      window.Webflow && 'webflow', [...document.scripts].some(s => /framer/.test(s.src)) && 'framer',
    ].filter(Boolean)`).catch(() => []);
    const height = await page.evaluate('document.documentElement.scrollHeight').catch(() => H);

    const scroll = [];
    const step = Math.max(H * 0.6, (height - H) / STEPS);
    for (let i = 1; i <= STEPS; i++) {
      await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: W / 2, y: H / 2, deltaX: 0, deltaY: step });
      await page.waitFor(450);
      const y = await page.evaluate('Math.round(scrollY)').catch(() => '?');
      scroll.push({ label: `wheel ${i} (y=${y})`, img: await shot() });
    }

    await page.evaluate('scrollTo(0,0)').catch(() => {}); await page.waitFor(600);
    const targets = await page.evaluate(`[...document.querySelectorAll('a,button,[role=button],nav li,h1,h2,img,figure')]
      .map(e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, tag: e.tagName.toLowerCase(), text: (e.innerText || e.alt || '').trim().slice(0, 24) }; })
      .filter(t => t.y > 0 && t.y < ${H} && t.x > 0 && t.x < ${W}).slice(0, 9)`).catch(() => []);
    const hover = [];
    for (const t of targets) {
      for (let k = 0; k <= 4; k++) await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: t.x - 40 + k * 10, y: t.y });
      await page.waitFor(450);
      hover.push({ label: `hover ${t.tag} "${t.text}"`, img: await shot() });
    }

    report.errors.push(...page.errors.filter(e => !/favicon\.ico$/.test(e.url || '')).map(e => e.text));
    report.frames = { load: load.length, scroll: scroll.length, hover: hover.length, pageHeight: height };
    await sheet(page, 'load', load); await sheet(page, 'scroll', scroll); if (hover.length) await sheet(page, 'hover', hover);
  } finally {
    await page.close();
  }
}

if (probing) {
  const base = { url, width: W, height: H, settle: SETTLE };
  const probes = report.probes = {};
  const run = async (name, fn) => {
    const t = Date.now();
    try { probes[name] = await fn(); } catch (e) { probes[name] = { ok: false, fails: [`probe crashed: ${String(e.message).split('\n')[0]}`], warnings: [] }; }
    probes[name].ms = Date.now() - t;
  };
  try {
    if (want.reduced) await run('reduced', async () => {
      const r = await probeReduced({ ...base, steps: STEPS });
      const page = await launch({ width: W, height: H });
      try { await sheet(page, 'reduced-load', r.frames.load); await sheet(page, 'reduced-scroll', r.frames.scroll); } finally { await page.close(); }
      r.frames = { load: r.frames.load.length, scroll: r.frames.scroll.length };
      return r;
    });
    if (want.interrupt) await run('interrupt', () => probeInterrupt({ ...base, interruptAt: args.includes('--interrupt-at') ? opt('interrupt-at') : null,
      maxToggles: opt('max-toggles', 6), jump: 0.35 }));
    if (want.cls) await run('cls', () => probeLayoutShift({ ...base, maxTargets: opt('max-targets', 24), clsMax: opt('cls-max', 0.1) }));
    if (want['dead-scroll'] || want.contrast) {
      const t = Date.now();
      try {
        const w = await probeScrollWalk({ ...base, dead: want['dead-scroll'], contrast: want.contrast, stepFrac: opt('step', 0.35), maxSteps: 80,
          deadDiff: opt('dead-diff', 0.1), deadSteps: opt('dead-steps', 2), contrastSteps: opt('contrast-steps', 10), maxText: opt('max-text', 60) });
        if (w.deadScroll) probes.deadScroll = { ...w.deadScroll, ms: Date.now() - t };
        if (w.contrast) probes.contrast = { ...w.contrast, ms: Date.now() - t };
      } catch (e) {
        const crash = { ok: false, fails: [`probe crashed: ${String(e.message).split('\n')[0]}`], warnings: [] };
        if (want['dead-scroll']) probes.deadScroll = crash;
        if (want.contrast) probes.contrast = crash;
      }
    }
  } finally { server?.close(); }
  report.ok = Object.values(probes).every(p => p.ok);
} else server?.close();

writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
if (!probing) console.log(JSON.stringify(report));
else {
  console.log(`${report.ok ? 'PASS' : 'FAIL'}  ${target}  ${W}x${H}  (details: ${join(out, 'report.json')})`);
  for (const [name, p] of Object.entries(report.probes)) {
    console.log(`  ${p.ok ? 'ok  ' : 'FAIL'} ${name} (${Math.round(p.ms / 100) / 10}s)`);
    for (const f of p.fails) console.log(`      x ${f}`);
    for (const w of p.warnings) console.log(`      ? ${w}`);
  }
  if (!report.ok && !flag('report-only')) process.exitCode = 1;
}
