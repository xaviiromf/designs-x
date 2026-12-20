---
title: Altiplano lagoon count photo wall
section: gallery
subject: Lagunas Altas Count, a fictional volunteer wildlife count on the high salt lagoons of northern Chile (Salar de Atacama to the Arica y Parinacota altiplano), showing open-licence field photographs of the animals it counts and calling volunteers to its February count.
aesthetic: A dark wall the colour of a salt lagoon after sunset, open-licence field photographs at their own proportions in justified rows, and the counter's mark on every animal, a numbered dot coloured by group (flamingo pink, coot-bill yellow, vicuña tan), all sampled from the photographs. One plain grotesque with steady figures.
mode: dark
style: atacama
fonts:
  - Space Grotesk (Google Fonts, variable wght 400-700), the only family, for heading, text, tallies and dot numbers
js: Places the count dots on each photograph one by one as it scrolls into view, counting up its caption tally and the wall's running total; shows or hides the dots from a switch; opens a full-screen viewer (native dialog) with the same dots, previous and next, arrow keys and Escape; rises the heading lines on load; smooth scroll with Lenis, stopped while the viewer is open.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [wildlife, citizen-science, survey, birds, flamingos, photographs, lightbox, annotation, chile]
use_when:
  - A gallery whose photographs are evidence of something counted, found or identified (a survey, a census, an inspection, a dig) and the marks on them are the point.
  - Photographs of different proportions that should stay uncropped, because something drawn on them must stay in place.
  - A volunteer or research group that wants a call to take part at the end of its pictures.
avoid_when:
  - Mood or portfolio photography where marks would spoil the image; drop the dots and this is an ordinary wall.
  - Dozens of photographs; the justified rows are set by hand and the dot positions are measured per image.
  - A light, airy brand; the wall is built around a night-blue ground so the photographs carry the light.
---

## Why it works

**The one bold idea: every animal in every photograph is counted on the page.** Each field photograph carries the mark a counter makes when checking a count from a picture: one dot on each animal, numbered in reading order. As a photograph scrolls into view its dots are placed one at a time, its caption tally counts up from 0 (8 flamingos, 6 vicuñas, 3 giant coots), and the running total in the sticky key counts up with it ("Counted so far 17 of 29"). The gallery is not a mood board for a survey; it is the survey's own act, done in front of you, and the numbers are true to the photographs: I counted each one, and the caption says what was and was not counted ("the reflections are not counted", "one is half hidden behind another").

