---
title: Risograph price list where one picture shows what each extra ink buys
section: pricing
subject: "Doppeltrommel, a fictional two-drum risograph print shop in Leipzig that prints zines, manuals and box inserts, priced by number of inks and copies."
aesthetic: "Real riso separations at large size: fluorescent pink and green halftone printed over each other on white, near-black where they meet, a heavy cut display face slightly out of register, and a plain ruled table underneath."
mode: light
style: retro
fonts:
  - "Climate Crisis (Google Fonts, 400): title, section heading and job number only. Its wide, bitten shapes hold up as an overprint on the picture."
  - "Work Sans (Google Fonts, 400 to 650): the table and all reading text, 16 to 20px."
js: "Writes the table from one price object and runs the booking form with a job number (nothing is sent). No library."
libraries: []
tags: [pricing, table, risograph, print-shop, overprint, halftone, zine, photograph, multiply, booking]
use_when:
  - "Printers, studios and labs whose price depends on layers, passes or finishes the customer can see."
  - "A price grid of two variables that deserves a real table."
  - "You have one good picture that can be processed in several ways."
avoid_when:
  - "Subscription plans with feature lists."
  - "Work where colour must be shown exactly; this is spot ink on purpose."
  - "A dark interface: the inks only behave on white."
---

## Why it works

**The one bold idea: the picture is the price comparison.** One photograph crosses the sheet. Its left part is printed in pink alone, the middle in pink beside green, the right with green over pink, and each part ends exactly where its price column begins. Nobody has to explain what a second ink does.

- **The inks are real separations.** Two transparent images, one per drum, are multiplied by the browser, so the dark third colour is made on the page and not picked.
- **The title is printed too:** near-black with a thin edge of pink on one side and green on the other, as when two drums do not quite meet.
- **The table is quiet.** White paper, thin rules, one weight. Each price is a button that opens the booking with that run filled in.
- **One flood of pink** for the instructions, with text in the overprint colour.

## Do not touch

- **The 16 / 28 / 28 / 28 columns** (17 on phones). The separations are cut at 44% and 72% of the width to match; change one and you must make the other again.
- **Multiply on the green sheet and `isolation` on `.print`.** Without them there is no third ink.
- **Never colour text in pink or green on white.** Both are too light; they are for areas.
- **Halftone dots stay large enough to see.** A fine screen turns to grey on a phone, which is why phones get their own pair.

## Adapting

Edit `RUNS`, `INKS` and `DAYS`. To use another photograph: make a grey version for the first 44%, split foreground from background for the middle and take the green and red channels for the right; screen pink at 15 degrees and green at 75, 11px dots on an 1800px sheet, and save each ink as a transparent WebP. For other inks change the two colours in the files and `--pink`, `--green` and `--both` (the product of the two).

## Motion

| What | Values |
|---|---|
| Green sheet comes into register | once on load, 34px to 3px off, 700ms |

With reduced motion the sheet is already in place, still 3px off.

## Tokens

| Token | Role |
|---|---|
| `--paper` | Uncoated white |
| `--pink`, `--green` | The two drums |
| `--both` | Where they overlap; also the text colour |
| `--quiet`, `--rule`, `--error` | Secondary text, table rules, form errors |
| `--c0` | Width of the copies column |

## Picture

| File | Title | Author | Licence | Source |
|---|---|---|---|---|
| `img/pink.webp`, `img/green.webp` and the two `-small` files | Giant 'shrooms (cropped, separated into two inks) | wonderferret | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/wonderferret/300552538) |

The credit is at the foot of the page.

## Lineage

Art direction pass, December 2026: three rows of price blocks became one overprinted photograph over a real table; the inks changed from aqua and yellow to pink and green; Climate Crisis and Work Sans replaced the family's shared faces; GSAP, Lenis and the canvas were removed.
