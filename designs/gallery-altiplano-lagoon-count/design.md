---
title: Altiplano lagoon count photo wall
section: gallery
subject: Lagunas Altas Count, a fictional volunteer wildlife count on the high salt lagoons of northern Chile (Salar de Atacama to the Arica y Parinacota altiplano), showing open-licence field photographs of the animals it counts and calling volunteers to its February count.
aesthetic: One salt lagoon photograph across the whole page with the number 29 standing in the water beside the flamingos, then every photograph edge to edge on flamingo pink, each with its count set as a giant condensed numeral and a numbered dot on every animal. Navy ink from the lagoon, pink from the birds.
mode: light
style: atacama
fonts:
  - Instrument Sans (Google Fonts, variable wdth 75-100, wght 400-700), condensed for numbers and headings, normal width for text
js: Places the count dots on each photograph one by one as it scrolls into view, counting up its numeral and the running total in the sticky key; shows or hides the dots from a switch; opens a full-screen viewer (native dialog) with the same dots, previous and next, arrow keys and Escape; smooth scroll with Lenis, stopped while the viewer is open.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [wildlife, citizen-science, survey, birds, flamingos, photographs, lightbox, annotation, chile]
use_when:
  - A gallery whose photographs are evidence of something counted, found or identified (a survey, a census, an inspection, a dig) and the marks on them are the point.
  - Photographs of different proportions that should stay uncropped, because something drawn on them must stay in place.
  - A volunteer or research group that wants a call to take part at the end of its pictures.
avoid_when:
  - Mood or portfolio photography where marks would spoil the image; drop the dots and this is an ordinary wall.
  - Dozens of photographs; the rows are set by hand and the dot positions are measured per image.
  - Photographs that cannot stand being shown at full window width.
---

## Why it works

**The one bold idea: every animal in every photograph is counted on the page.** Each photograph carries the mark a counter makes when checking a count: one numbered dot on each animal. As it scrolls into view the dots are placed one at a time, its numeral counts up, and the running total in the key follows. The numbers are true to the photographs, and captions say what was not counted ("the reflections are not counted").

- **The number and the birds share the water.** The first photograph fills the window uncropped; 29 stands at about the height of the two near flamingos, in the empty left third of the lagoon.
- **Counts are the typography.** 8, 1, 3, 6, 3, 3, 4, 1 are set up to 23rem in condensed bold; beside each stand the animal's name in the same condensed face (28 to 76 px), one line on what the photograph shows at 18 to 30 px, then species, place and credit at 16 to 18 px. Under a full-width photograph the caption is full width too. The page reads as a tally from across a room.
- **Pink ground.** The colour of a James's flamingo between breast and wing, in one flat field, against blue water, green bofedal and grey rock. Text is lagoon navy, 8:1.
- **Edge to edge, never cropped.** Rows are justified by aspect ratio with no gaps, alternating pairs and full-width photographs, so dots in percentages stay on their animals at every size.
- **Colour means group.** Pink, bill yellow and vicuña tan dots are the three columns of the count.
- **The last photograph shares its row with the invitation** to the February count, whose two dates are set as large as the counts.

Defaults considered: default 6 (big number, small label) is the subject here; the number is the sum of the dots on the page and there is no gradient.

## Do not touch

- **Dot coordinates.** `--x`/`--y` are percent of the uncropped image. Never crop an image in CSS or change its file ratio without measuring again. `--r` must equal width/height.
- **The counts.** Numerals, dots, the 16 + 6 + 7 in the key and the `29` in the script must agree.
- **The empty left third** of the first photograph: the number may not touch a bird or its dot.
- **Dots are not the alt text.** The dot layer is `aria-hidden`; a visually hidden copy of the count always holds the true number while the visible numeral counts up.
- **No hidden content without the script.** Dots start hidden only under `html.js`, which is removed if a library fails; reduced motion shows every dot.
- **Viewer.** Native `showModal()`, focus to Close and back to the photograph, Escape, backdrop, arrow keys, Lenis stopped.

## Motion

House curve `expo.out`; `back.out(2.4)` only for the dots. Everything is inside `gsap.matchMedia`.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Dots placed one by one, numeral and total count up | signature | Staggered small-mark pop (MI3 family) | Photograph's top reaches 72% of the viewport, once | 0.32s each, 0.12s apart, capped at 0.9s | All placed, final numbers |
| Every count finishes at once | response | Jump to end | First Tab key | Instant | n/a |
| Photograph hover, press | response | Filter brightness | Hover, `:active` | 0.2s | Instant |
| Count dots switch | response | Knob slides, dots fade | Click (keyboard: instant) | 0.2s | Instant |
| Viewer opens, closes | entrance, exit | CD7 | Click (keyboard and Escape: instant) | 0.3s expo.out, 0.18s power2.in | Instant |
| Viewer changes photograph | response | Crossfade | Previous, Next; arrow keys instant | 0.15s | Instant |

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

Since the art direction pass the palette is: `--pink` #EFB0A6 from the plumage of `james-flamingo-wading` (between #DCCACA and the wing, saturated toward the wing), `--night` #1A2440 from the water in `andean-flamingos-salar-de-atacama` taken down to night, `--salt` from the salt crust in `andean-flamingos-feeding`, dot colours from the flamingo, its bill and the vicuña's flank. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `hero-flowering-desert-tours` and `features-fog-oasis-reserve` from the same regional pool, with no shared photographs.

Art direction pass, December 2026.

## Adapting

1. Choose a first photograph with an empty third and set the number there; `--t-29` controls its size against both window width and height.
2. For each image set `--r`, measure each subject and write its dot in reading order. Add `up` to a dot whose subject is smaller than the dot, `dn` to one of two neighbours that would touch.
3. Keep three groups or fewer (`.f`, `.w`, `.m` set `--c`), and update the key's totals and the `29` in the script.
4. Alternate `.row` pairs with `.row.full`. Put the call to action beside the last photograph.

| Token | Role |
|---|---|
| `--pink`, `--pink-2` | Ground; frame placeholder |
| `--night`, `--night-2` | Text, key, viewer and call to action grounds; viewer buttons |
| `--salt`, `--water` | Text and secondary text on navy |
| `--flamingo`, `--bill`, `--vicuna` | Group colours for dots; `--flamingo` also switch and button |
| `--t-29`, `--t-num`, `--t-h3`, `--t-lede`, `--t-base`, `--t-sm` | Type scale |
| `--dot`, `--gutter` | Dot size (30px, 22px on phones), side margin |
| `--ease-out`, `--d-quick`, `--d-press` | Response curve and durations |
