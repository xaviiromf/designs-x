window.SCENE = { W: 960, H: 500, first: 'noon', make(PX, r, opt) {
  const W = 960, H = 500, K = KIT(PX), { ns, fbm, ridged, mix, ss, hash } = K, { rampFrom, rampAt, hexToLinear, Z } = PX;
  PX.setFrame && PX.setFrame(W, H);
  const SNOW = rampFrom([0x5a6fa6, 0x93a9d2, 0xc9d6ec, 0xeef2f6], 7), ROCK = rampFrom([0x2b2f4d, 0x565d80, 0x8a8ea6, 0xbdbcc4], 8),
    WOOD = rampFrom([0x0d2b2b, 0x1b4a3c, 0x33704a, 0x669a55], 8), MEAD = rampFrom([0x2c5a26, 0x558c2e, 0x8cb83c, 0xc8d860], 9), RIV = rampFrom([0x1c6f80, 0x3fa9ac, 0x8fd8cc, 0xe6f6ee], 6);
  const cam = { W, H, f: 700, hy: 276, cx: 480 };
  const SKY = { noon: [0x17499f, 0x1e57b2, 0x2866c2, 0x3478ce, 0x458ad8, 0x60a0e0, 0x86bbe8, 0xb4d8ee],
    dawn: [0x5b7fc0, 0x7d97cc, 0xa3aed4, 0xc9bfd6, 0xe8cbca, 0xf6d3b4, 0xfbdf9e, 0xfdeeb4], dusk: [0x2a2266, 0x43307c, 0x683c8a, 0x94488a, 0xbf587e, 0xdf6e6a, 0xf39256, 0xfdc463] };
  const CLOUDS = { noon: [0x9fbfe4, 0xd4e5f4, 0xffffff, 0xffffff], dawn: [0x9d95bd, 0xd9a7b4, 0xf9c9a2, 0xffe9c0], dusk: [0x54357e, 0x9b4585, 0xee6f6a, 0xffc068] };
  const SUN3 = { noon: [-.55, .74, -.38], dawn: [.86, .30, -.40], dusk: [-.9, .2, -.36] };
  let layers;
  const mountains = (x, z) => { // far range, metres above the camera
    const u = x / 1000, v = z / 1000, env = (cx, cz, h, wx, wz) => { const d = Math.hypot((u - cx) / wx, (v - cz) / wz); return h * Math.max(0, 1 - d) ** 1.15; };
    const big = Math.max(env(.62, 7.4, 1930, 2.55, 2.3), env(-1.0, 8.0, 1080, 1.5, 1.6), env(-3.3, 7.9, 1250, 2.0, 1.8), env(3.35, 7.7, 1240, 1.9, 1.8), env(-6, 7.8, 1000, 1.9, 1.8), env(6, 7.8, 1000, 1.9, 1.8), env(-7.6, 7.8, 900, 1.6, 1.6), env(7.6, 7.8, 900, 1.6, 1.6));
    const r = ridged(u * .62 + 3.1, v * .62 + 1.7, 6, .5), w = fbm(u * 1.9 + 4, v * 1.9, 4); return -330 + big * (.52 + .62 * r) + 150 * w + 230 * r; };
  const middle = (x, z) => { const u = x / 1000, v = z / 1000, side = Math.abs(u - .25 - .12 * Math.sin(v * 1.4)); return -190 + 95 * ss(3.4, 4.6, v) * (1 - ss(.15, .7, side)) + 330 * ss(.12, 1.5, side) + 300 * ridged(u * .8 + 9, v * .7 + 2, 4, .45) * ss(.1, .9, side) + 40 * fbm(u * 5, v * 5, 3); };
  const rx = z => 60 + 90 * Math.sin(z / 230) + z * .06;
  const valley = (x, z) => { const d = Math.abs(x - rx(z)), hw = 60 + z * .12; const s = Math.max(0, d - hw), nr = ss(200, 900, z); let h = -118 + s * (.10 + .26 * nr) + 90 * ss(120, 700, s) * nr + 26 * fbm(x / 160, z / 160, 4) * ss(0, 160, s) + 5 * fbm(x / 60, z / 60, 3) - 60 * ss(2250, 2600, z); if (d < 16) h -= 5; return h; };
  async function bake(key) {
    const sun = SUN3[key], back = await PX.bakeSceneAsync({ budgetMs: 10, seed: 5, view: [W, H], size: [W, H], layers: [
      { name: 'sky', z: Z.SKY, parallax: 0.05 }, { name: 'bg', z: .80, parallax: .5 }, { name: 'mist', z: .64, parallax: .75 }, { name: 'play', z: Z.SURFACE, parallax: 1 }, { name: 'train', z: .44, parallax: 1, keep: true }, { name: 'near', z: .24, parallax: 1 }], stages: [
      { name: 'sky', paint(c) { const S = c.layers.sky; PX.skyGradient(S, 0, 0, W, 330, SKY[key], { seam: 5, warp: 8, curve: key === 'noon' ? .8 : .72, seed: 4 });
        const P = new PX.Plate(W, H), lx = sun[0] > 0 ? 1 : -1, T = { shade: 1, body: 2, lit: 3, rim: 4 };
        if (key === 'noon') { cumulus(P, 96, 168, 58, lx, 1); cumulus(P, 836, 196, 66, lx, 2); cumulus(P, 668, 240, 40, lx, 3); cumulus(P, 316, 236, 44, lx, 4); cumulus(P, 930, 96, 40, lx, 5); }
        else { PX.cloudField(P, { top: 70, bottom: 160, cover: .34, cell: [170, 9], tones: T, light: [lx, .9], seed: 8 }); PX.cloudField(P, { top: 160, bottom: 270, cover: .42, cell: [120, 11], tones: T, light: [lx, .7], seed: 21 }); }
        P.flush(S, CLOUDS[key]); } },
      { name: 'far', *paint(c) { yield* terrainFar(c.layers.bg, sun, () => c.due()); } },
      ...(key !== 'dawn' ? [] : [{ name: 'mist', paint(c) { const M = c.layers.mist, T = [0xc9c0dc, 0xe2d2e2, 0xf6e6e0], B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; M.brush({ z: .64, occ: 0, mat: { unlit: true } });
        // thin wisps that lie along the valley floor and break up at their ends
        const WISP = [[566, 338, 150, 5], [470, 331, 90, 4], [610, 324, 105, 4], [548, 314, 70, 3], [690, 334, 80, 4], [520, 346, 120, 4]];
        for (let y = 300; y < 356; y++) for (let x = 340; x < 800; x++) { let d = 0; for (const [cx, cy, w, h] of WISP) { const u = (x - cx) / w, v = (y - cy - 3 * Math.sin(x / 47 + cx)) / (h * (1 - u * u * .6)); if (u * u < 1) d = Math.max(d, Math.exp(-v * v) * (1 - u * u)); }
          d = d * (.45 + 1.05 * fbm(x / 46 + 3, y / 6, 3)) + (B[(y & 3) * 4 + (x & 3)] / 16 - .5) * .2; if (d > .3) M.put(x, y, T[d > .72 ? 2 : d > .5 ? 1 : 0]); } } }]),
      { name: 'line', paint(c) { shoulders(c.layers.play); viaduct(c.layers.play); lit0 = key !== 'noon'; halt(c.layers.play); } },
      { name: 'near', paint(c) { bank(c.layers.near); } }] });
    done[key] = back; return back;
  }
  // a heaped fair-weather cloud: flat foot, lobes that take the sun on one side
  function cumulus(P, cx, base, w, lx, sd) {
    const L = []; for (let i = 0; i < 26; i++) { const u = (hash(i, sd, 41) - .5) * 2, hgt = (1 - u * u) * w * .55, y = base - 3 - hash(i, sd, 42) * hgt; L.push([cx + u * w, y, 5 + (1 - Math.abs(u)) * w * .2 * (.6 + .7 * hash(i, sd, 43))]); }
    for (let y = base - w; y <= base; y++) for (let x = cx - w * 1.5; x < cx + w * 1.5; x++) { let best = -1e9, bn = 0; for (const [a, b, r] of L) { const dx = x - a, dy = y - b, d = r * r - dx * dx - dy * dy; if (d > 0) { const nz = Math.sqrt(d), top = nz - b * .25; if (top > best) { best = top; bn = (dx * lx * .62 - dy * .78 + nz * .25) / r; } } }
      if (best > -1e8) { const n = (ns(x / 7, y / 5) - .5) * .35, v = bn + n - ss(base - w * .28, base, y) * .75; P.put(Math.round(x), y, v > .38 ? 3 : v > -.12 ? 2 : 1); } } }
  function* terrainFar(L, sun, due) {
    yield* K.terrain(L, cam, { x0: -7600, x1: 7600, z0: 4600, z1: 10500, n: 600, h: mountains, sun, due, reach: 46, pen: 12, q: 6, soft: 2.2, zd: z => .90 + .04 * (z - 4600) / 5900, zk: .0025,
      paint(C) { const n = fbm(C.x / 210, C.h / 120 + C.z / 400, 3), s = C.slope, line = 40 + 300 * (n - .5) + s * 150;
        if (C.h > line + 90 && s < 1.35 + n * .7) return rampAt(SNOW, 4 + (n > .62 ? 1 : 0));
        if (C.h > -40 + 160 * (n - .4)) return rampAt(ROCK, 4 + (n > .58 ? 1 : n < .36 ? -1 : 0) + (s > 1.5 ? -1 : 0));
        return rampAt(WOOD, 4 + (n > .6 ? 1 : 0)); } });
    yield* K.terrain(L, cam, { x0: -3400, x1: 3400, z0: 2300, z1: 4700, n: 384, h: middle, sun, due, reach: 36, pen: 5, q: 5, zd: z => .80 + .05 * (z - 2300) / 2400,
      bump: (x, z) => 14 * ns(x / 16, z / 16), paint(C) { const n = fbm(C.x / 300, C.z / 300, 3); return n > .56 && C.slope < .5 ? rampAt(MEAD, 4) : rampAt(WOOD, 4 + (ns(C.x / 40, C.z / 60) > .55 ? 1 : 0)); } });
    const T = yield* K.terrain(L, cam, { x0: -1850, x1: 1850, z0: 190, z1: 2600, n: 700, h: valley, sun, due, reach: 30, pen: 2.5, q: 5, zd: z => .68 + .10 * (z - 190) / 2210, dz: .5,
      paint(C) { const d = Math.abs(C.x - rx(C.z)); if (C.z < 1500 && d < 13) return rampAt(RIV, 2 + (ns(C.x / 5, C.z / 14) > .6 ? 2 : 0)); if (C.z < 1300 && d < 17) return rampAt(ROCK, 6);
        const fld = hash(Math.floor((C.x + C.z * .3) / 75), Math.floor(C.z / 110), 3), n = fbm(C.x / 90, C.z / 90, 3); return rampAt(MEAD, 4 + (fld > .6 ? 1 : fld < .25 ? -1 : 0) + (n > .6 ? 1 : n < .38 ? -1 : 0)); } });
    // trees, far to near
    const list = []; for (let i = 0; i < 10500; i++) { const z = 360 + 2000 * Math.pow(hash(i, 1, 7), .8), x = (hash(i, 2, 7) - .5) * 1.6 * z, d = Math.abs(x - rx(z)); const m = fbm(x / 260 + 5, z / 260, 3); if (d < 24 || m < .52 - .12 * ss(200, 700, d)) continue; list.push([z, x, i]); }
    list.sort((a, b) => b[0] - a[0]);
    for (const [z, x, i] of list) { const h = T.at(x, z), p = T.project(x, z, h), sx = Math.round(p[0]), sy = Math.round(p[1]); if (sx < 0 || sx >= W || sy < 0 || sy >= H) continue; const d = T.dist[sy * W + sx]; if (!d || Math.abs(d - z) > z * .03) continue;
      K.conifer(L, sx, sy + 1, Math.max(3, (17 + 10 * hash(i, 5, 1)) * p[2]), WOOD, 3 + (hash(i, 4, 2) > .7 ? 1 : 0), i, .68 + .10 * (z - 330) / 2070 - .004, T.shadeAt(x, z, h + 4) > 2.5, sun[0] > 0 ? 1 : -1); }
  }
  // ---- the line
  const STONE = rampFrom([0x4a3f52, 0x857683, 0xb9a99c, 0xe6d6b8, 0xfaf0d6], 10), EARTH = rampFrom([0x3c2c2a, 0x7a5a44, 0xb48c62, 0xd8b88a], 8), DARK = rampFrom([0x14182a, 0x2b3148, 0x515a74, 0x8b93a8], 7),
    RED = rampFrom([0x440c1a, 0x8a1820, 0xb8262a, 0xdc5040], 7), CREAM = rampFrom([0x8c7f78, 0xcbbf9f, 0xf2e6bd, 0xfffbe6], 6), WALL = rampFrom([0x6d5a58, 0xb89f88, 0xeadcc0, 0xfff8e6], 7), SLATE = rampFrom([0x262c48, 0x4d5878, 0x8791aa], 7);
  const ROOF = rampFrom([0x4a1420, 0x8c2a28, 0xb84a34, 0xd87a50], 7); let lit0 = false; const DECK = 358, A0 = 238, PITCH = 62, NA = 8, OPEN = 46;
  const deckEnd = A0 + PITCH * NA;
  function shoulders(L) {
    const left = PX.shapeEdge(PX.shapePoly([[-4, DECK - 26], [60, DECK - 14], [104, DECK + 1], [228, DECK + 1], [252, DECK + 20], [260, DECK + 60], [282, 510], [-4, 510]]), { kind: 'step', amp: 3, cell: 7, seed: 3 });
    const right = PX.shapeEdge(PX.shapePoly([[deckEnd - 6, 510], [deckEnd - 14, DECK + 40], [deckEnd - 2, DECK + 4], [deckEnd + 2, DECK - 34], [deckEnd + 14, DECK - 62], [deckEnd + 40, DECK - 78], [deckEnd + 74, DECK - 104], [deckEnd + 130, DECK - 118], [964, DECK - 128], [964, 510]]), { kind: 'step', amp: 3, cell: 6, seed: 5 });
    for (const [s, sd] of [[left, 11], [right, 12]]) {
      PX.paintSurface(L, s, PX.formFacet(PX.formRelief({ shape: s, round: 16, bumps: [[.018, 11], [.05, 4], [.12, 1.6]], seed: sd }), { cell: 26, seed: sd }), { ramp: STONE, body: 5, wear: .3, occ: 0 }, { z: .425 });
      for (let x = s.x; x < s.x + s.w; x++) { let y0 = s.y; while (y0 < H && !PX.shapeHas(s, x, y0)) y0++; for (let y = y0; y < y0 + 12; y++) { const up = y - y0;
        const i = (y * W + x) * 4, ny = (L.aux[i + 3] - 128) / 127, n = ns(x / 14, y / 9 + sd); if (x < 0 || x >= W || y >= H) continue;
        if (up < 3 + n * 7) { L.brush({ z: .425, occ: 0, nx: (L.aux[i + 2] - 128) / 200, ny: up < 3 ? -.95 : -.7, ztest: false }).put(x, y, rampAt(MEAD, 4 + (up === 0 ? 1 : 0) + (hash(x >> 1, y, 3) > .8 ? 1 : 0) - (hash(x, y >> 1, 9) > .86 ? 1 : 0))); } } }
    }
    L.brush({ ztest: true, nx: 0, ny: 0 });
    const cs = []; for (let i = 0; i < 18; i++) { const x = deckEnd + 22 + i * 11 + 5 * hash(i, 3, 1); let y = 0; while (y < H && !PX.shapeHas(right, Math.round(x), y)) y++; cs.push([x, y + 2, 26 + 26 * hash(i, 1, 8), i]); }
    for (const [x, y, h, i] of cs) K.conifer(L, x, y, h, WOOD, 3 + (i % 3 === 0 ? 1 : 0), i + 40, .424, 0, -1);
  }
  function viaduct(L) {
    const x1 = deckEnd + 2, r = OPEN / 2, spring = DECK + 13 + r;
    for (let y = DECK; y < 502; y++) for (let x = A0 - 8; x < x1; x++) {
      const k = Math.floor((x - A0) / PITCH), ax = A0 + k * PITCH + PITCH / 2, bat = Math.max(0, y - spring) * .035, dx = x + .5 - ax;
      const inside = (d, g = 0) => k >= 0 && k < NA && (y >= spring ? Math.abs(d) < r - bat + g : Math.hypot(d, y - spring) < r + g);
      const rv = (480 - ax) * .032 + (480 - ax > 0 ? 1 : -1) * 2;
      let col, nx = 0, ny = 0, z = .43;
      if (inside(dx)) { if (inside(dx - rv)) continue; // the reveal: the side of the pier that faces the camera
        nx = rv > 0 ? .9 : -.9; ny = y < spring ? .5 : 0; z = .445; const row = Math.floor((y - DECK) / 5); col = rampAt(STONE, 4 + (hash(row, k, 2) > .6 ? 1 : 0) - ((y - DECK) % 5 === 4 ? 1 : 0)); }
      else { const d = y >= spring ? Math.abs(dx) - (r - bat) : Math.hypot(dx, y - spring) - r;
        if (y < spring && d < 5.2 && k >= 0 && k < NA) { const a = Math.atan2(y - spring, dx), seg = Math.floor(a / (Math.PI / 13)), jt = Math.abs(a / (Math.PI / 13) - seg) < .16; col = rampAt(STONE, 7 + (hash(seg, k, 4) > .6 ? 1 : 0) - (jt ? 2 : 0)); ny = -.25; z = .428; }
        else { const row = Math.floor((y - DECK) / 5), off = hash(row, 1, 1) * 11, bx = Math.floor((x + off) / 11), jx = (x + off) % 11 < 1, jy = (y - DECK) % 5 === 4, h = hash(bx, row, 8);
          col = rampAt(STONE, 5 + (h > .74 ? 1 : h < .2 ? -1 : 0) - (jx || jy ? 1 : 0)); nx = (h - .5) * .35; ny = jy ? .3 : (hash(bx, row, 9) - .6) * .35; } }
      if (y < DECK + 3) { col = rampAt(STONE, 8 - (x % 9 === 0 ? 1 : 0)); ny = -.8; nx = 0; z = .426; } else if (y < DECK + 5) { col = rampAt(STONE, 4); ny = .8; } else if (y < DECK + 9 && (x % 6) < 3) { col = rampAt(STONE, 6); ny = -.2; z = .427; } else if (y < DECK + 9) { ny = .6; }
      L.brush({ z, occ: 0, nx, ny, ztest: true }).put(x, y, col);
    }
    // the tunnel mouth
    const tx = deckEnd + 22, R = 19; for (let y = DECK - 40; y < DECK + 2; y++) for (let x = tx - 27; x < tx + 27; x++) { const dx = x + .5 - tx, cy = DECK - 18, d = y < cy ? Math.hypot(dx, y - cy) : Math.abs(dx);
      if (d < R) L.brush({ z: .47, nx: .6, ny: .9, occ: 0, ztest: false })
        .put(x, y, y === DECK - 1 ? 0x6b7186 : d > R - 5 - dx * .12 ? rampAt(STONE, d > R - 2 ? 2 : 1) : 0x10131f); else if (d < R + 6) { const a = Math.floor(Math.atan2(Math.min(0, y - cy), dx) * 6 + (y > cy ? y / 5 : 0)); L.brush({ z: .42, nx: dx < 0 ? -.4 : .3, ny: -.2, occ: 0, ztest: false }).put(x, y, rampAt(STONE, 6 + (hash(a, 2, 2) > .5 ? 1 : 0))); } }
    L.brush({ ztest: true, nx: 0, ny: 0 });
  }
  function halt(L) {
    const g = DECK - 4, X0 = 112, at = (x, y, w, h, c, o = {}) => { x += X0; L.brush({ z: .432, occ: 0, nx: 0, ny: 0, ztest: false, ...o }); L.rect(x, y, w, h, c); }; L.brush({ z: .435, occ: 0, ztest: false });
    PX.buildWall(L, X0 + 14, g - 34, 50, 34, { ramp: WALL, body: 4, courses: 'none', side: 12, sideOn: 'right', openings: [] });
    PX.buildRoof(L, { x: X0 + 8, y: g - 50, w: 74, h: 18, kind: 'hip', ramp: ROOF, body: 3, rows: 'shingle' });
    at(9, g - 32, 72, 2, rampAt(EARTH, 1), { ny: .8 }); at(14, g - 30, 50, 2, rampAt(WALL, 2)); at(14, g - 7, 62, 7, rampAt(STONE, 4)); for (let x = 14; x < 76; x += 9) at(x, g - 7, 1, 7, rampAt(STONE, 3));
    for (const x of [19, 50]) { at(x - 1, g - 25, 10, 13, rampAt(WALL, 6)); at(x, g - 24, 8, 11, lit0 ? 0xffb956 : 0x25406e, { emis: lit0 ? 105 : 0 }); at(x + 3, g - 24, 1, 11, rampAt(WALL, 5)); at(x, g - 19, 8, 1, rampAt(WALL, 5)); at(x - 4, g - 25, 3, 13, 0x2f6a4c); at(x + 9, g - 25, 3, 13, 0x2f6a4c); at(x - 1, g - 12, 10, 2, 0x7a4a34); for (let i = 0; i < 5; i++) at(x + i * 2, g - 14, 1, 2, [0xe2456a, 0xf6c832][i & 1]); }
    at(34, g - 24, 12, 24, rampAt(WALL, 6)); at(35, g - 22, 10, 22, 0x2f6a4c); at(36, g - 20, 8, 7, lit0 ? 0xffb956 : 0x25406e, { emis: lit0 ? 105 : 0 }); at(39, g - 22, 1, 22, 0x1f4a38); at(43, g - 10, 1, 2, 0xf6d67a);
    for (let y = -46; y < -40; y++) at(28 + 1, g + y, 5, 1, rampAt(STONE, 3 + (y === -46 ? 2 : 0)));
    at(2, g, 118, 2, rampAt(STONE, 8), { ny: -.85, z: .43 }); at(2, g + 2, 118, 3, rampAt(STONE, 4), { z: .43 }); for (let x = 2; x < 120; x += 13) at(x, g + 2, 1, 3, rampAt(STONE, 3), { z: .43 }); at(4, g + 5, 114, 7, rampAt(STONE, 3), { z: .43, ny: .4 }); for (let x = 4; x < 118; x += 9) at(x, g + 5, 1, 7, rampAt(STONE, 2), { z: .43 });
    at(94, g - 30, 1, 30, rampAt(DARK, 1)); at(92, g - 35, 5, 5, lit0 ? 0xffd27a : rampAt(CREAM, 4), { emis: lit0 ? 125 : 0 }); at(91, g - 36, 7, 1, rampAt(DARK, 2)); at(93, g - 37, 3, 1, rampAt(DARK, 2));
    at(79, g - 5, 12, 1, 0x8a4a2a, { ny: -.7 }); at(79, g - 9, 12, 2, 0x8a4a2a); at(80, g - 4, 1, 4, rampAt(DARK, 1)); at(89, g - 4, 1, 4, rampAt(DARK, 1));
    const who = (x, top, leg, hair, bag) => { at(x, g - 13, 3, 3, 0xe0a07a); at(x, g - 14, 3, 2, hair); at(x - 1, g - 10, 5, 6, top); at(x, g - 4, 1, 4, leg); at(x + 2, g - 4, 1, 4, leg); if (bag) at(x + 5, g - 3, 4, 3, bag); };
    who(101, 0xf0c23a, 0x2b3148, 0x5a2f20, 0x8a4a2a); who(110, 0x3d7fc4, 0x4a3f52, 0x20202c, 0); at(75, g - 12, 1, 12, 0xc9c2b4); L.brush({ ztest: true, emis: 0, nx: 0, ny: 0 });
  }
  function bank(L) {
    const top = x => 462 + 12 * Math.sin(x / 170 + 1) + 10 * ns(x / 60, 3) - 26 * ss(680, 960, x) - 18 * ss(260, 60, x);
    for (let x = 0; x < W; x++) { const t0 = Math.round(top(x)); for (let y = t0; y < H; y++) { const d = y - t0, n = fbm(x / 26 + y / 40, y / 9, 3), sl = (top(x + 3) - top(x - 3)) / 6;
      L.brush({ z: .25, occ: 0, nx: sl * .8 + (n - .5) * .8, ny: -.75 + d * .006, ztest: false }).put(x, y, rampAt(MEAD, (d < 2 ? 5 : 3) + (n > .58 ? 1 : n < .4 ? -1 : 0))); } }
    const tuft = (x, y, h, sd) => { for (let k = -2; k <= 2; k++) { const l = h * (.6 + .5 * hash(k + 9, sd, 1)); for (let i = 0; i < l; i++) { const px = Math.round(x + k + k * i / l * 1.6), py = Math.round(y - i); L.brush({ z: .245, nx: k * .2, ny: -.6 }).put(px, py, rampAt(MEAD, i > l * .6 ? 6 : 4 - (k === 0 ? 1 : 0))); } } };
    for (let i = 0; i < 400; i++) { const x = hash(i, 1, 21) * W, y = top(x) + 2 + Math.pow(hash(i, 2, 21), .8) * 46; tuft(x, y, 4 + 5 * hash(i, 3, 21) + (y - 460) * .08, i); }
    const FL = [0xfff6dc, 0xf6c832, 0xe2456a, 0x8a5cd0]; for (let i = 0; i < 500; i++) { const x = Math.round(hash(i, 1, 31) * W), c = ns(x / 40, 7.7), y = Math.round(top(x) - 3 + Math.pow(hash(i, 2, 31), 1.1) * 50), kind = c > .55 ? (hash(i, 4, 1) > .3 ? 0 : 1) : c > .42 ? 2 : hash(i, 5, 1) > .5 ? 3 : 1; if (ns(x / 17, y / 12 + 40) < .45) continue;
      L.brush({ z: .243, nx: 0, ny: -.6 }); L.rect(x, y + 2, 1, 4, rampAt(MEAD, 3)); L.rect(x, y, 2, 2, FL[kind]); }
    for (const [x, h, i] of [[20, 190, 5], [66, 120, 6], [104, 78, 1], [944, 200, 3], [894, 150, 4], [858, 96, 7]]) K.conifer(L, x, top(Math.min(W - 1, Math.max(0, x))) + 10, h, WOOD, 2, i + 90, .235, 0, -1);
    L.brush({ ztest: true, nx: 0, ny: 0 });
  }
  const lin = hexToLinear, ENV = {
    noon: { palette: null, sky: { top: lin(0x2a70c8), bottom: lin(0xbedcf0) }, ambient: { near: [.15, .18, .26], far: [.20, .26, .40], form: .45 },
      sun: { dir: [.55, .83], color: [1, .95, .82], intensity: 1.7, wrap: 1, face: .48, farShadow: .06, cookie: { kind: 'cloud', contrast: .34, scale: 260, speed: 6, far: .7 } },
      gi: { sky: [.1, .13, .18], skyBelow: .15 }, fog: { near: lin(0x6fa4d8), far: lin(0x9cc4e8), start: .62, density: .34, form: .8, keepShade: .55 }, bloom: { threshold: 1.2, intensity: 1 }, litClamp: 1.08 },
    dawn: { palette: null, sky: { top: lin(0x5b7fc0), bottom: lin(0xfdeeb4) }, ambient: { near: [.17, .20, .36], far: [.22, .27, .48], form: .3 },
      sun: { dir: [-.93, .37], color: [1, .62, .36], intensity: 1.75, wrap: 1, face: .42, farShadow: .0 },
      gi: { sky: [.12, .13, .2], skyBelow: .2 }, fog: { near: lin(0x9fb2dc), far: lin(0xe6c3c4), start: .60, density: .5, form: .8, keepShade: .3 }, bloom: { threshold: 1.1, intensity: 1 }, litClamp: 1 },
    dusk: { palette: null, sky: { top: lin(0x3b2f7a), bottom: lin(0xfdd36a) }, ambient: { near: [.13, .11, .27], far: [.18, .15, .36], form: .3 },
      sun: { dir: [.95, .30], color: [1, .42, .17], intensity: 1.7, wrap: 1, face: .36, farShadow: .0 },
      gi: { sky: [.12, .08, .14], skyBelow: .2 }, fog: { near: lin(0x8a5a9a), far: lin(0xe88a78), start: .62, density: .42, form: .8, keepShade: .35 }, bloom: { threshold: 1, intensity: 1.4, radius: 7 }, litClamp: 1 } };
  // ---- the train: painted once per light, moved in whole px on its own layer
  const px = (b, rows, x, y, map) => rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== ' ') b.put(x + i, y + j, map[row[i]]); });
  function coach(n, lit) {
    const b = new PX.PixelBuf(56, 25), van = n === 3; b.brush({ z: .44, occ: 0, nx: 0, ny: 0 });
    for (let y = 0; y < 4; y++) { b.brush({ nx: 0, ny: -.9 + y * .3 }); b.rect(2 + (y ? 0 : 2), 1 + y, 50 - (y ? 0 : 4), 1, rampAt(SLATE, y === 3 ? 3 : 5)); }
    b.brush({ ny: -.05 }); b.rect(3, 5, 48, 8, rampAt(CREAM, 3)); b.rect(3, 13, 48, 6, rampAt(RED, 4)); b.rect(3, 13, 48, 1, rampAt(CREAM, 4)); b.brush({ ny: .5 }); b.rect(3, 18, 48, 1, rampAt(RED, 2));
    const win = (x, w) => { b.brush({ emis: lit ? 118 : 0, ny: 0 }); b.rect(x, 7, w, 5, lit ? 0xffc35a : 0x2c4a78); b.brush({ emis: lit ? 118 : 0 }); b.rect(x, 7, w, 1, lit ? 0xffe09a : 0x1c2c52); if (!lit) b.rect(x + 1, 8, 1, 2, 0x9cc8ea); b.brush({ emis: 0 }); };
    if (van) { win(6, 5); b.brush({ ny: 0 }); b.rect(16, 6, 13, 12, rampAt(RED, 3)); b.rect(22, 6, 1, 12, rampAt(RED, 1)); for (const x of [34, 41]) win(x, 5); }
    else for (let i = 0; i < 5; i++) { win(10 + i * 8, 6); }
    if (!van) for (const x of [4, 50 - 3]) { b.brush({ ny: 0 }); b.rect(x, 6, 4, 12, rampAt(RED, 3)); b.rect(x + 1, 7, 2, 4, lit ? 0xffc35a : 0x2c4a78); }
    b.brush({ ny: .2 }); b.rect(4, 19, 46, 1, rampAt(DARK, 1)); for (const x of [8, 38]) { b.rect(x, 20, 9, 1, rampAt(DARK, 3)); for (const k of [0, 6]) { b.rect(x + k, 21, 3, 3, rampAt(DARK, 2)); b.put(x + k + 1, 22, rampAt(DARK, 5)); } } b.rect(24, 20, 7, 2, rampAt(DARK, 2));
    b.brush({ ny: -.3 }); b.rect(0, 19, 3, 1, rampAt(DARK, 3)); b.rect(51, 19, 5, 1, rampAt(DARK, 3)); return b;
  }
  function loco(lit) {
    const b = new PX.PixelBuf(50, 30); b.brush({ z: .44, occ: 0 }); const D = i => rampAt(DARK, i);
    for (let y = 0; y < 8; y++) { b.brush({ nx: 0, ny: [-.95, -.8, -.5, -.2, .1, .4, .7, .9][y] }); b.rect(12, 9 + y, 31, 1, D(y < 1 ? 4 : 3)); }
    b.brush({ nx: .5, ny: -.2 }); b.rect(38, 9, 1, 8, D(1)); b.rect(43, 10, 1, 6, D(4)); for (const x of [18, 28]) { b.brush({ nx: 0, ny: -.4 }); b.rect(x, 9, 1, 8, 0xd8a43c); }
    b.brush({ nx: -.3, ny: -.2 }); b.rect(38, 3, 4, 6, D(2)); b.rect(39, 3, 1, 6, D(4)); b.brush({ ny: -.9 }); b.rect(37, 2, 6, 1, D(5)); b.rect(38, 1, 4, 1, D(1));
    b.brush({ ny: -.6 }); b.rect(30, 6, 5, 3, 0xd8a43c); b.rect(31, 5, 3, 1, 0xf6d67a); b.rect(23, 7, 3, 2, D(4));
    b.brush({ nx: 0, ny: -.05 }); b.rect(13, 12, 21, 7, rampAt(RED, 4)); b.brush({ ny: -.9 }); b.rect(13, 11, 21, 1, rampAt(RED, 5)); b.brush({ ny: 0 }); b.rect(15, 13, 17, 1, rampAt(CREAM, 4)); b.rect(15, 17, 17, 1, rampAt(CREAM, 3)); b.rect(15, 13, 1, 5, rampAt(CREAM, 4)); b.rect(31, 13, 1, 5, rampAt(CREAM, 3)); b.rect(21, 14, 5, 2, 0xf6d67a);
    b.brush({ ny: 0 }); b.rect(1, 5, 12, 14, rampAt(RED, 4)); b.brush({ emis: lit ? 100 : 0 }); b.rect(5, 7, 5, 5, lit ? 0xffa648 : 0x2c3a5a); b.brush({ emis: 0 }); b.rect(6, 8, 2, 4, D(1)); b.brush({ ny: -.9 }); b.rect(-0, 3, 14, 1, D(5)); b.rect(1, 2, 12, 1, D(4)); b.brush({ ny: .3 }); b.rect(0, 4, 14, 1, D(2));
    b.brush({ ny: .1 }); b.rect(1, 19, 45, 2, D(1)); b.rect(1, 19, 45, 1, D(4)); b.brush({ nx: .6, ny: -.1 }); b.rect(45, 18, 2, 5, rampAt(RED, 5)); b.rect(0, 19, 1, 4, rampAt(RED, 3));
    b.brush({ nx: .5, ny: 0, emis: lit ? 125 : 60 }); b.rect(44, 14, 3, 3, 0xfff0b4); b.brush({ emis: 0, nx: 0 });
    for (const x of [8, 18, 28]) { b.brush({ ny: 0 }); b.disc ? b.disc(x + 3.5, 25, 4, D(2)) : 0; b.brush({ ny: -.5 }); for (let a = 0; a < 40; a++) { const t = a / 40 * 6.283; b.put(Math.floor(x + 3.5 + Math.cos(t) * 3.6), Math.floor(25 + Math.sin(t) * 3.6), D(5)); } b.brush({ ny: 0 }); b.rect(x + 3, 24, 2, 2, rampAt(RED, 5)); b.rect(x + 1, 25, 1, 1, rampAt(RED, 4)); b.rect(x + 5, 24, 1, 1, rampAt(RED, 4)); }
    b.rect(39, 25, 4, 4, D(3)); b.rect(40, 26, 2, 2, D(5)); return b;
  }
  const RAIL = DECK, LEN = 48 + 4 * 55, SP = 38; // px; px a second
  const cache = {}, done = {}; let buf, set, T0 = 0, X0 = 590, start = false, key = 'noon', smokeC, moving = true;
  // the front of the engine at time t: pulls away from the platform (`from` true) or is already rolling; comes round again
  const xAt = t => { const u = t - T0, run = (W + LEN + 60) / SP + 5; let x = X0 + (start ? (u < 4 ? SP / 8 * u * u : SP * (u - 2)) : SP * u); if (x > W + LEN + 40) x = -20 + SP * (((x - W - LEN - 40) / SP) % run); return Math.floor(x); };
  function drawTrain(t) {
    const y0 = RAIL - 30, b = buf; b.aux.fill(0, y0 * W * 4, (RAIL + 2) * W * 4); b.albedo.fill(0, y0 * W * 4, (RAIL + 2) * W * 4); const x = xAt(t);
    if (x > 0 && x < W + LEN) { b.blit(set.loco, x - 48, RAIL - 29, {}); for (let i = 0; i < 4; i++) b.blit(set.cars[i], x - 48 - (i + 1) * 55, RAIL - 24, {});
      const ph = Math.floor(x / 3) % 4, dy = [0, 2, 0, -2][ph], dx = [2, 0, -2, 0][ph]; b.brush({ z: .438, occ: 0, nx: 0, ny: -.5, ztest: false }); b.rect(x - 48 + 10 + dx, RAIL - 29 + 25 + dy, 24, 1, 0xcfd6e2); b.brush({ ztest: true }); }
    r.updateLayerRect('train', 0, y0, W, 32); return x;
  }
  // steam: one heaped mass in three tones, like the clouds, thinning by dropping whole clusters
  const top = new Float32Array(W * 100), SY = RAIL - 100;
  function smoke(t, x) { const b = buf, E = 5 / SP, N = 64, k1 = Math.floor(t / E), lx = SUN3[key][0] > 0 ? 1 : -1; b.aux.fill(0, SY * W * 4, (SY + 70) * W * 4); top.fill(-99); b.brush({ z: .446, occ: 0, emis: 0, ztest: false });
    for (let k = k1 - N; k <= k1; k++) { const age = t - k * E, xe = xAt(k * E); if (age < 0 || xe > deckEnd + 24 || xe < 60 || xe > x) continue; const u = age / (N * E), h = hash(k, 3, 5), h2 = hash(k, 4, 5);
      const R = (2.4 + 9.5 * Math.sqrt(u) * (.75 + .5 * h)), X = xe - 9 - age * 6 - h * 4, Y = RAIL - 33 - 40 * Math.pow(u, .8) - 12 * (h2 - .4) * u;
      for (let y = Math.floor(Y - R); y <= Y + R; y++) for (let i = Math.floor(X - R); i <= X + R; i++) { if (i < 0 || i >= W || y < SY || y >= SY + 98) continue; const dx = i - X, dy = y - Y, d = R * R - dx * dx - dy * dy; if (d < 0) continue; const nz = Math.sqrt(d), q = y - SY, j = q * W + i, tp = nz - k * .02; if (tp < top[j]) continue;
        if (u > .35 && ns(i / 6 + k1 * 0, y / 4) < (u - .35) * 1.5) continue; top[j] = tp; const v = (dx * lx * .16 - dy * .8) / R * .8 + (ns(i / 11 + age * .2, y / 7) - .5) * 1.7; b.brush({ nx: dx / R * .5, ny: dy / R * .6 - .3 }); b.put(i, y, smokeC[v > .35 ? 2 : v > -.2 ? 1 : 0]); } }
    b.brush({ ztest: true, nx: 0, ny: 0 }); r.updateLayerRect('train', 0, SY, W, 72); }
  return { camera: { x: 0, y: 0 }, W, H, xAt, pal: PALETTES,
    load: k => cache[k] ||= bake(k), has: k => !!done[k],
    show(k, o = {}) { const b = done[k]; key = k; buf = b.buffers.train; const l = k !== 'noon'; set = { loco: loco(l), cars: [0, 1, 2, 3].map(i => coach(i, l)) };
      smokeC = { noon: [0x9fb0ce, 0xccd4e2, 0xf0f0ec], dawn: [0xa79fc0, 0xd6bfc6, 0xf4dcc8], dusk: [0x7d6aa0, 0xb98aa8, 0xe8b0a4] }[k];
      if (o.t0 !== undefined) { T0 = o.t0; X0 = o.x0; start = !!o.start; } r.setLayers(b.layers); const env = ENV[k]; env.palette = opt && opt.palette === false ? null : (PALCACHE[k] ||= K.pal(PALETTES[k])); r.setEnvironment(env); },
    maskOf(k) { const b = done[k], c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H); for (let i = 0; i < W * H; i++) { const o = i * 4, sky = !b.buffers.bg.aux[o] && !b.buffers.play.aux[o] && !b.buffers.near.aux[o], cl = k === 'noon' && CLOUDS.noon.includes(b.buffers.sky.albedo[o] << 16 | b.buffers.sky.albedo[o + 1] << 8 | b.buffers.sky.albedo[o + 2]); d.data[o + 3] = sky && !cl ? 255 : 0; } g.putImageData(d, 0, 0); return c.toDataURL(); }, // dev: mask
    depart(t, x) { T0 = t; X0 = x; start = true; },
    restore() { this.show(key); },
    env: ENV, palette: () => PALCACHE[key], layers: () => done[key].layers, smokeC: () => smokeC, mode: { train: true, smoke: true, lamp: true }, set0(x, t = 0, st = false) { X0 = x; T0 = t; start = st; }, buffers: () => done[key].buffers, get buf() { return buf; }, get set() { return set; }, ns, hash, SUN3, clear() { buf.aux.fill(0); buf.albedo.fill(0); }, upload() { r.updateLayerRect('train', 0, 0, W, H); },
    render(r, t) { if (this.custom) { this.custom(t); } else { const x = this.mode.train ? drawTrain(t) : xAt(t); if (this.mode.smoke) smoke(t, x); } if (key !== 'noon' && this.mode.lamp) r.addLight({ x: 206, y: DECK - 31, color: hexToLinear(0xffb35c), intensity: key === 'dusk' ? .8 : .4, radius: 70, kind: 'point', soft: true }); } };
} };
const PALCACHE = {};
const PALETTES = { noon: '02030a1c1616071f213f070f191f330a25260d2d2b21273d4914161434361d2d552c3247153c374f291d1f3d4468131f1f38651b433d3a3a48343c541f494224474c26416e42424c7c161e234f484747514048632a51542556497f2d272d4c7c6b412f4d4d5317499f2d5b56794126295f4d991d2454555c4f5872903b2c2f6657a420265a5b611e57b2416b28326c5aa5302c62636a5a638139716634755b2866c2c1282d726b6f3c7c63a158333571b5b8433666718d3d82614b7f7c7a72744f862f4f8549c83d614288693478cece3e377c797682767c6b7b9b8a5dd4548d32508a81449168867f7a5d95337384a55193815f964bde466d8e8381458ad7519a6ddb5b41639c35579989768dafa06ce6978b8967a338f1514659a18b7d93b6f0517b58a77071a64f60a7896daa3aa0939067a59f8499bc60a0dd72b13cc68f7065af8ea99b968ba0c38cb04169b6937eb749b1a49994a8cb73b8a483be408cbe4b7ec25e87c078b9ac9f9cafd3bcaba689c64d92c54ed3ae359ac35b95c955c4b5a6a8bad990cf4e91cd7b9fbfe096d66597d752ccbeb0d8c07064d6d8b3c3e1aad4599fcce79ddb7ed4c5b7a7dd546bdee0b2dc5deaca33bfcde4dacbb7a5e381b1e45de0d1bdbfe55f75eae9c9d5e9f1d636c0ed55eddb7ee6d7cce5dac2d7dfeacfee72eadfceebe2cadce8f2cef1ecf1e9d5e4ecf3eeefeffbf8d1', dawn: '03040e0e0d160d2728252332102e2c15352f34303f28353e193c332c3b43651a1d1f4639324148593a2f3248497a2020254f3d3f465285121736514c444e562b5841534f626f48353a5b4f4657593d61249e1c193a634f4361575f57664469264c655f396c49416a547f5542665e6f4b7028b02e284c6d5d5f686b7560674a725a6c6675537729bc302a487856577367716c7a547b635b7f2b816c6e776a944f805dd12724617f468f53bf70787a7b73805c826962862c578764837983877786bb603d90767777807fe32d28d844314d899e5b7fc0698e2e658d6c5f91626d90478a7f8ae33e619b7d7c8b809a7b8a82f0342a759631679869e5523695868d8688b4a58581769c54829487719c7399899c599da87f9f3381a04ca18e93b08d877d97cc889f88aa8fa588a83585aa529c97bca99a9c63aeb28eae4fbc988caf9bacd79236a09ec29baa7dee814cfc6d8499b13979b77d8eacbdec8e5fc7a092c09fb16cbebba5b67e9dbc55a3aed3adbc43d1a7957fc689a1c151c2abbabdb0cad5aab5afc280dbaf97d7b0a1b9b6dab8c7467bcec473c8fcecb42dcfb6c2b7ce5dadc7cae2b9a1e3b6b7c9bfd5afd646bdd35ee9c2a7d7c5d4fdc04eecc2bcd0d961eec8a4e2cbcac1e34bdeceddc5dad5d7df66edd0b1f3d387f1d4a1e4d4def3d9c1ddee54ebdde3f3e0b7fee868f1e4e5fef08bf9ece1fef6aefdf9ec', dusk: '02020b04111a07181f1819260c1f221a1e2a11262524212e1c252d172d282927321f2c302c2d352a226623342f3b2d3a2e353726393143313f253f2e31403745394329453337442a493a517b0d1143307c5f392b354c39484542404c2d54357e5941475342584453224d4f453b563c4b53315b496096181430547e664472683c8a674b554d5c22545b3662544f64506443613f7b4c36555f4953632271515a43617f675c51794e746e576b59682351694561662d833f9baf271f715f55606c247e5b616c66538e594156724487577794488a9b45854770867a6174677227786957c32b228c6063845c91606c9965774d70762b945d7d787458836b779567677a7d2ba36278d52e4e54828c8b784dda3323a06b699c7064906d9e957279808432bf587eb1697baa726dc961396d8f61ea39248f8833a7709e96854e609092a27b7db07971a8779b8c902fb47881c76f81979142b97e74ac8582929830a194346a9e979490a3dc6e6ac28376bd8684bb85a2e66f6a9ba132da7a85c9897bae9d35cc898e7aaf73c58ca3fc6b7fd28f7ef27e48e38d23b0a93e98b33cd2998eee8c5bb1a6aaeb8c7edd9781c6ab497fc083d79ba9e59f88a8c240f3a33ce2a7aceda889c8b9b1b6cd407bcafcecb297eeb388ecb5b4f3c36df1beb3c3da47f3c490f3c97df2cdb1d5e450f3d4a2fde06bebef51f9e6d8feee86fef4aafdf8e9' };
