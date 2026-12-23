---
title: Forcing Shed
section: hero
subject: The launch page of a scent by Aske Perfumery, a fictional Yorkshire house, about rhubarb grown in the dark and pulled by candlelight, with a sample to order.
aesthetic: "One red candle burns down the whole left side in real darkness; everything else is the pink of forced rhubarb, with the formula laid out as stripes to scale."
mode: light
style: bold
fonts:
  - Rozha One (Google Fonts), for names and numbers
  - Commissioner 400/600 (Google Fonts), for text and the form
js: Validates the sample order, works out the next posting day and a discount code, and opens the allergens dialog.
libraries: []
tags: [hero, perfume, fragrance, launch, formula, proportions, stripes, sticky-photo, sample-order, form]
use_when:
  - A product made of parts whose amounts you are willing to publish (perfume, blends, recipes, compost, concrete).
  - There is one image that sets the mood and does not need to change while people read.
  - The first purchase is small, such as a sample.
avoid_when:
  - The recipe is secret. The stripes are the page.
  - Luxury that must whisper.
---

## Why it works

**The bold idea: a thousand parts, to scale.** The formula is a stack of stripes, each exactly as tall as its share. Two dull woods and musks nobody advertises take up nearly half of it; the green leaf that you smell first is a line. No perfume page shows this.

- **You read by candlelight.** The photograph stays while the page scrolls. Its red column and long flame look like the stalks the scent is about.
- **Forced rhubarb is not a polite pink.** The ground is the stalk, the type is its skin, the order form is the pale yellow of leaves that never saw the sun.
- **The name grows with the dose.** Each material's name is set as large as its stripe allows, so size carries the numbers.
- **How it wears uses the same stripes.** Four columns show what is left at each hour, in the same colours, so no legend is needed.
- **A fat face with thin joints** for a scent that is sharp first and soft later.

## Do not touch

- **`--part`.** All stripes share it. Never give one stripe a minimum height: the thinnest is 20 px (16 px on a phone) and still holds its name.
- **The parts add up to 1,000.** If you change one, change another.
- **Text colour per stripe** (`d` or `l`) was chosen for contrast with its ground.
- **The candle has nothing over it.** No title, no button.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| candle.webp | A red candle in the dark ("Kerzenlicht") | Hendrik Grage | CC BY 2.0 | https://www.flickr.com/photos/29008634@N02/2898475033 |

Cropped only.

## Motion

None of its own. The photograph is `position: sticky`; links scroll smoothly unless reduced motion is set.

## Adapting

1. **Stripes** take `--p` (parts), `--n` (letters in the name) and `--c` (colour). Give class `tall` to 60 to 100 parts and `huge` above that.
2. **What is left** at each hour is a height in per cent of the full formula. Ours is an estimate and says so. Use your own.
3. **The photograph** must be dark at the edges and hold for a long page.
4. **Below 900 px** it becomes the first 58% of the screen and scrolls away. `--part` drops from 2.5 to 2 px on a phone, so the whole thousand takes a little over two screens.
5. **The order** sends nothing. Post it in the `submit` handler. Remove the discount code if you have none.

## Lineage

- Art direction pass, December 2026. Drawn stalks, a lens and a scroll-driven chart were replaced by the candle and the stripes; GSAP and Lenis were removed. A smaller scale for phones was added the same month.