- **Colour means group.** The dot colours are the count's three columns: flamingo pink for flamingos, coot-bill yellow for other waterbirds (giant coots, Andean geese), vicuña tan for mammals (vicuñas, mountain viscacha). The key at the top uses the same discs with the wall's totals (16, 6, 7), and each caption's tally number sits in its group colour. There is no other accent.
- **Photographs stay whole.** The wall is laid in justified rows: each figure's flex-grow is its aspect ratio, so every image in a row is exactly the same height without cropping, and the dots (positioned in percentages of the image) stay on the animals at every width. Row 1 is the lead (eight flamingos on the Salar de Atacama) and a James's flamingo; row 2 three wide frames; row 3 three closer ones. On phones they stack, still uncropped.
- **Small animals are not hidden by their own mark.** A far-off flamingo would vanish under a 24px dot, so those dots stand above the bird on a short stem (`.dot.up`), like a counter's tick above a flock. Where two such birds stand side by side, one dot stands below instead, its stem pointing up (`.dot.dn`), so the discs alternate and never touch at phone widths.
- **Honest sourcing.** The heading copy says plainly that these are field photographs from the same lagoons shared under open licences by iNaturalist observers, and every caption names the species (common and scientific), the place and month, the photographer, the licence linked to its deed and the iNaturalist photo page.
- **Ground.** The page is the lagoon water under the feeding Andean flamingos, taken down to a night value (#18222E), not a tinted black: a blue-slate with a clear hue, chosen so the photographs carry the light. Text is the salt crust of the far shore, secondary text is the sky reflected in the water.
- **Type.** Space Grotesk is a plain grotesque with open, even figures, so the tallies and dot numbers read like a field sheet without falling back on monospace. Light text on the dark ground is set at 17px with 1.6 leading and a small positive tracking. Scale: H2 36-68px/600, lede 17-20px, body 17px, captions 15px, credits 13px.

Defaults considered: default 2 (near-black with one acid accent) is the nearest risk. It is reasoned: the ground is a sampled lagoon blue, not a near-black, and the three accents are categorical and drawn from the photographs, used only for dots, swatches, tally numbers, the switch and the one button. No eyebrows (the organisation line above the heading is a sentence), no glow, no cyan, no gradient. The counting dots are not default 14: they move only when a photograph scrolls into view, once, and say something true.

## Do not touch

- **Dot coordinates.** Each `.dot` has `--x`/`--y` in percent of its own uncropped image, measured on a 5% grid. Never crop an image with CSS (`object-fit` cover with a different ratio) or change its file without re-measuring its dots. The figure's `--r` must equal the file's width/height.
- **The counts.** Tally, dot count and the wall totals (16 + 6 + 7 = 29 in the key and in the script's `finish`) must agree. Reflections, and animals only implied, are not counted.
- **Dots are not the alt text.** The dot layer is `aria-hidden`; the alt text describes the animals and what they are doing, and the caption's tally gives the count in words. The visible tally pill is `aria-hidden` because it counts up with the dots; a visually hidden copy beside it always holds the true number, so a screen reader moving through the captions before they are counted never hears "0 flamingos".
- **No hidden content without the script.** Dots start hidden only under `html.js`; the class is removed at once if GSAP, ScrollTrigger, SplitText or Lenis fails to load, and reduced motion shows every dot and the final tallies. Photographs themselves are never hidden or animated in, so a lazy image that has not loaded yet never waits on a reveal.
- **Viewer.** Native `showModal()`, focus goes to Close and returns to the photograph that opened it, Escape and the backdrop close it, Left and Right move through the photographs at once, Lenis stops while it is open and `html.viewer-open` locks scroll.
- **Switch.** `aria-pressed` on a real button; the hidden dots stay in the DOM (they are decoration for the caption's count).

## Motion

House curve: `expo.out` for entrances and responses, `back.out(2.4)` only for the dots (small marks), `power2.in` only on the viewer's short exit. Everything is inside `gsap.matchMedia`; reduced motion shows every dot, the final tallies, native scroll and no Lenis.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Heading lines rise | entrance | TX1 | Load, after fonts | 0.9s expo.out, 0.08s apart | Visible |
| Lede paragraphs settle | entrance | LD8 | Load | opacity and 10px, 0.7s, 0.1s apart | Visible |
| Dots placed one by one, tally and wall total count up | signature | Staggered small-mark pop (MI3 family) on measured HTML marks, numbers swapped on each start | Photograph's top reaches 72% of the viewport, once | each dot 0.32s back.out(2.4), 0.12s apart, capped at 0.9s for a photograph | All placed, final numbers |
| Every count finishes at once | response | Jump to end | First Tab key | Instant | n/a |
| Photograph hover | response | Filter brightness 1.07, "View larger" chip | Hover; the chip also shows on focus-visible | 0.2s | Instant |
| Photograph press | response | MI1 | `:active` | scale .992, 0.12s | Same |
| Count dots switch | response | Track and knob slide, dots fade | Click (keyboard: instant, no travel) | 0.2s | Instant |
| Viewer opens | entrance | CD7 | Photograph click (keyboard: instant) | opacity 0 and scale .98 to 1, 0.3s expo.out | Instant |
| Viewer changes photograph | response | Crossfade | Previous, Next (pointer); arrow keys instant | opacity .35 to 1, 0.15s | Instant |
| Viewer closes | exit | CD7 reversed | Close (pointer) or backdrop; Escape and keyboard Close are instant | 0.18s power2.in, stops catching clicks at once | Instant |
| Buttons and links | response | MI1, colour | Hover, press | 0.12-0.2s | Instant |

Nothing animates layout; the dots tween `opacity` and `transform` only, the frames `filter` and `transform`.

For reviewers: `motion.mjs`'s interrupt probe reports the viewer as "jumped 1 of the open/close distance in one frame". Its second action is Escape after the opening has finished, and Escape must close at once (§2.0), so this is expected. A pointer Close during the opening reverses smoothly from the current opacity. At 1440 its contrast probe can also flag the row-3 tally pills at the last scroll position, where the sticky key bar covers their top half; the pills themselves are 7.1 to 9.6:1.

## Photographs

All eight are research-grade iNaturalist observations of wild animals in northern Chile (Antofagasta and Arica y Parinacota regions), CC BY 4.0, resized only.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/andean-flamingos-salar-de-atacama.webp` | Andean flamingo (*Phoenicoparrus andinus*) | melianie_max_and_asker | CC BY 4.0 | https://www.inaturalist.org/photos/12498348 |
| `img/james-flamingo-wading.webp` | James's flamingo (*Phoenicoparrus jamesi*) | nmoorhatch | CC BY 4.0 | https://www.inaturalist.org/photos/186554570 |
| `img/chilean-flamingos-flight.webp` | Chilean flamingo (*Phoenicopterus chilensis*) | William Stephens | CC BY 4.0 | https://www.inaturalist.org/photos/64228633 |
| `img/vicunas-bofedal.webp` | Vicuña (*Lama vicugna*) | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/57480834 |
| `img/andean-flamingos-feeding.webp` | Andean flamingo (*Phoenicoparrus andinus*) | William Stephens | CC BY 4.0 | https://www.inaturalist.org/photos/64228577 |
| `img/giant-coots-adult-young.webp` | Giant coot (*Fulica gigantea*) | william_hoyer | CC BY 4.0 | https://www.inaturalist.org/photos/44228840 |
| `img/andean-geese-grassland.webp` | Andean goose (*Oressochen melanopterus*) | Jonas Kraft | CC BY 4.0 | https://www.inaturalist.org/photos/223002531 |
| `img/mountain-viscacha-rocks.webp` | Mountain viscacha (*Lagidium viscacia*) | Sandy Rae | CC BY 4.0 | https://www.inaturalist.org/photos/51007129 |

Palette sampling (PIL medians of named regions, then shaded for contrast):

- `--lagoon` #18222E, `--lagoon-2` #213042, `--lagoon-3` #2E4058: the water under the feeding flamingos in `andean-flamingos-feeding` (median of the lower water, #6283A3), kept at its hue and taken down to night values.
- `--salt` #ECE7E2: the salt-crust shore in the same photograph (median #B8B0AB), lifted to 13:1.
- `--water` #A9B9CF: the sky reflected in the lagoon in `andean-flamingos-salar-de-atacama` (median #9EA6BD), 8:1 on the ground.
- `--flamingo` #EBB3BF: the James's flamingo's face (median #D5B4BB), lifted.
- `--bill` #E3C66B: the same bird's yellow bill (median #C09E5F), lifted.
- `--vicuna` #D3A46F: a grazing vicuña's flank in `vicunas-bofedal` (median #897252), lifted.

All three dot colours carry dark #18222E numbers at 7:1 or better.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `hero-flowering-desert-tours` and `features-fog-oasis-reserve` from the same regional pool, with no shared photographs.

## Adapting

A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Then:

1. For each image, set `--r` to width/height, measure each subject on a 5% grid and write its dot in reading order (left to right, then top to bottom). Add `up` to a dot whose subject is smaller than the dot, and `dn` to one of two neighbouring `up` dots that would touch at 390px.
2. Keep three groups or fewer, each with a sampled colour (`.f`, `.w`, `.m` set `--c`), and update the key's totals and the `29` in the script.
3. Rebalance the rows so each row's ratios add up to between about 2.4 and 5; fewer, wider photographs make a taller row.
4. The caption pattern is tally (count, noun, what was and was not counted), species, place and month, credit.

| Token | Role |
|---|---|
| `--lagoon`, `--lagoon-2`, `--lagoon-3` | Ground; viewer panels and frame mats; rules and pressed states |
| `--salt`, `--water` | Text; secondary text |
| `--flamingo`, `--bill`, `--vicuna` | Group colours for dots, swatches and tallies; `--flamingo` also focus, selection, switch and button |
| `--veil` | Viewer ground |
| `--font` | Space Grotesk and fallbacks |
| `--t-xs` … `--t-h2` | Type scale: 13, 15, 17, lede 17-20, H2 36-68 |
| `--s-1` … `--s-9`, `--gutter`, `--gap` | Spacing 4 to 112, side gutter, gap between photographs |
| `--dot` | Count dot size (24px, 22px on phones) |
| `--ease-out`, `--d-quick`, `--d-press` | expo.out curve and the CSS response durations (0.2s, 0.12s) |
