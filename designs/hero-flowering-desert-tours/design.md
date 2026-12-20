---
title: Flowering desert day-loop map hero
section: hero
subject: Flor de Challe, a fictional two-person guide outfit in Vallenar that runs day trips to Llanos de Challe and the Huasco coast only in the weeks the Atacama's coastal desert flowers after a rainy winter, and keeps a text-message waiting list for the next flowering year.
aesthetic: A field map of the Huasco coast on the chalk-white of Copiapoa dealbata, with four wild-flower photographs pinned where they were taken; sand, garra de león red and añañuca yellow sampled from those photographs, set in one wide-shouldered grotesque.
mode: light
style: atacama
fonts:
  - Epilogue (Google Fonts, variable wght 400-800 with italic), the only family, for headline, text, map labels and credits
js: Validates the mobile-number waiting list and swaps in a confirmation with a way back; moves focus to anchor targets; on load rises the headline lines, then draws the day loop on the map leg by leg from Vallenar and opens each photograph as the line reaches the pin where it was taken (on narrower screens the photographs open as they scroll into view); drifts the lead photograph inside its frame on scroll.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [tourism, guided-tours, wildflowers, desert, map, route, photographs, waiting-list, form, chile]
use_when:
  - A tour, walk or field trip whose product is a route, and whose photographs can be placed where they were taken.
  - A seasonal or conditional offer (it runs only when something happens) where the call to action is a waiting list, not a booking.
  - A small local operator that should read as people who know the ground, not as an agency.
avoid_when:
  - The photographs have no real locations, or the places must stay secret (rare plants, nests). The pins would be invented, or would expose them.
  - A booking flow with dates, seats and payment; this hero only collects a number.
  - A dark or night brand; the map and the chalk ground are daylight things.
---

## Why it works

**The one bold idea: the day trip is drawn as a field map, and each photograph opens where it was taken.** The middle column is a map of the Huasco coast drawn to scale (about 10 map units to the kilometre, a graticule at 28°S, 28°30′S, 71°15′W and 71°W, a 10 km bar). The four numbered pins sit at the real coordinates of the four iNaturalist observations on the page, and the day loop runs through them: east to west along the Huasco valley from Vallenar past Freirina, up the coast past Carrizal Bajo, and home inland. On load the loop draws leg by leg at one steady driving speed, and as the line reaches a pin, the photograph with that number opens out of a small circle, like a bud. The order of the photographs is the order of the drive, and the last one, the rare red garra de león, is the large one.

- **The photographs are evidence, not mood.** Every image is a wild plant photographed on this stretch of coast by a named iNaturalist observer, and each caption says where (hills between Freirina and Huasco, the coast of Llanos de Challe, the sand flats north of Carrizal Bajo). The map caption says it plainly: each pin is where that photograph was taken. Nothing is a stock desert.
- **The palette is the photographs'.** The ground is the whitened stem of *Copiapoa dealbata* (the name means "whitewashed"), not a cream: a greenish chalk sampled from photo 2. The map's land is the sand under the yellow añañuca. The ink is the dark throat of the garra de león flowers, the red is its petal, the yellow is the añañuca's petal, and the secondary text is the green-grey of the hills above Freirina after rain. See Photographs for the sources.
- **Honest about the season.** The headline and the waiting list say the real condition: no rain, no trips. The form asks for one thing, a mobile number, says exactly what will happen (one text when the first trips are set, usually late August of a rainy year; nothing in a dry one) and confirms it in place with a way to change the number. The day's facts (departure, return, group size, price, how much walking) sit under it as a plain definition list, because that is what someone deciding asks next.
- **The map and the photographs answer each other.** Pointing at a photograph, or tabbing to its credit links, lights its pin yellow and its leg of the route red (CSS `:has()`, so it works with JavaScript off). The number badges on the captions are the same red discs as the pins.
- **Type.** Epilogue's wide, low-contrast capitals and open bowls hold the large three-line headline without the high-contrast serif the style slides into (default 1), and its 11–13px sizes stay clear on the map labels and credits. One family, hierarchy by size and weight: H1 36-56px/750, lede 17-20px, body 17px, captions 15px, credits and map labels 13px.

