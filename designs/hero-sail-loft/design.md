---
title: Sail loft
section: hero
subject: Gullwick Sail Loft, a small loft that cuts and sews spinnakers to order in the colours the customer chooses.
aesthetic: A spinnaker in saturated nylon against real sky and green shallows. Swelling italic lettering of the kind painted on a boat's transom, navy on the sea, and a lemon order sheet with the flat cutting plan.
mode: light
style: canvas
fonts:
  - Shrikhand 400 (Google Fonts)
  - Hind 400, 500, 600 (Google Fonts)
js: "A cloth simulation (position-based dynamics on a 37 by 45 grid) drawn in WebGL2: wind, sheets, halyard, dragging, repainting any of 19 panels. The same panel map builds the SVG cutting plan, the share of each cloth and the in-page order form. No library."
libraries: []
tags: [cloth-simulation, webgl, configurator, sailing, photograph, colour-picker, drag, daylight, made-to-order]
use_when:
  - The product is a made-to-order textile or soft good (sails, kites, tents, flags, awnings) and the buyer chooses its colours.
  - The first screen should let people handle the product, not read about it.
  - The brand can carry strong, saturated colour in daylight.
avoid_when:
  - There is no fabric in the product, since the cloth would only be decoration.
  - The page needs several messages or a long menu above the fold.
  - The audience is mostly on very old devices without WebGL2 and the still would be all they see.
---

## Why it works

**The bold idea: the hero is the product, at full size and in use.** A spinnaker hangs over the sea and holds real wind. It can be pulled, emptied, filled again and repainted panel by panel, and then ordered as it stands. Nothing else on the first screen competes with it: one line of lettering, one row of tools, one button.

- **It behaves like nylon.** The sail is cut to a curved shape, so it bellies when it fills. Air resists a panel face-on and slips past it edge-on, so the edges curl and the cloth falls slowly. Two sheets and a halyard hold the corners as ropes do: they pull, never push.
- **It is lit like nylon.** The sun stands behind it. Light passes through the dye, so colours deepen where the cloth turns away, seams and corner patches read darker because they are two or more layers, and a fold throws a tinted shadow on the cloth behind it.
- **The whole sail shows, head to foot.** An earlier fit ran larger and let the top edge cut the head off. That read as a coloured dome. Fitted by height, it reads at once as a sail on a halyard, and all nineteen panels can be seen and pressed.
- **Calm looks like calm.** As the wind drops the sheets ease, and the sail closes and hangs from its head instead of being stretched into a knot. Cloth keeps a small distance from itself, so folds lie against each other.
- **The construction is real.** Nineteen panels in a tri-radial layout: gores from the head and both clews, bands across the belly. Seams, zigzag thread, ripstop yarn, edge tape and corner rings are drawn from the same panel map that the cutting plan uses.
- **One map, three uses.** `panelAt()` answers which panel is under the pointer, paints the sail and measures the share of each cloth in the order. What you design is what the form sends.
- **The headline sits where the boat would be**, in the water under the foot of the sail. The sail is kept above it, so the text always has only sea or a pale rope behind it.

The version rejected first: a cream page, a high-contrast serif on the left, a small vector sailboat on the right and swatches as round dots.

## Do not touch

- The sail stays above the headline. The `guard` plane and the self-tightening halyard (`hoist`) keep the cloth out of the text; without them a dropped sail covers the words.
- The two sheets are made fast wide and high (`lines`, the two clew entries), so at desktop height they leave the frame above or beside the lettering. Lower fastening points draw a rope through the headline, so `fasten()` raises them step by step until both ropes pass over the ends of the title at the window's own proportions (checked from 360 to 1920 px wide, 1366 x 650 included, at 4, 14 and 24 knots). On a phone the sail is fitted to the width so that both clews stay in the frame.
- The sun direction is behind the sail (`SUN` has a negative z). Lit from the front the cloth looks like painted plastic.
- `press` (the steady pressure) goes with wind speed squared. Without it the edges collapse inwards.
- `apart()` keeps the cloth from passing through itself, `EASE` lets the sheets out in light air and `REACH` limits how far a hand can pull. Remove any of the three and calm or a hard pull ties the sail in a knot.
- Grid, steps per frame and constraint stiffness belong together. Fewer than about 8 steps makes the cloth stretch like rubber.
- Rope and swatch colours are light or outlined, so navy text over them keeps its contrast.
- `touch-action: pan-y` on the canvas lets a phone scroll past the sail.
- The order ground must differ from every cloth on the rack, or panels vanish in the plan.

