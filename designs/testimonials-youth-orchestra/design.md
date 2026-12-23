---
title: Why they come back on Saturday mornings
section: testimonials
subject: Seven testimonials for Fernlea Youth Orchestra, a fictional orchestra of 72 players aged 11 to 19, from three players, two parents and two patrons, ending with seats for the spring concert.
aesthetic: "Real instruments from a museum collection, cut out and seated round the title as the conductor sees them, on a clear morning blue; then seven quotes, each set as loud as its speaker, from 30 px to 115 px."
mode: light
style: editorial
fonts:
  - Bona Nova 400 italic and 700 (Google Fonts), for titles and voices
  - Gantari 400/600 (Google Fonts), for names, labels and the form
js: Names the instrument under the pointer or focus, moves the reading position to a chosen voice, and holds concert seats in place with validation.
libraries: []
tags: [testimonials, orchestra, music, youth, charity, photography, cutout, radial, museum, booking-form]
use_when:
  - Five to nine testimonials where every person has an object that stands for them (an instrument, a tool, a boat, a dish).
  - The objects can be photographed or found on a plain background and cut out cleanly.
  - The quotes differ in temper, so setting them all at one size would flatten them.
avoid_when:
  - You only have portraits. The fan needs long objects that point at the centre.
  - Readers must compare quotes quickly. This is a long page, one voice per screen.
---

## Why it works

**The bold idea: you are the conductor.** The title stands on the podium and the orchestra sits round it, strings at the sides, brass and percussion at the back, every neck pointing outwards. Each instrument is the way in to its person.

- **The pictures are real.** Seven instruments from The Met, two of them by famous Cremona workshops. No drawing could give that varnish.
- **Blue is the opposite of varnish.** One flat morning blue makes the orange of the wood and the yellow of the brass do all the shouting. The type is ebony.
- **Every voice has its own volume.** The boy with the triangle gets the smallest text on the page in the most empty screen. The patron who never met "her" players gets the largest, and no picture at all.
- **The object does something each time.** The cello lies across the whole screen the way it rides home; the lent violins come as a pair; the horn walks in from the left.
- **The booking sits against the cello from very close**, so the end of the page is as physical as the start.

## Do not touch

- **`--front`, `--podium` and the angles** in the markup. They keep the title clear of the bodies. If you change the number of seats, spread them evenly between about -84 and 84 degrees.
- **The differences in `--size`** between voices. Averaging them kills the page.
- **The flat ground.** No shadow under the cut-outs.

## Photographs

All from The Metropolitan Museum of Art, Open Access, CC0. Cut out of their studio backgrounds and resized; colours not changed.

| File | Object | Source |
|---|---|---|
| violin.webp | "Gould" violin, Antonio Stradivari, 1693 | https://www.metmuseum.org/art/collection/search/503045 |
| violin2.webp | Violin, Nicolò Amati, 1669 | https://www.metmuseum.org/art/collection/search/503057 |
| cello.webp, close.webp | Violoncello, Jean Baptiste Vuillaume, mid-19th century | https://www.metmuseum.org/art/collection/search/505461 |
| cello2.webp | Violoncello, François-Louis Pique, about 1800 | https://www.metmuseum.org/art/collection/search/503234 |
| horn.webp | Double horn in F and B-flat, Eduard Kruspe, 1904–19 | https://www.metmuseum.org/art/collection/search/503607 |
| triangle.webp | Triangle, early 19th century (black and white photograph) | https://www.metmuseum.org/art/collection/search/501603 |
| tuba.webp | Tuba, C.W. Moritz, about 1855 | https://www.metmuseum.org/art/collection/search/631124 |

`bassoon.webp` (Frederic Triebert, 1870, https://www.metmuseum.org/art/collection/search/503616) is ready to use if you need an eighth seat.

## Motion

| What | Trigger | Timing | Reduced motion |
|---|---|---|---|
| An instrument lifts outwards | Hover, focus | .35 s | No transition |
| Scroll to a voice | Link | Browser smooth scroll | Jump |

## Adapting

1. **Seats** are list items with `--a`. Long objects take class `h`, wide ones `w`, small ones `t`.
2. **Quotes.** Decide who is loud before you choose sizes. One very large, one very small, the rest between.
3. **Portrait screens** raise the podium and let the outer strings run off both sides.
4. **The form** sends nothing. Post the data in its `submit` handler.

## Lineage

- Whole-page pass, December 2026: the two quietest voices went up to reading size and the silences between voices got shorter.
- Art direction pass, December 2026. The carousel of paper cards on a maroon ground, its timer and its scroll effects were replaced by the seating plan and an open page; GSAP and Lenis were removed.
