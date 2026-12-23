# The valley, from source to pictures

The page ships only pictures. These files render them again with [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar (MIT), commit `8c77ab4`. The engine is not copied here.

| File | What it holds |
|---|---|
| `scene.js` | The place: terrain, firs, viaduct, station, train, steam. `ENV` is the light of each hour, `PALETTES` its colours, `SKY` and `CLOUDS` its sky |
| `kit.js` | Noise, height-field terrain and conifers |
| `parts.js` | Renders one hour in parts: valley, valley in cloud shade, train, 24 puffs of steam in 36 ages, coach light on the stone, and what stands in front of the train |
| `render.mjs` | Opens the scene in Chromium and runs `parts.js` |
| `pack.py` | Cuts the renders into lossless WebP sheets (needs Pillow and numpy) and draws the cloud-shadow shapes |
| `still.mjs` | Takes the first frame from the page's own player, for the pictures that do not move |

## Render again

Run in this folder, once per hour you changed. It needs Chromium, Node 22 and `npm ci` in `site/` (for rolldown). A render takes a minute or two on a machine without a GPU.

```sh
git clone https://github.com/xikhar/pixelcore /tmp/pixelcore && git -C /tmp/pixelcore checkout 8c77ab4
node render.mjs /tmp/pixelcore noon     # noon also writes the mask of what stands in front; do it first
node render.mjs /tmp/pixelcore dusk
rm -f out/n-*                           # first pass: steam as rendered
python3 pack.py ../img noon dusk
node still.mjs dusk raw                 # dawn and dusk: measure it against the whole plume, then correct its tones
python3 pack.py ../img noon dusk
node still.mjs noon still; node still.mjs dusk still
python3 pack.py ../img noon dusk
```

`out/` is scratch; delete it. `render.mjs` prints `hash`: if you change the puffs, paste it into `SPREAD` in `index.html`. Any change to the skyline also needs a new mask in the page's CSS (`SC.maskOf('noon')` and `SC.maskOf('dusk')` return it as a PNG data URL).

Numbers shared by scene and player: deck row 358, speed 38 px a second, one puff every 5 px, cells of 30 px, 32 to a row.