Defaults considered: the warm light ground with a red accent is the closest this page comes to default 1. It is reasoned: the ground is a measured, greenish chalk (#E4E3D3) from a cactus in the photographs, not a cream; the red is the scarlet of a flower on the page (#B81C15), used only on pins, number badges and the one action; and there is no serif display. Nothing else from the list appears: no eyebrows, no middle-dot meta strings, no gradient, no glow, no card kit (the photographs have one small 4px radius and no shadow).

## Do not touch

- **The map geometry.** All positions come from one projection: x = (lon + 71.34) × 981, y = (−lat − 27.82) × 1113.2 in a 628 × 935 viewBox (1 km ≈ 9.8 units across, 11.1 down at 28.2°S). The pins, town labels and tick labels are HTML placed with `--x`/`--y` percentages of that box, and the box keeps the viewBox ratio with `aspect-ratio`. Move one, move them all; recompute from coordinates, never by eye.
- **Pins are observation points.** A pin may only sit where its photograph was taken (the coordinates are in the photograph's iNaturalist record). If you swap a photograph, move its pin. The coastline is a simplified drawing; the route legs pass through the pins.
- **One leg per stop.** Each leg is its own `<path pathLength="1">` ending at a pin, so the timeline knows exactly when the line reaches each photograph. The return leg (`.home`) is thinner and green-grey: it is the drive back, not a stop.
- **Credits stay visible.** Every photograph shows photographer, licence linked to its deed and a link to its iNaturalist photo page, in its caption, at 13px in `--ink-soft` (6.3:1). Never move them behind hover.
- **No hidden content without the script.** Hidden start states (headline, land, pins, photo clip, captions, route dash offset) live under `html.js`; the script removes the class if GSAP, SplitText or Lenis fails to load, and reduced motion shows the finished map. With JavaScript off, the form cannot submit anywhere (it has no action) and everything is visible.
- **Form.** `novalidate` plus a JS check for a Chilean mobile (9 digits starting with 9, with or without +56); the error is `role="alert"` and the field gets `aria-invalid`; the confirmation swap uses `[hidden] { display: none !important; }` and moves focus to the confirmation, and "Use a different number" moves it back to the field.

## Motion

House curve: `expo.out` for entrances and responses, `none` for the route (a drive at constant speed) and scrubs, `back.out(2.2)` only on the small pin discs. Everything is inside `gsap.matchMedia`; reduced motion gets the finished map, native scroll and no Lenis. Lenis runs on `gsap.ticker`.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 (SplitText lines, masked) | Load, after fonts | 0.9s expo.out, lines 0.08s apart | Visible |
| Lede settles | entrance | LD8 | Load | opacity and 10px, 0.6s at 0.3s | Visible |
| Form, facts, header | none | LD8 (no hiding) | | Visible from first paint, so the action is never blocked | Same |
| Map land fades in | entrance | Opacity | Load; on phones, scrubbed with the drive below | 0.5s | Visible |
| Day loop draws leg by leg from Vallenar | signature | SC16 stroke draw (`stroke-dashoffset` on `pathLength=1`) | Load when the map is in the first screen; on phones, where it is not, the drive is scrubbed by the scroll while the whole map is in view (map top from 38% of the viewport to 2%, `scrub: .5`), so no leg is drawn out of sight | 950 map units a second, `none`; about 1.2s to the last pin, return leg 0.5s | Drawn |
| Pin appears as the line arrives | signature | Small mark pop | Line reaches the pin | 0.45s back.out(2.2) from scale 0.4 | Shown |
| Photograph opens at its pin | signature | LD7-style clip-path window: `circle(6%)` to `circle(75%)`, image 1.14 to 1 | Line reaches the pin (wide); the card reaches 88% of the viewport (stacked layouts) | 0.7s expo.out (0.9s for the lead), caption fades 0.4s at +0.15s | Open |
| Tab before the drive ends | response | Jump to end | First Tab key | Instant | n/a |
| Header link scrolls to its target | response | Lenis `scrollTo` | Pointer click; keyboard jumps at once | 0.6s | Native jump |
| Lead photograph drift | entrance (scroll) | SC2 | Scroll, wide screens | yPercent −4 to 4, scrubbed | Still |
| Pin and route leg light from a photograph | response | CSS colour | Hover, or focus on its credit links | 0.18s colour and stroke width | Instant |
| Link underline thickens | response | HV2 (reduced to a thickness change) | Hover | 0.18s | Instant |
| Button press | response | MI1 | `:active` | scale .97, 0.12s | Same |
| Confirmation replaces the form | response | MI4 | Valid submit with the pointer; a submit by key (Enter in the field, or Enter or Space on the button) is instant. A submit event has no `detail`, so the script records whether the form's last input was `pointerdown` or `keydown` | opacity and 6px, 0.25s expo.out | Instant |

Property notes: the route draw tweens `stroke-dashoffset` (paint only, small SVG paths), the highlight transitions `stroke` and `stroke-width` on the same paths with `vector-effect: non-scaling-stroke`. Nothing animates layout.

## Photographs

All four are research-grade iNaturalist observations of wild plants, CC BY 4.0, observed on the Huasco coast of the Atacama region; cropped and resized only. All four load eagerly (460 KB in all): on wide screens they are in the first screen and the signature opens them, and on phones the map and photographs follow the form directly (the copy's children join the grid with `display: contents`, and CSS `order` puts the map before the facts list).

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/huilli-freirina.webp` | Huilli (*Leucocoryne coronata*) | Álvaro Parra Valdivia (aparra007) | CC BY 4.0 | https://www.inaturalist.org/photos/230104004 |
| `img/copiapoa-dealbata-flower.webp` | Copiapoa (*Copiapoa dealbata*) | Jorge Herreros de Lartundo (lartundo) | CC BY 4.0 | https://www.inaturalist.org/photos/159888667 |
| `img/ananuca-amarilla.webp` | Yellow añañuca (*Zephyranthes bagnoldii*) | Matt Berger (sheriff_woody_pct) | CC BY 4.0 | https://www.inaturalist.org/photos/57789207 |
| `img/garra-de-leon-challe.webp` | Garra de león (*Bomarea ovallei*) | aacocucci | CC BY 4.0 | https://www.inaturalist.org/photos/10758542 |

Pin coordinates (from the observations): 1 at 28.524°S 71.169°W, 2 at 28.152°S 71.150°W, 3 at 27.992°S 71.124°W, 4 at 27.938°S 71.069°W.

Palette sampling (PIL medians of named regions, then shaded for contrast):

- `--chalk` #E4E3D3 and `--chalk-2` #D6D4BF: *Copiapoa dealbata* stems (median of pixels at luminance 190-240 is #DDDBC5; lifted slightly for the ground; the half-shade median is `--chalk-2`).
- `--ink` #2C1D1C: the dark throats of the garra de león flowers (median of the pixels below luminance 70 in `garra-de-leon-challe`: #521E13), darkened for text (12.5:1).
- `--red` #B81C15: garra de león petals (k-means #C72019 in `garra-de-leon-challe`), shaded to 5.1:1 on the ground so its white label passes.
- `--sand` #C9B392 and `--sand-line` #A78155: the sand under the yellow añañuca (median #94704F) and the sunlit sand behind the garra de león (#A78155), the first lifted toward the ground for the map's land.
- `--yellow` #F5C628: yellow añañuca petal (median of the open flower).
- `--ink-soft` #4E5140 and `--ink-land` #3A3B2E: the hills above Freirina in the huilli photograph (median #575A48), shaded to 6.3:1 on chalk and 5.6:1 on sand.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `gallery-altiplano-lagoon-count` and `features-fog-oasis-reserve`, which share the region's photo pool but not their lead photographs.

## Adapting

A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Then:

1. Recompute the map. Pick a bounding box, keep the projection in Do not touch, generate the coast and route legs with a smoothing pass through real points (one leg per stop), and set each pin's `--x`/`--y` from its photograph's coordinates. Keep the graticule and scale bar honest.
2. Keep one photograph per pin and the caption pattern: number, common name, scientific name, where, credit line. The last stop can be the large one; it is the one that opens last.
3. Replace the form's check (`digits` and the length test) with the target's phone or email rule, and rewrite the hint so it says exactly how often you will write.
4. Retune the drive with `speed` (map units a second) in the script; keep the total under about 1.5s to the last pin.

| Token | Role |
|---|---|
| `--chalk`, `--chalk-2` | Page ground and the sea on the map; field and photo mats, confirmation panel |
| `--ink` | Text, route legs, town dots, focus ring |
| `--ink-soft`, `--ink-land` | Secondary text on the ground; labels on the map's land |
| `--red`, `--red-deep`, `--on-red` | Pins, number badges, primary button and error text; hover and press; text on red |
| `--sand`, `--sand-line` | Map land and coastline |
| `--yellow` | Lit pin and caption badge, text selection |
| `--font` | Epilogue and fallbacks |
| `--t-xs` … `--t-h1` | Type scale: 13, 15, 17, lede 17-20, H1 36-56 |
| `--s-1` … `--s-9`, `--gutter` | Spacing 4 to 96 and the side gutter (16-48) |
| `--pin` | Pin disc size (26px) |
| `--ease-out`, `--d-quick`, `--d-press` | expo.out curve and the CSS response durations (0.18s, 0.12s) |
