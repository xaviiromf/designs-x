---
title: Night tours at Tolar Observatory
section: hero
subject: Booking a night tour at a fictional observatory outside San Pedro de Atacama, Chile.
aesthetic: "A star wheel enlarged until it leaves the screen, lit by one red lamp. The sky fills the top; everything you read is on the dark ground below the horizon."
mode: dark
style: atmospheric
fonts:
  - Atkinson Hyperlegible Next 300/400/600/700 (Google Fonts)
js: Holds seats and shows a reference in a dialog, and looks a reference up. Turning the sky needs no script.
libraries: []
tags: [hero, observatory, astronomy, star-map, red-light, chile, tours, booking, svg, css-has]
use_when:
  - A night activity where the visitor chooses an hour and the hour changes what they will see.
  - A product with a dial, a chart or a wheel that is more interesting very large than whole.
  - Pages read in the dark, where one dim hue is a real courtesy.
avoid_when:
  - The brand needs more than one colour.
  - The sky shown cannot be computed for the real place and date.
---

## Why it works

**The bold idea: choose an hour and the sky turns.** The wheel is over two thousand pixels wide and only its southern half is in view, so picking 9, 11 or 1 moves the whole top of the page. The Milky Way goes down on the right and comes up on the left.

- **Red light only.** Astronomers use it to keep their night vision. One hue at four strengths, no white, no second colour.
- **The sky is right.** About 150 stars, the Milky Way and both Clouds are placed from their coordinates for latitude 23 south, on 14 November. The dust is drawn dot by dot along the galactic plane; the dark lane near the centre is left out on purpose.
- **The ground is for reading.** The horizon separates the picture from the words, so no text has to fight stars.
- **The night as a constellation.** Under the ground a second dome of sky rises. Pickup, start and return are three stars joined by a line, in type as large as the headline, and they change with the hour you chose. The fares close the page at the full width.
- **Thin type.** A 300 weight puts out less light than a bold one and lets the hour you chose turn bold.
- **Few lines.** No rings, no grid, no month scale. Only Orion and the Great Dog are joined.

## Do not touch

- **One hue.** Hover and focus use it too.
- **`--turn` is 15 degrees for each hour** after 9 pm. Labels turn back by the same amount so they stay level.
- **The three stars under the fold** take their place from `--k` (down the band, wide screens) and `--h` (across the column, phones). The two paths in the same SVG use the same numbers.
- **Labels with `off21`, `off23`, `off01`** hide when their star is under the horizon at that hour.
- **Dots are zero-length strokes in one path.** Four thousand circles would be slow; four paths are not.

## Photographs

None. A photograph of the sky could not be shown in red light without recolouring it.

## Motion

| What | Trigger | Timing | Reduced motion |
|---|---|---|---|
| The sky turns, labels stay level | Choosing an hour | 1.1 s | Jumps |

## Adapting

1. **Another place**: redraw the horizon oval (the clip path) for its latitude and turn it for a northern sky.
2. **Another date**: add 0.986 degrees for each day after 14 November to every turn.
3. **Stars** are placed at radius `248.5 × sin((declination + 90) / 2)` and angle `255.9 − right ascension`, in degrees, from the centre 320, 320.
4. **`--wheel`, `--pole` and `--horizon`** crop the wheel for each screen. Keep both Clouds in view.
5. **Bookings** live in memory. Replace `booked` with your system.

## Lineage

- Art direction pass, December 2026. The small whole wheel beside a list became the page; the star list was extended and the rings removed. Later that month the three columns of small text became the constellation and the fares.
