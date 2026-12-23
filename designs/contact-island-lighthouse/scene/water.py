# The sea of the scene (three drifting layers of noise) turned into something a page can play from tables:
# at every pixel, two waves with a fixed length in time and their own phase and height, on top of a resting level.
import os, warnings, numpy as np
from PIL import Image
W, H = 960, 540
R = lambda n: np.fromfile('raw/water-%s.f32' % n, '<f4')
x, z, d, fld = [R(k).reshape(H, W) for k in ('x', 'z', 'd', 'field')]
tile = R('tile').reshape(256, 256)
N = lambda a, b: tile[np.floor(b).astype(int) & 255, np.floor(a).astype(int) & 255]
sea = fld > -90
LONG, SHORT, WARM = 3.6, 2.4, 1.25          # seconds of the swell and of the chop; one wave needs a little more height than noise
swell = lambda T: N(x * 1.5 + z * .9 - T * 7, z * 4.4 + x * .5) - .5
chop = lambda T: N(x * 3.6 - T * 5 + 90, z * 9 + T * 3 + 40) - .5
def fit(f, P, n=43):                        # f(T) ~ mean + height * cos(2 pi T / P + phase)
    c = np.zeros((H, W), complex); m = np.zeros((H, W))
    for k in range(n):
        T = (k / n - .5) * P; v = f(T); m += v / n; c += v * np.exp(-2j * np.pi * T / P) * 2 / n
    return m, np.abs(c), np.angle(c)
def fill(a):                                # carry the water on under the island, so the edge of the sheet is quiet
    a = np.where(sea, a, np.nan)
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        while (n := np.isnan(a)).any():
            a = np.where(n, np.nanmean(np.stack([np.roll(a, s, ax) for s, ax in ((1, 0), (-1, 0), (1, 1), (-1, 1))]), 0), a)
    return a
if os.path.exists('raw/fit.npz'):
    _ = np.load('raw/fit.npz'); ma, A1, p1, mb, A2, p2, L = [_[k] for k in ('ma', 'A1', 'p1', 'mb', 'A2', 'p2', 'L')]
else:
    ma, A1, p1 = fit(swell, LONG); mb, A2, p2 = fit(chop, SHORT); L = fill(fld) + 2.1 * 1.3 * ma + 1.5 * mb
    np.savez('raw/fit.npz', ma=ma, A1=A1, p1=p1, mb=mb, A2=A2, p2=p2, L=L)
