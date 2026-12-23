window.SCENE = { W: 800, H: 280, WORLD: 2880, first: 'day', make(PX, r, opt) {
  const W = 2880, H = 280, S = 50, FLOOR = 234, RW = 480, X0 = 240, K = KIT(PX), { ns, fbm, ridged, ss, hash } = K, { rampFrom, rampAt, Z } = PX;
  const TR = TRACE(PX, { S, FLOOR }), { box, cyl, ell, pane, at } = TR, GROUND = 0xa8e4e2, cxOf = i => X0 + RW * i + RW / 2;
  const mul = (c, f) => { const a = v => Math.max(0, Math.min(255, Math.round(v * f))); return a(c >> 16 & 255) << 16 | a(c >> 8 & 255) << 8 | a(c & 255); };
  const ln = (v, s, w) => Math.floor(v / s) !== Math.floor((v + w) / s);
  let layers, back;
  // ---- the hillside outside, in autumn: one picture behind every window
  const VW = 480, VH = 280, V = { px: new Uint32Array(VW * VH) };
  function* view(due) {
    const pb = new PX.PixelBuf(VW, VH), SKY = [0x7fb7e6, 0x9ccaee, 0xbcdff4, 0xdcf0f6], HILL = rampFrom([0x3c4f7c, 0x6c84a8, 0x9fb6c6, 0xc8d6d0], 8), GRASS = rampFrom([0x2f5a34, 0x5a8c3c, 0x97b44a, 0xd4d070], 9);
    const LEAF = [rampFrom([0x5c1c1c, 0x9c3420, 0xd8582a, 0xf49a4a], 7), rampFrom([0x6c3c14, 0xb06c1c, 0xe8a42c, 0xfcd868], 7), rampFrom([0x24402c, 0x47703a, 0x86a04a, 0xc8cc70], 7), rampFrom([0x702418, 0xb84a24, 0xec8038, 0xfcc068], 7)];
    PX.skyGradient(pb, 0, 0, VW, 190, SKY, { seam: 4, warp: 5, seed: 2 }); const cam = { W: VW, H: VH, f: 420, hy: 158, cx: 240 }, sun = [-.6, .6, -.5];
    const lam = C => { const l = Math.hypot(...sun); return C.key ? -1.6 : Math.round((C.nx * sun[0] - C.ny * sun[1] - C.nz * sun[2] * -1) / l * 3.4 - 1.4); };
    yield* K.terrain(pb, cam, { x0: -3800, x1: 3800, z0: 2300, z1: 5200, n: 300, h: (x, z) => -60 + 900 * ridged(x / 1700 + 2.2, z / 1700, 5) * ss(2300, 3600, z) + 120 * fbm(x / 300, z / 300, 3), sun, due, reach: 20, pen: 5, zd: () => .8, paint: C => rampAt(HILL, 4 + lam(C)) });
    const near = (x, z) => -30 + 210 * ss(200, 1700, Math.abs(x + 120) * .8 + z * .75) * (.55 + .6 * fbm(x / 420 + 7, z / 420, 4)) + 14 * fbm(x / 60, z / 60, 2);
    const T = yield* K.terrain(pb, cam, { x0: -1500, x1: 1500, z0: 60, z1: 2300, n: 360, h: near, sun, due, reach: 20, pen: 4, zd: () => .7, paint: C => rampAt(GRASS, 4 + lam(C) + (ns(C.x / 7, C.z / 16) > .62 ? 1 : ns(C.x / 5 + 40, C.z / 12) > .7 ? -1 : 0)) });
    const L = []; for (let i = 0; i < 2600; i++) { const z = 330 + 1950 * Math.pow(hash(i, 1, 7), .8), x = (hash(i, 2, 7) - .5) * 1.25 * z; if (fbm(x / 200, z / 200, 2) < .34) continue; L.push([z, x, i]); } L.sort((a, b) => b[0] - a[0]);
    for (const [z, x, i] of L) { const p = T.project(x, z), sx = Math.round(p[0]), sy = Math.round(p[1]), R = Math.max(1.5, (10 + 8 * hash(i, 3, 1)) * p[2]); if (sx < -9 || sx >= VW + 9 || sy < 0 || sy >= VH + 20) continue; const d = T.dist[Math.min(VH - 1, sy) * VW + Math.max(0, Math.min(VW - 1, sx))]; if (d && z > d * 1.12 + 40) continue; crown(pb, sx, sy, R, LEAF[hash(i, 4, 1) * 4 | 0], i, z > 1300 ? 1 : 0); if (due()) yield; }
    for (let i = 0; i < VW * VH; i++) V.px[i] = pb.albedo[i * 4] << 16 | pb.albedo[i * 4 + 1] << 8 | pb.albedo[i * 4 + 2];
  }
  // a broadleaf crown: lobes with a lit upper left and a dark foot
  function crown(pb, x, y, R, ramp, sd, haze, z = .69) { const cy = y - R * 1.15; pb.brush({ z, ztest: false, occ: 0, nx: 0, ny: 0, emis: 0 }); if (R > 4 && z > .6) for (let k = 0; k < R * .8; k++) pb.put(x, y - k, 0x4a3428);
    for (let j = -Math.ceil(R); j <= R; j++) for (let i = -Math.ceil(R * 1.1); i <= R * 1.1; i++) { const u = i / (R * 1.08), v = j / R, d = u * u + v * v + (ns((x + i) / 3.1 + sd, (cy + j) / 3.1) - .5) * .55; if (d > 1) continue;
      const l = -u * .55 - v * .8 + (ns((x + i) / 2.6 + sd * 3, (cy + j) / 2.3) - .5) * 1.5; pb.put(x + i, Math.round(cy + j), rampAt(ramp, 3 + haze + (l > .75 ? 2 : l > .2 ? 1 : l < -.55 ? -2 : l < -.1 ? -1 : 0))); } }
  const outside = (m, f = 1) => { m.em = 1; const sx = Math.max(0, Math.min(VW - 1, Math.round(240 + S * 7 * (m.x + m.dx / m.dz * 0) / (7 + m.z)))), sy = Math.max(0, Math.min(VH - 1, Math.round(FLOOR - S * (1.5 + (m.y - 1.5) * 7 / (7 + m.z))))); const c = V.px[sy * VW + sx]; return f === 1 ? c : mul(c, f); };
  // ---- materials
  const wood = (c, dir, w = .16, o = {}) => m => { const a = dir === 'x' ? m.y : dir === 'v' ? (Math.abs(m.nx) > .5 ? m.z : m.x) : dir === 'z' ? m.x : m.z, b = dir === 'x' ? m.x : dir === 'v' ? m.y : dir === 'z' ? m.z : m.x, i = Math.floor(a / w), n = hash(i, 3, 7), g = ns(b * 2.4 + i * 9, a * 26);
    if (o.gl) m.gl = o.gl; if (ln(a, w, m.px)) return mul(c, .62); return mul(c, (n > .7 ? 1.1 : n < .25 ? .88 : 1) * (g > .66 ? .9 : g < .24 ? 1.08 : 1)); };
  const flat = c => () => c, plaster = c => m => mul(c, ns(m.x * 1.3 + m.z, m.y * 1.7) > .62 ? 1.05 : 1);
  const tile = (c, g, s = .15, o = {}) => m => { const a = Math.abs(m.nx) > .5 ? m.z : m.x, b = Math.abs(m.ny) > .5 ? m.z : m.y; m.gl = o.gl || 0; if (ln(a, s, m.px) || (ln(b, s, m.px * (Math.abs(m.ny) > .5 ? 2.4 : 1)))) return g; const n = hash(Math.floor(a / s), Math.floor(b / s), o.sd || 5); return o.alt && n > .8 ? o.alt : mul(c, n > .72 ? 1.05 : n < .16 ? .93 : 1); };
  const stone = (c, sx = .7, sy = .28) => m => { const j = Math.floor(m.y / sy), a = m.x + (j & 1 ? sx * .4 : 0) + hash(j, 2, 3) * .3, i = Math.floor(a / sx), n = hash(i, j, 9); if (ln(m.y, sy, .021) || ln(a, sx, .021)) return mul(c, .55); return mul(c, .86 + .28 * n + (ns(m.x * 9, m.y * 12) - .5) * .16); };
  const lampM = c => m => { m.em = 2; return m.ny > .35 ? 0xe9a94a : m.ny < -.3 || (Math.abs(m.nz) > .1 && m.nx < .45 && m.nx > -.6) ? 0xfffbe6 : 0xffdc8c; };
  // a side wall with a doorway toward the next room; the light beyond is that room's
  const sideWall = (inner, beyond, trim, open = [.95, 2.45, 2.25]) => m => { const [a, b, h] = open; if (m.z > a && m.z < b && m.y < h && m.y > 0) { m.em = 1; const k = ss(b, a, m.z), up = m.y / h; return beyond(m, k, up); } if (m.z > a - .1 && m.z < b + .1 && m.y < h + .1) return trim; return inner(m); };
  const glow = (c1, c2) => (m, k, u) => (u < .06 ? c1 : (u + k * .3 + (PX.hash2(m.sx & 3, m.sy & 3, 1) - .5) * .12) > .72 ? c2 : c1);
  const TEAL = 0x2f9c94, WHITE = 0xf4f3ea, HONEY = 0xd99a58, OAK = 0xb97842, DARKW = 0x7a4a2c, CEDAR = 0xe3ad6c, YEL = 0xffcf24, VERM = 0xe8492c, BLUE = 0x2b5da8, STONEC = 0x9aa3a8;
  const DAY = [1, 1.02, 1.06], WARM = [1, .70, .42];
  const window4 = (x0, x1, y0, y1, frame, nx, ny, wall, f = 1) => m => { if (m.x > x0 && m.x < x1 && m.y > y0 && m.y < y1) { const w = (x1 - x0) / nx, h = (y1 - y0) / ny, a = (m.x - x0) % w, b = (m.y - y0) % h, e = .045; if (a < e || a > w - e || b < e || b > h - e) return frame; return outside(m, f); } if (m.x > x0 - .1 && m.x < x1 + .1 && m.y > y0 - .1 && m.y < y1 + .1) return frame; return wall(m); };
  const beams = (c, d) => m => { if (((m.x + 50) % 1.2) < .22) { return d; } return wood(c, 'z', .3)(m); };
  const R0 = { x0: -4.7, x1: 4.7, y0: 0, y1: 3.3, z0: -.001, z1: 5 };
  // ---- 1 shoes
  const shoesFloor = m => { if (m.x < -1.35) { m.gl = .1; const j = Math.floor(m.z / .6), a = m.x + (j & 1) * .3; if (ln(a, .75, m.px) || ln(m.z, .6, m.px * 2)) return 0x6f7f86; return mul(0xa3b2b4, .92 + .16 * hash(Math.floor(a / .75), j, 4)); } return wood(HONEY, 'z', .22)(m); };
  const locker = m => { const a = m.x + .55, b = m.y - .34, s = .36, i = Math.floor(a / s), j = Math.floor(b / s), u = a - i * s, v = b - j * s; if (m.nz > -.5) return DARKW; if (u < .03 || v < .03) return 0x8a5630; const n = hash(i, j, 17); if (n > .86) return v < .12 ? 0x553a2c : 0x3c2a26;
    if (u > .25 && u < .30 && v > .15 && v < .22) return n < .4 ? VERM : 0xf6d878; return mul(CEDAR, .94 + .12 * hash(i, j, 3)); };
  const shoe = (x, z, c, y = 0) => [ell(x, y + .05, z, .13, .06, .055, flat(c)), ell(x, y + .05, z + .14, .13, .06, .055, flat(c)), ell(x - .06, y + .09, z, .055, .06, .05, flat(c)), ell(x - .06, y + .09, z + .14, .055, .06, .05, flat(c))];
  const cabin = m => { const a = m.x - 2.62, w = 1.0, i = Math.floor(a / w), u = a - i * w; if (i < 0 || i > 1 || m.y > 2.3) return wallA(m); if (u < .07 || u > .93 || m.y > 2.22) return DARKW; if (m.y > 1.95) return 0x3c2a26; if (u > .8 && u < .86 && m.y > 1.05 && m.y < 1.17) return 0xf6d878; return ln(m.y, .13, m.px) ? 0x9a6234 : mul(CEDAR, .96); };
  const wallA = m => m.y < 1.05 ? (m.y > 1 ? DARKW : wood(OAK, 'v', .2)(m)) : plaster(0xf3ead2)(m);
  const rooms = [
    { ...R0, amb: [.50, .53, .60], face: { floor: shoesFloor, top: beams(0xc08a54, DARKW), back: window4(-4.1, -1.9, 1.2, 2.7, DARKW, 4, 2, cabin), right: sideWall(wallA, glow(0x8fd2cc, 0xd6f2ea), DARKW), left: m => { if (m.z > .8 && m.z < 3.4 && m.y < 2.6) { const e = (m.z - .8) % .65; if (e < .05 || m.y % 1.3 < .05) return DARKW; m.em = 1; return m.y > 1.6 ? 0xeaf6fa : 0xcfe6ee; } return wallA(m); } },
      lights: [...pane(-4.6, -4.6, .3, 2.5, .9, 3.3, 1, 0, 0, DAY, 9, 3, 3), ...pane(-4, -2, 1.3, 2.6, 4.95, 4.95, 0, 0, -1, DAY, 5, 3, 2), [1.2, 2.55, 2.2, ...WARM, 1.5], [3.6, 2.55, 2.6, ...WARM, 1.2]],
      prims: [box(-1.35, 0, 0, 4.7, .2, 5, m => m.ny > .5 ? wood(HONEY, 'z', .22)(m) : wood(DARKW, 'x', .1)(m)), box(-.55, .2, 4.35, 2.33, 2.36, 5, locker), box(-.65, 2.36, 4.25, 2.43, 2.44, 5, flat(DARKW)),
        box(-.75, .56, 2.9, .95, .64, 3.35, wood(CEDAR, 'x', .1)), box(-.65, .2, 2.95, -.55, .56, 3.3, flat(OAK)), box(.75, .2, 2.95, .85, .56, 3.3, flat(OAK)),
        box(2.75, .2, 3.0, 4.7, 1.22, 3.5, m => m.ny > .5 ? CEDAR : m.y > 1.12 ? DARKW : wood(0xc9844a, 'v', .24)(m)), box(2.65, 1.22, 2.92, 4.7, 1.28, 3.58, flat(CEDAR)),
        ...[0, 1, 2, 3, 4].map(i => cyl(2.95 + i * .14, 3.2, .05, 1.28, 1.42 + (i % 2) * .05, flat([YEL, TEAL, CEDAR, TEAL, WHITE][i]))), box(4.0, 1.28, 3.1, 4.4, 1.44, 3.4, flat(WHITE)), box(3.98, 1.44, 3.08, 4.42, 1.52, 3.42, flat(0xf0bc54)),
        ...shoe(1.35, 3.6, 0x6e3a22, .2), ...shoe(1.8, 3.9, 0x3c4a3c, .2), ...shoe(2.2, 3.9, 0x9a5a2c, .2), box(-3.3, 0, 1.2, -1.75, .03, 2.7, m => ln(m.x, .12, m.px) ? 0x2f6a5c : 0x3f8a74),
        cyl(-1.75, 4.6, .16, 0, .6, wood(0x3f6f9c, 'v', .1)), cyl(-1.8, 4.6, .02, .5, 1.05, flat(YEL)), cyl(-1.7, 4.55, .02, .5, 1.0, flat(0x1f3d63)), ell(-1.8, .72, 4.6, .05, .25, .05, flat(YEL)), ell(-1.7, .74, 4.55, .05, .24, .05, flat(0x25508a)),
        cyl(1.2, 2.2, .012, 2.6, 3.3, flat(0x3a2a22), 1), ell(1.2, 2.52, 2.2, .24, .16, .24, lampM(0xffe9b0), 1), cyl(3.6, 2.6, .012, 2.6, 3.3, flat(0x3a2a22), 1), ell(3.6, 2.52, 2.6, .24, .16, .24, lampM(0xffe9b0), 1),
        cyl(-4.35, 4.5, .22, 0, .42, flat(0xd8623a)), ell(-4.35, .85, 4.5, .34, .42, .34, m => ns(m.x * 14, m.y * 14 + m.z * 9) > .5 ? 0x4f9a4c : 0x2f6e40)] },
    // ---- 2 wash
    { ...R0, amb: [.44, .50, .53], face: { floor: m => { return tile(0xb9d8d2, 0x86aeab, .3, { gl: .22, sd: 3 })(m); }, top: m => { if (((m.x + 50) % 1.6) < .1) return 0xb8d4d0; return 0xeaf4f0; },
        back: m => { if (m.y > 2.35 && m.y < 3.1 && Math.abs(m.x) < 4.4) { const a = (m.x + 4.4) % 1.1; if (a < .06 || m.y < 2.41 || m.y > 3.04) return 0x4c7f80; m.em = 1; return ns(m.x * 3, m.y * 3) > .55 ? 0xe6f7f4 : 0xd2efee; } if (m.y > 1.95 && m.y < 2.1) return tile(0x1f7f7c, 0x17605f, .15)(m); if (m.y < .3) return tile(TEAL, 0x1f716c, .15)(m); return tile(WHITE, 0xc3d9d4, .15, { gl: .06 })(m); },
        right: sideWall(m => m.y > 1.95 && m.y < 2.1 ? 0x1f7f7c : m.y < .3 ? tile(TEAL, 0x1f716c, .15)(m) : tile(WHITE, 0xc3d9d4, .15, { gl: .06 })(m), glow(0xc98a50, 0xf2cf94), 0xcfe3dd), left: sideWall(m => m.y > 1.95 && m.y < 2.1 ? 0x1f7f7c : m.y < .3 ? tile(TEAL, 0x1f716c, .15)(m) : tile(WHITE, 0xc3d9d4, .15, { gl: .06 })(m), glow(0xc98a50, 0xe9b878), 0xcfe3dd) },
      lights: [...pane(-4.3, 4.3, 2.45, 3.0, 4.95, 4.95, 0, -.5, -.86, DAY, 12, 6, 1), [-2, 3.05, 1.6, 1, .95, .84, 1.3], [2, 3.05, 1.6, 1, .95, .84, 1.3]],
      prims: [...[-3.4, -2, -.6, .8].flatMap((x, i) => [box(x - .42, 1.12, 4.9, x + .42, 1.8, 5, m => { if (m.nz > -.5 || m.x < x - .38 || m.x > x + .38 || m.y < 1.16 || m.y > 1.76) return 0x5f8f90; m.gl = .5; return 0x9fd4dc; }), box(x - .5, .62, 4.62, x + .5, .7, 5, flat(WHITE)), box(x - .06, .78, 4.8, x + .06, .86, 5, flat(0xdfe8ea)), box(x - .025, .7, 4.72, x + .025, .8, 4.84, flat(0xb6c6cc)),
          cyl(x + .3, 4.75, .05, .7, .92, flat([YEL, TEAL, 0xd98a3c, TEAL][i])), cyl(x + .18, 4.76, .045, .7, .86, flat(WHITE)), cyl(x, 4.1, .19, .26, .32, flat(CEDAR)), cyl(x, 4.1, .16, 0, .26, wood(OAK, 'v', .08)), ...(i % 2 ? [cyl(x + .42, 4.0, .2, 0, .2, flat(YEL))] : [])]),
        // the visitor's place, nearer to us
        box(1.72, 0, 1.0, 1.98, 1.35, 2.7, m => m.ny > .5 ? WHITE : m.y > 1.2 ? tile(0x1f7f7c, 0x17605f, .15)(m) : tile(WHITE, 0xb7d2cd, .15)(m)), box(1.5, .78, 1.75, 1.72, .84, 1.85, flat(0xc8d6da)), box(1.5, .68, 1.76, 1.55, .8, 1.84, flat(0xa9bcc2)),
        cyl(1.35, 1.8, .24, 0, .2, m => m.ny > .5 ? 0xbfeef0 : YEL), cyl(1.86, 1.2, .06, 1.35, 1.6, flat(YEL)), cyl(1.86, 1.4, .05, 1.35, 1.54, flat(TEAL)), cyl(1.86, 2.4, .06, 1.35, 1.58, flat(WHITE)),
        // the tub stack, rinsed and upside down
        ...[[-4.2, 0], [-3.72, 0], [-3.24, 0], [-3.96, .21], [-3.48, .21], [-3.72, .42]].map(([x, y]) => cyl(x + .1, 2.95, .22, y, y + .2, m => m.ny > .5 ? 0xffe27a : m.y - y < .04 ? 0xffe27a : YEL)),
        cyl(3.4, 4.3, .2, 0, .3, wood(OAK, 'v', .08)), cyl(3.4, 4.3, .22, .3, .36, flat(CEDAR)), box(3.0, 1.5, 4.9, 4.2, 1.56, 5, flat(0x7fa6a6)), ...[0, 1, 2].map(i => box(3.05 + i * .02, 1.56 + i * .1, 4.72, 3.5 - i * .02, 1.65 + i * .1, 5, m => ln(m.y, .1, m.px) ? 0xa8742c : [0xf0bc54, 0xead4a8, 0xf0bc54][i])), ...[0, 1].map(i => box(3.68, 1.56 + i * .1, 4.72, 4.12, 1.65 + i * .1, 5, flat([0xead4a8, 0xd98a3c][i])))] },
    // ---- 3 soak
    { ...R0, y0: -.95, pool: true, amb: [.50, .52, .52], face: { floor: m => poolBody(m), top: beams(0xcf955a, 0x8a5430),
        back: window4(-3.1, 3.5, .75, 2.75, DARKW, 5, 1, m => m.y < -.08 ? poolBody(m) : m.y < .5 ? stone(STONEC, .5, .2)(m) : wood(CEDAR, 'x', .2)(m)),
        right: sideWall(m => m.y < -.08 ? poolBody(m) : wood(CEDAR, 'x', .2)(m), glow(0x9dc4b4, 0xdff0ea), DARKW, [.95, 2.45, 2.15]), left: sideWall(m => m.y < 0 ? poolBody(m) : wood(CEDAR, 'x', .2)(m), glow(0xb9dcd6, 0xe8f8f2), DARKW) },
      lights: [...pane(-3, 3.4, .8, 2.7, 4.95, 4.95, 0, 0, -1, DAY, 20, 5, 2), [-3.7, 2.2, 3, ...WARM, .8], [4.0, 2.0, 1.4, ...WARM, .8]],
      prims: [box(-4.7, -.95, 0, -2.75, 0, 5, m => m.ny > .5 ? wood(HONEY, 'z', .2, { gl: .08 })(m) : m.y > -.1 ? DARKW : tile(TEAL, 0x1f716c, .15)(m)), box(4.45, -.95, 0, 4.7, .0, 5, m => m.ny > .5 ? 0x9aa3a8 : poolBody(m)), box(-2.75, -.95, 4.6, 4.45, .04, 5, stone(STONEC, .45, .2)),
        box(-2.75, -.95, .002, 4.45, -.1, 4.6, m => water(m)),
        ell(3.9, .1, 4.2, .75, .6, .6, m => rock(m)), ell(3.2, 0, 4.5, .6, .42, .5, m => rock(m)), ell(4.5, .15, 3.7, .5, .45, .7, m => rock(m)), box(2.75, .52, 4.0, 3.9, .6, 4.16, wood(OAK, 'x', .1)), box(2.75, .6, 4.0, 3.9, .68, 4.03, flat(DARKW)),
        box(-4.3, 1.55, 2.9, -4.25, 1.6, 3.9, flat(DARKW), 1), cyl(-3.4, 4.2, .2, 0, .32, m => m.ny > .5 ? 0x9fe0dc : wood(OAK, 'v', .08)(m)), cyl(-4.2, 3.2, .16, 2.1, 2.45, lampM(0xffe2a0), 1), cyl(4.4, 1.0, .14, 1.9, 2.25, lampM(0xffe2a0), 1),] },
    // ---- 4 cool down
    { ...R0, x0: -4.7, x1: 40, z1: 60, amb: [.62, .68, .76], face: { floor: outside, back: outside, right: outside, top: m => m.x < 4.75 && m.z < 3.6 ? beams(0xb9814c, 0x6f452a)(m) : outside(m), left: m => m.z > 3.7 ? outside(m) : sideWall(wood(OAK, 'x', .2), glow(0xe0b070, 0xffe2a8), DARKW, [.95, 2.45, 2.15])(m) }, sun: null,
      lights: [...pane(-4.4, 4.4, .6, 2.9, 5.5, 5.5, 0, 0, -1, DAY, 18, 6, 2), ...pane(4.6, 4.6, .4, 2.8, .4, 3.4, -1, 0, 0, DAY, 7, 2, 2)],
      prims: [box(-4.7, -.2, 0, 4.7, .004, 3.7, m => m.ny > .5 ? wood(0xc79a68, 'z', .2)(m) : wood(DARKW, 'x', .1)(m)), box(-4.7, 2.98, 3.5, 4.7, 3.3, 3.7, wood(OAK, 'x', .16)), ...[-2.0, 1.2, 4.5].map(x => box(x - .09, 0, 3.5, x + .09, 3, 3.68, wood(OAK, 'v', .09))),
        box(-4.7, .86, 3.54, 4.5, .94, 3.64, flat(HONEY)), box(-4.7, .3, 3.56, 4.5, .36, 3.62, flat(OAK)), ...Array.from({ length: 23 }, (_, i) => box(-4.5 + i * .4, .36, 3.57, -4.46 + i * .4, .86, 3.61, flat(HONEY))),
        box(-1.3, .4, 2.0, 1.1, .48, 2.55, wood(CEDAR, 'x', .12)), box(-1.15, 0, 2.1, -1.0, .4, 2.5, flat(OAK)), box(.8, 0, 2.1, .95, .4, 2.5, flat(OAK)), box(-1.3, .98, 2.5, 1.1, 1.06, 2.56, flat(CEDAR)), box(-1.3, .78, 2.5, 1.1, .86, 2.56, flat(CEDAR)), box(-1.2, .48, 2.5, -1.12, 1.06, 2.56, flat(OAK)), box(.92, .48, 2.5, 1.0, 1.06, 2.56, flat(OAK)),
        cyl(2.9, 2.3, .55, 0, .78, m => m.ny > .5 ? (Math.hypot(m.x - 2.9, m.z - 2.3) > .46 ? CEDAR : ns(m.x * 5, m.z * 9) > .6 ? 0xe8fbff : 0x7fc4dc) : Math.abs(m.y - .2) < .035 || Math.abs(m.y - .62) < .035 ? 0x5b6468 : wood(HONEY, 'v', .12)(m)), cyl(3.62, 1.5, .16, 0, .24, flat(TEAL)),
        box(-3.5, 1.72, 2.95, -2.3, 1.76, 2.99, flat(DARKW)), box(-3.5, 0, 2.95, -3.45, 1.72, 2.99, flat(DARKW)), box(-2.35, 0, 2.95, -2.3, 1.72, 2.99, flat(DARKW))] },
    // ---- 5 rest
    { ...R0, amb: [.44, .36, .33], face: { floor: m => Math.hypot((m.x + .4) / 3.1, (m.z - 2.1) / 1.35) < 1 ? (Math.hypot((m.x + .4) / 2.9, (m.z - 2.1) / 1.18) > 1 ? 0xf2d9a0 : ln(m.x + m.z, .5, m.px * 2) ? 0xa92f2a : 0xc8402f) : wood(0xb87642, 'z', .22, { gl: .07 })(m), top: beams(0xb67c48, 0x6e4228), back: window4(-3.9, -2.1, 1.0, 2.6, DARKW, 3, 2, m => m.y < 1 ? (m.y > .95 ? DARKW : wood(OAK, 'v', .2)(m)) : plaster(0xf0cf98)(m), .82),
        right: m => m.y < 1 ? (m.y > .95 ? DARKW : wood(OAK, 'v', .2)(m)) : plaster(0xf0cf98)(m), left: sideWall(m => m.y < 1 ? (m.y > .95 ? DARKW : wood(OAK, 'v', .2)(m)) : plaster(0xf0cf98)(m), glow(0xb7d8dc, 0xe6f4f4), DARKW) },
      lights: [...pane(-3.8, -2.2, 1.1, 2.5, 4.95, 4.95, 0, 0, -1, DAY, 5, 2, 2), [-1.35, 1.78, 3.2, 1, .66, .36, 2], [2.75, 1.78, 3.0, 1, .66, .36, 2], [.7, 2.62, 1.4, 1, .72, .44, 2.6], [3.9, .5, 3.1, 1, .45, .2, 1]],
      prims: [...chair(-.9, 1.55, 2.5, 0x2f7f86), ...chair(1.35, 1.75, 2.6, 0xe0a23a), ...chair(3.0, 1.2, 2.1, 0x2f7f86),
        cyl(.2, 1.9, .36, .46, .52, flat(CEDAR)), cyl(.2, 1.9, .05, 0, .46, flat(DARKW)), cyl(.08, 1.9, .09, .52, .86, m => m.y < .74 ? 0x9adbe4 : 0xe2f6f8), cyl(.33, 1.8, .045, .52, .66, flat(0xc6eef2)), cyl(.42, 2.0, .045, .52, .66, flat(0xc6eef2)),
        cyl(-1.35, 3.5, .02, 0, 1.6, flat(0x3c2a22), 1), cyl(-1.35, 3.5, .14, 0, .04, flat(0x3c2a22)), cyl(-1.35, 3.5, .24, 1.6, 1.98, lampM(0xffe6a4), 1), cyl(2.75, 3.3, .02, 0, 1.6, flat(0x3c2a22), 1), cyl(2.75, 3.3, .14, 0, .04, flat(0x3c2a22)), cyl(2.75, 3.3, .24, 1.6, 1.98, lampM(0xffe6a4), 1),
        cyl(.7, 1.4, .012, 2.7, 3.3, flat(0x3a2a22), 1), ell(.7, 2.62, 1.4, .26, .17, .26, lampM(0xfff0c0), 1),
        box(-.8, 0, 4.55, 2.1, 2.1, 5, m => shelf(m)), box(-.9, 2.1, 4.5, 2.2, 2.17, 5, flat(DARKW)), box(-.5, 2.17, 4.7, -.1, 2.42, 4.95, flat(TEAL)), cyl(1.5, 4.75, .11, 2.17, 2.5, flat(VERM)), ell(1.5, 2.68, 4.75, .2, .22, .18, m => ns(m.x * 16, m.y * 16) > .45 ? 0x5fa04e : 0x35703e),
        // tiled stove
        box(3.75, 0, 3.4, 4.7, 1.7, 4.5, m => { if (m.nz < -.5 && m.x > 3.95 && m.x < 4.5 && m.y > .28 && m.y < .72) { if (m.x < 4.0 || m.x > 4.45 || m.y < .33 || m.y > .67) return 0x33262a; m.em = 1; return ns(m.x * 11, m.y * 8) > .5 ? 0xffc04a : 0xf0702a; } return tile(0x2f9c94, 0x1d6a66, .19, { gl: .1, alt: 0xf4ead0 })(m); }), box(3.68, 1.7, 3.33, 4.7, 1.8, 4.57, flat(WHITE)), cyl(4.2, 3.95, .1, 1.8, 3.3, flat(0x4a4450)),
        ...(() => { const c = [2.95, 2.3]; return [cyl(-3.0 + 0 * c[0], 4.4, .2, 0, .4, flat(BLUE)), ell(-3.0, .95, 4.4, .42, .55, .35, m => ns(m.x * 11 + m.z * 5, m.y * 9) > .5 ? 0x57964a : 0x2f6a3c)]; })()] },
  ];
  function chair(x, z, w, c) { const m = m => ln(m.y + m.z * .3, .3, m.px) ? mul(c, .8) : c, a = .36; return [box(x - a, .1, z, x + a, .44, z + .75, m), box(x - a, .44, z + .58, x + a, 1.18, z + .8, m), box(x - a - .12, .1, z, x - a, .66, z + .8, flat(mul(c, .9))), box(x + a, .1, z, x + a + .12, .66, z + .8, flat(mul(c, .9))), box(x - a - .1, 0, z + .04, x - a, .1, z + .12, flat(DARKW)), box(x + a, 0, z + .04, x + a + .1, .1, z + .12, flat(DARKW))]; }
  function shelf(m) { if (m.nz > -.5) return OAK; const j = Math.floor((m.y - .06) / .5), v = m.y - .06 - j * .5, u = m.x + .8; if (v < .05 || m.y < .06 || (u % .95) < .05) return OAK; const i = Math.floor(u / .062), n = hash(i, j, 12), hgt = .24 + .16 * n; if (hash(Math.floor(u / .5), j, 4) > .82) return 0x5a3a26; if (v > .05 + hgt) return 0x4c3022; if (ln(u, .062, .008)) return 0x3c2a26; return [0xb8402e, 0x2d6a86, 0xe0b040, 0x3d8a6a, 0xe9dcc0, 0x7a3f58, 0x2f4478][n * 7 | 0]; }
  function rock(m) { const n = fbm(m.x * 3.1 + m.z, m.y * 3.7 + m.z * 2, 3); return mul(0x8d8f98, n > .58 ? 1.2 : n < .42 ? .74 : 1); }
  function poolBody(m) { m.em = .25; return tile(0x3fc0b4, 0x2a968e, .2)(m); }
  // the pool: from above it mirrors the room over teal; in the front section one looks into it
  function water(m) {
    if (m.ny > .5) { m.nx = (ns(m.x * 3.1, m.z * 5) - .5) * .07; m.nz = (ns(m.x * 4 + 9, m.z * 9) - .5) * .10; const l = Math.hypot(m.nx, 1, m.nz); m.nx /= l; m.ny = 1 / l; m.nz /= l; m.gl = .34; m.em = .3; return 0x2fb3aa; }
    const y = m.y + .1, x = m.x; m.em = 1; // section: steps, bathers' bench, tiles and falling light, darker with depth
    const step = x < -1.95 ? (x < -2.35 ? -.28 : -.55) : x > 3.75 ? -.45 : -.76; if (y < step) { const ed = y > step - .035; return ed ? 0x8fe6d6 : tile(0x238c88, 0x1a6f70, .15)({ ...m, x, y: m.y, ny: 0, nx: 0 }); }
    const k = -y / .8, w = fbm(x * 1.6 + y * 1.2, y * .5 + 3, 3), v = k + (w - .5) * .55 + (hash(m.sx & 3, m.sy & 3, 2) - .5) * .06; return y > -.03 ? 0xd8fff2 : v < .2 ? 0x7fe0d0 : v < .45 ? 0x55c9bd : v < .75 ? 0x37aea8 : 0x2a9696;
  }
  // ---- the building around the rooms, drawn flat like a section
  function shellOf(P) {
    const y = v => FLOOR - v * S, G = {}, put = (x, yy, c, z = .43) => { P.brush({ z, nx: 0, ny: 0, occ: 0, emis: 0, ztest: false }).put(x, yy, c); }, L = X0, Rr = X0 + RW * 5, end = X0 + RW * 4;
    // foundation: stone courses with the hot-water main running through them to the pool
    for (let x = L - 6; x < Rr + 6; x++) for (let yy = FLOOR; yy < H; yy++) { const u = (x - X0) / S, v = (FLOOR - yy) / S, pool = x >= cxOf(2) - 2.75 * S && x < cxOf(2) + 4.45 * S; if (pool && v > -.95) continue;
      const m = { x: u, y: v, px: .02 }; let c = yy < FLOOR + 2 ? 0xe8bd80 : yy < FLOOR + 6 ? 0x7a4a2c : stone(0xb7a48e, .62, .26)(m); if (yy >= H - 2) c = 0x6a5a56; put(x, yy, c); }
    // the garden at both ends: turf over earth, a maple, a path of slabs to the door
    const SOIL = rampFrom([0x4a3026, 0x7c5238, 0xb07c50, 0xd8ac78], 7), TURF = rampFrom([0x2f5a34, 0x5a8c3c, 0x97b44a, 0xd4d070], 7);
    for (const [a, b] of [[0, L - 6], [Rr + 6, W]]) { for (let x = a; x < b; x++) { const slab = a === 0 && x > 150, g = Math.round(2 + 3 * ns(x / 3, 8)); for (let yy = FLOOR + 2 - (slab ? 2 : hash(x, 5, 1) > .5 ? 2 : 0); yy < H; yy++) { const d = yy - FLOOR - 2; put(x, yy, slab && d < 8 ? (d < 1 ? 0xe2e4de : x % 26 === 0 ? 0x6f7f86 : d > 6 ? 0x6f7f86 : 0xb4bebc) : d < 5 + g ? rampAt(TURF, d < 1 ? 5 : d < 3 ? 4 : d < 5 ? 3 : 2) : rampAt(SOIL, 3 + (ns(x / 9, yy / 4) > .6 ? 1 : ns(x / 7 + 9, yy / 5) < .3 ? -1 : 0) - (d > 30 ? 1 : 0))); } } }
    const maple = (x, base, sc, k) => { const T = rampFrom([0x3a2420, 0x6c4632, 0xa87a54], 6), cr = [[-26, -78, 24], [22, -86, 25], [0, -104, 27], [-40, -58, 16], [40, -62, 17], [4, -70, 26]]; for (let j = 0; j < 66 * sc; j++) { const w = 4 * sc + (j < 6 ? (6 - j) * .8 : 0) + Math.sin(j / 9) * .6, bend = Math.round(Math.sin(j / 26) * 5 * sc); for (let i = -Math.round(w); i <= w; i++) put(x + bend + i, base - j, rampAt(T, i < -w * .3 ? 4 : i > w * .4 ? 1 : 3)); }
      const LF = k ? rampFrom([0x6c3c14, 0xb06c1c, 0xe8a42c, 0xfcd868], 7) : rampFrom([0x5c1c1c, 0x9c3420, 0xd8582a, 0xf49a4a], 7); for (const [a, b, q] of cr) crown(P, Math.round(x + a * sc), Math.round(base + (b + q * 1.15) * sc), q * sc, LF, a + 60, 0, .43);
      for (let i = 0; i < 46; i++) put(Math.round(x + (hash(i, 1, 8) - .5) * 130 * sc), base + 1 + (hash(i, 2, 8) * 3 | 0), rampAt(LF, 3 + (hash(i, 3, 8) * 3 | 0))); };
    maple(174, FLOOR, .84, 0); maple(60, FLOOR + 2, 1.15, 1); maple(Rr + 66, FLOOR + 2, .9, 1); maple(Rr + 170, FLOOR + 2, 1.15, 0);
    const pipe = (a, b, yy) => { for (let x = a; x < b; x++) for (let j = 0; j < 7; j++) { const f = (x - a) % 60 < 5; put(x, yy + j - (f ? 0 : 0), f ? [0x8a3a22, 0xf0a060, 0xf8c890, 0xd87a44, 0xb85a30, 0x8a3a22, 0x5c2820][j] : [0x5c2820, 0xe89058, 0xf4b880, 0xc86a3a, 0xa84e2a, 0x7a3420, 0x4a2220][j], .425); } };
    pipe(L + 40, cxOf(2) - 2.75 * S | 0, FLOOR + 22); pipe(cxOf(2) + 4.45 * S | 0, Rr - 60, FLOOR + 22);
    // cut walls and the ceiling line
    for (let i = 0; i <= 5; i++) { const x = X0 + RW * i, w = i === 0 || i === 5 ? 7 : 5; for (let yy = y(3.3) | 0; yy < FLOOR; yy++) for (let k = -w; k < w; k++) { if (i === 5 && 0) continue; put(x + k, yy, k === -w || k === w - 1 ? 0x7a4a2c : (yy % 7 === 0 || (k + (Math.floor(yy / 7) & 1) * 4 + 40) % 8 === 0) ? 0xc9a47c : 0xf0d9b4); } }
    const TILE = rampFrom([0x6c2320, 0xb3402a, 0xe0683c, 0xf6a468], 7);
    const roof = (a, b, base, h, over, sl = 1, sr = 1) => { for (let yy = base - h; yy < base; yy++) { const k = (yy - base + h) / h, in_ = Math.round((1 - k) * h * .9); for (let x = a - (sl ? over - in_ : 0); x < b + (sr ? over - in_ : 0); x++) { const j = base - yy, row = j / 7 | 0, u = ((x + (row & 1) * 5) % 10 + 10) % 10, v = j % 7; let t = v === 0 ? 1 : u === 0 ? 2 : u < 4 ? 5 : 4; t += hash(Math.floor((x + (row & 1) * 5) / 10), row, 3) > .8 ? -1 : 0; if (yy < base - h + 3) t = 6 - (yy - base + h); put(x, yy, rampAt(TILE, t)); } }
      for (let x = a - (sl ? over : 0); x < b + (sr ? over : 0); x++) for (let j = 0; j < 4; j++) put(x, base + j, [0xf6d9a8, 0xb97842, 0x7a4a2c, 0x5a3420][j]); };
    const top = (y(3.3) | 0) - 4; roof(L, X0 + RW * 2, top, 30, 12, 1, 0); roof(end, Rr, top, 30, 12, 0, 1); roof(X0 + RW * 3, end, top, 18, 0, 0, 0); roof(X0 + RW * 2, X0 + RW * 3, top, 42, 10, 0, 0);
    // the steam vent over the pool, a chimney over the stove
    const vx = cxOf(2); for (let yy = top - 62; yy < top - 40; yy++) for (let x = vx - 46; x < vx + 46; x++) { const e = x === vx - 46 || x === vx + 45, s = (yy - top + 62) % 5; put(x, yy, e ? 0x7a4a2c : s < 2 ? 0x5a3a2c : s === 2 ? 0xf0c890 : 0xc98a50); } roof(vx - 46, vx + 46, top - 62, 10, 6);
    const kx = cxOf(4) + 176; for (let yy = top - 52; yy < top - 14; yy++) for (let x = kx - 11; x < kx + 11; x++) put(x, yy, yy < top - 48 ? 0xf0d9b4 : (yy % 5 === 0 || (x + ((yy / 5 | 0) & 1) * 4) % 8 === 0) ? 0x9a5a44 : x > kx + 4 ? 0xb86a4a : 0xd8805c);
  }
  // a robe on its peg: shoulders, two sleeves, a collar that shows the lining, a tied belt
  function robeOn(P, x, y, sd, z) { const C = rampFrom([0x8a6a4c, 0xc8a878, 0xead4a8, 0xfff0d0], 6), put = (i, j, k) => P.brush({ z, nx: 0, ny: 0, occ: 0, emis: 0, ztest: true }).put(x + i, y + j, rampAt(C, k)); put(0, -2, 0); put(0, -1, 0);
    for (let j = 0; j < 42; j++) { const w = j < 3 ? 2 + j * 1.6 : 6 + j * .07, body = Math.round(w), slv = j > 2 && j < 25 ? Math.round(body + 1 + Math.min(4, 1 + j * .16)) : 0;
      for (let i = -Math.max(body, slv); i <= Math.max(body, slv); i++) { const a = Math.abs(i), edge = a === Math.max(body, slv) || j === 41; let k = i < -2 ? 4 : i > 3 ? 2 : 3; if (slv && a === body) k = 1; if (edge) k = 1; if (j < 13 && a < (13 - j) * .28) k = 1; else if (j < 15 && a < (15 - j) * .28 + 1) k = 5; if (j > 18 && a < body && (i + sd) % 5 === 0 && j % 9 > 1) k -= 1; if (j > 17 && j < 20 && a < body) k = 1; if (j >= 20 && j < 30 && (i === 1 || i === 3)) k = 1; if (j === 24 && a > body) k = 1; put(i, j, Math.max(0, k)); } } }
  // ---- people
  const SKIN = rampFrom([0x6a3426, 0xa8644a, 0xdc9c78, 0xf8ceaa], 6), SKIN2 = rampFrom([0x3a201c, 0x6a4030, 0xa06a4c, 0xd09a74], 6), HAIR = rampFrom([0x1c1418, 0x3c2824, 0x6a4430], 5), GREY = rampFrom([0x5c5c68, 0x9a9aa4, 0xdcdce0], 5), COAT = rampFrom([0x7c1c1c, 0xc0382a, 0xec6a44, 0xfca47c], 6), JEANS = rampFrom([0x14203c, 0x2a4270, 0x4c6a9c, 0x84a0c4], 6), ROBE = rampFrom([0x8a6a4c, 0xc8a878, 0xead4a8, 0xfff0d0], 6), APRON = rampFrom([0x14403c, 0x23706a, 0x3fa096, 0x84d0c0], 6), SOCK = rampFrom([0x8a7a6a, 0xd8c8a8, 0xfff4dc], 5), TOWEL = rampFrom([0x7c6a5c, 0xb8a48c, 0xdccbb0, 0xf6ead2], 6), OUT = 0x2a1a1e;
  const who = o => PX.createBiped({ H: 72, head: .2, build: .9, skin: SKIN, hair: HAIR, outline: OUT, face: true, folds: 3, name: 'p', ...o });
  // from behind on a low stool: bare back, a towel wrapped round the waist and over the stool
  const TU = new Float64Array(8), TV = new Float64Array(8), wrap = o => who({ sleeve: 'long', folds: 0, hem: .42, parts: { towel: { ramp: TOWEL, layer: 'body', pattern: (u, v) => v > 19 ? 1 : v < 9 && v > 7 ? -1 : Math.abs(u - 3) < .8 ? -1 : 0 } }, add(f, J, l) { if (l !== 'body') return; const v = J.hipV, t = f.part.towel; f.solid(1.35); TU[0] = -8; TV[0] = v + 7; TU[1] = 8; TV[1] = v + 7; TU[2] = 9.5; TV[2] = v - 9; TU[3] = -9.5; TV[3] = v - 9; f.poly(TU, TV, 4, t); f.solid(0); }, ...o });
  const cast = { street: who({ top: COAT, legs: JEANS, hem: .4, shoes: SOCK }), robe: who({ top: ROBE, legs: SKIN, shoes: SKIN, hem: .16, belt: true }), wash: wrap({ top: SKIN, legs: SKIN, shoes: SKIN }), wash2: wrap({ top: SKIN2, skin: SKIN2, legs: SKIN2, shoes: SKIN2, hair: GREY }),
    soak: who({ top: SKIN, legs: SKIN, folds: 0, shadow: false }), clerk: who({ top: APRON, legs: JEANS, shoes: SOCK, skin: SKIN2, hair: GREY, H: 70 }), b1: who({ top: SKIN2, legs: SKIN2, skin: SKIN2, folds: 0, shadow: false }), b2: who({ top: SKIN, legs: SKIN, hair: GREY, folds: 0, shadow: false }), r1: who({ top: ROBE, legs: SKIN2, shoes: SKIN2, skin: SKIN2, hem: .16, belt: true, H: 71 }) };
  const SOAK = 53; /* px of a bather under the surface: only head and shoulders show */ 
  const person = (R, i, x, y, z, set) => { const p = R.pose; p.legs = 'stand'; p.hands[0] = p.hands[1] = p.hands[2] = p.hands[3] = NaN; p.bow = 0; p.nod = 0; p.look = 0; p.turn = 1; p.bob = 0; p.breath = 0; p.seat = 0; p.blink = 0; p.yaw = NaN; p.crouch = -2; p.sink = 0; set(p); if (p.legs === 'sit') p.crouch = 0; const q = at(cxOf(i), x, y, z); R.build(); R.draw(r, Math.round(q[0]), Math.round(q[1]) + (p.sink || 0), .44 + z * .02); };
  const STAND = [-.6, .8, .6, -.15, -.92]; // where the visitor stops in each room, metres from its middle
  return { camera: { x: 0, y: 0 }, W, H, STAND, cxOf, RW,
    load() { return back ||= (async () => { back = await PX.bakeSceneAsync({ budgetMs: 12, seed: 3, view: [W, H], size: [W, H], layers: [{ name: 'sky', z: Z.SKY, parallax: 1 }, { name: 'play', z: Z.SURFACE, parallax: 1 }], stages: [
      { name: 'ground', paint(c) { c.layers.sky.brush({ z: 1, mat: { unlit: true }, ztest: false }).rect(0, 0, W, H, GROUND); } }, { name: 'view', *paint(c) { yield* view(() => c.due()); } },
      ...rooms.map((R, i) => ({ name: 'r' + i, *paint(c) { const x = cxOf(i); yield* TR.room(c.layers.play, R, x, x - 235, x + 235 + (i === 3 ? 0 : 0), FLOOR - 3.3 * S | 0, R.pool ? H : FLOOR, () => c.due()); } })), { name: 'shell', paint(c) { shellOf(c.layers.play); for (const [n, x, y, z, k] of [[3, -3.2, 1.72, 2.95, 0], [3, -2.65, 1.72, 2.95, 2], [1, 3.45, 1.42, 4.8, 1]]) { const q = at(cxOf(n), x, y, z); robeOn(c.layers.play, Math.round(q[0]), Math.round(q[1]) + 2, k, n === 1 ? .52 : .455); } } }] }); return back; })(); },
    show() { r.setLayers(back.layers); env.palette = opt && opt.palette === false ? null : PAL ? (this.pal ||= K.pal(PAL)) : null; r.setEnvironment(env); }, cast, at, S, FLOOR, SOAK, back: () => back,
    // ONLY what the export asks for: P holds the parts to draw and their phase (see README.md)
    render(r, t, P = {}) {
      const fx = r.fx, P2 = cxOf(2), v = P.visitor;
      if (P.fire != null) { // the stove's mouth, one cell per art px, noise climbing; the end of the loop melts into its start
        const u = P.fire, f = (x, y, k) => ns(x * 11, y * 8 - k * 3.2 + 40) * .7 + ns(x * 23 + 9, y * 15 - k * 6 + 60) * .3; fx.style({ blend: 'alpha', lit: false, gain: 1, z: .505 });
        const a = at(cxOf(4), 4.0, .67, 3.4), b = at(cxOf(4), 4.45, .33, 3.4), k = Math.max(0, u - .5) * 2;
        for (let Y = Math.round(a[1]); Y < Math.round(b[1]); Y++) for (let X = Math.round(a[0]); X < Math.round(b[0]); X++) { const x = 4 + (X - a[0]) / (b[0] - a[0]) * .45, y = .67 - (Y - a[1]) / (b[1] - a[1]) * .34, n = f(x, y, u) * (1 - k) + f(x, y, u - 1) * k, h = (y - .33) / .34, q = n + .34 - h * .5; fx.rect(X, Y, 1, 1, q > .62 ? 0xffe08a : q > .48 ? 0xffc04a : q > .3 ? 0xf0702a : 0xa83a20, 1); }
      }
      if (P.clerk) person(cast.clerk, 0, 3.45, .2, 3.9, p => { p.turn = -1; p.breath = P.clerk[0]; p.blink = P.clerk[1]; });
      const scrub = (p, b) => { p.legs = 'sit'; p.seat = 15; p.yaw = -Math.PI / 2; p.breath = b; };
      if (P.wash2) person(cast.wash2, 1, -2.0, 0, 3.5, p => { scrub(p, P.wash2[0]); p.hands[0] = 3; p.hands[1] = 40 + P.wash2[1] * 2; });
      if (P.b2) person(cast.b2, 2, 2.6, -.1, 2.6, p => { p.sink = SOAK; p.turn = -1; p.blink = P.b2[0]; }); if (P.b1) person(cast.b1, 2, -.9, -.1, 3.7, p => { p.sink = SOAK; p.blink = P.b1[0]; });
      if (P.r1) person(cast.r1, 4, 1.35, 0, 1.72, p => { p.legs = 'sit'; p.seat = 19; p.blink = 1; p.nod = .3; p.breath = P.r1[0]; p.turn = -1; });
      // indoors past the desk everyone is barefoot in a robe; the robe comes off to wash and to soak
      if (v) { const n = v.i, wet = v.wet, b = v.breath || 0;
        person(cast[v.dress], n, v.x, v.y || 0, v.z, p => { p.turn = v.dir || 1; p.sink = v.sink || 0; p.blink = v.blink || 0; if (v.walk != null) { p.legs = 'walk'; p.stride = v.walk; } else { p.breath = wet ? 0 : b; if (v.sit === 'wash') { scrub(p, b); p.hands[2] = 3; p.hands[3] = 43 + (v.hand || 0) * 2; } if (v.sit === 'cool') { p.legs = 'sit'; p.seat = 18; p.bow = -.06; } if (v.sit === 'rest') { p.legs = 'sit'; p.seat = 20; p.bow = -.08; p.hands[0] = 11; p.hands[1] = 37; } } }); }
      // a ring of light where each body meets the water
      const ring = (x, z, k) => { const q = at(cxOf(2), x, -.1, z), X = Math.round(q[0]), Y = Math.round(q[1]); r.fx.style({ blend: 'alpha', lit: false, gain: 1, z: .44 + z * .02 - .006 }); r.fx.rect(X - 10, Y, 20, 1, 0xe6fff8, .95); r.fx.rect(X - 14 - k, Y + 1, 9, 1, 0xc8f6ec, .85); r.fx.rect(X + 5 + k, Y + 1, 9, 1, 0xc8f6ec, .85); r.fx.rect(X - 8, Y + 3, 16, 1, 0x1f8f8a, .5); };
      if (P.ring) ring(...P.ring);
      // falling water: phase 0..1 of one drop spacing
      if (P.fall != null) { const h = at(P2, 2.75, .52, 4.08), wl = at(P2, 2.6, -.1, 4.08), D = wl[1] - h[1]; fx.style({ blend: 'alpha', lit: false, gain: 1, z: .515 }); for (let k = 0; k < 5; k++) { const yy = h[1] + ((P.fall * D + k * 9) % D); fx.rect(Math.round(h[0]) - 5, Math.round(h[1]), 5, Math.round(D), 0x9fe6e2, .3); fx.rect(Math.round(h[0]) - 5 + k, Math.round(yy), 1, 5, 0xf0fffb, .9); } }
      // steam: P.steam = [which, seconds, loop length]; over the last part of the loop the picture melts into the one before the start
      if (P.steam) { const [which, s, T] = P.steam, F = T * .45, k = Math.max(0, (s - (T - F)) / F), sm = k * k * (3 - 2 * k), sway = Math.sin(s / T * Math.PI * 2);
        for (const [s1, w1] of [[s, Math.sqrt(1 - sm)], [s - T, Math.sqrt(sm)]]) { if (w1 < .02) continue;
          if (which === 'pool') { fx.veilStyle(STEAM); for (const [a, z, b, w] of [[-1.9, 4.2, 70, .42], [.3, 4.3, 96, .36], [2.9, 4.1, 104, .5]]) { const q = at(P2, a, -.05, z); fx.style({ blend: 'alpha', lit: false, gain: 1, z: .44 + z * .02 }); fx.plume(q[0], q[1] + 6, q[0] + 9 * Math.sin(s / T * Math.PI * 2 + a), q[1] - b, 30, 50, 0xf4fffb, w * w1, 12, .7, 0, s1 * 9); }
            const q = at(P2, 0, -.1, 4.4); fx.style({ blend: 'alpha', lit: false, gain: 1, z: .52 }).veilStyle(MIST).veilRect(q[0] - 125, q[1] - 14, 300, 24, 0xf4fffb, .5 * w1, -s1 * 5, 0); }
          if (which === 'wash') { fx.style({ blend: 'alpha', lit: false, gain: 1, z: .52 }).veilStyle(STEAM); const q = at(cxOf(1), 0, 0, 4); fx.plume(q[0], q[1], q[0] + 20, q[1] - 120, 60, 120, 0xffffff, .34 * w1, 0, .6, 0, s1 * 6); }
          if (which === 'vent') { fx.style({ blend: 'alpha', lit: false, gain: 1, z: .9 }).veilStyle(STEAM); fx.plume(P2, 34, P2 + 60, -30, 26, 50, 0xffffff, .8 * w1, 14, .4, 0, s1 * 9); } } }
    } };
}, };
const STEAM = { levels: 3, cell: [15, 12], grain: .75, edge: .6, shade: .2, light: [-.6, -.8], wrap: 0, seed: 2 };
const MIST = { levels: 3, cell: [34, 8], grain: .8, edge: .9, wrap: 0, seed: 5 };
const env = { palette: null, ambient: { near: [1, 1, 1], far: [1, 1, 1], form: .12 }, gi: { sky: [0, 0, 0], skyBelow: 0 }, bloom: { threshold: 1.02, intensity: .8 }, litClamp: 1 };
const PAL = '251b203623281b2a4c3c2a261c371e442e2852311f2345255d2c2a26415d4a3c3f71201c5b38232b4272234f4c623f2973342a6a3d245646482c56303c4b6f872d236d452c2c5181285b5933613577472b863f4c315a8f7451312b6464993429814d2b5a5d5f6d5d133b6d3a97422a8a542f974653805b3930706d3d68967d5b673166b1b13f30965934437a3d696c71b046227d6c36367b788e653eab4d5c9e5e327e7062c1422a4477ac9669426c7b5f84706c60769b897617538744a864372a8884787b819d7246ca5229b16936a76c6790796cdb4026a672456880a758898c4c86c242975cb273269c7d592e9590bb6e3b6e8e72da5136b07847cf62366698476f89b29e871b828a8cb87958df5d2fee49309f8678c5753eb18252be796fbc7f4a30a29c50a48055a75897946f669e9b8c9496ce7b427ba246789f7e7e96b6ea6941dc773ac08a56aa93824aaca4d88625939f9fdc834474b050cf8c51d8856375aa9da1a178ee7746c8925ab99e1f6fb08cbd9a8338b8b291b24bea8843dd9629dd945495b09974b7aaa4a9acb8a590c9a173ed8c71d69d6365b2eeec924d95b3b359c2baaab85f9cb2c5cbae219bbb85dca363ea9c5781c75cd3a49dee9a75c3af97b9b2aaa9b7b796c65596bfaee9a8375fcdb2a6c65de1ad6ceca9627dc9c5dbb27fcdb8a0cebd68e4aea3eeac85b7c86746d6cfeab26cedb431b1c7a6b9c1c3c4bfb4a8c8c7e6b883ecb872aed359aed0907fdaa8e1c425d6c1a788d6d2ecbba178e478eebf78ebc44fecc1834ee4d9bfceceb6d5b5bbdb5d95e1a8ddcab0eec784eac893d1cdc6a7d7eebedd8481e4e0e2d275bfd7d6eed226a6dfddced9b0eecf94c2e564e4d3b7d3d8d5adeab590ebe8d2e1a0c7e0deeedc7fe8dac0eedbaaaeeae8e5dfd1dce2e0dded74cde8e6ede3c6dbecebeee8d9e8edeb';
