---
title: Five faces in the lace
section: gallery
subject: A textile museum's study room showing five pieces of handmade lace, each opened at the size of a thread on a face hidden in it, for people who may then book an hour at the table.
aesthetic: Lace photographed so close that a thread is as thick as rope, over a page drenched in the raspberry cloth that backs a 16th-century net in the collection. The one voice is a modern blackletter, the letter of the first printed lace and embroidery pattern books.
mode: light
style: refined
fonts:
  - Grenze Gotisch 500 (Google Fonts, variable wght 400-600), headlines only
  - Grenze 400, 500, 600 (Google Fonts), its roman sibling, for everything you read
js: "Plain JavaScript. Draws the current piece on a 2D canvas from three to six photographs placed in real centimetres, moves the view (drag, tap, pinch, keys, slider, three named distances), writes the measured width into the headline and draws the ruler. Also the bank-card check and the booking form."
libraries: []
tags: [museum, textile, lace, photography, macro, deep-zoom, real-size, ruler, blackletter]
use_when:
  - A small collection of objects whose making only shows from very close, and whose true size surprises people.
  - You have one overview and one close photograph of each object, and know its real dimensions.
avoid_when:
  - You do not know the objects' sizes. The headline states a measurement, so it has to be true.
  - More than about eight objects, or visitors who need to search and filter a catalogue.
  - Photographs under about 1500 px on the part you want to show closest.
---

## Why it works

**The bold idea: the headline tells you how much lace you are looking at.** Every piece opens at the size of a thread, on a face: two black beads, an inked profile, two holes and a round mouth. "You are looking at 6.3 cm of lace." Step back and the number climbs, the ruler under the picture closes up, and at real size the face is a centimetre high in the middle of a cover almost a metre wide. The gallery is about scale, so scale is the interface: one slider, three named distances, one ruler, one sentence, all driven by the same number.

- **The photograph is the first screen.** It runs edge to edge with no frame, caption or veil over it. The two labels that touch it are solid cloth tabs, so no text ever depends on what the picture is doing behind it.
- **Real size is a claim, so it can be checked.** A CSS centimetre is only roughly a centimetre. "Check real size with a bank card" lets anyone match an outline to a card they have in their pocket, and "Real size" follows. A card is wider than a phone, so on phones it stands on end and only its short side is matched. Before the check the page assumes 37.8 px per cm on computers, 60 on phones and 52 on tablets.
- **The colour is a fact.** Lace on cream or on black is the reflex. The raspberry is the cloth photographed behind the Italian net (`lady-whole.webp`); it makes old linen look bright and is the one colour nobody expects here.
- **The letter has a reason.** Early printed pattern books for lace and embroidery were set in blackletter. Grenze Gotisch keeps that texture, which is close to the lace's own, and stays readable as a full sentence. Its sibling Grenze does the reading.
- **All five at one scale.** The second view lays the whole pieces out with one shared unit (`--cm` times `--u`), so a bed border and a cravat end keep their true proportion on every screen, phones included. The space beside the pieces holds two things you can judge by eye at that same scale, a bank card and a 40 cm rule (phones keep the rule only).
- **The booking has lace in it.** Another square of the same cover, a crowned figure with bead eyes, fills the left half beside the form.

Rejected as the reflex version: white lace on black or cream, a thin high-contrast serif title, a tidy grid of swatches and a round magnifier following the pointer.

Default 6 (a big number as the hero) is avoided on purpose: the number is inside a sentence, changes with the view and measures the picture above it.

## Do not touch

