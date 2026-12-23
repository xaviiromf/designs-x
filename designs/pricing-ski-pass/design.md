---
title: Twenty towers
section: pricing
subject: Lift-pass prices (day, week, season, family) for Ferntal, a fictional mid-size ski resort in Vorarlberg, Austria, with a slider that finds the cheapest pass for your number of days and a form that loads it onto a KeyCard.
aesthetic: A photograph of a snow mountain with the lifts and pistes printed over it, as resorts do on their maps. Navy ink, wide 1960s ski lettering, piste-pole orange for the cabin and the best price, passes standing in the lower edge.
mode: light
style: editorial
fonts:
  - Krona One (Google Fonts). Title, pass names, the number in the cabin
  - Geologica 400/600/800 (Google Fonts). Everything else, including every price
js: Works out the cheapest mix of passes for 1 to 20 days as the cabin moves along its cable, and runs the KeyCard form with its confirmation dialog.
libraries: []
tags: [ski, resort, photo, slider, calculator, break-even, map-overlay, form, dialog, tickets]
use_when:
  - The real question behind the prices is which option is cheapest for how much someone will use it.
  - There is a place worth showing, and a line in it (a cable, a trail, a river) that can carry a scale.
avoid_when:
  - The options differ by features rather than by use.
  - There is no photograph with calm sky for the title and a dark area for the controls.
---

## Why it works

**The one bold idea: the price slider is a ski lift.** The longest cable on the mountain has twenty towers, one for each day. Drag the orange cabin up it and the pass that costs least steps forward from the row at the foot of the picture.

- **The product is the view.** The photograph fills the screen, and everything printed on it follows the conventions of a piste map: numbered lifts in ink, runs in blue, red and black.
- **Two orange things.** The cabin and the cheapest pass. They always mean the question and its answer.
- **The photograph sets the layout.** Title in the clear sky, question in the shadowed rock face where white text reads easily, cable up the lit ridge.
- **Honest arithmetic.** Each pass shows what your days would really cost with it, including mixes of week and day passes. Season wins from day 13, the family pass from day 10 for four people.
- **The second screen is the card itself.** An oversized KeyCard, half off the page, fills in as you choose. Its picture is a chairlift seen from the chair behind, so the resort is shown at both scales: the mountain, then the ride.

## Do not touch

- Image, drawing and slider share one 1600 by 1000 frame (`.map`). They scale and crop together, so the towers stay on the ridge.
- The slider is a real range input turned along the cable, 150 px thick for fingers, with a cabin drawn on top. The plus and minus buttons do the same job.
- `P` holds the prices. The sentences are written from the results, so changing prices needs no copy change.
- Seven lifts are drawn because the resort has seven.

## Adapting

- New photograph: choose the two ends of your cable in frame coordinates and set position, length and angle of `.cable` and `.cabin` from them.
- Keep the scale at twenty steps or fewer so that each is at least 20 px apart on a phone.
- Under 900 px the map comes first at twice the screen width, cropped so the cable fits, and the controls stand below it.

| Token | Role |
|---|---|
| `--sky` | Behind the top edge of the picture |
| `--navy`, `--snow`, `--shade` | Ink, paper, hover |
| `--pole` | Cabin, best price, second screen |
| `--blue`, `--red` | Pistes |
| `--mw`, `--up` | Width of the map frame and its vertical shift |
| `--font-*`, `--t-*`, `--s-*`, `--gutter` | Faces, sizes, spacing |

## Photographs

| File | Shows | Author | Licence | Source |
|---|---|---|---|---|
| `img/ridge.webp` | A snow-covered mountain, standing in for the invented Ferntal. Not in Austria | ResoluteSupportMedia | CC BY 2.0 | https://www.flickr.com/photos/isafmedia/8410028199 |
| `img/chairlift.webp` | A chairlift with skiers seen from behind, on the KeyCard | Mahmut | CC BY 2.0 | https://www.flickr.com/photos/mahmut/101858147 |

The ridge is cropped, enlarged to 1600 px, one bright speck removed. Credited at the end of the page.

## Motion

The cabin follows the finger exactly. The chosen pass rises 26 px in 0.3 s. Nothing plays by itself; reduced motion removes the rise.

## Lineage

Whole-page pass, December 2026: the KeyCard got its own photograph of a chairlift.
Art direction pass, December 2026: the grey polygon massif and the break-even chart became one photograph with a lift to drag.
