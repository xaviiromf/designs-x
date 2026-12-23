---
title: Printed on the box
section: features
subject: Kade, a fictional Rotterdam maker of front-loading cargo e-bikes, presenting the systems of the Kade L2 and taking test-ride bookings.
aesthetic: Dutch cycle-lane red from edge to edge, a white cargo bike drawn wider than the screen, and the headline printed in blue-black ink on its birch plywood box.
mode: light
style: bold
fonts:
  - Darker Grotesque 900 (Google Fonts). The headline on the box, part titles, prices and the wordmark
  - Wix Madefor Text 400-700 (Google Fonts). Body, navigation, specification and form
js: Moves the camera along the bike as the page scrolls, swaps the four boxes and their loads, adds up the price and runs the test-ride dialog.
libraries: []
tags: [product, cargo-bike, e-bike, mobility, illustration, svg, scroll-story, sticky, configurator, price, dialog, form]
use_when:
  - A physical product whose side elevation shows how it works (bikes, prams, trailers, tools, small machines).
  - There are three to five parts worth one claim each, and a few variants that change the price.
avoid_when:
  - Software or services with nothing to draw.
  - Nobody can draw the product accurately. A rough bike says the maker does not know bikes.
  - The page already has another sticky stage.
---

## Why it works

**The one bold idea: the box is the billboard.** The first screen is the bike itself, side on, longer than the window. The rear wheel leaves on the left, the front wheel touches the right edge, and the plywood box in the middle carries the headline. The page sells the space in the box, so that is where the words are.

- **The camera moves, not the content.** Scrolling walks along the bike: box, drive, front wheel, then a step back to see all 2.46 m. Each claim appears beside the part it is about, in the red space that part leaves free. On the first stop the print on the box changes to the load it carries, 100 kg.
- **The drawing is a real layout.** Drawn in millimetres: a 26-inch rear and 20-inch front wheel, mid-drive motor, belt, linkage rod under the box to the fork, centre stand, disc brakes. A mechanic can read it.
- **Three materials, three colours.** Lane red is the field, birch is the box, white enamel is the frame. Blue-black is the printing ink and the only action colour.
- **One bike, four boxes, one screen.** Heading, price, the whole bike and the four options fit in one window, so a choice is seen where it is made. The bike is parked on the same red lane, and the options are printed on the asphalt. On a phone the rear wheel leaves the screen; the box never does.
- **The children are drawn.** Two profiles with helmets, chin straps and belts, leaning on the bench under the hood. Heads without faces made the load look like a fault.
- **Two sizes of type.** The display face is set from 44 px to 170 px, text at 17 to 22 px, and nothing in between.

Reasoned exception: the ground is a strong red with white type, so secondary text stays white and full strength instead of being tinted.

## Do not touch

- The headline stays inside the box, as HTML text over the drawing, sized in the same unit as the bike (`--mm`). If the copy is longer than about 25 characters, shorten it.
- The bike must stay wider than the window on a landscape screen, or the page becomes text beside a picture.
- Wheel sizes, frame angles and the linkage are correct. Change the design of the bike only with a drawing of the new one.
- `portrait` in the script and the `(max-width:760px),(orientation:portrait)` media query must match; the first camera exists in both so the page is right before the script runs.
- The box section must fit in 100svh on a landscape screen: `--mm` there is limited by height first. Keep option texts to two lines.
- The base price without a box is 5,600 in the script. The headline price is that plus the kids bench.

## Adapting

- Tokens first: `--lane`, `--lane-floor`, `--ink`, then the two gradients `#ply` and `#sheet`.
- To use another product, redraw `#bike` in millimetres with the ground at y 1250 and set the camera stops (`wide` and `slim`): which millimetre sits at which part of the screen, and how close.
- One surface of the product should be flat and large enough to print the headline on. If there is none, set the headline behind the product, not beside it.

| Token | Role |
|---|---|
| `--lane` / `--lane-floor` | Cycle-lane red / the darker strip the bike stands on, which holds the part links |
| `--ink` / `--ink-soft` | Printing ink, buttons and text on white / secondary text (7:1 on white) |
| `--mm` | One millimetre of bike on the screen, from the window height or width |
| `--font-display` / `--font-text` | Darker Grotesque / Wix Madefor Text |
| `--t-title`, `--t-part`, `--t-l`, `--t-m`, `--t-s` | Type scale |
| `--s-1` to `--s-6`, `--gutter`, `--floor` | Spacing 8 to 128 px, page margin, height of the floor strip |

## Motion

CSS transitions only. The camera moves in 0.95 s when the stop changes and can be redirected at any moment; text changes in 0.2 s out, 0.4 s in. Loads drop into the box in 0.25 s. Nothing runs while the page is still. With reduced motion every change is immediate. Without JavaScript the first view shows the bike and all four claims stand in the page as text.

## Lineage

Art direction pass, December 2026: new composition, new drawing and new display face; GSAP and Lenis removed.
