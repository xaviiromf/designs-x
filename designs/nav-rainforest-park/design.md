---
title: Rail from the crowns to the floor
section: nav
subject: The navigation of Ulmo Alto (fictional), a private temperate-rainforest park on the road to Lago Chapo in Los Lagos, Chile, with trails, visit planning, day-pass booking and a guide to where each species lives in the forest.
aesthetic: A dark moss rail down the left of the page holding a vertical section of the forest, with every species filed at the height you look for it and a copihue-crimson eye marker that walks down it as you read; real photographs of the park's species beside it; forest-shade green-black ground, ulmo-petal text and one book serif, all colours sampled from the photographs.
mode: dark
style: valdivian
fonts:
  - Gelasio (Google Fonts, variable wght 400-700 with italics), the only family. 700 for the wordmark, headings and band names, 600 for buttons and band links, 400 for everything else; italic only for scientific names; lining tabular figures in every height, distance and price; the storey ranges set large at weight 400.
js: Plain script, with or without the libraries, moves the eye marker down the storey ruler to match how far you have read through the four storey sections (crowns, climbers, understorey, floor), writes the height it stands for ("33 m", "1.5 m", "20 cm"), marks the current band and primary link with aria-current, and runs the day-pass form (validation, live total in Chilean pesos, in-place confirmation with a way back). With GSAP and Lenis it adds the load sequence, a quarter-second ease on the marker, smooth anchors that move focus, and on narrow screens the menu sheet (one reversible timeline, Escape and outside focus close it, Lenis stops while it is open).
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [rainforest, park, sidebar-nav, section-spy, scroll-marker, species-guide, booking, chile, photography, menu, form]
use_when:
  - A park, reserve, botanic garden, reef, cave or mine where what you see depends on height or depth, and the site's content can be ordered along that axis.
  - A guide-style site whose navigation should teach something on every page (where to look), not only list pages.
  - Wide screens can spare a 324 px rail, and phones can live with a menu sheet and a one-line readout in a fixed 60 px bar.
avoid_when:
  - The content has no honest vertical (or depth) order; a ruler of invented heights would be decoration.
  - More than about ten species or items; the bands run out of room in a 900 px tall window.
  - A light, airy brand; the rail is built as the shade under the canopy.
---

## Why it works

**The one bold idea: the nav is a vertical section through the forest, and it shows how high you are looking.** The left rail carries the park's name, its two plain links (Trails, Plan your visit), a "Book a day pass" button and, in the middle, a storey ruler: four equal bands from the crowns (15 to 40 m) through the climbers (3 to 15 m) and the understorey (0.5 to 3 m) to the floor (0 to 50 cm), with height ticks in the gutter. Each species link sits in the band where you look for it, with a round crop of its own photograph: the Magellanic woodpecker and the ulmo in the crowns, the copihue on the trunks, the green-backed firecrown in the understorey, the chucao and Darwin's frog on the floor. As you read the guide from the crowns down, a copihue-crimson eye marker walks down the ruler and its tag counts the height ("33 m", "4 m", "1.5 m", "20 cm"). The navigation answers the question a visitor in a rainforest really has, which is not "which page?" but "where do I look?".

- **The guide is ordered by the ruler.** The page's four storey sections run top to bottom in the same order as the bands, each opening with its height range set large ("15 to 40 m") beside its heading, so the rail and the page agree at a glance.
- **Equal bands, labelled ranges.** A true linear scale would squash the floor, where half the species live, into a few pixels. The bands are equal and each says its range; inside a band the readout is linear. This is said here so nobody "fixes" it into a misleading scale.
- **Photographs carry the colour.** Ground and rail are the forest shade behind the copihue and the Darwin's frog, text is the ulmo's petals, actions are the copihue's bell, the ruler's labels are the firecrown's olive back. The photographs themselves are the only bright things on the page.
- **Real places, plain copy.** Trails with length, time and climb; opening hours, prices in pesos, how to get there and what to bring ("a waterproof jacket in every month"). Species notes keep to what is safe to say: the copihue is Chile's national flower and protected, Darwin's frog males carry their young in the vocal sac, the chucao is louder than it is big.
- **Phones keep the idea.** The rail becomes the menu sheet, and the bar keeps a one-line readout of where you are ("Climbers, about 6 m"; "Climbers, 6 m" below 420 px). The bar is a fixed 60 px tall with the wordmark and readout on one line (`nowrap`, ellipsis as a last resort), so it never grows under the reader; checked at 360, 390, 430 and 768 px across the whole scroll.