- The measurements in `P` (piece width, and each photograph's position and size in centimetres). The close photographs were registered against the overview; a wrong number makes the headline lie and the pictures jump.
- The ruler and the picture share one scale. Never decorate the ruler or fix its spacing.
- The first view must be a face, close enough that its thread is visible.
- No text directly on the photographs.
- Keep the headline to one line on wide screens and two on phones in all its forms; the stage height depends on it.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| From real size down to the thread, headline and ruler counting | signature | Canvas redraw; scale interpolated logarithmically, quartic ease-out, the aimed thread held in place | Load; choosing a face | 2.6 s on load, 1.7 s on choosing | Starts at the thread |
| Step to a named distance | response | The same movement | Click on Whole piece, Real size, Thread | 1.2 s | Immediate |
| Tap goes to that thread | response | The same movement | Tap or click on the lace | 0.7 to 1 s | Immediate |
| Drag, pinch, slider, ctrl and wheel | response | Direct manipulation | Pointer | Follows the hand | The same |
| Arrow keys, plus and minus; buttons pressed from the keyboard | response | Immediate redraw | Keys | 0 s | The same |
| Thumbnail outline, whole-piece fade | response | Colour or opacity | Hover, focus, press | 0.15 s | Immediate |

Every movement can be interrupted: any press, key or new choice starts from where the view is. The canvas draws only when the view changes; there is no idle loop. For the first, fast 45% of a movement it is drawn at 60% of its size, and at full size from there on. Without JavaScript, or if a photograph fails, a still close view and the five whole pieces remain, with their captions and credits.

## Photographs

All objects and photographs: The Metropolitan Museum of Art, New York, Open Access (CC0). Titles, dates, origins and dimensions are from the Museum's published data; the descriptions of the faces are ours. `-whole` is the full piece, `-near` and `-thread` are the Museum's detail photograph and a crop of it (for the lady, crops of the full photograph), `rider-mid` is a sharper crop of the full photograph, `-face` is the thumbnail. `quadruped-eagle`, `-pot` and `-queen` are the Museum's photographs of the three squares next to the four-legged figure. Cropped and resized only; the edges of the closer photographs are faded in the files themselves (WebP transparency), so they settle into the wider one without work in the browser, and nothing is joined inside the file. `quadruped-queen-soft` is that faded copy of `quadruped-queen`, which the booking section shows whole.s.

| File | Species or subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/quadruped-*.webp` | Cover, needle lace (punto in aria), Spanish or Italian, ca. 1600 | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/214335 |
| `img/songbird-*.webp` | Bed curtain border, linen, silk, metal, Russian, early 19th century | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/158373 |
| `img/lady-*.webp` | Fragment, embroidered net, Italian, 16th century | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/221167 |
| `img/cap-*.webp` | Bed curtain border, linen, Russian, first quarter 19th century | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/158385 |
| `img/rider-*.webp` | Cravat end, bobbin lace (point d'Angleterre), Flemish, Brussels, mid-18th century | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/222067 |

`--silk` is the cloth between the threads of `lady-whole.webp` (median 184, 35, 77), taken one step deeper so linen-coloured text reaches 6.5:1. `--linen` and `--linen-dim` are its thread, `--silk-deep` its folds.

## Lineage

Round 4 (December 2026). Worked through the method of [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, commit 3c761b6), by hand and without its engine: name the category's reflex and refuse it, take the world from the subject's own material, commit one colour at page scale, make the first screen demonstrate the mechanism, then critique the render. No code or text was taken from it.

Known limits: outside the four squares photographed close, the cover's overview is only 1877 px for 91 cm, so beyond about 22 cm of view its edges are softer than its middle. The images weigh about 4.3 MB in all; opening the page loads about 1.2 MB of them, and the rest arrive when a piece is chosen or the table is scrolled into view.

## Adapting

Replace the objects first. For each: one overview, one close photograph, the real width, and where the close one sits in the overview (match two points and solve for scale and offset). Then re-sample the ground from one of your own pictures.

| Token | Role |
|---|---|
| `--silk`, `--silk-deep` | The page ground, and the table seen around a whole piece |
| `--linen`, `--linen-dim` | Text on the ground, first and second level; also the booking section's ground |
| `--ink` | Text on linen |
| `--display`, `--text` | Headline face and reading face |
| `--t-0` to `--t-4` | Type scale; `--t-4` is tuned so the sentence fills one line from 1100 px up |
| `--cm`, `--u` | Width of a piece in centimetres, and the shared unit, in "All five at one scale" |

In `P`, each photograph is `[file, x, y, width, height, {over, late}]`: `over` is the width a group of neighbours covers together, `late` one that may arrive after the piece has opened. Fade the edges of every photograph except `whole` before you save it: over a fifth of each side, multiply the alpha by a smoothstep from 0 to 1 (0.05 of a side where it is the outer edge of a group, none where the photograph ends with the piece), then save as WebP with transparency, quality about 58. The closer photographs are fetched and decoded off the main thread with `createImageBitmap`; opened from disk, the page falls back to `img.decode()`. `near` is the box that was photographed close, `face` is where to aim (cm), `open` the smallest area the closest view must show (cm), `max` the closest scale the photograph can bear (px per cm). The study room, its hours and its booking reply are fictional: replace them with yours, and only offer real objects you hold.
