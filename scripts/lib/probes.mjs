// Motion probes for scripts/motion.mjs: reduced motion, interruption, layout shift, dead scroll, rendered contrast.
// Each probe opens its own Chromium (lib/cdp.mjs), installs PAGE (below) before the page's own scripts, and
// returns { ok, fails, warnings, ...details }. Pixel work (frame diffs, contrast) runs in page JS on decoded
// screenshots, so there is nothing to install.
import { launch } from './cdp.mjs';

// In-page helpers, injected with Page.addScriptToEvaluateOnNewDocument as window.__mp.
function PAGE() {
  if (window.__mp) return;
  const mp = window.__mp = { shifts: [], lenis: [], samples: [], sampling: false, blockClicks: false };

  // A short, readable selector path for reports.
  const sel = mp.sel = el => {
    if (el && el.nodeType !== 1) el = el.parentElement;
    if (!el) return '?';
    const parts = [];
    for (let e = el; e && e.nodeType === 1 && parts.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(`${s}#${CSS.escape(e.id)}`); break; }
      const cls = [...e.classList].filter(c => !/^(is-|lenis|js$)/.test(c)).slice(0, 2);
      if (cls.length) s += '.' + cls.map(c => CSS.escape(c)).join('.');
      else if (e.parentElement) {
        const sib = [...e.parentElement.children].filter(x => x.tagName === e.tagName);
        if (sib.length > 1) s += `:nth-of-type(${sib.indexOf(e) + 1})`;
      }
      parts.unshift(s);
      if (e === document.body) break;
    }
    return parts.join(' > ');
  };
  const snip = el => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48);

  // Layout shifts, recorded from the first paint. Bucketed by time in Node.
  try {
    new PerformanceObserver(list => {
      for (const e of list.getEntries()) mp.shifts.push({
        t: Math.round(e.startTime), value: e.value, input: e.hadRecentInput,
        nodes: (e.sources || []).map(s => s.node ? sel(s.node) : '(removed node)'),
      });
    }).observe({ type: 'layout-shift', buffered: true });
  } catch {}

  // Count Lenis instances and whether they were destroyed, whatever variable the design keeps them in.
  let L;
  try {
    Object.defineProperty(window, 'Lenis', { configurable: true, get: () => L, set: v => {
      L = typeof v !== 'function' ? v : new Proxy(v, { construct(t, a, nt) {
        const inst = Reflect.construct(t, a, nt), rec = { inst, destroyed: false };
        mp.lenis.push(rec);
        const d = inst.destroy;
        inst.destroy = function () { rec.destroyed = true; return d.apply(this, arguments); };
        return inst;
      } });
    } });
  } catch {}

  addEventListener('click', e => { if (mp.blockClicks) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : NaN; };
  const len = (v, ref) => v.endsWith('%') ? num(v) / 100 * ref : num(v);
  // Visible fraction of an element's own box under its clip-path (1 when unknown or none).
  const clipFrac = mp.clipFrac = el => {
    const cs = getComputedStyle(el), cp = cs.clipPath;
    if (cs.clip && cs.clip !== 'auto' && /rect\(\s*0(px)?[ ,]+0(px)?[ ,]+0(px)?[ ,]+0(px)?\s*\)/.test(cs.clip) && cs.position === 'absolute') return 0;
    if (!cp || cp === 'none' || cp.includes('calc') || cp.startsWith('url')) return 1;
    const w = el.offsetWidth || el.getBoundingClientRect().width, h = el.offsetHeight || el.getBoundingClientRect().height;
    if (!w || !h) return 1;
    let m, f = 1;
    if ((m = cp.match(/^inset\(([^)]*)\)/))) {
      const [t, r = t, b = t, l = r] = m[1].split(/\s+round\s+/)[0].trim().split(/\s+/);
      f = Math.max(0, w - len(l, w) - len(r, w)) * Math.max(0, h - len(t, h) - len(b, h)) / (w * h);
    } else if ((m = cp.match(/^polygon\((?:\s*(?:nonzero|evenodd)\s*,)?([^)]*)\)/))) {
      const xy = m[1].split(',').map(p => p.trim().split(/\s+/)).map(([x, y]) => [len(x, w), len(y, h)]);
      let a = 0;
      xy.forEach(([x1, y1], i) => { const [x2, y2] = xy[(i + 1) % xy.length]; a += x1 * y2 - x2 * y1; });
      f = Math.abs(a) / 2 / (w * h);
    } else if ((m = cp.match(/^circle\(\s*([^\s)]+)/))) {
      const r = len(m[1], Math.hypot(w, h) / Math.SQRT2); f = Math.PI * r * r / (w * h);
    } else if ((m = cp.match(/^ellipse\(\s*([^\s)]+)\s+([^\s)]+)/))) {
      f = Math.PI * len(m[1], w) * len(m[2], h) / (w * h);
    }
    return Number.isFinite(f) ? Math.min(1, f) : 1;
  };
  const effOpacity = mp.effOpacity = el => {
    let o = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= num(getComputedStyle(e).opacity);
    return o;
  };
  // Computed colours are rgb()/rgba() for most values, but color-mix() and some colour spaces compute to
  // color(srgb r g b / a) with 0–1 channels, and others (oklch, lab…) stay in their own space. Read rgb() directly,
  // scale color(srgb …), and let a 1×1 canvas convert anything else.
  let colorCtx;
  const parseColor = c => {
    const nums = s => (s.match(/-?[\d.]+(?:e-?\d+)?%?/g) || []).map(v => v.endsWith('%') ? parseFloat(v) / 100 : +v);
    if (/^rgba?\(/.test(c)) { const m = nums(c); return { r: m[0] || 0, g: m[1] || 0, b: m[2] || 0, a: m[3] === undefined ? 1 : m[3] }; }
    if (/^color\(srgb\s/.test(c)) { const m = nums(c.slice(11)); return { r: (m[0] || 0) * 255, g: (m[1] || 0) * 255, b: (m[2] || 0) * 255, a: m[3] === undefined ? 1 : m[3] }; }
    if (c === 'transparent' || !c) return { r: 0, g: 0, b: 0, a: 0 };
    colorCtx ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    colorCtx.clearRect(0, 0, 1, 1); colorCtx.fillStyle = 'rgba(0,0,0,0)'; colorCtx.fillStyle = c; colorCtx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = colorCtx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const textColor = el => {
    const cs = getComputedStyle(el), fill = cs.webkitTextFillColor;
    if (el instanceof SVGElement) { const c = parseColor(/^(rgb|color\(|oklch|oklab|lab|lch|hsl|hwb|#)/.test(cs.fill) ? cs.fill : 'rgba(0,0,0,0)'); c.a *= num(cs.fillOpacity); return c; }
    return parseColor(fill && fill !== cs.color ? fill : cs.color);
  };

  // Elements that are closed on purpose: menus and panels whose control says closed, closed dialogs and details,
  // [hidden], [inert], [aria-hidden=true], popovers not shown.
  const closedRegions = () => {
    const set = new Set();
    for (const c of document.querySelectorAll('[aria-controls]')) {
      const st = c.getAttribute('aria-expanded') ?? c.getAttribute('aria-selected') ?? c.getAttribute('aria-pressed');
      if (st === 'true') continue;
      for (const id of c.getAttribute('aria-controls').split(/\s+/)) {
        const t = id && document.getElementById(id);
        if (t && !(t.tagName === 'DIALOG' && t.open)) set.add(t);
      }
    }
    return set;
  };
  const excuse = (el, closed) => {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (closed.has(e)) return `closed region ${sel(e)}`;
      if (e.matches('dialog:not([open]), [hidden], [inert], [aria-hidden="true"], template, noscript')) return `closed or decorative ${sel(e)}`;
      if (e.matches('[popover]:not(:popover-open)')) return `closed popover ${sel(e)}`;
      if (e.parentElement?.matches('details:not([open])') && e.tagName !== 'SUMMARY') return `closed details ${sel(e.parentElement)}`;
      // A state label inside a toggle (e.g. "Close" hidden while the menu is closed) is fine if the toggle shows other text.
      if (e !== el && e.matches('[aria-expanded], [aria-pressed], [aria-selected], [role=tab]') && e.innerText.trim()) return `state label in ${sel(e)}`;
      if (e.matches('a[href^="#"]') && /skip/i.test(e.textContent)) return 'skip link';
    }
    return null;
  };
  // Selectors of same-origin style rules that match el and set prop (inside matching @media, @supports, @layer).
  const STATEY = /:not\(|\.(is|has)-|\[(aria|data)-|:(hover|focus|checked|target|has)|\[open\]|\.(open|active|show|stuck|done|sent)\b/;
  const rulesSetting = (el, prop) => {
    const out = [];
    const walk = list => { for (const r of list) {
      if (r.selectorText && r.style?.getPropertyValue(prop)) { try { if (el.matches(r.selectorText)) out.push(r.selectorText); } catch {} }
      if (r.cssRules && (!r.media || matchMedia(r.media.mediaText || r.conditionText || 'all').matches)) walk(r.cssRules);
    } };
    for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }
    return out;
  };
  // A rule that does not match el now but names one of its classes or its id and sets the same property, such as
  // ".pv.on { opacity: 1 }" for a hover preview: the hidden default is a state.
  const shownElsewhere = (el, prop) => {
    const names = [...el.classList].map(c => '.' + c).concat(el.id ? ['#' + el.id] : []);
    let found = null;
    const walk = list => { for (const r of list) {
      if (found) return;
      if (r.selectorText && r.style?.getPropertyValue(prop) && names.some(n => new RegExp(`${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(r.selectorText))) {
        let m = false; try { m = el.matches(r.selectorText); } catch {}
        if (!m) { found = r.selectorText; return; }
      }
      if (r.cssRules) walk(r.cssRules);
    } };
    for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }
    return found;
  };
  // A visually-hidden helper (.vh, .sr-only): 1px absolute box. Meant to be unseen; not a stuck state.
  const srOnly = el => { for (let e = el, k = 0; e && k < 3; e = e.parentElement, k++) {
    if (getComputedStyle(e).position === 'absolute' && e.offsetWidth <= 2 && e.offsetHeight <= 2) return true; } return false; };
  // Why a text element is not seen, or null. Severity 'fail' for opacity, clip, visibility, zero scale and
  // transparent ink; 'warn' for text translated outside an overflow mask (carousels can look like this too).
  const whyHidden = el => {
    const r = el.getBoundingClientRect();
    if (srOnly(el)) return null;
    let h = null;
    for (let e = el; e && e.nodeType === 1 && !h; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (num(cs.opacity) < 0.02) h = { why: 'opacity 0', on: e, prop: 'opacity' };
      else if (clipFrac(e) < 0.02) h = { why: 'clipped', on: e, prop: 'clipPath' };
      else if (cs.transform && cs.transform !== 'none') {
        const m = new DOMMatrix(cs.transform);
        if (Math.hypot(m.a, m.b) < 0.02 || Math.hypot(m.c, m.d) < 0.02) h = { why: 'scaled to zero', on: e, prop: 'transform' };
      }
    }
    if (!h && getComputedStyle(el).visibility !== 'visible') {
      let on = el;
      while (on.parentElement && getComputedStyle(on.parentElement).visibility !== 'visible') on = on.parentElement;
      h = { why: 'visibility hidden', on, prop: 'visibility' };
    }
    if (h) {
      // Inline styles left by a script (GSAP sets, from() tweens) and rules under html.js are the stuck case.
      // A rule keyed to a state (.is-*, :not(...), [aria-*], ...) or a region hidden whole with visibility: hidden
      // is more likely a state waiting for its event (a success panel, a title shown when a bar sticks): warn.
      const st = h.on.style, inline = st[h.prop] || st.visibility || st.opacity || st.clipPath || st.transform;
      const rules = inline ? [] : rulesSetting(h.on, h.prop === 'clipPath' ? 'clip-path' : h.prop);
      h.rule = rules[0];
      if (inline) h.sev = 'fail', h.why += ' (inline style)';
      else if (rules.some(r => /(^|[\s>~+])(html)?\.js\b/.test(r))) h.sev = 'fail', h.why += ` (html.js rule "${rules.find(r => /\.js\b/.test(r))}")`;
      else if (rules.some(r => STATEY.test(r))) h.sev = 'warn', h.why += ` (state rule "${rules.find(r => STATEY.test(r))}")`;
      else if ((h.shownBy = shownElsewhere(h.on, h.prop === 'clipPath' ? 'clip-path' : h.prop))) h.sev = 'warn', h.why += ` (hidden by default, shown by "${h.shownBy}")`;
      else if (getComputedStyle(h.on).visibility === 'hidden') h.sev = 'warn', h.why += ' (stylesheet, region also visibility: hidden)';
      else h.sev = 'fail', h.why += rules.length ? ` (plain CSS rule "${rules[0]}")` : '';
      return h;
    }
    const cs = getComputedStyle(el), c = textColor(el);
    if (c.a < 0.02 && !/text/.test(cs.backgroundClip + cs.webkitBackgroundClip) && !(num(cs.webkitTextStrokeWidth) > 0))
      return { sev: 'fail', why: 'transparent text colour', on: el };
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const ps = getComputedStyle(e);
      if (!/hidden|clip/.test(ps.overflowX + ps.overflowY)) continue;
      const pr = e.getBoundingClientRect();
      const ix = Math.min(r.right, pr.right) - Math.max(r.left, pr.left), iy = Math.min(r.bottom, pr.bottom) - Math.max(r.top, pr.top);
      if (ix < 1 || iy < 1) return { sev: 'warn', why: 'outside its overflow mask', on: e };
      break;
    }
    return null;
  };

  const textElements = () => {
    const out = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const p = n.parentElement;
      if (!p || !/\S/.test(n.data) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TITLE|DESC|OPTION)$/.test(p.tagName)) continue;
      out.add(p);
    }
    return [...out];
  };

  // Reduced motion: every text element that is laid out but not seen, grouped by the element that hides it.
  mp.hiddenText = () => {
    const closed = closedRegions(), groups = new Map(), excused = new Map();
    for (const el of textElements()) {
      if (!el.checkVisibility()) continue; // display: none is a closed state, not a stuck animation
      const h = whyHidden(el);
      if (!h) continue;
      const ex = excuse(el, closed);
      if (ex) { excused.set(ex, (excused.get(ex) || 0) + 1); continue; }
      const key = `${h.sev}|${h.why}|${sel(h.on)}`;
      const g = groups.get(key) || { sev: h.sev, why: h.why, on: sel(h.on), count: 0, sample: snip(el) };
      g.count++; groups.set(key, g);
    }
    return { hidden: [...groups.values()], excused: [...excused].map(([why, count]) => ({ why, count })) };
  };

  mp.motionState = () => {
    const live = mp.lenis.filter(r => !r.destroyed);
    const tweens = window.gsap ? gsap.globalTimeline.getChildren(true, true, false).filter(t => t.isActive()) : [];
    const css = document.getAnimations().filter(a => a.playState === 'running');
    return {
      lenisClass: [...document.documentElement.classList].filter(c => c === 'lenis' || c.startsWith('lenis-')),
      lenisInstances: mp.lenis.length, lenisLive: live.length, lenisRunning: live.filter(r => !r.inst.isStopped).length,
      activeTweens: tweens.length, loopingTweens: tweens.filter(t => t.repeat?.() === -1).length,
      runningCssAnimations: css.length, loopingCssAnimations: css.filter(a => a.effect?.getTiming().iterations === Infinity).length,
    };
  };

  // ---- interrupt probe ----
  mp.findToggles = () => {
    const seen = new Set(), out = [];
    for (const el of document.querySelectorAll('[aria-expanded], button[aria-controls], [aria-haspopup="dialog"], summary, [commandfor]')) {
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || el.getAttribute('aria-expanded') === 'true') continue;
      let target = null, kind = 'panel';
      if (el.tagName === 'SUMMARY') { target = el.parentElement; kind = 'details'; }
      else {
        const id = (el.getAttribute('aria-controls') || el.getAttribute('commandfor') || '').split(/\s+/)[0];
        target = id ? document.getElementById(id) : null;
        if (target?.tagName === 'DIALOG' || el.getAttribute('aria-haspopup') === 'dialog') kind = 'dialog';
        if (el.matches('[role=tab]')) continue;
      }
      if (!target || seen.has(target)) continue;
      seen.add(target); out.push({ el, target, kind });
    }
    mp.toggles = out;
    return out.map((o, i) => ({ i, kind: o.kind, label: (o.el.getAttribute('aria-label') || snip(o.el)).slice(0, 40), toggle: sel(o.el), target: sel(o.target) }));
  };
  const isOpen = o => o.kind === 'dialog' ? !!o.target.open : o.kind === 'details' ? o.target.open : o.el.getAttribute('aria-expanded') === 'true';
  // State vector: box and opacity/clip of the target, its first child and its first text element.
  const parts = t => {
    // The two largest descendants catch an inner sheet or panel that animates while the outer box stays put.
    const area = e => { const r = e.getBoundingClientRect(); return r.width * r.height; };
    const big = [...t.querySelectorAll('*')].slice(0, 300).sort((a, b) => area(b) - area(a)).slice(0, 2);
    const kids = [t, t.firstElementChild, ...big, textElements().find(e => t.contains(e) && e !== t)].filter(Boolean);
    return [...new Set(kids)];
  };
  const state = o => {
    const v = [];
    for (const e of o.parts) {
      const r = e.getBoundingClientRect();
      v.push(Math.round(r.x * 2) / 2, Math.round(r.y * 2) / 2, Math.round(r.width * 2) / 2, Math.round(r.height * 2) / 2,
        Math.round(effOpacity(e) * 100) / 100, Math.round(clipFrac(e) * 100) / 100);
    }
    return { v, open: isOpen(o) };
  };
  mp.prepToggle = i => {
    const o = mp.toggles[i];
    o.el.scrollIntoView({ block: 'center', behavior: 'instant' });
    o.parts = parts(o.target);
    return true;
  };
  mp.setParts = i => { const o = mp.toggles[i]; o.parts = parts(o.target); return o.parts.length; };
  mp.togglePoint = i => {
    const o = mp.toggles[i], r = o.el.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
    const hit = document.elementFromPoint(x, y);
    return { x, y, onToggle: !!hit && (o.el === hit || o.el.contains(hit)), inTarget: !!hit && o.target.contains(hit) && !o.el.contains(hit) };
  };
  mp.startSampling = i => {
    const o = mp.toggles[i], t0 = performance.now();
    mp.samples = []; mp.sampling = true; mp.t0 = t0;
    const tick = () => { if (!mp.sampling) return; mp.samples.push({ t: Math.round(performance.now() - t0), ...state(o) }); requestAnimationFrame(tick); };
    tick();
  };
  mp.now = () => Math.round(performance.now() - mp.t0);
  mp.stable = ms => {
    const s = mp.samples, last = s.at(-1);
    if (!last || last.t < ms) return false;
    const k = JSON.stringify(last);
    for (let i = s.length - 1; i >= 0 && s[i].t >= last.t - ms; i--) if (JSON.stringify({ ...s[i], t: last.t }) !== k) return false;
    return true;
  };
  mp.stopSampling = () => { mp.sampling = false; return mp.samples; };
  mp.focusIs = i => document.activeElement === mp.toggles[i].el;

  // ---- dead scroll and contrast ----
  const decode = async (b64, type) => {
    const img = new Image(); img.src = `data:image/${type};base64,${b64}`; await img.decode(); return img;
  };
  mp.thumbDiff = async b64 => {
    const img = await decode(b64, 'jpeg'), W = 288, H = Math.max(1, Math.round(288 * img.height / img.width));
    const c = new OffscreenCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H);
    for (let i = 0; i < g.length; i++) g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    const prev = mp.prevThumb; mp.prevThumb = g;
    if (!prev || prev.length !== g.length) return null;
    // Share of the frame (in %) whose grey level moved by more than 16 of 255: a caption swap counts, JPEG noise does not.
    let n = 0; for (let i = 0; i < g.length; i++) if (Math.abs(g[i] - prev[i]) > 16) n++;
    return 100 * n / g.length;
  };
  mp.scrollContext = () => {
    const pins = window.ScrollTrigger ? ScrollTrigger.getAll().filter(s => s.pin && s.isActive).map(s => sel(s.pin)) : [];
    let sticky = null;
    for (let e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); e && e !== document.body; e = e.parentElement)
      if (getComputedStyle(e).position === 'sticky') { sticky = sel(e); break; }
    return { y: Math.round(scrollY), pins, sticky };
  };

  // Text on screen with its ink colour, effective opacity and line boxes, before the text is hidden.
  mp.contrastTargets = max => {
    const out = [], vw = innerWidth, vh = innerHeight, closed = closedRegions();
    for (const el of textElements()) {
      if (out.length >= max) break;
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || excuse(el, closed)?.startsWith('closed') || srOnly(el)) continue;
      const rects = [];
      for (const n of el.childNodes) {
        if (n.nodeType !== 3 || !/\S/.test(n.data)) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const r of rg.getClientRects()) {
          const x0 = Math.max(0, r.left), y0 = Math.max(0, r.top), x1 = Math.min(vw, r.right), y1 = Math.min(vh, r.bottom);
          if (x1 - x0 > 2 && y1 - y0 > 2) rects.push([x0, y0, x1, y1].map(Math.round));
        }
      }
      if (!rects.length) continue;
      const [x0, y0, x1, y1] = rects[0], hit = document.elementFromPoint((x0 + x1) / 2, (y0 + y1) / 2);
      if (!hit || !(hit === el || el.contains(hit) || hit.contains(el))) continue; // covered by something else
      const cs = getComputedStyle(el), size = num(cs.fontSize), weight = num(cs.fontWeight) || 400;
      if (/text/.test(cs.backgroundClip + cs.webkitBackgroundClip)) continue; // gradient or image text: no single ink colour
      const ink = textColor(el);
      // An SVG label painted stroke-first has a halo in the ground colour: keep the halo in the background capture.
      if (el instanceof SVGElement && cs.paintOrder.startsWith('stroke')) el.setAttribute('data-mp-halo', '');
      out.push({ key: `${sel(el)} "${snip(el).slice(0, 32)}"`, ink, alpha: ink.a * effOpacity(el), large: size >= 24 || (size >= 18.66 && weight >= 700),
        decorative: !!el.closest('[aria-hidden="true"]'), rects: rects.slice(0, 4) });
    }
    return out;
  };
  mp.hideText = on => {
    let st = document.getElementById('__mp-hide');
    if (on && !st) {
      st = document.createElement('style'); st.id = '__mp-hide';
      st.textContent = `body *, body *::before, body *::after { color: transparent !important; -webkit-text-fill-color: transparent !important;
        -webkit-text-stroke-color: transparent !important; text-decoration-color: transparent !important;
        caret-color: transparent !important; transition: none !important; }
        body svg text, body svg tspan, body svg textPath { fill: transparent !important; }
        body svg text:not([data-mp-halo]), body svg text:not([data-mp-halo]) tspan { stroke: transparent !important; }`;
      document.head.append(st);
    } else if (!on && st) { st.remove(); document.querySelectorAll('[data-mp-halo]').forEach(e => e.removeAttribute('data-mp-halo')); }
    return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  };
  mp.freeze = on => {
    if (on) {
      mp.frozen = document.getAnimations().filter(a => a.playState === 'running');
      mp.frozen.forEach(a => a.pause());
      if (window.gsap) gsap.globalTimeline.pause();
    } else {
      (mp.frozen || []).forEach(a => a.play()); mp.frozen = [];
      if (window.gsap) gsap.globalTimeline.resume();
    }
  };
  const lum = (r, g, b) => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  // For each target: contrast of its ink (composited) against every sampled background pixel in its line boxes.
  mp.contrast = async (b64, targets) => {
    const img = await decode(b64, 'png'), c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    const k = img.width / innerWidth;
    return targets.map(t => {
      const ratios = [];
      for (const [x0, y0, x1, y1] of t.rects) {
        const w = Math.max(1, Math.round((x1 - x0) * k)), h = Math.max(1, Math.round((y1 - y0) * k));
        const d = x.getImageData(Math.round(x0 * k), Math.round(y0 * k), w, h).data;
        const stride = Math.max(1, Math.floor(Math.sqrt(w * h / 400)));
        for (let yy = 0; yy < h; yy += stride) for (let xx = 0; xx < w; xx += stride) {
          const i = (yy * w + xx) * 4, br = d[i], bg = d[i + 1], bb = d[i + 2], a = t.alpha;
          const L1 = lum(t.ink.r * a + br * (1 - a), t.ink.g * a + bg * (1 - a), t.ink.b * a + bb * (1 - a)), L2 = lum(br, bg, bb);
          ratios.push((Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05));
        }
      }
      // The worst background that covers at least 15% of the line boxes; thin rules or contour lines crossing a
      // label are below that share and only show in min.
      ratios.sort((p, q) => p - q);
      const at = f => ratios[Math.floor(ratios.length * f)] ?? null;
      return { worst: at(0.15), min: at(0.01), median: at(0.5) };
    });
  };
}

// ---------------------------------------------------------------- Node side

const sleep = ms => new Promise(r => setTimeout(r, ms));
const r2 = n => Math.round(n * 100) / 100, r3 = n => Math.round(n * 1000) / 1000, r4 = n => Math.round(n * 10000) / 10000;

export async function openProbePage({ width, height, reduced = false, fine = false }) {
  const page = await launch({ width, height, fine });
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `(${PAGE})()` });
  if (reduced) await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  page.mouse = async (type, x, y) => page.send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1 });
  page.clickAt = async (x, y) => { await page.mouse('mouseMoved', x, y); await page.mouse('mousePressed', x, y); await page.mouse('mouseReleased', x, y); };
  page.key = async key => {
    const codes = { Escape: 27 };
    for (const type of ['keyDown', 'keyUp']) await page.send('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: codes[key], nativeVirtualKeyCode: codes[key] });
  };
  page.wheel = async (x, y, deltaY) => page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY });
  page.jpeg = async (quality = 60) => (await page.send('Page.captureScreenshot', { format: 'jpeg', quality })).data;
  return page;
}

const pageErrors = page => page.errors.filter(e => !/favicon\.ico$/.test(e.url || '')).map(e => String(e.text).split('\n')[0].slice(0, 200));

// 1. Reduced motion: final states, no hidden text, no Lenis, no looping motion. Also returns frames for sheets.
export async function probeReduced({ url, width, height, settle, steps }) {
  const page = await openProbePage({ width, height, reduced: true });
  const res = { ok: true, fails: [], warnings: [], frames: { load: [], scroll: [] } };
  try {
    await page.goto(url, 30000).catch(e => res.fails.push(`load: ${e.message}`));
    let last = 0;
    for (const t of [0, 800, settle]) { await sleep(t - last); last = t; res.frames.load.push({ label: `reduced load +${t}ms`, img: await page.jpeg() }); }
    const hidden = await page.evaluate('__mp.hiddenText()');
    const motion = await page.evaluate('__mp.motionState()');
    Object.assign(res, { hidden: hidden.hidden, excused: hidden.excused, motion });
    for (const h of hidden.hidden) (h.sev === 'fail' ? res.fails : res.warnings).push(`${h.why} on ${h.on}: ${h.count} text element(s), e.g. "${h.sample}"`);
    if (motion.lenisClass.length) res.fails.push(`Lenis classes on <html>: ${motion.lenisClass.join(' ')}`);
    if (motion.lenisRunning) res.fails.push(`${motion.lenisRunning} Lenis instance(s) running`);
    if (motion.loopingTweens) res.warnings.push(`${motion.loopingTweens} looping GSAP tween(s) still running`);
    else if (motion.activeTweens) res.warnings.push(`${motion.activeTweens} GSAP tween(s) still active ${settle}ms after load`);
    if (motion.loopingCssAnimations) res.warnings.push(`${motion.loopingCssAnimations} infinite CSS animation(s) running`);
    const docH = await page.evaluate('document.documentElement.scrollHeight');
    const step = Math.max(height * 0.6, (docH - height) / steps);
    for (let i = 1; i <= steps; i++) {
      await page.wheel(width / 2, height / 2, step); await sleep(250);
      res.frames.scroll.push({ label: `reduced wheel ${i} (y=${await page.evaluate('Math.round(scrollY)')})`, img: await page.jpeg() });
    }
    const after = await page.evaluate('__mp.motionState()');
    if (!motion.lenisRunning && after.lenisRunning) res.fails.push('Lenis started while scrolling');
    res.errors = pageErrors(page);
    for (const e of res.errors) res.fails.push(`console error: ${e}`);
  } finally { await page.close(); }
  res.ok = !res.fails.length;
  return res;
}

// 2. Interruption: open a toggle, reverse it part-way, check it heads back from where it was and ends closed,
// then check a third press still opens it.
export async function probeInterrupt({ url, width, height, settle, interruptAt, maxToggles, jump }) {
  const page = await openProbePage({ width, height });
  const res = { ok: true, fails: [], warnings: [], toggles: [] };
  // Wait until the sampled state stops changing (and, when given, the toggle reports open or closed).
  const waitStable = async (open, ms = 250, timeout = 3000) => { const t = Date.now(); while (Date.now() - t < timeout) { await sleep(60);
    if (await page.evaluate(`__mp.stable(${ms}) && ${open === undefined ? 'true' : `__mp.samples.at(-1).open === ${open}`}`)) return true; } return false; };
  try {
    await page.goto(url, 30000); await sleep(settle);
    const list = (await page.evaluate('__mp.findToggles()')).slice(0, maxToggles);
    res.found = list.length;
    for (const tg of list) {
      const r = { ...tg, fails: [], notes: [] };
      res.toggles.push(r);
      try {
        await page.goto('about:blank'); page.reset(); await page.goto(url, 30000); await sleep(settle);
        const again = await page.evaluate('__mp.findToggles()');
        if (again[tg.i]?.toggle !== tg.toggle) { r.notes.push('toggle list changed after reload; skipped'); continue; }
        await page.evaluate(`__mp.prepToggle(${tg.i})`); await sleep(700);
        const pt = await page.evaluate(`__mp.togglePoint(${tg.i})`);
        if (!pt.onToggle) { r.notes.push('toggle is covered at its centre; skipped'); continue; }
        const second = async () => {
          if (tg.kind === 'dialog') { await page.key('Escape'); return 'Escape'; }
          const p = await page.evaluate(`__mp.togglePoint(${tg.i})`);
          if (p.onToggle) { await page.clickAt(p.x, p.y); return 'click'; }
          await page.key('Escape'); return 'Escape (toggle covered)';
        };

        // Warm-up: open once so the sampled parts are chosen while the target is laid out, then close.
        await page.evaluate(`__mp.startSampling(${tg.i})`); await sleep(50);
        await page.clickAt(pt.x, pt.y);
        if (await waitStable(true)) await page.evaluate(`__mp.setParts(${tg.i})`);
        await page.evaluate(`__mp.startSampling(${tg.i})`); await sleep(50);
        await second(); await waitStable(false); await page.evaluate('__mp.stopSampling()'); await sleep(400);

        // Calibration: a full open, then a full close.
        await page.evaluate(`__mp.startSampling(${tg.i})`); await sleep(50);
        await page.clickAt(pt.x, pt.y);
        const tClick = await page.evaluate('__mp.now()');
        const settledOpen = await waitStable(true);
        const cal = await page.evaluate('__mp.stopSampling()');
        const closed = cal.find(s => s.t <= tClick) ?? cal[0], open = cal.at(-1);
        if (!open.open) { r.fails.push('first press did not open it'); continue; }
        const same = (a, b) => JSON.stringify(a.v) === JSON.stringify(b.v);
        const lastDiff = cal.findLastIndex(s => !same(s, open));
        r.openMs = lastDiff < 0 ? 0 : Math.max(0, cal[lastDiff + 1].t - tClick);
        if (!settledOpen) r.notes.push('never settled after opening (ambient motion inside?)');
        // Channels that move gradually (not a step) between closed and open.
        const tol = j => (j % 6) >= 4 ? 0.05 : 3;
        const chans = closed.v.map((_, j) => j).filter(j => Math.abs(open.v[j] - closed.v[j]) > tol(j) &&
          new Set(cal.filter(s => s.t > tClick).map(s => s.v[j]).filter(v => (v - closed.v[j]) * (v - open.v[j]) < 0)).size >= 2);
        await page.evaluate(`__mp.startSampling(${tg.i})`); await sleep(50);
        await second(); await waitStable(false);
        const calClose = await page.evaluate('__mp.stopSampling()');
        if (calClose.at(-1)?.open) { r.fails.push('does not close'); continue; }
        if (!chans.length) { r.instant = true; r.notes.push(`no gradual change measured (opens in ${r.openMs}ms or animates something outside the sampled boxes)`); }
        const P = s => chans.reduce((a, j) => a + Math.min(1.5, Math.max(-0.5, (s.v[j] - closed.v[j]) / (open.v[j] - closed.v[j]))), 0) / chans.length;
        await sleep(400);

        // Interrupted run.
        const at = interruptAt ?? Math.max(40, Math.round(0.3 * r.openMs));
        r.interruptAt = at;
        await page.evaluate(`__mp.startSampling(${tg.i})`); await sleep(50);
        await page.clickAt(pt.x, pt.y);
        const t1 = await page.evaluate('__mp.now()');
        await sleep(at);
        r.secondAction = await second();
        const t2 = await page.evaluate('__mp.now()');
        await sleep(60);
        const mid = await page.evaluate(`__mp.togglePoint(${tg.i})`);
        if (mid.inTarget) (tg.kind === 'dialog' ? r.notes : r.fails).push('while closing, the panel still catches clicks at the toggle');
        await waitStable(false);
        const run = await page.evaluate('__mp.stopSampling()');
        const end = run.at(-1);
        if (end.open) r.fails.push(`still open after the second ${r.secondAction} (input dropped or queued)`);
        if (tg.kind === 'dialog' && !await page.evaluate(`__mp.focusIs(${tg.i})`)) r.fails.push('focus did not return to the opener');
        if (!r.instant) {
          const before = run.filter(s => s.t <= t2), after = run.filter(s => s.t > t2);
          const pA = P(before.at(-1) ?? run[0]), pEnd = P(end), ps = after.map(P);
          r.progressAtInterrupt = r2(pA); r.progressAtEnd = r2(pEnd);
          if (pA >= 0.95) r.notes.push(`interrupt came after the animation finished (open ${r.openMs}ms, interrupt at ${at}ms)`);
          else if (pA <= 0.02) r.notes.push('interrupt came before any visible change');
          else if (pA < 0.15 && interruptAt == null) r.notes.push(`slow start: ${Math.round(pA * 100)}% of the way at 30% of the opening time (ease-in or a delay?)`);
          const pMax = Math.max(pA, ...ps);
          if (pA < 0.95 && pMax > Math.max(pA + 0.15, 0.9)) r.fails.push(`kept opening to ${r2(pMax)} after the second ${r.secondAction}, then closed`);
          let maxStep = 0, prev = pA;
          for (const p of ps) { maxStep = Math.max(maxStep, Math.abs(p - prev)); prev = p; }
          r.maxFrameStep = r2(maxStep);
          if (pA > 0.02 && pA < 0.95 && ps.length && Math.abs(pA - pEnd) > 0.15 && Math.abs(ps[0] - pEnd) < 0.05) r.fails.push(`snapped from ${r2(pA)} to closed in one frame`);
          else if (maxStep > jump) r.fails.push(`jumped ${r2(maxStep)} of the open/close distance in one frame`);
          if (!end.open && Math.abs(pEnd) > 0.1) r.fails.push(`ended at ${r2(pEnd)} of the open state, not closed`);
        }
        // Third press: input not locked.
        await sleep(100);
        const p3 = await page.evaluate(`__mp.togglePoint(${tg.i})`);
        if (end.open) {} // already reported; a third press would only close it
        else if (!p3.onToggle) r.fails.push('toggle covered after closing');
        else {
          await page.evaluate(`__mp.startSampling(${tg.i})`);
          await page.clickAt(p3.x, p3.y); await sleep(400);
          const third = await page.evaluate('__mp.stopSampling()');
          if (!third.at(-1).open) r.fails.push('third press within 400ms of closing did not open it (input locked?)');
        }
      } catch (e) { r.fails.push(`probe error: ${String(e.message).split('\n')[0]}`); }
    }
    res.errors = pageErrors(page);
  } finally { await page.close(); }
  for (const t of res.toggles) for (const f of t.fails) res.fails.push(`${t.kind} "${t.label}" (${t.toggle}): ${f}`);
  for (const e of res.errors || []) res.fails.push(`console error: ${e}`);
  if (!res.found) res.warnings.push('no toggles found ([aria-expanded], button[aria-controls], [aria-haspopup=dialog], summary)');
  res.ok = !res.fails.length;
  return res;
}

// CLS as Chrome defines it: the largest session window (gaps < 1s, windows <= 5s) of shifts without recent input.
const sessionCls = entries => {
  let best = 0, cur = 0, start = -1, last = -1;
  for (const e of entries.filter(e => !e.input).sort((a, b) => a.t - b.t)) {
    if (start < 0 || e.t - last > 1000 || e.t - start > 5000) { cur = 0; start = e.t; }
    cur += e.value; last = e.t; best = Math.max(best, cur);
  }
  return best;
};
const offenders = entries => {
  const m = new Map();
  for (const e of entries) for (const n of new Set(e.nodes)) m.set(n, (m.get(n) || 0) + e.value);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([node, value]) => ({ node, value: r3(value) }));
};

// 3. Layout shift during load, and while hovering and pressing interactive elements with a fine pointer.
export async function probeLayoutShift({ url, width, height, settle, maxTargets, clsMax }) {
  const page = await openProbePage({ width, height, fine: true });
  const res = { ok: true, fails: [], warnings: [], hover: [], press: [] };
  try {
    await page.goto(url, 30000); await sleep(settle);
    const tLoad = await page.evaluate('Math.round(performance.now())');
    const all = await page.evaluate(`(() => { const els = [...document.querySelectorAll('a[href], button, summary, [role=button], [role=tab], input:not([type=hidden]), select, label[for]')]
      .filter(e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 1);
      __mp.ia = els; return els.map(e => __mp.sel(e)); })()`);
    const pick = all.length <= maxTargets ? all.map((s, i) => i) : Array.from({ length: maxTargets }, (_, k) => Math.floor(k * all.length / maxTargets));
    const windows = [];
    await page.evaluate('__mp.blockClicks = true');
    for (const i of pick) {
      const pt = await page.evaluate(`(() => { const e = __mp.ia[${i}]; e.scrollIntoView({ block: 'center', behavior: 'instant' });
        return new Promise(r => setTimeout(() => { const b = e.getBoundingClientRect(); r({ x: b.x + b.width / 2, y: b.y + b.height / 2, vis: b.bottom > 0 && b.top < innerHeight }); }, 350)); })()`);
      if (!pt.vis) continue;
      const t0 = await page.evaluate('performance.now()');
      for (let k = 3; k >= 0; k--) await page.mouse('mouseMoved', pt.x - k * 12, pt.y);
      await sleep(350);
      const t1 = await page.evaluate('performance.now()');
      await page.mouse('mousePressed', pt.x, pt.y); await sleep(200);
      await page.mouse('mouseReleased', pt.x, pt.y); await sleep(150);
      const t2 = await page.evaluate('performance.now()');
      await page.mouse('mouseMoved', 1, height - 1); await sleep(300); // leave: hover-out shifts belong to this element too
      const t3 = await page.evaluate('performance.now()');
      windows.push({ el: all[i], t0, t1, t2, t3 });
      await page.key('Escape');
    }
    await page.evaluate('__mp.blockClicks = false');
    await sleep(300);
    const shifts = await page.evaluate('__mp.shifts');
    const load = shifts.filter(s => s.t < tLoad);
    res.load = { cls: r3(sessionCls(load)), total: r3(load.reduce((a, s) => a + s.value, 0)), count: load.length, offenders: offenders(load) };
    for (const w of windows) {
      const hv = shifts.filter(s => (s.t >= w.t0 && s.t < w.t1) || (s.t >= w.t2 && s.t < w.t3)), pr = shifts.filter(s => s.t >= w.t1 && s.t < w.t2);
      if (hv.length) res.hover.push({ el: w.el, value: r4(hv.reduce((a, s) => a + s.value, 0)), offenders: offenders(hv) });
      if (pr.length) res.press.push({ el: w.el, value: r4(pr.reduce((a, s) => a + s.value, 0)), afterInput: pr.every(s => s.input), offenders: offenders(pr) });
    }
    const other = shifts.filter(s => s.t >= tLoad && !windows.some(w => s.t >= w.t0 && s.t < w.t3));
    res.scrollShift = { total: r3(other.reduce((a, s) => a + s.value, 0)), count: other.length, offenders: offenders(other) };
    res.interaction = { tested: windows.length, cls: r3(sessionCls(shifts.filter(s => s.t >= tLoad))) };
    if (res.load.cls > clsMax) res.fails.push(`load CLS ${res.load.cls} > ${clsMax} (${res.load.offenders.map(o => o.node).join(', ')})`);
    else if (res.load.cls > 0) res.warnings.push(`load CLS ${res.load.cls} (${res.load.offenders.slice(0, 2).map(o => o.node).join(', ')})`);
    for (const h of res.hover) if (h.value >= 0.0005) res.fails.push(`hover on ${h.el} moves ${h.offenders.map(o => o.node).join(', ')} (shift ${h.value})`);
    for (const p of res.press) res.warnings.push(`press on ${p.el} shifts ${p.offenders.map(o => o.node).join(', ')} (${p.value}${p.afterInput ? ', after input' : ''})`);
    res.errors = pageErrors(page);
  } finally { await page.close(); }
  res.ok = !res.fails.length;
  return res;
}

// 4 and 5. One wheel walk down the page: a downscaled frame per step for dead-scroll runs, and every few steps
// a rendered-contrast pass (text hidden, background pixels sampled under each line box).
export async function probeScrollWalk({ url, width, height, settle, dead, contrast, stepFrac, maxSteps, deadDiff, deadSteps = 2, contrastSteps, maxText }) {
  const page = await openProbePage({ width, height });
  const res = { deadScroll: dead ? { ok: true, fails: [], warnings: [], steps: [], runs: [] } : undefined,
    contrast: contrast ? { ok: true, fails: [], warnings: [], positions: [], items: [] } : undefined };
  try {
    await page.goto(url, 30000); await sleep(settle);
    const docH = await page.evaluate('document.documentElement.scrollHeight');
    const step = Math.round(height * stepFrac);
    const n = Math.min(maxSteps, Math.ceil((docH - height) / step) + 2);
    const every = Math.max(1, Math.round(n / contrastSteps));
    const seen = new Map();
    for (let i = 0; i <= n; i++) {
      if (i > 0) { await page.wheel(width / 2, height / 2, step); await sleep(550); }
      const ctx = await page.evaluate('__mp.scrollContext()');
      if (dead) {
        const diff = await page.evaluate(`__mp.thumbDiff(${JSON.stringify(await page.jpeg(50))})`);
        res.deadScroll.steps.push({ ...ctx, diff: diff === null ? null : r2(diff) });
      }
      if (contrast && i % every === 0) {
        await page.evaluate('__mp.freeze(true)');
        const targets = await page.evaluate(`__mp.contrastTargets(${maxText})`);
        await page.evaluate('__mp.hideText(true)');
        const png = (await page.send('Page.captureScreenshot', { format: 'png' })).data;
        await page.evaluate('__mp.hideText(false)'); await page.evaluate('__mp.freeze(false)');
        const judged = targets.filter(t => t.alpha >= 0.9 * t.ink.a && t.ink.a > 0.3);
        const out = judged.length ? await page.evaluate(`__mp.contrast(${JSON.stringify(png)}, ${JSON.stringify(judged)})`) : [];
        res.contrast.positions.push({ y: ctx.y, texts: targets.length, judged: judged.length });
        for (const t of targets) { const s = seen.get(t.key) || { key: t.key, large: t.large, decorative: t.decorative, judged: false }; seen.set(t.key, s); }
        judged.forEach((t, k) => {
          const s = seen.get(t.key), c = out[k];
          s.judged = true;
          if (c.worst !== null && (s.worst === undefined || c.worst < s.worst)) Object.assign(s, { worst: r2(c.worst), min: r2(c.min), median: r2(c.median), y: ctx.y, ink: `rgba(${t.ink.r},${t.ink.g},${t.ink.b},${r2(t.alpha)})` });
        });
      }
      const atEnd = await page.evaluate('Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2');
      if (atEnd && i > 0 && (!dead || res.deadScroll.steps.at(-2)?.y === ctx.y)) break;
    }
    if (dead) {
      const d = res.deadScroll, s = d.steps;
      let run = [];
      const flush = () => {
        if (run.length >= deadSteps) d.runs.push({ from: s[run[0] - 1].y, to: s[run.at(-1)].y, steps: run.length, maxDiff: Math.max(...run.map(k => s[k].diff)),
          pins: [...new Set(run.flatMap(k => s[k].pins))], sticky: [...new Set(run.map(k => s[k].sticky).filter(Boolean))] });
        run = [];
      };
      for (let k = 1; k < s.length; k++) {
        const moved = s[k].y - s[k - 1].y > 20;
        if (moved && s[k].diff !== null && s[k].diff < deadDiff) run.push(k); else flush();
      }
      flush();
      for (const r of d.runs) {
        const why = r.pins.length ? `pinned ${r.pins.join(', ')}` : r.sticky.length ? `sticky ${r.sticky.join(', ')}` : 'no pin: blank or static stretch';
        // A run shorter than a viewport can be a caption's reading plateau; a longer one is dead scroll.
        const long = (r.to - r.from) >= height;
        (long ? d.fails : d.warnings).push(`scrollY ${r.from}–${r.to}: under ${deadDiff}% of the frame changes for ${r.steps} steps (${why}, max ${r.maxDiff}%)${long ? '' : '; shorter than a viewport, check it is a reading plateau'}`);
      }
      d.ok = !d.fails.length;
    }
    if (contrast) {
      const c = res.contrast;
      c.items = [...seen.values()].filter(s => s.judged).sort((a, b) => a.worst - b.worst);
      const never = [...seen.values()].filter(s => !s.judged && !s.decorative);
      for (const s of c.items) {
        const need = s.large ? 3 : 4.5;
        if (s.worst >= need) continue;
        (s.decorative ? c.warnings : c.fails).push(`${s.key}: ${s.worst}:1 at y=${s.y} (needs ${need}, ink ${s.ink}, median ${s.median})${s.decorative ? ' [aria-hidden]' : ''}`);
      }
      if (never.length) c.warnings.push(`${never.length} text element(s) never seen at full opacity at the sampled positions, e.g. ${never.slice(0, 3).map(s => s.key).join('; ')}`);
      c.neverFull = never.map(s => s.key);
      c.ok = !c.fails.length;
    }
    const errs = pageErrors(page);
    for (const p of [res.deadScroll, res.contrast].filter(Boolean)) p.errors = errs;
  } finally { await page.close(); }
  return res;
}
