---
title: The house curve
section: portfolio
subject: Lucía Ferrón (fictional), a freelance 3D and motion designer in Montevideo who joins studio and agency teams for product films, title sequences, idents and social loops, and wants producers to book her.
aesthetic: An easing curve as wide as the page, a near-black hill against hot orange, with the title standing on it letter by letter. White paper for the numbers, single-colour clay renders for the work.
mode: light
style: technical
fonts:
  - Science Gothic, variable wdth 50-200 and wght 100-900 (Google Fonts), H1, H2, wordmark and nav
  - Rethink Sans, variable wght 400-800 (Google Fonts), body, buttons, form, captions, dialog text, readouts, chart ticks and the cubic-bezier string, with tabular figures
js: "A draggable easing curve that carries the title and drives every tween and CSS transition on the page, presets and sliders, five generated clay loops, a project dialog, two charts with tables, and a booking request that is drafted for email or WhatsApp. Nothing is sent by itself."
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText, Flip, CustomEase, DrawSVG)", "Lenis 1.3.26"]
tags: [portfolio, motion-design, 3d, easing, bezier, variable-font, orange, freelance, charts, booking]
use_when:
  - A motion, animation or 3D person whose craft is timing, where letting the visitor change the timing is the most honest demo.
  - "A portfolio for buyers who decide by schedule and cost (producers, studios): it shows how long jobs take, not only how they look."
  - Work that can be represented by generated loops or diagrams instead of photos or video files.
avoid_when:
  - A photographer, illustrator or anyone whose work must be seen as real images; the clay loops would stand in for the actual work.
  - Brands that need a dark or saturated palette; the design depends on a neutral grey studio with three gizmo colours.
  - More than about eight projects in the charts, or more than three pipeline stages (the gizmo has three axes).
---

## Why it works

**The one bold idea: the curve is the ground and the title climbs it.** Time runs across the whole first screen, value runs up it. Everything under the curve is black, everything over it is orange, and "timed by hand" stands on the edge. Drag a handle and the land and the words move together. On Play the ground rises, and each letter stops when the playhead passes it, so the finished title is a row of frozen frames.

- **Type that fits itself.** Science Gothic is variable in width. The script stretches or narrows all thirteen letters by one amount until they fill the line, so the title runs edge to edge on a phone and on a wide screen.
- **Every letter stays whole.** Each one rests a few pixels clear of the hill, measured across its full width, so black never closes over black. Only the tail of the y goes under, and there it is drawn again in orange.
- **The curve is real.** The same four numbers go to `--ease` and to GSAP. Links, dialogs, bars and the scroll all use them.
- **Five jobs, five clays.** Each loop is rendered in one saturated colour on black. White paper follows for the days, the render hours and the three figures a producer asks for (day rate, week rate, next free date). Then the ground rises again in orange along the same live curve: drag a handle and the edge of the booking section changes too.

## Do not touch

- `layoutHero()` sets the two heights (value 0 and value 1), the size and the width of the letters. Do not place letters by hand. `Q.gap` is the clearance under the letters; without it they sink into the hill.
- `hill` and the clip path share one path. The under-title must stay inside the clip.
- The four sliders: they are the keyboard way to move the handles.
- `house`, `houseLo`, `houseClamp`: scale, clip and opacity must use the clamped versions, or Anticipate goes negative.
- The two checked claims in the copy (render hours, days by stage). The console asserts them against `PROJECTS`.

## Motion

GSAP 3.15 and Lenis 1.3.26. On load the ground rises along the curve in 1.6 s and the letters stop one by one. It replays once after every change and loops only after Play. Presets morph the curve in 0.5 s. One clay loop runs at a time, only while its card is in view, at 30 frames a second, and holds its frame while the page scrolls. Charts draw once. Reduced motion: the title stands on the finished curve, loops hold their first frame, handles still work.

Load order: only the hero is set up at once. Charts, tables, posters and scroll triggers go through `soon()`, one to a task, and the posters wait until the reel is a screen away. `#days-svg` and `#rps-svg` have their heights in the stylesheet so nothing shifts: change them if you change the number of `PROJECTS`. Soft shadows are blurred once in `blot()` and drawn as pictures; do not put a live `filter` back in a scene.

## Adapting

1. Change `WORDS` (8 to 16 letters) and the line above it in the `h1`. Keep the hidden half of the `h1` in step.
2. `--hot` is the one loud colour: ink on it must stay above 4.5:1.
3. Edit `PROJECTS`, `CONTACT` and `CLAY`. Replace a generated loop with a muted video in the card frame if you have real work.
4. The booking date lives in the `min` of `#f-start`, the button in the hero and the table.

| Token | Role |
|---|---|
| `--hot` | Hero and booking ground, main action on black |
| `--ink`, `--cyc` | Hill and text, paper; swapped inside `.dark` and `.hero-foot` |
| `--axis-x`, `--axis-y`, `--axis-z` | Look development, animation, render in the charts; `--axis-z` is also focus on white |
| `--ease`, `--ease-lo` | The live curve, and the same with its handles clamped |
| `--t-*`, `--s-*`, `--d-*` | Type, space and duration scales |

## Lineage

Whole-page pass, December 2026: letters cleared the hill, the phone curve got shallower, rates became three large figures and the curve returned as the edge of the booking section.
Art direction pass, December 2026.