## Motion

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| The sail fills and moves in the wind | signature | Load, then the wind slider | Simulated; full about 1.5 s after the hoist | One settled frame, redrawn when the wind value changes |
| The sail is pulled | response | Drag by mouse, pen or a sideways touch | Follows the hand; released where it is | Off |
| A panel changes cloth | response | Click, tap | About 0.18 s mix (Enter: at once) | At once |
| Panel outline | response | Hover, or arrow keys with the sail focused | At once | The same |
| Swatch lifts | response | Hover, choice | 0.16 s | At once |

The cloth and the drawing run in a worker (`sailEngine()`, started from the page's own script; the canvas is handed over with `transferControlToOffscreen`), so building the sail and flying it never hold up the page while it loads or scrolls. The page sends the hands, the wind, the cloths and the title's place; the engine answers with the panel under the hand. In the worker the first 0.8 s of the hoist is flown before anything is shown, and until then the still stands in. A browser that cannot draw from a worker runs the same function on the page.

Drawing stops when the hero is off screen, when the tab is hidden, and when the air is calm and the cloth has come to rest. If frames take too long the drawing resolution steps down, to 60% at the least. A lost WebGL context shows the still and rebuilds when it returns.

Without WebGL or JavaScript, `img/sail-still.webp` takes the canvas's place. Without WebGL the swatches still work on the cutting plan below. Without JavaScript the plan and the form are hidden and an email address takes their place. The sail takes arrow keys and Enter; the plan does the same with one tab stop.

## Photographs

| File | Species or subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/sea.webp` | Shallows and cumulus off Grand Turk, Turks and Caicos Islands | Jared (Flickr: jared422) | CC BY 2.0 | https://www.flickr.com/photos/jared422/14768511532 |

`--sky` and `--sea` are sampled from this photograph; `--ink` is its horizon water, darkened for text (measured on the render at 390, 1440 and 1600 px wide: the darkest pixel behind the small text gives 4.5:1, and 99% of the water at least 4.9:1). `img/sail-still.webp` is not a photograph: it is one frame of this design's own renderer, with a transparent ground. The eight cloth colours and the lemon order ground are chosen, not sampled.

## Lineage

Round 4 (December 2026). The idea of treating the page as a material people can touch, with quiet defaults, pausing off screen and a plain page underneath, was studied in [Canvas UI](https://github.com/DavidHDev/canvas-ui) at commit 004b833 (MIT with the Commons Clause), above all its Cloth component. That licence forbids redistributing or porting the components, so nothing here is copied, translated or adapted from it: the solver, the aerodynamics, the panel map and the shaders were written for this design from general principles (position-based dynamics, B-spline surfaces, shadow mapping, absorption in dyed layers).

## Adapting

1. Change the eight `--cloth-*` tokens. The shader, swatches, plan and cloth list read them; update `CLOTHS`, `NAMES` and the radio labels if the number or names change.
2. Set the opening colours in `colours` (19 numbers: 0-5 head, 6-10 left corner, 11-15 right corner, 16-18 belly).
3. For another cut (a kite, a flag, an awning), rewrite `panelAt()`, the GLSL `panel()` and `shape()` together, and the resting form in `flying()`. Keep the three in step.
4. Replace the photograph with your own open water, field or street, with a calm lower third for the headline, and re-sample `--sky`, `--sea` and `--ink`. If the light in it comes from elsewhere, move `SUN`.
5. Re-export the still after changing colours or shape: the canvas alone, on a transparent ground, with reduced motion on, from a 1366 x 650 window at 900 px high, with 450 px added on top through which the halyard goes on (a phone shows them).
6. The headline fits one line at up to about 21 characters; longer ones need a smaller `--t-h1`.

| Token | Role |
|---|---|
| `--cloth-white` … `--cloth-green` | The nylons on the rack |
| `--sky`, `--sea` | Tones of the photograph; page ground while it loads |
| `--ink` | Text, button, plan lines |
| `--bolt` | Ground of the order section |
| `--paper`, `--error` | Fields; error borders |
| `--font-display`, `--font-text` | Shrikhand; Hind |
| `--t-xs` … `--t-h1` | Type scale |
| `--s-1` … `--s-8`, `--gutter` | Spacing scale, side gutter |
| `--ease` | Curve of the small responses |
