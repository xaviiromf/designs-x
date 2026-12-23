// TRACE: a doll's-house room traced once in one-point perspective. Metres; the front plane is z = 0, the eye is 7 m
// in front of it. Light is counted per pixel (window and lamp samples with shadow rays, short occlusion rays), then held
// in even steps with an ordered seam, so the result is flat tones and not a gradient.
function TRACE(PX, o) {
  const { S, FLOOR, EYE = 1.5, D = 7 } = o, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const LIN = new Float32Array(256); for (let i = 0; i < 256; i++) LIN[i] = Math.pow(i / 255, 2.2);
  const enc = v => v <= 0 ? 0 : v >= 1 ? 255 : Math.round(255 * Math.pow(v, 1 / 2.2));
  let P = [], N = 0; const H = { t: 0, i: -1, nx: 0, ny: 0, nz: 0 };
  // nearest hit of prims (all convex), from outside
  function cast(ox, oy, oz, dx, dy, dz, tmax, any) {
    let best = tmax, id = -1, bn = 0, bs = 0; const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz;
    for (let i = 0; i < N; i++) { const p = P[i]; if (any && p.ghost) continue;
      if (p.t === 0) { let a = (p.x0 - ox) * ix, b = (p.x1 - ox) * ix, n = 0, lo = Math.min(a, b), hi = Math.max(a, b);
        a = (p.y0 - oy) * iy; b = (p.y1 - oy) * iy; let l2 = Math.min(a, b), h2 = Math.max(a, b); if (l2 > lo) { lo = l2; n = 1; } if (h2 < hi) hi = h2;
        a = (p.z0 - oz) * iz; b = (p.z1 - oz) * iz; l2 = Math.min(a, b); h2 = Math.max(a, b); if (l2 > lo) { lo = l2; n = 2; } if (h2 < hi) hi = h2;
        if (lo > 1e-4 && lo < hi && lo < best) { if (any) return true; best = lo; id = i; bn = n; } }
      else if (p.t === 1) { const x = ox - p.x, z = oz - p.z, a = dx * dx + dz * dz, b = x * dx + z * dz, c = x * x + z * z - p.r * p.r, q = b * b - a * c;
        if (q > 0) { const t = (-b - Math.sqrt(q)) / a, y = oy + dy * t; if (t > 1e-4 && t < best && y > p.y0 && y < p.y1) { if (any) return true; best = t; id = i; bn = 3; }
          const tc = ((dy < 0 ? p.y1 : p.y0) - oy) * iy; if (tc > 1e-4 && tc < best) { const X = x + dx * tc, Z = z + dz * tc; if (X * X + Z * Z < p.r * p.r) { if (any) return true; best = tc; id = i; bn = 1; } } } }
      else if (p.t === 3) { let lo = -1e9, hi = 1e9, n = -1; for (let k = 0; k < p.f.length; k++) { const f = p.f[k], dn = f[0] * dx + f[1] * dy + f[2] * dz, dd = f[3] - f[0] * ox - f[1] * oy - f[2] * oz; if (Math.abs(dn) < 1e-9) { if (dd < 0) { hi = -1; break; } continue; } const t = dd / dn; if (dn < 0) { if (t > lo) { lo = t; n = k; } } else if (t < hi) hi = t; }
        if (lo > 1e-4 && lo < hi && lo < best) { if (any) return true; best = lo; id = i; bn = 10 + n; } }
      else { const x = (ox - p.x) / p.rx, y = (oy - p.y) / p.ry, z = (oz - p.z) / p.rz, ex = dx / p.rx, ey = dy / p.ry, ez = dz / p.rz, a = ex * ex + ey * ey + ez * ez, b = x * ex + y * ey + z * ez, c = x * x + y * y + z * z - 1, q = b * b - a * c;
        if (q > 0) { const t = (-b - Math.sqrt(q)) / a; if (t > 1e-4 && t < best) { if (any) return true; best = t; id = i; bn = 4; } } }
    }
    if (any) return false; H.t = best; H.i = id; if (id < 0) return false;
    const p = P[id]; H.nx = H.ny = H.nz = 0;
    if (bn >= 10) { const f = p.f[bn - 10]; H.nx = f[0]; H.ny = f[1]; H.nz = f[2]; } else if (bn === 0) H.nx = dx > 0 ? -1 : 1; else if (bn === 1) H.ny = dy > 0 ? -1 : 1; else if (bn === 2) H.nz = dz > 0 ? -1 : 1;
    else if (bn === 3) { H.nx = (ox + dx * best - p.x) / p.r; H.nz = (oz + dz * best - p.z) / p.r; }
    else { let a = (ox + dx * best - p.x) / (p.rx * p.rx), b = (oy + dy * best - p.y) / (p.ry * p.ry), c = (oz + dz * best - p.z) / (p.rz * p.rz), l = Math.hypot(a, b, c); H.nx = a / l; H.ny = b / l; H.nz = c / l; }
    return true;
  }
  // the shell: inside of a box, each face with its own material; a material may return null (an opening)
  function shell(R, ox, oy, oz, dx, dy, dz, tmax) {
    const tx = dx > 0 ? (R.x1 - ox) / dx : dx < 0 ? (R.x0 - ox) / dx : 1e9, ty = dy > 0 ? (R.y1 - oy) / dy : dy < 0 ? (R.y0 - oy) / dy : 1e9, tz = dz > 0 ? (R.z1 - oz) / dz : 1e9;
    const t = Math.min(tx, ty, tz); if (t >= tmax) return false; H.t = t; H.nx = H.ny = H.nz = 0;
    if (t === tx) { H.nx = dx > 0 ? -1 : 1; H.i = dx > 0 ? -2 : -3; } else if (t === ty) { H.ny = dy > 0 ? -1 : 1; H.i = dy > 0 ? -4 : -5; } else { H.nz = -1; H.i = -6; } return true;
  }
  const AO = [[0, 1, .01], [.8, .5, .3], [-.8, .5, .3], [.3, .5, -.8], [-.3, .5, .8], [.02, .2, 1]].map(v => { const l = Math.hypot(...v); return v.map(x => x / l); });
  /** E at a point: ambient x occlusion + every light sample */
  const E = [0, 0, 0];
  function light(R, x, y, z, nx, ny, nz) {
    x += nx * .012; y += ny * .012; z += nz * .012; let ao = 0;
    for (const a of AO) { let ax, ay, az; if (Math.abs(ny) > .7) { ax = a[0]; ay = a[1] * Math.sign(ny); az = a[2]; } else if (Math.abs(nx) > Math.abs(nz)) { ax = a[1] * Math.sign(nx); ay = a[0]; az = a[2]; } else { ax = a[0]; ay = a[2]; az = a[1] * Math.sign(nz); }
      if (cast(x, y, z, ax, ay, az, .9, true)) ao++; else { const X = x + ax * .7, Y = y + ay * .7, Z = z + az * .7; if (X < R.x0 || X > R.x1 || Y < R.y0 || Y > R.y1 || Z > R.z1) ao += .6; } }
    const A = 1 - ao / AO.length * .75, up = ny > .5 ? 1.12 : ny < -.5 ? .82 : 1; E[0] = R.amb[0] * A * up; E[1] = R.amb[1] * A * up; E[2] = R.amb[2] * A * up;
    for (const L of R.lights) { const lx = L[0] - x, ly = L[1] - y, lz = L[2] - z, d2 = lx * lx + ly * ly + lz * lz, d = Math.sqrt(d2); let c = (lx * nx + ly * ny + lz * nz) / d; if (c <= 0) continue;
      let w = L[6]; if (L[7]) { const e = -(lx * L[7] + ly * L[8] + lz * L[9]) / d; if (e <= 0) continue; w *= e; } // an area sample faces one way
      w *= c / (.5 + d2); if (w < .012) continue; if (cast(x, y, z, lx / d, ly / d, lz / d, d - .03, true)) continue; E[0] += L[3] * w; E[1] += L[4] * w; E[2] += L[5] * w; }
    if (R.sun) { const s = R.sun, c = nx * s[0] + ny * s[1] + nz * s[2]; if (c > .02 && s[6](x, y, z) && !cast(x, y, z, s[0], s[1], s[2], 20, true)) { E[0] += s[3] * c; E[1] += s[4] * c; E[2] += s[5] * c; } }
  }
  const M = { x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, px: 0, c: 0, em: 0, gl: 0, dx: 0, dy: 0, dz: 0, back: false };
  // colour of what a ray meets, linear, into O
  const O = [0, 0, 0];
  function shade(R, ox, oy, oz, dx, dy, dz, depth) {
    let h = cast(ox, oy, oz, dx, dy, dz, 1e6, false), t = h ? H.t : 1e6, sx = H.nx, sy = H.ny, sz = H.nz, id = H.i;
    if (shell(R, ox, oy, oz, dx, dy, dz, t)) { t = H.t; sx = H.nx; sy = H.ny; sz = H.nz; id = H.i; }
    M.x = ox + dx * t; M.y = oy + dy * t; M.z = oz + dz * t; M.nx = sx; M.ny = sy; M.nz = sz; M.em = 0; M.gl = 0; M.dx = dx; M.dy = dy; M.dz = dz; M.px = (D + Math.max(0, M.z)) / (D * S); M.t = t;
    const m = id >= 0 ? P[id].m : R.face[id === -2 ? 'right' : id === -3 ? 'left' : id === -4 ? 'top' : id === -5 ? 'floor' : 'back'];
    const c = m(M); let em = M.em, gl = depth ? 0 : M.gl; const X = M.x, Y = M.y, Z = M.z, NX = M.nx, NY = M.ny, NZ = M.nz, r = LIN[c >> 16 & 255], g = LIN[c >> 8 & 255], b = LIN[c & 255];
    if (em >= 1) { O[0] = r; O[1] = g; O[2] = b; }
    else { light(R, X, Y, Z, NX, NY, NZ); const k = 1 - em; let l = Math.max(E[0], E[1], E[2], 1e-3); const q = Math.log2(l) * 2.6 + bay, f = Math.pow(2, Math.floor(q + .5) / 2.6) / l; O[0] = r * (E[0] * f * k + em); O[1] = g * (E[1] * f * k + em); O[2] = b * (E[2] * f * k + em); }
    if (gl > 0) { const dn = dx * NX + dy * NY + dz * NZ, a = O[0], b2 = O[1], c2 = O[2], w = Math.min(1, gl + (1 - gl) * Math.pow(1 - Math.abs(dn), 4) * .7), j = M.jx || 0; shade(R, X + NX * .01, Y + NY * .01, Z + NZ * .01, dx - 2 * dn * NX + j, dy - 2 * dn * NY, dz - 2 * dn * NZ, 1); O[0] = a * (1 - w) + O[0] * w; O[1] = b2 * (1 - w) + O[1] * w; O[2] = c2 * (1 - w) + O[2] * w; }
    { const m = Math.max(O[0], O[1], O[2]); if (m > 1) { const k = 1 / m; O[0] = O[0] * k; O[1] = O[1] * k + (1 - k) * .10; O[2] = O[2] * k + (1 - k) * .16; } }
    return { z: Z, nx: NX, ny: NY, em };
  }
  let bay = 0;
  /** trace room R into pb: its centre column is cx; rows y0..y1 */
  function* room(pb, R, cx, x0, x1, y0, y1, due) {
    P = R.prims; N = P.length; const ey = R.eye || EYE;
    for (let sy = y0; sy < y1; sy++) { if (due()) { yield; P = R.prims; N = P.length; }
      for (let sx = x0; sx < x1; sx++) { const fx = (sx + .5 - cx) / S, fy = (FLOOR - sy - .5) / S; if (R.clip && !R.clip(fx, fy)) continue;
        bay = (B4[(sy & 3) * 4 + (sx & 3)] / 16 - .47) * .42; M.sx = sx; M.sy = sy; const dx = fx, dy = fy - ey, dz = D, l = Math.hypot(dx, dy, dz), s = shade(R, fx, fy, 0, dx / l, dy / l, dz / l, 0);
        pb.brush({ z: R.zmap ? R.zmap(s.z) : .44 + Math.min(6, s.z) * .02, nx: s.nx * .8, ny: -s.ny * .8, occ: 0, emis: s.em > 1 ? .9 : 0, ztest: false }).put(sx, sy, enc(O[0]) << 16 | enc(O[1]) << 8 | enc(O[2])); } }
  }
  const box = (x0, y0, z0, x1, y1, z1, m, g) => ({ t: 0, x0, y0, z0, x1, y1, z1, m, ghost: g }), cyl = (x, z, r, y0, y1, m, g) => ({ t: 1, x, z, r, y0, y1, m, ghost: g }), ell = (x, y, z, rx, ry, rz, m, g) => ({ t: 2, x, y, z, rx, ry, rz, m, ghost: g });
  /** a glazed opening as a grid of facing samples */
  const pane = (x0, x1, y0, y1, z0, z1, nx, ny, nz, col, w, a, b) => { const L = []; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const u = (i + .5) / a, v = (j + .5) / b, X = x0 === x1 ? x0 : x0 + (x1 - x0) * u, Z = x0 === x1 ? z0 + (z1 - z0) * u : z0, Y = y0 === y1 ? y0 : y0 + (y1 - y0) * v; L.push([X, Y, y0 === y1 ? z0 + (z1 - z0) * v : Z, col[0], col[1], col[2], w / (a * b), nx, ny || 1e-9, nz]); } return L; };
  /** convex solid from planes [nx, ny, nz, d] with outward normals */
  const solid = (f, m) => ({ t: 3, f: f.map(p => { const l = Math.hypot(p[0], p[1], p[2]); return p.map(v => v / l); }), m });
  const at = (cx, x, y, z) => [cx + S * x * D / (D + z), FLOOR - S * (EYE + (y - EYE) * D / (D + z)), D / (D + z)];
  return { room, box, cyl, ell, pane, solid, at, cast, H, use(p) { P = p; N = p.length; } };
}
