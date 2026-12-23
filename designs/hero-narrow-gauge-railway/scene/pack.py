# python3 pack.py ../img <hours> : cuts the renders in out/ into the pictures the page loads
import sys, os, numpy as np; from PIL import Image
O = sys.argv[1]; os.makedirs(O, exist_ok=True); W, H = 960, 500
rgb = lambda n: np.array(Image.open(f'out/{n}.png').convert('RGB')); alpha = lambda n: np.array(Image.open(f'out/{n}.png').getchannel('A')) > 127
def tone(s, k):
    # a puff rendered alone comes out darker than one inside the plume: give the sheet the tones of the whole plume, colour by colour
    f = f'out/n-{k}-raw.png'
    if k == 'noon' or not os.path.exists(f): return s
    lum = lambda a: a.astype(float) @ [.3, .59, .11]; box = np.s_[230:334, 100:640]
    def cols(img, base): p = img[box][np.any(img[box] != base[box], 2)]; u, n = np.unique(p, axis=0, return_counts=True); o = np.argsort(lum(u)); return u[o], np.cumsum(n[o]) / n.sum(), n[o] / n.sum()
    ref, mine, base = rgb(f'{k}-whole'), rgb(f'n-{k}-raw'), rgb(f'{k}-plate')
    ru, rc, _ = cols(ref, base); mu, mc, mn = cols(mine, base); out = s.copy()
    for u, c, n in zip(mu, mc, mn): out[np.all(s == u, 2)] = ru[min(len(ru) - 1, np.searchsorted(rc, c - n / 2))]
    return out
def save(a, name, keep=None):
    if keep is not None: a = np.where(keep[..., None], a, 0); a = np.dstack([a, np.where(keep, 255, 0)]).astype('uint8')
    f = f'{O}/{name}.webp'; Image.fromarray(a.astype('uint8')).save(f, lossless=True, quality=100, method=6, exact=False); print(name, a.shape[1::-1], os.path.getsize(f) // 1024, 'KB')
front = alpha('noon-front-a'); one = np.full((H, W, 3), 255)
save(one[190:362], 'front', front[190:362])                       # what the train passes behind, rows 190 to 361
A = 100                                                            # cloud shade starts at this row
for k in sys.argv[2:]:
    plate = rgb(f'{k}-plate'); save(plate, k)
    t, ta = rgb(f'{k}-train'), alpha(f'{k}-train-a')
    save(np.hstack([t[329:359, 10:230]] + [t[329:359, 300 + 80 * i:350 + 80 * i] for i in range(4)]), f'{k}-train', np.hstack([ta[329:359, 10:230]] + [ta[329:359, 300 + 80 * i:350 + 80 * i] for i in range(4)]))
    s = [rgb(f'{k}-steam{i}')[:420] for i in (0, 1)]; a = [alpha(f'{k}-steam{i}-a')[:420] for i in (0, 1)]; save(tone(np.vstack(s), k), f'{k}-steam', np.vstack(a))
    if k == 'noon':                                                # the valley in cloud shade: far land above, near land below
        sh = rgb('noon-shade'); d = np.any(sh != plate, 2)
        save(np.vstack([sh[A:], sh[A:]]), 'noon-shade', np.vstack([(d & ~front)[A:], (d & front)[A:]]))
    else:                                                          # masonry and bank as the lit coaches light them
        xs = [330, 465, 600, 735, 870]; fr = np.stack([rgb(f'{k}-glow{x}') for x in xs]); cx = np.arange(W); pick = np.array([min(range(5), key=lambda i: abs(c - (xs[i] - 135))) for c in cx])
        g = fr[pick, :, cx].transpose(1, 0, 2); y = np.arange(H)[:, None]; d = np.abs(g.astype(int) - plate).sum(2)
        save(g[300:], f'{k}-glow', ((d > 14) & (front | (y >= 360)))[300:])
# two drifting cloud-shadow fields, 960 px round: flat shapes for the far slopes, fuller ones for the near ground
rng = np.random.default_rng(11); B = np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4) / 16
def field(cw, ch, h):
    out = np.zeros((h, W)); amp = 0
    for o in range(3):
        nx = round(W / cw) * 2 ** o; ny = h // max(1, ch >> o) + 3; L = rng.random((ny, nx)); u = np.arange(W) * nx / W; v = np.arange(h) * (2 ** o) / ch; i, j = u.astype(int), v.astype(int); f, g = u - i, v - j; f = f * f * (3 - 2 * f); g = (g * g * (3 - 2 * g))[:, None]
        out += .5 ** o * ((L[j][:, i] * (1 - f) + L[j][:, (i + 1) % nx] * f) * (1 - g) + (L[j + 1][:, i] * (1 - f) + L[j + 1][:, (i + 1) % nx] * f) * g); amp += .5 ** o
    return out / amp
m = []
for cw, ch in ((240, 80), (240, 150)):
    n = field(cw, ch, H - A); q = np.quantile(n, .46); band = .005; t = (q + band - n) / (2 * band); yy, xx = np.mgrid[:H - A, :W]; m.append(t > B[(yy // 2) % 4, (xx // 2) % 4])
m = np.vstack(m); save(np.full(m.shape + (3,), 255), 'clouds', m)
# the reach of the train's light along the line: solid beside the coaches, dithered away over 70 px at both ends
x = np.arange(420); r = np.clip(np.minimum(x, 419 - x) / 70, 0, 1); yy, xx = np.mgrid[:200, :420]; save(np.full((200, 420, 3), 255), 'reach', r[None, :] > B[(yy // 2) % 4, (xx // 2) % 4])
# the station lamp warms the steam that passes it
yy, xx = np.mgrid[:120, :140]; r = 1 - np.hypot(xx - 70, yy - 60) / 68; l = np.zeros((120, 140, 4), 'uint8'); l[..., :3] = (255, 150, 72); l[..., 3] = np.where(r * 1.5 > B[(yy // 2) % 4, (xx // 2) % 4], 90, 0) * (r > 0); l[l[..., 3] == 0] = 0; Image.fromarray(l).save(f'{O}/lamp.webp', lossless=True, method=6)
# the train, its steam and the cloud shade as one picture for a page that does not move (out/n-<hour>-still.png comes from the player)
for k in sys.argv[2:]:
    f = f'out/n-{k}-still.png'
    if os.path.exists(f): a = np.array(Image.open(f)); save(a[..., :3], f'{k}-still', a[..., 3] > 127)
