---
title: Osk Valley Railway
section: hero
subject: A fictional narrow-gauge steam railway that runs three trains a day from Osk up to Fellhead, over an eight-arch viaduct.
aesthetic: "A lit pixel valley at full width: snow peak, fir slopes, limestone and a red train, in the hard clear colour of a mountain noon. A solid cobalt timetable runs along the foot, set in Jost, a geometric sans from the family of 1930s mountain-railway lettering."
mode: light
style: pixel
fonts:
  - Jost (Google Fonts, variable weight)
js: "One inline script bakes the valley once per departure (terrain, firs, masonry), then draws it at about 30 frames a second through the bundled pixelcore engine: the train, its steam and the water. It also swaps the light when a departure is chosen and handles the seat form. Without it the page keeps three rendered stills and the choice still changes them."
libraries: ["pixelcore 8c77ab4"]
tags: [landscape, train, time-of-day, webgl, booking, mountain, daylight, scene-as-control]
use_when:
  - A journey, a timetable or a place where the hour you choose really changes what you get.
  - Tourism, outdoor or heritage products that want a landscape but have no photographs of their own.
  - A first screen that should hold one choice and one action.
avoid_when:
  - The product must be shown as it really looks; this is an invented valley.
  - Long copy, many options or navigation have to share the first screen.
  - Pages where a 400 KB script and a GPU canvas are out of budget (the stills alone still work).
---

## Why it works

**The departure time stands in the sky behind the mountain.** The two halves of the clock flank the summit, and the peak, the hills and the noon clouds pass in front of them. The digits are not a caption on a picture: they are inside the valley, at the distance of the horizon. Choosing another train changes the digits and the hour of the whole scene together, so the timetable and the picture say the same thing.

- **The control is the subject.** Three departures are three qualities of light: 06:20 has mist and a pink peak, 12:10 has hard sun, 19:45 has a red sky and lit coaches. The visitor compares the thing they came for, not three equal cards.
- **Real depth.** The mountain, the side valleys and the river meadow are height fields, projected once and lit by a sun with a position. Shadows on the snow, the shaded bank and the piers all agree with it. Mist and tone step back in planes.
- **The train crosses.** It leaves the platform when a departure is picked, takes the viaduct at a steady speed, goes into the tunnel, and comes round again. Its steam stays where it was left and drifts.
- **One board, no boxes on the picture.** Heading, trains, seats and action sit in a single cobalt strip taken from the top of the noon sky. The chosen train is a slab of lamp yellow.
- **Crisp at every width.** One art pixel is always a whole number of device pixels (2 CSS px, 3 on very wide screens). The page crops the valley; it never rescales it.

**The slop version we rejected:** a vintage travel poster in bottle green and cream, a tall serif headline at the left, a train at the right, "All aboard" above it and a row of three feature cards below.

## Do not touch

- The skyline mask on the digits (`--skyline`). Without it the time floats on top of the picture and the idea is gone. If the terrain changes, export the mask again from the same render.
- `--px`: whole device pixels only, and `image-rendering: pixelated`. A fluid canvas width blurs the grid.
- The three stills in `img/` must match the first canvas frame (same train position), or the handover shows a jump.
- The interface is HTML in Jost. Never set it in pixel letters.
- The "Stop the train" control: the scene moves for more than five seconds, so it needs a pause.
- The palettes are fitted per departure. Changing a sky colour alone will band; fit a new palette from the unquantised render.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Train crosses the viaduct, wheels and rods turn, steam trails and thins | signature | WebGL scene | Runs while visible | 38 art px a second, about 30 frames a second | One still frame |
| Light changes: the old picture leaves pixel by pixel in an ordered pattern | response | Ordered dissolve | Choosing a train | 0.45s, 16 held steps | Instant |
| Board and digits take the colours of the hour | response | MI1 | Choosing a train | 0.2s for the ground, 0.16s for the chosen cell, digits at once | Instant |
| Train pulls out of the platform | response | WebGL scene | Choosing a train, holding seats | About 4s to full speed | Not played |
| Buttons | response | MI1 | Hover, press, Enter or Space | 0.16s | Instant |

Choices made with the keyboard skip the dissolve. The loop stops when the hero is off screen, the tab is hidden, or the visitor stops the train. A machine that cannot keep up keeps the last frame and drops the motion. If the graphics context is lost, the still under the canvas shows until it comes back.

## Lineage

Round 4 (December 2026), from the third set of source projects. Built with [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar, commit `8c77ab4`, MIT licence (kept in `vendor/LICENSE`).

What we took: the engine itself (layered pixel buffers with normals and depth, the light and occlusion passes, palette snapping, the scene baker, stone and roof builders) and its working method of rendering, looking and correcting in rounds. The engine is bundled as one classic script with only the functions the design calls. What is ours: the height-field terrain, the firs, the train and its steam, the viaduct, the three hours of light with their fitted palettes, the page and its copy. No artwork from the project is used.

## Adapting

Change the departures in the form and in `TRAINS`, then the three `ENV` entries (sun, sky, fog) in the scene. Keep to three or four choices: each one needs its own still, about 80 KB. The digits work for any four-figure time; a price or a year of the same length also fits.

| Token | Role |
|---|---|
| `--board`, `--board-deep` | Timetable strip, sampled from the top of the sky; overridden per departure |
| `--lamp`, `--on-lamp` | The chosen departure |
| `--digits` | The time in the sky; decorative, it repeats the chosen departure |
| `--px` | CSS pixels per art pixel |
| `--aim`, `--crop` | Which column and which bottom rows of the picture the screen shows |
| `--head` | Rows of sky a short window may lose. The digits and the peak start just below it, so what goes next is the foot of the viaduct |
| `--clock` | Digit height in art pixels |
