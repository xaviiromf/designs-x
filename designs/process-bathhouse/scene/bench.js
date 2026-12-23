// the bench: FRAME(parts, camera x) draws one frame; GRAB(x, y, w, h) reads world pixels of it
(async () => {
  window.PX = await import('./pixelcore/assets/engine/pixelcore.js');
  const q = new URLSearchParams(location.search), c = document.getElementById('c'), W = +(q.get('w') || 480), H = 280; c.width = W; c.height = H;
  const r = PX.createRenderer(c, { width: W, height: H, scale: 1, autoResize: false, quality: 'med' }), sc = SCENE.make(PX, r, { palette: true });
  await sc.load(); sc.show(); const cp = document.createElement('canvas'), g = cp.getContext('2d', { willReadFrequently: true }); cp.width = W; cp.height = H;
  const cam = { x: 0, y: 0 }; let first = true;
  window.FRAME = (P, x = 0) => { cam.x = x; const n = first ? 4 : 1; first = false; for (let i = 0; i < n; i++) { r.begin(cam, 0); sc.render(r, 0, P); r.end(); } if (n > 1) { r.finishLight?.(); r.begin(cam, 0); sc.render(r, 0, P); r.end(); } g.drawImage(c, 0, 0); };
  window.GRAB = (x, y, w, h) => g.getImageData(x - cam.x, y, w, h);
  window.R = r; window.SC = sc; window.READY = true;
  for (const k of W === 2880 ? ['house'] : Object.keys(EXPORT).filter(k => k !== 'house')) { const e = document.createElement('button'); e.textContent = k; e.onclick = async () => { for (const [n, u] of Object.entries(await EXPORT[k]())) { const a = document.createElement('a'); a.download = n; a.href = u; a.click(); } }; document.body.append(e); }
})().catch(e => console.error(e.stack || e));
