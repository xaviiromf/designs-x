# Rendering Vey again

The page ships pictures only. They come from this scene, drawn with [pixelcore](https://github.com/xikhar/pixelcore) at commit `8c77ab4`. The engine is not in this folder.

| File | What it is |
|---|---|
| `lighthouse.js` | The scene: ground, buildings, water, the twelve months, the sun |
| `kit.js`, `trace.js` | Height field drawn from a fixed camera; ray-traced shadows and lamp light |
| `export.html`, `export.js`, `render.mjs` | Open the scene in a browser and save its parts to `raw/` (working files, not kept) |
| `water.py`, `pack.py`, `pack_air.py`, `stills.mjs`, `pack_stills.py` | Turn `raw/` into `../img/` |

1. Clone pixelcore, check out `8c77ab4` and bundle its engine as a global called `PX`:
   `npx esbuild pixelcore/assets/engine/pixelcore.js --bundle --format=iife --global-name=PX --outfile=engine.js`
   Put `engine.js` in this folder (do not commit it).
2. The island, once for each stay that looks different. Winter: `node render.mjs land 0 7 14` (also months 1, 10, 11). Summer: `node render.mjs land 8 4 3 7 10` (months 2 to 9). Months count from 0. Run these one at a time; each takes about 20 seconds without a graphics card.
3. `node render.mjs water`, `node render.mjs smoke 0 9 2 8 5`, `node render.mjs fog`.
4. `python3 pack.py` (needs numpy and Pillow; the first run takes two minutes) writes `sea`, `land-N` and `mark-N`, and `raw/patches.json`. Copy that table to `STAY` in the page.
5. `python3 pack_air.py` writes the smoke and fog, and `raw/air.json`. Copy its tables to `SMOKE` and `FOG`.
6. `node stills.mjs`, then `python3 pack_stills.py`, for the still pictures.

`node render.mjs full 8 4 0 3` saves complete engine frames (month, nights, seconds) to compare with the page.

## What is in the pictures

- `sea.webp`, four grey sheets of 480 x 540 stacked: resting level, swell, chop, distance to the shore. Swell and chop hold the phase in the upper four bits and the height in the lower four.
- `land-N.webp`: the lit island with clear water around it. Below row 540, the crates and the washing for the other stays.
- `mark-N.webp`: red, where white caps can break; green, where the sun can glint; blue, shadow on the water (128) and quiet water under the question (64).
- `smoke-*.webp`: 32 frames, 8 across. `fog.webp`: eight banks.