Defaults checked. Default 2 (near-black with one acid or vermilion accent): the ground is a sampled moss shade (#1E251F, visibly green), the rail a lighter moss, and the accent is the copihue's crimson-pink, used for the marker, the current link and the one button colour. Default 11 (glows on dark, which this style slides into): nothing glows; the light is in the photographs only, and the current band is a flat lifted moss. Default 3: hairlines appear only where they mark something real (band edges on the ruler, rows of the trail list, storey boundaries). Default 5: no eyebrows or mono labels; heights use the text face's tabular figures.

## Do not touch

- **Bands and sections in the same order,** one band per storey section, linked by `data-storey` and `data-band`. `RANGE` in the script holds each band's top and bottom height; change a band's range label and change `RANGE` with it.
- **The marker reads the page, it does not drive it.** It follows a reading line at 40% of the viewport through the storey sections, eased by 0.25 s with GSAP and direct without it. Never let it scroll the page or snap.
- **The readout writes only when the rounded height changes** (whole metres above 3 m, half metres to 0.5 m, then 10 cm steps), so screen readers and layout are not touched every frame. The ruler graphic and the tag are `aria-hidden`; the band links carry `aria-current="location"`.
- **The rail is navigation without JavaScript.** With no script or a blocked CDN it shows in the page flow on phones and fixed on wide screens, with every link working; only the marker is hidden.
- **Credits stay under every photograph** (photographer, licence linked to its deed, iNaturalist photo page). The rail's round crops reuse the same credited files.
- **Accessibility.** Skip link to the guide; two labelled `nav` landmarks; menu button with `aria-expanded` and `aria-controls`, focus moved into the sheet and returned on close; anchors move focus to their target; form errors next to their fields, announced total, confirmation that takes focus and offers "Change the booking".

## Motion

nav-yacht-builder also moves a marker along its nav as you read (a section spy stepping between items); here the marker moves continuously on a physical scale and writes the height it stands for, which is the difference to keep.

Ease family: `power3.out` for responses and the marker, `expo.out` for the load and the menu sheet. Everything sits in `gsap.matchMedia`; reduced motion keeps final states, native scroll, no Lenis, and the marker moving with the page without easing (it is a position indicator, like a scrollbar).

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Rail items arrive | entrance | LD8 quiet chrome, opacity and 6 px | Load | 0.5s, spread over 0.2s | Visible |
| Ruler bands appear from the crowns down | entrance | Opacity, in band order | Load, +0.25s | 0.4s each, 0.09s apart | Visible |
| Eye marker appears | entrance | Opacity | Load, +0.7s | 0.3s | Visible |
| Woodpecker photograph opens upward | entrance | LD7 clip-path from the bottom (looking up) | Load, +0.1s | 0.9s expo.out | Visible |
| Section heading lines rise | entrance | TX1 (SplitText lines, masked) | Fonts ready | 0.9s, lines 0.08s apart | Visible |
| Eye marker walks down the ruler, height readout counts down | signature | Scroll-linked position (reading line through four sections mapped onto four bands), `gsap.quickTo` on `y` | Scroll | Follows the page with a 0.25s power3.out ease; text changes only on whole steps | Follows without easing |
| Current band and link | response | Flat background and colour | Marker enters a band; Trails and Plan sections at the reading line | Instant class change, 0.2s colour | The same |
| Link underline | response | HV2-style underline grows from the left | Hover, focus | 0.2s | Instant |
| Species crop in the rail | response | Scale 1.12 and a crimson ring | Hover, focus | 0.18s | Instant |
| Buttons press | response | MI1, scale 0.97 | `:active` | 0.12s | The same |
| Menu sheet opens (phones) | response | NV1: clip-path from the top with the rail's three groups dropping 10 px | Menu button; Enter or Space opens at once | 0.26s, groups 0.22s with a 0.06s spread | Instant |
| Menu sheet closes | exit | The same timeline reversed at 1.5x, stops catching pointers at once | Close, Menu, Escape (instant), focus leaving the sheet, any link in it | About 0.17s | Instant |
| Anchor travel | response | Lenis `scrollTo`, focus moves to the target | Any in-page link | 0.8s Lenis (nav links are used often); instant from the keyboard | Native jump |
| Booking confirmation | response | Opacity | Valid submit | 0.2s | Instant |

## Photographs

All six are wild, research-grade iNaturalist observations from southern Chile (Los Ríos and Los Lagos). The woodpecker is the lead photograph and is used only here among the valdivian designs.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/magellanic-woodpecker.webp` | Magellanic woodpecker (*Campephilus magellanicus*) | Nicolas Olejnik | CC BY 4.0 | https://www.inaturalist.org/photos/29163501 |
| `img/ulmo-in-flower.webp` | Ulmo (*Eucryphia cordifolia*) | Cristian Riquelme | CC BY 4.0 | https://www.inaturalist.org/photos/62187459 |
| `img/copihue-flower.webp` | Copihue (*Lapageria rosea*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/84006513 |
| `img/green-backed-firecrown.webp` | Green-backed firecrown (*Sephanoides sephaniodes*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/84006496 |
| `img/chucao-on-litter.webp` | Chucao tapaculo (*Scelorchilus rubecula*) | Mark Wagner | CC BY 4.0 | https://www.inaturalist.org/photos/15053210 |
| `img/darwins-frog-on-rock.webp` | Darwin's frog (*Rhinoderma darwinii*) | Edu Vergara | CC BY 4.0 | https://www.inaturalist.org/photos/239066087 |

Palette sampling (PIL; k-means on named regions, or the median of pixels in a hue band):

- `--ground` #1E251F: between the forest shade behind the copihue (`copihue-flower`, right-hand background, centres #1D1E19 and #282B25) and the moss shade behind the frog, kept visibly green.
- `--rail` #29332A: the moss shade above the Darwin's frog (`darwins-frog-on-rock`, top third, centre #2A3429).
- `--text` #E4E6D8: the ulmo's petals (`ulmo-in-flower`, centre #D1D2C3), lifted for 12:1 on the ground.
- `--copihue` #A82D4E: the copihue's bell (`copihue-flower`, median of saturated reds, #A82D4E); `--bloom` #EA97AD is the same hue lifted for the marker and links: 7.1:1 on the ground, 5.0:1 on the current band (`--rail-2`).
- `--olive` #A3AE84: the firecrown's back (`green-backed-firecrown`, hue 40-70 median #6F7833), lifted for 6.7:1 on the ground and 4.7:1 on the current band.

## Lineage

Round 3 (December 2026), one of the first designs in the valdivian style. The rail first put the height tag on the marker line inside the bands, where it covered species names; the ruler got a 56 px gutter for the ticks and the tag. A first build created the menu timeline at load, which rendered its closed clip-path on the desktop rail; it is now built only on the first open on a narrow screen. After review: the phone bar grew from 60 to 83 px when the readout lengthened (now fixed height, one line); `--bloom` and `--olive` were lifted a step so the current band's link and range pass 4.5:1; field borders went from `--line` (1.6:1) to `--olive`; the storey ranges are no longer `aria-hidden`, so screen readers hear "15 to 40 m"; anchor travel went from 1.2 to 0.8 s.

## Adapting

Start with the `:root` tokens, then the bands. A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. For a reef or a cave, the bands become depths and `RANGE` holds them; keep three to five bands, equal on screen, each with its range written. Each band needs one storey section in the page with the same `data-storey` index, in the same order. Species links point at the article ids; keep the round crops as the same files the articles credit. Primary links (two to four) sit above the ruler, the one booking action below it.

| Token | Role |
|---|---|
| `--ground` / `--rail` / `--rail-2` | Page ground; rail and menu sheet; current band and field wells |
| `--line` | Rules, ruler axis |
| `--text` / `--text-soft` | Text; secondary text, a tint of the ground |
| `--olive` | Ruler ticks, ranges, labels in the guide, field borders |
| `--copihue` / `--copihue-deep` / `--on-copihue` | Buttons; hover; text on them |
| `--bloom` | Eye marker, current link, focus ring, selection, form errors |
| `--font` | Gelasio and fallbacks |
| `--t-xs` … `--t-xl`, `--t-range` | Type scale, 13 px to a fluid 36-56 px heading; storey ranges 48-88 px |
| `--s-1` … `--s-9` | Spacing, 4 to 112 px |
| `--rail-w` / `--band-h` | Rail width, 324 px; band height, 60-100 px by window height |
| `--gutter` / `--radius` | Page gutter; 3 px corners |
