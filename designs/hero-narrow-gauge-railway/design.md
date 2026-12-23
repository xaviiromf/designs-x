---
title: Osk Valley Railway
section: hero
subject: A fictional narrow-gauge steam railway that runs three trains a day from Osk up to Fellhead, over an eight-arch viaduct.
aesthetic: "A lit pixel valley at full width: snow peak, fir slopes, limestone and a red train, in the hard clear colour of a mountain noon. A solid cobalt timetable runs along the foot, set in Jost, a geometric sans from the family of 1930s mountain-railway lettering."
mode: light
style: pixel
fonts:
  - Jost (Google Fonts, variable weight)
js: "One inline script, no library. It puts ready-made pixel pictures together on small 2D canvases: the valley, the train (four wheel positions), puffs of steam, the light of the coaches on the stone, cloud shade at noon. It fetches one hour, then the other two when idle, swaps them when a departure is chosen and handles the seat form. Without it the page keeps three stills and the choice still changes them."
libraries: []
tags: [landscape, train, time-of-day, pixel-sprites, booking, mountain, daylight, scene-as-control]
use_when:
  - A journey, a timetable or a place where the hour you choose really changes what you get.
  - Tourism, outdoor or heritage products that want a landscape but have no photographs of their own.
  - A first screen that should hold one choice and one action.
avoid_when:
  - The product must be shown as it really looks; this is an invented valley.
  - Long copy, many options or navigation have to share the first screen.
  - The scene has to change freely while the page runs. Every hour here is rendered beforehand; a new one means a new render.
---

## Why it works

**The departure time stands in the sky behind the mountain.** The two halves of the clock flank the summit, and the peak, the hills and the noon clouds pass in front of them. The digits are not a caption on a picture: they are inside the valley, at the distance of the horizon. Choosing another train changes the digits and the hour of the whole scene together, so the timetable and the picture say the same thing.

- **The control is the subject.** Three departures are three qualities of light: 06:20 has mist and a pink peak, 12:10 has hard sun, 19:45 has a red sky and lit coaches. The visitor compares the thing they came for, not three equal cards.
- **Real depth.** The mountain, the side valleys and the river meadow are height fields, projected once and lit by a sun with a position. Shadows on the snow, the shaded bank and the piers all agree with it. Mist and tone step back in planes.
- **The train crosses.** It leaves the platform when a departure is picked, takes the viaduct at a steady speed, goes into the tunnel, and comes round again. Its steam stays where it was left and drifts.
- **One board, no boxes on the picture.** Heading, trains, seats and action sit in a single cobalt strip taken from the top of the noon sky. The chosen train is a slab of lamp yellow.
- **Crisp at every width.** One art pixel is always a whole number of device pixels (2 CSS px, 3 on very wide screens, 1 on phones, where the time stands whole above the summit, colon included, and the train, five arches and the tunnel mouth fit one screen). The page crops the valley; it never rescales it.

**The slop version we rejected:** a vintage travel poster in bottle green and cream, a tall serif headline at the left, a train at the right, "All aboard" above it and a row of three feature cards below.

## Do not touch

- The skyline mask on the digits (`--skyline`). Without it the time floats on top of the picture and the idea is gone. If the terrain changes, export the mask again from the same render.
- `--px`: whole device pixels only, and `image-rendering: pixelated`. A fluid canvas width blurs the grid.
- The `-still` pictures in `img/` must match the first canvas frame (same train position), or the handover shows a jump.
- The order of the parts: valley, coach light or cloud shade, steam, train, then everything in `front.webp` cut out again. That cut is what puts the train behind the station, the parapet and the rock.
- No engine and no light computed in the page. The first version did that and froze the browser on load and on every choice.
- The interface is HTML in Jost. Never set it in pixel letters.
- The "Stop the train" control: the scene moves for more than five seconds, so it needs a pause.
- The palettes are fitted per departure. Changing a sky colour alone will band; fit a new palette from the unquantised render.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Train crosses the viaduct, wheels and rods turn, steam trails and thins | signature | Pixel sprites on a 2D canvas | Runs while visible; on a phone it comes round again as soon as the last coach is in the tunnel | 38 art px a second in whole px; steam 14 frames a second | One still picture |
| At dawn and dusk the light of the coaches follows them along the masonry | ambient | Pre-lit picture, seen through a moving dithered window | With the train | Every 3 px of travel | One still picture |
| At noon cloud shade slides over the valley | ambient | Pre-shaded picture, seen through drifting shadow shapes | Runs while visible | 6 art px a second, 6 steps | One still picture |
| Light changes: the old picture leaves pixel by pixel in an ordered pattern | response | Ordered dissolve | Choosing a train, holding seats | 0.45s, 16 held steps | Instant |
| Board and digits take the colours of the hour | response | MI1 | Choosing a train | 0.2s for the ground, 0.16s for the chosen cell, digits at once | Instant |
| Train pulls out of the platform under a standing plume | response | Pixel sprites on a 2D canvas | Choosing a train, holding seats | About 4s to full speed | Not played |
| Buttons | response | MI1 | Hover, press, Enter or Space | 0.16s | Instant |

Choices made with the keyboard skip the dissolve. The loop stops when the hero is off screen, the tab is hidden, or the visitor stops the train. The old picture stays until the new one is decoded, and a new picture is drawn one part per frame. If a part cannot be fetched, the still for that hour shows instead.

## Lineage

Round 4 (December 2026), from the third set of source projects. The pictures were rendered with [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar, commit `8c77ab4`, MIT licence. The engine is a tool here: none of it is in the page.

What we took: its layered pixel buffers with normals and depth, the light and occlusion passes, palette snapping, the scene baker, stone and roof builders, and its working method of rendering, looking and correcting in rounds. What is ours: the height-field terrain, the firs, the train and its steam, the viaduct, the three hours of light with their fitted palettes, the player that puts the parts together, the page and its copy. No artwork from the project is used.

The first version ran the engine in the page and hung on real computers. The rework keeps the picture and moves all the rendering to build time.

## Adapting

Change the departures in the form and in `TRAINS`. For another light, place or train, edit the scene in `scene/` and render its pictures again: `scene/README.md` has the exact steps. Keep to three or four choices: each one needs its own set, 130 to 230 KB. The digits work for any four-figure time; a price or a year of the same length also fits.

| Token | Role |
|---|---|
| `--board`, `--board-deep` | Timetable strip, sampled from the top of the sky; overridden per departure |
| `--lamp`, `--on-lamp` | The chosen departure |
| `--digits` | The time in the sky; decorative, it repeats the chosen departure |
| `--px` | CSS pixels per art pixel |
| `--aim`, `--crop` | Which column and which bottom rows of the picture the screen shows |
| `--head` | Rows of sky a short window may lose. The digits and the peak start just below it, so what goes next is the foot of the viaduct |
| `--clock` | Digit height in art pixels |
