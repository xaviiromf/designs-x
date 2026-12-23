---
title: Native plant packs by garden size
section: pricing
subject: Vivero Los Quiscos (fictional), a nursery in Limache that grows only central Chilean natives for dry gardens and sells them in three packs priced by the size of the bed they fill, with a reservation form.
aesthetic: A white plan sheet with three beds of dark soil lying on it at one scale, planted with 174 round photographs of the six real flowers, each as wide as the ground that plant needs. Prices large and light in a humanist sans; nothing boxed.
mode: light
style: matorral
fonts:
  - Proza Libre (Google Fonts, 400, 500, 700 and italic), the only family; prices and headings in the light weights
js: Pressing a plant in any pack's list picks it out in all three plans and says how many each has; the reserve buttons choose their pack; the reservation form updates the total, checks name and email and shows a confirmation in place with a way back.
libraries: []
tags: [plant-nursery, planting-plan, to-scale, garden, native-plants, photographs, chile, reservation-form, legend]
use_when:
  - Products sold by the area or space they fill (plant packs, paving, turf, flooring, solar panels, allotments), where a to-scale drawing explains the price better than a list.
  - A short range of three or so bundles whose contents differ in kind as well as quantity.
  - The things in the bundles have photographs worth showing, and colours that can key a drawing.
avoid_when:
  - Subscriptions, seats or usage pricing, where there is no ground to draw.
  - More than about four tiers; the plans get too small to compare.
  - Brands without real photographs of what they sell.
---

## Why it works

**The one bold idea: you see the bed you are paying for, planted.** The three packs are three planting plans at one scale, 11% of the window to the metre, and every circle is the plant itself: a photograph of its flower or spines, as wide as the spacing it needs. A sapphire tower is 1.2 metres across, an azulillo 24 centimetres. The price difference needs no feature table; it is the size of the ground.

- **Asymmetry from the subject.** The courtyard bed hangs from the top right corner, the front strip runs in from the left edge, the dry slope takes a screen of its own and ends on the right edge too, so its metre lines continue the courtyard's. White paper between them is ungardened ground.
- **The price is the largest type** and it is light, not black: up to 92 px in a regular weight, close under its bed.
- **The list is the legend.** Each pack lists its plants with the same small photographs. Press one and it stays lit in all three plans while the rest go to earth.
- **The six plants in full** follow edge to edge, with spacing and credit under each.
- **White on purpose.** The flowers carry all the colour, so the page around them has none until the reservation.

## Do not touch

- One scale (`--m`) for all three beds on wide screens. On phones each bed fills the width and the one-metre lines carry the scale.
- Circle radius is half the planting distance in centimetres. Do not enlarge the small ones.
- Discs are SVG patterns shared by class, not one image per circle; six small files paint all 174.
- Number of circles, list counts and the totals in the text must agree.
- The credit under each of the six photographs also covers its disc.

## Photographs

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/puya-alpestris-flower.webp` | Sapphire tower (*Puya alpestris*) | David Gutiérrez | CC BY 4.0 | https://www.inaturalist.org/photos/182436120 |
| `img/quisco-stem.webp` | Quisco (*Trichocereus chiloensis*) | Aira Francisca Faúndez Fallau | CC BY 4.0 | https://www.inaturalist.org/photos/51327934 |
| `img/quisquito-flowers.webp` | Quisquito (*Eriosyce subgibbosa*) | Matias Adolfo González Tobar | CC0 1.0 | https://www.inaturalist.org/photos/52834573 |
| `img/liuto-flowers.webp` | Liuto (*Alstroemeria ligtu*) | Nolan Exe | CC BY 4.0 | https://www.inaturalist.org/photos/59928175 |
| `img/azulillo-flower.webp` | Azulillo (*Pasithea caerulea*) | aacocucci | CC BY 4.0 | https://www.inaturalist.org/photos/57570150 |
| `img/soldadito-flowers.webp` | Soldadito (*Tropaeolum tricolor*) | aacocucci | CC BY 4.0 | https://www.inaturalist.org/photos/57569994 |

All wild observations in central Chile (Valparaíso, Santiago, O'Higgins and Maule regions); cropped and resized only, about 340 KB in all.

Palette sources (PIL median-cut and medians of saturated pixels):

- `--dust`, `--sheet`, `--rock`, `--rock-2`: the granite under the flower in `puya-alpestris-flower` (sampled #E5D6D3, #F4EBE9, #D5C1BC, #8D7B7A).
- `--ink`: the shadow between the ribs in `quisco-stem` (#232114).
- `--puya`, `--puya-light`, `--c-pu`: the petals in `puya-alpestris-flower` (median #7A9094), shaded.
- `--c-qo`: the quisco's ribs in sun; `--c-qi` quisquito (#BE1F78); `--c-li` liuto (#D16726); `--c-az` azulillo (#9A98FA, deepened); `--c-so` soldadito (#ED626B, deepened); `--error` the quisquito magenta shaded.

Since the art direction pass each photograph has a second, square cut used for the plans and lists: `disc-puya`, `disc-quisco`, `disc-quisquito`, `disc-liuto`, `disc-azulillo` and `disc-soldadito` (`.webp`), from the same six source files and under the same credits. The palette is `--soil` from the shaded litter behind the quisquito, `--ink`, `--leaf` and `--field` from the quisco's ribs in shade, in sun and lifted, `--liuto` from the liuto petal. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style. The plans are generated once (a seeded spacing placement) and stored as static SVG; no script draws them.

Art direction pass, December 2026. The dry slope and its text were moved onto the courtyard's metre lines the same month.

## Adapting

1. Draw each plan in centimetres: `viewBox` is the bed, `r` is half the spacing. Give the svg `--w` and `--h` in metres.
2. Cut a square, close photograph for each plant and add a `pattern` and a class for it.
3. Set `--m` so the two smaller plans fit side by side: their widths in metres times `--m` must stay under 100vw.
4. For other goods sold by area (tiles, solar panels, seedlings) the same three-plans-one-scale layout holds.

| Token | Role |
|---|---|
| `--paper`, `--field` | Page; reservation ground |
| `--soil`, `--soil-line` | Beds; one-metre lines |
| `--ink`, `--leaf`, `--leaf-2` | Text; buttons and chosen options; hover |
| `--liuto` | Ring on the picked plant, selection |
| `--t-price`, `--t-h2`, `--t-h3`, `--t-lede`, `--t-base`, `--t-sm` | Type scale |
| `--m`, `--gutter`, `--d-quick` | One metre on the page, margin, response duration |
