---
title: Lens hire priced by what each lens sees
section: pricing
subject: The price page of Lente Largo (fictional), a shop in Santiago, Chile, that rents six full-frame prime lenses by the day.
aesthetic: One film photograph of the Chilean flag flying at dusk against grey-blue cloud fills the first screen. Bright red framelines, as in a rangefinder, mark what a lens takes in; a thick round glass lens rides a white ruler beside the flag; flat flag-red labels and one red ticket strip carry condensed white numerals.
mode: light
style: glass
fonts:
  - Anek Latin, variable wdth 75-125 and wght 300-800 (Google Fonts), the only family. Width 75-85 at 700 for the title, numerals and prices, width 100 at 400-600 for text.
js: "Works out and draws the frameline of the chosen focal length on the photograph; draws the glass slider in WebGL2, refracting the photograph and the ruler under it; follows dragging, clicks, taps and arrow keys; works out the price for the days; runs the reservation form and its result in the page."
libraries: []
tags: [rental, photography, camera, slider, field-of-view, refraction, daily-rate, reservation, santiago]
use_when:
  - Renting or selling a short range (four to eight) of things that differ along one measure people find hard to picture, such as focal length, sail area or tent size.
  - One good photograph can show that measure honestly.
  - The price follows from one choice and a number of days.
avoid_when:
  - Subscription tiers told apart by feature lists.
  - Catalogues of dozens of items that need search and filters.
  - A photograph without one small, clear thing for the longest lens to close in on.
---

## Why it works

**The bold idea: a glass lens is the slider, and the photograph answers with the frame that lens would take.** Push the glass up the ruler and the red frame closes from the whole sky to the flag, and then to its star. The glass grows with the lens's real opening, so the expensive lenses are visibly bigger pieces of glass.

- **The frame is the information.** The 24 mm frame is the largest 3:2 rectangle the ruler, title and ticket leave clear, so all six frames are whole at every size and cross nothing. A lens of f mm fills the sensor with 24/f of what 24 mm takes in, so the frame is drawn at exactly that share of the 24 mm one. The angle in the ticket is `2 * atan(36 / 2f)`.
- **The photograph never moves or enlarges.** You compare lenses against the same scene, as in a rangefinder viewfinder, and the picture stays as sharp as it is.
- **The glass always lies on the ruler.** At every stop it bends the marks, the white scale and the sky around them. The flag, the frame and the labels stand clear of it, so it never hides a number or takes a tap meant for one.
- **The flag is never covered.** On upright screens the ruler lies along the foot of the picture instead of standing beside the flag, and the title is always on the red, never on the picture.
- **The ruler is spaced by ratio**, like the scale on a zoom ring. Equal pushes close the frame by equal ratios.
- **The price never depends on the glass.** The rate is the largest thing in the ticket, the total is on the button, each label has its own price on wide screens, and the table below gives every lens for 1, 3 and 7 days with its angle drawn to scale.
- **Reserving ends in the page.** The ticket becomes the form, then the result with collection and return dates, both with a way back.

**Rejected first versions:** charcoal ground, orange accent and three frosted cards with lens icons, which is every camera shop template. Then a pastel green side panel with a brick button beside the photograph, which was an ordinary product sidebar, with the glass lying on flat colour and nothing to bend.

## Do not touch

- `frameOf()` and `box.free`. The frame's size is arithmetic: the free area times 24/f. Drawing it by eye would make the page lie.
- The canvas paints only the glass and its shadow. The photograph, the frame (`#lines`) and the ruler (`#ticks`) are the page's own, and the shader draws the same three from the same numbers. Change a colour or a line width in both.
- The glass sees the ruler without words. Folded into the rim, words turn to garble.
- No retouching, and nothing laid over the flag.
- The rim folds outwards (`k` runs from .70 in the middle to 1.72 at the edge), and the window reflections stay. They make it a lens and not a bubble. No tint, no blur.
- The native range input `#mm` is the control for keyboards and screen readers. Dragging and the labels are extras.
- One strong colour. Red is the ticket, the labels and the frame; the only light button is the one that moves the reservation on.

## Motion

Spring values from the source kit, slowed slightly so the closing frame can be read. The loop stops as soon as nothing moves.

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Glass slides and grows or shrinks while the frame closes or opens | signature | Click or tap on a label or the ruler, or "See this" | About 0.5 s | Jumps |
| Frame follows the glass continuously between lenses | response | Dragging | Direct; settles on the nearest lens on release | The same, without the settling |
| Glass lifts, its shadow spreads | response | Holding it | About 0.25 s | Off |
| Glass and frame | response | Arrow keys, Home, End | Instant | Instant |
| Page returns to the picture | navigation | "See this" by pointer | Browser smooth scroll | Instant |
| Buttons fill | response | Hover or press | 0.15 s | Instant |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/flag.webp` | The Chilean flag flying from a pole at dusk ("Bandera Chilena") | Tomás J. Sepúlveda | CC BY 2.0 | https://www.flickr.com/photos/tuguriodetom/290666793 |

- Found through Open Images. The whole picture at 1024 px, the largest size available there, converted to WebP and not retouched. Wide windows trim its foot, narrow ones its sides; the page dims what lies outside the frame.
- `--tag` is the flag's lit red, `--ink` its blue, `--go-deep` the low sun on its far corner, `--sky` the cloud behind it.
- **Assumed:** the picture carries no lens data here. Calling the clear part of it the 24 mm frame is a choice, and the page says so.
- At 1440 px it is enlarged 1.4 times, so it is a little soft, with visible film grain.

## Lineage

Round 4 (December 2026), from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, commit 7c332aa, Copyright (c) 2026 Bilal Abdullah Gürşen; the full notice is at the top of the script and must stay there). Adapted from React to plain JavaScript: the range slider whose thumb is a lens (jump on the track, relative drag, one pointer at a time), the graded bend with split colours, rim light, shadow and spring solver. Changed: the lens is a clear round element with its own reflections, its size carries data, and it refracts the picture and the ruler. Left out: the frosted resting thumb and the filled track.

## Fallbacks

- **No WebGL2 or a lost context:** the glass becomes a white ring you can drag. Frame, prices and form work the same.
- **No JavaScript:** the photograph, the 24 mm price, the full table and an email address for reserving.
- **Opened from disk (`file://`):** WebGL may not read the image there, so the script carries one 640 px copy (`SMALL`) for the glass alone. Delete it if you only serve over HTTP.

## Adapting

Change `LENS` (focal length, f-number, daily rate) and the static table rows together. For another photograph, set `PHOTO` to its size, `FLAG` to the box of the subject, `STAR` to the point the longest lens should close in on, and `PIC` in the shader to height divided by width. `layout()` works out the free area, and moves the picture so the subject sits in it. Then take the strong colour from the picture again. The form sends nothing; connect it in the `submit` handler. Mail and address are placeholders.

| Token | Role |
|---|---|
| `--tag`, `--tag-deep` | Labels, ticket, frameline, chosen table row; pressed day buttons |
| `--on-tag` | Text on the strong colour (white on red is 6.4:1) |
| `--go`, `--go-deep`, `--on-go` | The button that moves the reservation on |
| `--ink`, `--paper`, `--line` | Text, table ground, table rules; `--ink` also dims the picture outside the frame |
| `--sky` | Shown until the photograph loads |
| `--t-price`, `--t-head`, `--t-stop` | Rate, title and ruler numerals |
