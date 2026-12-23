# Re-rendering the bathhouse

The page loads only pictures. They come from this scene, drawn with [pixelcore](https://github.com/xikhar/pixelcore) (MIT), which is not included.

1. Get pixelcore at commit `8c77ab4` and put it here as `scene/pixelcore/` (do not commit it).
2. Serve this folder (`python3 -m http.server`) and open `bench.html?w=2880`. Press **house**: it saves `bg.png` and `front.png`.
3. Open `bench.html` (no parameter). Press **cast**, **walk**, **steam-pool**, **steam-wash** and **steam-vent**. Each takes up to a minute. Put every file in one folder, for example `png/`.
4. `python3 assemble.py png ../img` (needs Pillow) writes the lossless WebP files and builds the five stills from the same parts, at the frame the page starts on. With `--stills` it skips the steam sheets, which are slow to pack.
5. If something moved or changed size, copy its numbers from `cast.json` (steam: from the console) to `CAST` in `../index.html` and `ST` in `assemble.py`.

| File | What it holds |
|---|---|
| `bathhouse.js` | The rooms as boxes, cylinders and ellipsoids with a material each; the shell, the garden, the people, the steam; the palette |
| `trace.js` | The small ray tracer that lights each room in one-point perspective |
| `kit.js` | Noise and the hillside outside |
| `export.js` | Which frames are taken, and how they are cut out of the empty room |

Change a room in `rooms`, a person in `cast`, and where the visitor stops in `STAND` (also in `../index.html`). The walk frames are the same everywhere, because the light on people does not depend on where they are. `front.webp` hides the visitor behind whatever is nearer than 1.6 m, the line they walk on. Colours snap to `PAL`; new colours need new entries there.
