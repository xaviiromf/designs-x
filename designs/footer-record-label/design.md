---
title: The label at the centre
section: footer
subject: The site footer of Marram Records, a fictional independent vinyl label in Leith, Edinburgh (folk, drone and field recordings, pressed in runs of 300), with its four latest records.
aesthetic: A coloured record seen from so close that it is wider than the page. A paper centre label nearly as tall as the screen carries the release, and the footer's practical information is printed on the vinyl around it.
mode: dark
style: playful
fonts:
  - Young Serif (Google Fonts), one weight. Record titles, the label's name and the small headings
  - Georama, variable wdth 75-100, wght 400-700 (Google Fonts). Everything else, including the text around the rim
js: Changes the record on the turntable (title, tracks, price, vinyl and label colours) with one spin, and validates the release email form.
libraries: []
tags: [record-label, vinyl, music, circle, colourways, newsletter, textpath, shop]
use_when:
  - A label, press, brewery or maker whose products come with a round or printed label.
  - The footer should sell the latest releases as well as hold the address.
avoid_when:
  - The footer needs dozens of links. The four corners hold about four short blocks.
  - Product names run past three short words.
---

## Why it works

**The one bold idea: the footer is the middle of a record.** The page is filled by one disc whose outer edge is far outside the screen. Its label is nine tenths of the screen height and is laid out as centre labels are: title above the hole, catalogue number and speed on either side, tracks beneath, small print running round the rim.

- **The vinyl is the page's colour.** Sea-glass green, black, smoke or oxblood: choosing another release changes the pressing, so the whole footer changes with it. Each has its own paper.
- **Light instead of texture.** One conic gradient gives the two bright wedges that a real record shows under a lamp. The grooves are repeating rings with four wider gaps, one between each pair of tracks.
- **Corners do the housekeeping.** Who, where, what else and the mailing list sit at the four corners in 18 px text, never on the label.
- **The label sells.** Price and the order link are printed at the foot of the label, where a manufacturer's mark would be.

## Do not touch

- Everything on the label is centred on the hole. The hole goes through the paper to the vinyl colour.
- The bright wedges stay at twelve and six o'clock, away from the text in the corners. Below 1180 px, where text crosses them, they fade to a quarter.
- Colours change as a set of five on `footer[data-r]`.
- The rim text is decoration (`aria-hidden`); nothing important is only there.

## Adapting

- Releases live in the `R` object: title, artist, side, speed, state, price line, tracks. Add a matching `[data-r]` colour set for each.
- Titles of one to three words. Longer ones need a smaller `--t-title`.
- The stand-in page section of the earlier version is gone: put the footer under your own page.

| Token | Role |
|---|---|
| `--vinyl`, `--shine`, `--shade` | The pressing, its highlight, its grooves |
| `--label`, `--print` | Paper and ink of the centre label, also the button |
| `--d` | Diameter of the label |
| `--font-*`, `--t-*` | Faces and sizes |
| `--s-*`, `--gutter`, `--ease` | Spacing, margin, the slowing of the spin |

## Motion

Choosing a record spins the label one and a half turns as it slows to a stop (1.7 s, one composited rotation). Nothing moves on load or on scroll. Reduced motion changes the record at once.

## Lineage

Art direction pass, December 2026: the run-out groove scene with its tonearm became one label seen close.
