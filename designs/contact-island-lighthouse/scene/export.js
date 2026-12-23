// runs the scene in a browser and hands its parts to render.mjs: lit land per month and stay, water fields, smoke, fog
const cv = document.getElementById('c'), S = window.SCENE; cv.width = S.W; cv.height = S.H;
const r = PX.createRenderer(cv, { width: S.W, height: S.H, scale: 1, autoResize: false, quality: 'med' }), sc = S.make(PX, r, {});
const frame = (draw, t = 0) => { for (let i = 0; i < 3; i++) { r.begin(sc.camera, t); draw(r, t); r.end(); } r.finishLight?.(); r.begin(sc.camera, t); draw(r, t); r.end(); return r.captureDataURL('final', 1); };
const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
window.LAND = async (mo, n) => { Object.assign(OFF, { sea: 1, smoke: 1, beam: 1, fog: 1, rain: 1, birds: 1 }); await sc.load(mo, n); sc.show(); const png = frame((r, t) => sc.render(r, t)), d = sc.data(); return { png, mask: b64(d.mask), shade: b64(d.shade) }; };
window.FULL = async (mo, n, t) => { for (const k in OFF) delete OFF[k]; await sc.load(mo, n); sc.show(); return frame((r, t) => sc.render(r, t), t); };
window.WATER = () => { const d = sc.data(); return { x: b64(d.x), z: b64(d.z), d: b64(d.d), field: b64(d.field), tile: b64(d.tile) }; };
// a translucent volume over black and over white: its own colour and alpha follow from the two. A small canvas is enough.
const vol = (w, h, bgs, shots) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = PX.createRenderer(c, { width: w, height: h, scale: 1, autoResize: false, quality: 'low' }); const cam = { x: 0, y: 0 };
  const out = bgs.map(bg => { const b = new PX.PixelBuf(w, h); b.brush({ z: .6, occ: 0, mat: { unlit: true }, ztest: false }).rect(0, 0, w, h, bg); q.setLayers([b.toLayer('sea', .6)]); q.setEnvironment({ palette: null, ambient: { near: [1, 1, 1], far: [1, 1, 1], form: 0 }, gi: { sky: [0, 0, 0], skyBelow: 0 }, bloom: { threshold: 9, intensity: 0, radius: 1 }, litClamp: 1 });
    return shots.map(f => { for (let i = 0; i < 2; i++) { q.begin(cam, 0); f(q.fx); q.end(); } return q.captureDataURL('final', 1); }); }); q.destroy?.(); return out; };
const A = { blend: 'alpha', lit: false, gain: 1, z: 0 };
window.SMOKE_ = (mo, N) => { const Mo = sc.months[mo], dark = sc.sun(mo).elev < -1, wind = 10 + Mo.swell * 16; return vol(130, 80, [0, 0xffffff], Array.from({ length: N }, (_, k) => fx => fx.style(A).veilStyle(sc.SMOKE).plume(8, 62, 34 + wind * 1.3, 21 + wind * .45, 2, 11, dark ? 0x5a6a86 : 0xf4f0ea, .8, 9, .7, 0, k * 28 / N))); };
window.FOG_ = () => vol(424, 84, [0, 0xffffff], sc.FOGS.map(([x, y, rx, ry, a]) => fx => fx.style(A).veilStyle(sc.FOG).veil(212, 42, rx, ry, 0xe4ecea, a, x * 3, y)));
window.READY = true;
