---
title: Flowering desert day-loop map hero
section: hero
subject: Flor de Challe, a fictional two-person guide outfit in Vallenar that runs day trips to Llanos de Challe and the Huasco coast only in the weeks the Atacama's coastal desert flowers after a rainy winter, and keeps a text-message waiting list for the next flowering year.
aesthetic: One garra de león, scarlet and grey-violet, photographed close and shown across the whole first screen with a soft fat serif over its lower petals; a scarlet strip with the one form; then the day loop as a flat map in rock ochre and bud violet and three more flowers edge to edge.
mode: light
style: atacama
fonts:
  - Caprasimo (Google Fonts, 400), headline, names, stop numbers
  - Epilogue (Google Fonts, variable wght 400-800), text, form, map labels
js: Checks the mobile number, shows an error or an in-place confirmation with a way back; settles the first photograph on load; drives the route on the map stop by stop when it comes into view; smooth scroll with Lenis.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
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

**The one bold idea: one flower, larger than anything else on the page.** Garra de león grows only on this stretch of coast and only flowers after rain. It fills the first screen at several times life size, cropped by nothing, with the headline set across its lower petals. People come for this, so this is what they see.

- **The headline is half a sentence.** "When the desert flowers" is finished by the strip under it: the two of us drive eight people a day. No slogan.
- **One action, in one strip.** The mobile number and its button sit on petal scarlet at the foot of the first screen. In a dry year the answer is silence, and the hint says so.
- **The map does one job.** Coast, four towns, one loop, four numbered stops, drawn in two flat colours from the photographs. It is exactly as tall as the window, so the whole loop is seen at once, and the panel beside it names the four stops before the day's facts.
- **The other three flowers follow in the order of the drive,** at unequal widths, edge to edge, with their names large. The number on each is the number on the map; the fourth line returns to the scarlet one.
- **Type.** Caprasimo is soft, swollen and black, close to seventies seed packets, and holds against a busy photograph. Epilogue keeps the rest plain.

Defaults considered: the ochre ground with scarlet is near default 1. Both are measured from the photograph above them, the ground is a full ochre and not a cream, and the only serif is a display face.

## Do not touch

- The flower stays whole and in front of plain rock. The gradient at the foot is there only for the contrast of the headline.
- Four stops on the map, four flowers, same numbers.
- The route, coast and towns are drawn to scale from real positions; the 10 km bar is true.
- **Form.** Chilean mobile check (9 digits starting with 9, with or without +56), `role="alert"` error, `aria-invalid`, confirmation takes focus, "Use a different number" returns it.

## Motion

House curve `expo.out`, `back.out(2.2)` for the stops only.

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Flower settles from 1.09 to 1 | entrance | Load | 1.8s expo.out | Still |
| Route is driven at one speed, stops land as it reaches them | signature | Map top at 85% of the window, once; Tab finishes it | about 1.5s linear, stops 0.45s | Drawn |
| Stop lights scarlet | response | Hover or focus on its photograph | 0.18s | Instant |
| Confirmation | response | Submit by pointer (keyboard: instant) | 0.25s expo.out | Instant |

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

Since the art direction pass the palette is sampled again: `--scarlet` from the petals in `garra-de-leon-challe` (#F92D22 to #AC1917), `--ochre` and `--ochre-2` from the rock behind them (#F4BA80, #BD9265), `--bud` from the grey-violet buds, `--maroon` from the throat (#361809), `--cream` from the petals in `huilli-freirina`, `--yellow` from `ananuca-amarilla`. These replace the values listed above. The files were cut again, larger, from the originals.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `gallery-altiplano-lagoon-count` and `features-fog-oasis-reserve`, which share the region's photo pool but not their lead photographs.

Art direction pass, December 2026. A second pass sized the map to the window, drew the route sooner and faster, and listed the stops.

## Adapting

1. Find the one photograph people come for: a single subject, close, against a plain ground. Sample every colour from it.
2. `--t-h1` is set so the headline is one line on wide screens; fit it again for other words, and set the three-line break for phones.
3. Redraw the map from real coordinates; keep at most four stops and match them to photographs.
4. Change the phone check for the target country.

| Token | Role |
|---|---|
| `--scarlet`, `--cream`, `--yellow` | Strip and route; text on it; the button |
| `--ochre`, `--ochre-2`, `--bud`, `--maroon` | Ground; land; sea; text and last band |
| `--display`, `--text` | Caprasimo, Epilogue |
| `--t-h1`, `--t-h2`, `--t-h3`, `--t-lede`, `--t-base`, `--t-sm` | Type scale |
| `--gutter`, `--ease-out`, `--d-quick` | Margin, response curve and duration |
