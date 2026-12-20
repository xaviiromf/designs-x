---
title: Native plant packs by garden size
section: pricing
subject: Vivero Los Quiscos (fictional), a nursery in Limache that grows only central Chilean natives for dry gardens and sells them in three packs priced by the size of the bed they fill, with a reservation form.
aesthetic: "A nursery's planting sheet on granite dust: a pale pink-grey ground taken from the rock under a sapphire tower flower, olive-black ink from the shade between a quisco's ribs, and actions in the puya flower's blue-green. Each pack is a planting plan on white paper with a one-metre grid, its plants drawn as circles in the flower colours sampled from six wild photographs. Set in Proza Libre, a humanist sans with a true italic for the Latin names."
mode: light
style: matorral
fonts:
  - "Proza Libre (Google Fonts, 400, 600, 700, 800 and italic 400). The only family: heading 36-68px at 700, pack names 24-32px, prices 32-48px at 800, body 17px, key and credits 13-15px, scientific names in its true italic."
js: "A short plain script: each plant in the key is a toggle button that picks that plant out in all three plans (the others drop to a faint trace, 0.15s opacity) and can be pressed again to clear; a line under the key (sticky to the bottom of the screen while the key is on it, and a polite live region) says how many of that plant each pack holds, counted from the plans, with a link to the plans and a Clear button, so the press visibly changes something in view on phones and short laptops where the plans are off screen; the reserve buttons choose their pack in the form; the form keeps a live total (collection or delivery), checks the name and email, and swaps to a confirmation with a reference and a way back."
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

**The one bold idea: every pack is its planting plan, drawn at one shared scale.** A square is a metre in all three plans, so the front strip (4 × 1.5 m), the courtyard bed (5 × 4 m) and the dry slope (8 × 6 m) sit one under the other at their true relative sizes, and a buyer can hold their own bed against them. Each plant is a circle as wide as the spacing the nursery recommends (1.2 m for a sapphire tower, 25 cm for an azulillo), filled with that plant's own flower colour, sampled from its photograph: blue-green for the puya, olive for the quisco, magenta for the quisquito, orange for the liuto, periwinkle for the azulillo, coral for the soldadito. Drifts of small bulbs, a few big structural plants and dotted twig trellises make the plans read like a garden designer's sheet, not a chart.

- **The key is the photographs.** Beside the plans (sticky on wide screens, like a map's legend), six wild photographs from central Chile show what each circle becomes, each with photographer and licence. Pressing a plant picks it out in every plan at once, so "where do the liutos go, and how many?" has a visual answer.
- **Prices are per pack and per square metre.** CLP 64.000, 179.000 and 389.000; the square-metre figure (about 10.700, 9.000 and 8.100) shows why the bigger pack is cheaper per metre without a "best value" badge.
- **Real gardening advice.** Plant in autumn so the winter rain settles them in, water through the first summer, then leave them; liutos and soldaditos rest underground in summer. Circles are spacing, not size on the day, and the copy says so.
- **Colour from the pictures.** The ground and rules are the granite under the puya flower; the ink is the quisco's shadow; the single action colour is the puya flower shaded for white text. Flower colours appear only in the plans and the key.

### Defaults, and why they are here

- **Default 1 (warm cream, serif, terracotta).** The ground is light and warm, so it was checked: it is the pink-grey of the rock in the puya photograph (#F1E9E6), not cream; the type is a grotesque; the action colour is the puya's blue-green, and orange appears only as liuto circles.
- **Default 4 (one radius everywhere).** The key's toggles share a small 3px corner with the buttons and fields; the plans are square-cornered paper and the swatches are circles because plants are drawn as circles. There are no cards, shadows or gradient washes.
- **Signature check.** pricing-tasting-menu also draws its offer to scale (porcelain plates in plan view). Here the scale is the buyer's own ground and the drawing is a working planting plan; the shared principle is "show the real size", which suits both.

## Do not touch

- **One scale.** `--m` is one metre in every plan; the SVG width is `(bed width + 0.6 m margin) × --m`. Never fit plans to their column, or the comparison is lost.
- **Circles are spacing.** Radius = half the planting distance listed in the key (cm in the SVG viewBox). If a spacing changes, change both.
- **Flower colours are sampled.** `--c-*` come from the photographs (some deepened to read on white paper). A new plant gets its colour from its own photograph.
- **Credits stay under each photograph.**
- **Toggles.** One plant at a time, `aria-pressed`, 0.15s opacity, no travel; the button names the plant, its Latin name and spacing. The pick line under the key counts circles in the plans (`.plan .<key>`), so it stays true if a plan is redrawn; keep it, or the press does nothing visible when the plans are off screen. Photographs and credits share a subgrid row so the toggles in a row line up; licences never break across lines.
- **Contrast.** Ink 13.5:1 on the ground; secondary 5.4:1 on the ground, 6.1:1 on paper; white on puya 6.9:1; puya links 5.8:1; error 7.0:1 on paper.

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

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style. The plans are generated once (a seeded spacing placement) and stored as static SVG; no script draws them.

## Adapting

1. Replace the six plants: photograph, name, Latin name, spacing, and a `--c-*` colour sampled from the photograph. A port replaces every photograph and re-samples the palette from the new ones.
2. Redraw the plans at the new spacings (circles in a viewBox measured in centimetres) and set `--w`/`--h` on each SVG in metres.
3. Change pack names, sizes, contents, prices and the per-square-metre line together.
4. Keep the key beside the plans on wide screens and above them on narrow ones.

| Token | Role |
|---|---|
| `--dust`, `--sheet` | Page ground; plan paper and fields |
| `--rock`, `--rock-2` | Plan grid and rules; bed edges and field borders |
| `--ink`, `--ink-2` | Text and secondary text |
| `--puya`, `--puya-light`, `--on-puya` | Actions, pressed toggles, focus; text on them |
| `--error` | Form errors |
| `--c-pu`, `--c-qo`, `--c-qi`, `--c-li`, `--c-az`, `--c-so` | Flower colours in plans and key |
| `--font` | Proza Libre |
| `--t-xs` ... `--t-h2`, `--t-price` | Type scale 13, 15, 17, 20; pack names 24-32; prices 32-48; heading 36-68 |
| `--s-1` ... `--s-9`, `--gutter` | Spacing 4 to 112 and side gutter |
| `--m` | One metre on every plan (26-56px; fitted to the width on phones) |
| `--ease` | Response curve |
