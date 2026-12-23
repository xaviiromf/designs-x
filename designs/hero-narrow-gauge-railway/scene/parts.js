// Renders every part of the scene for one hour (KEY). Runs inside the page that render.mjs opens.
const W = 960, H = 500, DECK = 358, k = KEY, E = 5 / 38, noon = k === 'noon', env = SC.env[k], B = SC.buffers(), hash = SC.hash;
const cookie = env.sun.cookie, set = c => { env.sun.cookie = c; R.setEnvironment(env); };
const wipe = n => { B[n].aux.fill(0); B[n].albedo.fill(0); R.updateLayerRect(n, 0, 0, W, H); };
const cover = n => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H); for (let i = 0; i < W * H; i++) d.data[i * 4 + 3] = SC.buf.aux[i * 4] ? 255 : 0; g.putImageData(d, 0, 0); OUT[n] = c.toDataURL(); };
SC.set0(590, 0); settle(0); await shot('whole');                      // everything at once, to compare with and to take the steam's tones from
SC.custom = () => {}; SC.clear(); SC.upload();
// 1. the valley without a train; at noon once in full sun and once in cloud shade
if (noon) { set({ ...cookie, contrast: 0 }); settle(0); await shot('plate'); set({ ...cookie, coverage: 0 }); settle(0); await shot('shade'); set({ ...cookie, contrast: 0 }); } else { settle(0); await shot('plate'); }
// 2. what stands in front of the train: every pixel of the line or the bank that is nearer than the train's own depth
{ const b = SC.buf; b.brush({ z: .44, ztest: false }); b.put(0, 0, 0xffffff); const depth = b.aux[0], c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H);
  for (let i = 0; i < W * H; i++) { const p = B.play.aux[i * 4], n = B.near.aux[i * 4]; d.data[i * 4 + 3] = (p && p <= depth) || (n && n <= depth) ? 255 : 0; } g.putImageData(d, 0, 0); OUT['front-a'] = c.toDataURL(); SC.clear(); SC.upload(); }
// 3. the light the lit coaches throw on the viaduct, the platform and the bank
if (!noon) { SC.custom = null; SC.mode.smoke = false; for (const x of [330, 465, 600, 735, 870]) { SC.set0(x, 0); settle(0); await shot('glow' + x); } SC.custom = () => {}; }
SC.clear(); SC.upload();
// 4. the train alone, four rod positions, then the steam puffs, each in 36 ages, 24 puffs to a round
SC.mode.lamp = false; for (const n of ['play', 'near']) wipe(n);
{ const b = SC.buf, s = SC.set; for (let i = 0; i < 4; i++) { b.blit(s.cars[i], 230 - (i + 1) * 55 + 0, DECK - 24, {}); const ph = i, dy = [0, 2, 0, -2][ph], dx = [2, 0, -2, 0][ph], X = 300 + i * 80; b.blit(s.loco, X, DECK - 29, {}); b.brush({ z: .438, occ: 0, nx: 0, ny: -.5, ztest: false }); b.rect(X + 10 + dx, DECK - 29 + 25 + dy, 24, 1, 0xcfd6e2); b.brush({ ztest: true }); }
  SC.upload(); settle(0); await shot('train'); cover('train-a'); SC.clear(); SC.upload(); }
wipe('bg'); if (B.mist) wipe('mist');
const M = 24, N = 64, C = 30, AGES = [...Array(8).keys(), ...Array(28).keys().map(i => 8 + i * 2)], lx = SC.SUN3[k][0] > 0 ? 1 : -1, tones = SC.smokeC();
const pns = (x, y, n) => { const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); const f = (a, b) => hash(((a % n) + n) % n, b, 77 + n), a = f(xi, yi), b = f(xi + 1, yi), c = f(xi, yi + 1), d = f(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const puff = (i, age) => { const u = age / (N * E), v = ((i % M) + M) % M, h = hash(v, 3, 5), h2 = hash(v, 4, 5); return { i, u, age, R: 2.4 + 9.5 * Math.sqrt(u) * (.75 + .5 * h), X: i * 5 - 9 - age * 6 - h * 4, Y: DECK - 33 - 40 * Math.pow(u, .8) - 12 * (h2 - .4) * u }; };
const height = (p, x, y) => { const dx = x - p.X, dy = y - p.Y, d = p.R * p.R - dx * dx - dy * dy; if (d < 0 || (p.u > .35 && pns(x / 6, y / 4, 20) < (p.u - .35) * 1.5)) return -1e9; return Math.sqrt(d) - p.i * .02; };
for (let half = 0; half < 2; half++) { const b = SC.buf; SC.clear(); b.brush({ z: .446, occ: 0, emis: 0, ztest: false });
  for (let v = 0; v < 12; v++) AGES.forEach((j, a) => { const n = v * 36 + a, i = half * 12 + v, p = puff(i, j * E), ox = (n & 31) * C, oy = (n >> 5) * C, x0 = Math.round(p.X) - 15, y0 = Math.round(p.Y) - 15, newer = []; for (let q = 1; q <= Math.min(j, 14); q++) newer.push(puff(i + q, (j - q) * E));
    for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) { const wx = x0 + x, wy = y0 + y, t = height(p, wx, wy); if (t < -1e8 || newer.some(q => height(q, wx, wy) > t)) continue;
      const dx = wx - p.X, dy = wy - p.Y, w = (dx * lx * .16 - dy * .8) / p.R * .8 + (pns(wx / 12 + p.age * .2, wy / 7, 10) - .5) * 1.7; b.brush({ nx: dx / p.R * .5, ny: dy / p.R * .6 - .3 }); b.put(ox + x, oy + y, tones[w > .35 ? 2 : w > -.2 ? 1 : 0]); } });
  b.brush({ ztest: true, nx: 0, ny: 0 }); SC.upload(); settle(0); await shot('steam' + half); cover('steam' + half + '-a'); }
OUT.hash = Array.from({ length: M }, (_, v) => [hash(v, 3, 5), hash(v, 4, 5)].map(n => +n.toFixed(2)));
