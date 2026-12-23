---
title: Risograph price list where a watermelon shows what each extra colour buys
section: pricing
subject: "Doppeltrommel, a fictional two-drum risograph print shop in Leipzig that prints zines, manuals and box inserts, priced by number of inks and copies."
aesthetic: "One cut watermelon printed three times in large halftone: all pink, then pink with green, then green over pink so the seeds and skin go near black. Each print stands on its own price column. A heavy cut display face slightly out of register, and a plain ruled table underneath."
mode: light
style: retro
fonts:
  - "Climate Crisis (Google Fonts, 400): title, section heading and job number only. Its wide, bitten shapes take the pink and green edges well."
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

**The one bold idea: the picture is the price comparison.** The same cut watermelon is printed three times, each time directly above its price column: all in pink; pink flesh with green rind; then with the seeds and skin near black, where green is printed over pink. A watermelon needs exactly these colours, so nobody has to explain what the extra money does.

- **The inks are real separations.** Two transparent images, one per drum, are multiplied by the browser, so the dark third colour is made on the page and not picked.
- **The title is printed too:** near-black with a thin edge of pink on one side and green on the other, as when two drums do not quite meet.
- **The table is quiet.** White paper, thin rules, one weight. Each price is a button that opens the booking with that run filled in.
- **The instructions are printed samples too.** On a flood of pink, the third picture is taken apart into the two black pages a customer must send, beside the proof they become. They are the same two files, turned black in CSS.

## Do not touch

- **The 16 / 28 / 28 / 28 columns** (14 and three equal parts on phones). The sheet starts where the first price column starts and holds three equal panels, so pictures and prices share their left edges.
- **Multiply on the green sheet and `isolation` on `.print`.** Without them there is no third ink.
- **Never colour text in pink or green on white.** Both are too light; they are for areas.
- **Halftone dots stay large enough to see.** A fine screen turns to grey on a phone, which is why phones get their own pair.

## Adapting

Edit `RUNS`, `INKS` and `DAYS`. To use another photograph, choose a subject that really is two colours and a dark (a radish, a flower, a bird). Make three panels on one 1800 by 640 sheet with 24px gutters: a tone version in pink only; the subject split between pink and green with no overlap; then the same split with the darkest parts in both inks. Screen pink at 15 degrees and green at 75, 13px dots, and save each ink as a transparent WebP. Phones use a taller pair, 1020 by 690. For other inks change the two colours in the files and `--pink`, `--green` and `--both` (the product of the two).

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
| `img/pink.webp`, `img/green.webp` and the two `-small` files | Watermelon from our place in Olinda (cropped, background removed, cracks in the flesh held back, separated into two inks) | Forest Starr and Kim Starr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/forest-and-kim/9631021641) |

The credit is at the foot of the page.

## Lineage

Art direction pass, December 2026: three rows of price blocks became one overprinted photograph over a real table; the inks changed from aqua and yellow to pink and green; Climate Crisis and Work Sans replaced the family's shared faces; GSAP, Lenis and the canvas were removed. After review, a mushroom that read as a blob became a watermelon printed three times, and the text block below became the two PDFs and their proof.
