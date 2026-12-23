// KIT: a real height field, seen from a fixed camera, painted into a pixelcore PixelBuf (albedo, normal, depth, key shade).
function KIT(PX) {
  const { clamp01 } = PX, hash = PX.hash2;
  // fast seeded gradient-free noise, 0..1
  const P = new Uint8Array(512); { let s = 7919; for (let i = 0; i < 256; i++) P[i] = i; for (let i = 255; i > 0; i--) { s = (s * 1103515245 + 12345) & 0x7fffffff; const j = s % (i + 1), t = P[i]; P[i] = P[j]; P[j] = t; } P.copyWithin(256, 0, 256); }
  const ns = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10);
    const X = xi & 255, Y = yi & 255, a = P[P[X] + Y], b = P[P[(X + 1) & 255] + Y], c = P[P[X] + ((Y + 1) & 255)], d = P[P[(X + 1) & 255] + ((Y + 1) & 255)];
    return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) / 255; };
  const fbm = (x, y, o = 5, g = .5) => { let s = 0, a = 1, n = 0; for (let i = 0; i < o; i++) { s += a * ns(x + i * 17.3, y - i * 9.1); n += a; a *= g; x *= 2.03; y *= 2.03; } return s / n; };
  const ridged = (x, y, o = 5, g = .5) => { let s = 0, a = 1, n = 0, w = 1; for (let i = 0; i < o; i++) { let r = 1 - Math.abs(2 * ns(x + i * 13.7, y + i * 7.9) - 1); r *= r; s += a * r * w; n += a; w = Math.min(1, r * 1.6); a *= g; x *= 2.07; y *= 2.07; } return s / n; };
  const mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp01((x - a) / (b - a)); return x * x * (3 - 2 * x); };

  /** world: { f, hy (horizon row), W, H, cx }. o: { x0,x1,z0,z1,n, h(x,z), paint(ctx)→colour, z(d)→0..1, sun:[x,y,z] toward the sun, reach } */
  function* terrain(pb, cam, o) {
    const due = o.due || (() => false), N = o.n || 384, G = new Float32Array(N * N), dx = (o.x1 - o.x0) / (N - 1), dz = (o.z1 - o.z0) / (N - 1);
    for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) G[j * N + i] = o.h(o.x0 + i * dx, o.z0 + j * dz); if ((j & 7) === 0 && due()) yield; }
    const at = (x, z) => { let u = (x - o.x0) / dx, v = (z - o.z0) / dz; u = u < 0 ? 0 : u > N - 1.001 ? N - 1.001 : u; v = v < 0 ? 0 : v > N - 1.001 ? N - 1.001 : v;
      const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (G[k] * (1 - a) + G[k + 1] * a) * (1 - b) + (G[k + N] * (1 - a) + G[k + N + 1] * a) * b; };
    const { W, H, f, hy, cx } = cam, dist = new Float32Array(W * H), sun = o.sun, q = o.q || 5;
    const C = { x: 0, z: 0, h: 0, nx: 0, ny: 0, nz: 0, sx: 0, sy: 0, slope: 0 };
    const shadeAt = (x, z, h) => { if (!sun) return 0; const hl = Math.hypot(sun[0], sun[2]) || 1e-6, ux = sun[0] / hl, uz = sun[2] / hl, rise = sun[1] / hl; let s = 0;
      const st = o.step || dx * 1.5; for (let d = st * 1.5, k = 0; k < (o.reach || 40); k++, d += st * (1 + k * .06)) { const px = x + ux * d, pz = z + uz * d; if (px < o.x0 || px > o.x1 || pz < o.z0 || pz > o.z1) break;
        const over = at(px, pz) - (h + rise * d); if (over > s) s = over; } return s; };
    for (let sx = 0; sx < W; sx++) {
      if ((sx & 7) === 0 && due()) yield;
      let top = H, z = o.z0; const k = (sx + .5 - cx) / f;
      while (z < o.z1 && top > 0) {
        const x = k * z, h = at(x, z) + (o.bump ? o.bump(x, z, at) : 0), sy = Math.round(hy - f * h / z);
        if (sy < top) {
          const e = Math.max(dx, z / f * (o.soft || 2.4)), hx = (at(x + e, z) - at(x - e, z)) / (2 * e), hz = (at(x, z + e) - at(x, z - e)) / (2 * e), l = Math.hypot(hx, hz, 1);
          C.x = x; C.z = z; C.h = h; C.slope = Math.hypot(hx, hz); C.sx = sx;
          C.nx = Math.round(-hx / l * q) / q; C.ny = Math.round(-1 / l * q) / q; C.nz = hz / l;
          const sh = shadeAt(x, z, h), key = sh > (o.pen || 0) ? 1 : 0; C.key = key;
          for (let y = Math.max(0, sy); y < top; y++) { C.sy = y; const col = o.paint(C); if (col == null) continue;
            pb.brush({ z: o.zd(z), nx: C.nx, ny: C.ny, occ: key ? 255 : 0, emis: 0, ztest: false }).put(sx, y, col); dist[y * W + sx] = z; }
          top = Math.max(0, sy);
        }
        z += Math.max(o.dz || 1, z * (o.zk || .0035));
      }
    }
    pb.brush({ nx: 0, ny: 0, occ: 0, ztest: true });
    return { at, dist, shadeAt, project: (x, z, h) => [cx + f * x / z, hy - f * (h ?? at(x, z)) / z, f / z] };
  }
  // conifer: h px tall, tiers with a lit and a shade flank
  function conifer(pb, x, y, h, ramp, body, seed, zz, shade, sunX) {
    const w = Math.max(1, h * .23 + (hash(x, y, seed) - .5)), X = Math.round(x), Y = Math.round(y);
    for (let r = 0; r < h; r++) { const t = r / h, tier = h > 9 ? (r % 4) / 4 : 0, hw = Math.max(0, w * Math.pow(t, .85) * (.8 + .35 * tier) + (hash(r, X, seed) - .5) * (h > 8 ? 1.1 : .4));
      const yy = Y - Math.round(h) + r; for (let i = -Math.round(hw); i <= Math.round(hw); i++) { const side = hw < .6 ? 0 : i / hw;
        pb.brush({ z: zz, nx: side * .75, ny: -.35 - .3 * (1 - t), occ: shade ? 255 : 0, ztest: false });
        pb.put(X + i, yy, PX.rampAt(ramp, body + (side * sunX > .45 ? 1 : side * sunX < -.35 ? -1 : 0) + (tier > .7 ? -1 : 0))); } }
    pb.brush({ nx: 0, ny: 0, occ: 0, ztest: true });
  }
  // palette from hex string
  const pal = s => { const a = []; for (let i = 0; i < s.length; i += 6) a.push(parseInt(s.slice(i, i + 6), 16)); return a; };
  return { ns, fbm, ridged, mix, ss, terrain, conifer, pal, hash };
}
