---
title: One glass, sixteen days
section: process
subject: How Kiln Row Brewing, a fictional brewery under a railway arch in Newcastle, made batch 214 of its pale ale, from grain to cans, ending in a four-pack reservation.
aesthetic: "White brewhouse tile and one column of beer that runs down the whole page: photographs butted together, with the litre scale printed on its left and the steps hanging from its right."
mode: light
style: bold
fonts:
  - Young Serif 400 (Google Fonts)
  - Gantari 400/600 (Google Fonts)
js: Quantity stepper that updates the price in the button, a reservation form with an in-page confirmation, and a native dialog with the full brew sheet. The process itself needs no script.
libraries: []
tags: [brewery, process, photography, column, scale, form, dialog, serif]
use_when:
  - A process that happens to one physical thing whose look changes (a liquid, a dough, a glaze, a cloth), in four to eight dated steps.
  - You have a close photograph for at least half the steps.
  - The section ends in something people can reserve, order or book.
avoid_when:
  - The steps are abstract (onboarding, a sales funnel). The column would hold nothing.
  - More than about eight steps, or steps that are not a real sequence in time.
---

## Why it works

**The bold idea: the page has one glass in it.** A column of beer comes in from the top edge and does not stop until the glass is full. It is beer, then oats, cloudy runnings, boiling wort, the whirlpool, hops, cans, and at the foot of the page a poured glass. You read the batch the way a brewer does, by looking at what is in the glass.

- **Everything hangs from the column.** The steps start at its right edge, the volume and the vessel at its left, and each top edge is one line across all three. Nothing else is aligned to anything.
- **The scale is the brewer's.** Ticks run down the left side like the marks on a sight glass, and the number beside each is what was in the vessel at that hour.
- **One reading per step, in the glass.** 66 °C, 1.043, 100 °C, 19 °C, 1.011, 2 °C. The rest is in the brew sheet, one click away, for those who want it.
- **White does the work.** The tile is almost neutral, so amber and hop green are the only colours until the page ends in the beer's own shadow.
- **The foot keeps the column.** The last picture is a full glass beside the reservation form, and the scale on its left stops counting litres and reads the finished beer: gravity, bitterness, colour.
- **The arithmetic holds.** 2,250 L boils down to 2,100 L, 120 L stays in the hops, 20 L of yeast goes in, 120 L stays in the cone, 1,880 L makes 4,272 cans of 440 ml; (1.046 − 1.011) × 131.25 = 4.6%.

## Do not touch

- **The column never breaks.** No gap, radius or shadow between segments, and the same `--col-l` and `--col-w` for all of them.
- **Real pictures of the real step.** The oats are in the grain bill because the photograph shows oats. If you change a picture, change the recipe.
- **Readings keep their ground.** Foam on the photographs sits over a dark foot and passes AA for large type.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| beer.webp | Amber beer in a glass | Travis Simon | CC BY 2.0 | https://www.flickr.com/photos/travis_simon/3855044369 |
| oats.webp | Flaked oats for a brew | Daniel Lobo | CC BY 2.0 | https://www.flickr.com/photos/daquellamanera/11200282485 |
| wort.webp | Hops boiling in wort | buba69 | CC BY 2.0 | https://www.flickr.com/photos/buba69/81907076 |
| runoff.webp | Wort steaming in a kettle | ilovebutter | CC BY 2.0 | https://www.flickr.com/photos/jdickert/2369191274 |
| whirl.webp | Wort turning in a whirlpool | thwartedagain | CC BY 2.0 | https://www.flickr.com/photos/thwartedagain/15307974961 |
| cans.webp | Rows of silver cans | Dosionair | CC BY 2.0 | https://www.flickr.com/photos/dosenpaparazzi/8073383546 |
| pint.webp | A glass of beer | Alessandro Bonvini | CC BY 2.0 | https://www.flickr.com/photos/alebonvini/14218749840 |
| hops.webp | Hop cones | Daniel Lobo | CC BY 2.0 | https://www.flickr.com/photos/daquellamanera/14387870159 |

Cropped only, except the lettering on two cans, which was painted out. `--beer`, `--copper` and `--malt` come from beer.webp, `--hop` from hops.webp.

## Motion

None. Scrolling is the pour.

## Adapting

1. **Pictures first.** Shoot or license one close picture per step, all from near and all filling the frame, then take the ground of the last block from the darkest of them.
2. **Steps** are list items with three parts: `.vol`, `.glass`, `.say`. The flat colour of each `.glass` shows only while its photograph loads.
3. **Column.** From 900 px it is 36vw wide with a 13vw margin for the scale; below that the text goes under each segment and the scale keeps 104 px.
4. **Copy.** Two sentences a step at most, the second one about something only you would know.
5. **Context.** The section starts at an `<h2>`.

## Lineage

- Art direction pass, December 2026. A drawn, scroll-scrubbed sight glass in a steel panel became one photographic column; GSAP and Lenis were removed. Second pass, same month: the two flat segments and the repeated glass were replaced by photographs, and the column now runs through the foot.
