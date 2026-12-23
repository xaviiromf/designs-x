---
title: Follow the power to the balance
section: story
subject: Atelier Ravoire, a fictional two-person workshop in Sainte-Croix that makes 24 watches a year around one hand-wound movement, Calibre R.30. The tour explains the movement on a real one, and ends in a reservation.
aesthetic: "A real gold movement of about 1850, cut out on the blue of a heat-blued screw and shown wider than the screen. The page follows the power through it in five very close views, then prints the readings on white paper and takes the order on brass, beside a drawing of the watch being sold."
mode: dark
style: technical
fonts:
  - Gloock (Google Fonts), for headings and figures
  - Ysabeau Office 400/600 (Google Fonts), for text, labels and the form
js: Moves the photograph to the part each chapter describes, draws the timegrapher trace for five positions and validates the reservation.
libraries: []
tags: [product-tour, watchmaking, museum-photograph, close-up, sticky, timegrapher, reservation, form]
use_when:
  - A precise object whose inside is worth looking at for a long time, with one very sharp photograph of it.
  - The parts have a true order that people can follow.
  - The page should end in an order, a waiting list or an enquiry.
avoid_when:
  - The photograph is under about 2,000 pixels wide. It will be shown at full size and beyond.
  - The order of the chapters would be arbitrary.
---

## Why it works

**The bold idea: one photograph, and you travel inside it.** The same picture of a real movement is first shown wider than the screen, then moves behind a window from the crown to the barrel, the wheels, the ruby pallets and the balance.

- **The title sits in the curve of the case.** The watch crosses the whole first screen, and the heading takes the corner that the round case leaves free.
- **The scratches stay.** Dust, wear and an engraver's hand say more about watchmaking than any clean render.
- **Labels point at the part.** Each name has a leader that ends in a dot exactly on the crown, the tooth or the ruby.
- **The product is drawn, the old watch is photographed.** The R.30 lies across the order on its strap, from the edge of the section to its end. Choosing steel or rose gold changes the metal of its case.
- **Three materials, three grounds.** Blued steel for the tour, white paper for the readings, brass for the order.
- **It is honest.** The page says whose watch this is and that the figures belong to another movement.

## Do not touch

- **The credit in the first paragraph.** Do not pass the museum's watch off as the product.
- **The order of the five chapters.** It is the real path of the power.
- **Dots on the part.** If you replace the photograph, place every dot again on a gridded copy. The name may move; the dot may not.
- **`--z` up to 2.1.** Beyond that the photograph gets soft.

## Photographs

| File | Subject | Maker | Licence | Source |
|---|---|---|---|---|
| movement.webp | Pocket chronometer, movement side, about 1850 to 1855 | François Czapek | CC0, The Metropolitan Museum of Art (207365) | https://www.metmuseum.org/art/collection/search/207365 |
| movement-detail.webp | The same photograph, centre of the movement at full size | François Czapek | CC0, The Metropolitan Museum of Art (207365) | https://www.metmuseum.org/art/collection/search/207365 |

The grey background and the open lid are cropped away. Nothing is retouched.

## Motion

The photograph glides for 1.3 s when a new chapter arrives, and its labels fade in after it. On phones the text fades out before it reaches the photograph. Only one transform moves. With reduced motion the view changes at once.

## Adapting

1. **A view** is `--x` and `--y` (the point to look at, in per cent of the photograph) and `--z` (zoom), one line per chapter on `.stage[data-at]`.
2. **Labels** are three things with the same `data-ch`: the `li` (where the name sits), the `.dot` (where the part is) and a line between them in `.lead-lines`. All use the same per cent and keep their size at any zoom.
3. **The detail image** lies exactly over the whole one. If you replace the photograph, export both from the same file and set `.near`.
4. **Below 820 px** the window is the top half of the screen and the text runs under it; above that the photograph stands beside the text at full height.
5. **The drawing** is one SVG at 10 units to the millimetre: 38 mm case, 20 mm strap. `--a`, `--b` and `--c` on `.r30` are the light, middle and shadow of the metal.
6. **The form** sends nothing. Post it in the `submit` handler.

## Lineage

- Art direction pass, December 2026. An outline drawing that came apart on scroll was replaced by the photograph; GSAP and Lenis were removed.
- Full-page pass, same month: leaders and dots on every label, photograph beside the text on wide screens, drawing of the R.30 in the order.
