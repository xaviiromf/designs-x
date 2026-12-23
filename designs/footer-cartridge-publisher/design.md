---
title: Cartridge publisher site footer with a dust wordmark
section: footer
subject: "The site footer of Dust Jacket, a four-person publisher in Porto that makes and sells new games on cartridge for old consoles: nine titles on three hardware lines (8-bit, 16-bit, handheld), a makers' programme, a shop that ships worldwide, a signup for release emails, socials and the legal row."
aesthetic: "A mauve room at dusk. The publisher's name is written in dust on the dark wall; under it nine cartridges stand on a shelf, each with its own drawn label, price tickets on the edge."
mode: dark
style: retro
fonts:
  - "Tiny5 (Google Fonts): the lettering on the labels and the release title, five pixels high."
  - "Bricolage Grotesque (Google Fonts, 400 to 800): links, copy, form. The big name uses its own nine-row letters, kept in the script."
js: "Draws nine labels and one cartridge front, once each; runs the dust in the name, thirty frames a second and only while a speck is away from home; the restock form (nothing is sent) and the shipping dialog. No libraries."
libraries: []
tags:
  - "footer"
  - "games"
  - "pixel-art"
  - "shelf"
  - "label-design"
  - "dust"
  - "particles"
  - "dialog"
  - "form"
use_when:
  - "A small publisher or label (games, records, books, tapes) whose catalogue is objects with spines."
  - "Six to twelve titles that deserve a label each, with a stock state."
  - "A footer that should close the page with the catalogue rather than with a list of links."
avoid_when:
  - "Catalogues of hundreds of titles; a shelf holds about a dozen."
  - "Products without a title and a cover."
  - "Footers that must stay under one window high."
---

## Why it works

**The one bold idea: the catalogue is a shelf, and the shelf is the footer.** Nine spines stand side by side, four screen pixels to an art pixel. You read the titles with your head tilted, as in a shop.

- **Nine label designs, nine palettes.** A moth at a lamp, a ferry in front of a low sun, brass horns, a wave behind a runner, a chequered salt flat, a lighthouse, a mossy robot, a night tram. Some carry the picture above the title, some below.
- **Three machines, three shells.** 8-bit is tall and grey, 16-bit pale and shorter, handheld small and dark; the lines need no colour code.
- **Sold out is a gap.** Orchard Siege has no cartridge, only the clean shape it left on the wall.
- **Tickets do the shop work.** Price and state are on paper, in a readable face, on the front of the board.
- **The dust stays.** A gust from the button, the pointer or a tap, and it walks home in whole pixels.
- **Below it everything is quiet:** one form, three plain columns, one base row.

## Do not touch

- **Labels are functions.** `ART` holds one drawing per title and receives its width and height, so a spine can change size; `SHELL` holds the three plastics.
- **Titles are text,** set vertically over the canvas; the canvases are hidden from assistive technology.
- **On a phone the shelf scrolls sideways** and shows the fourth spine cut, so people see there is more.
- **The name is a heading** drawn over by the canvas; `FACE` only has the letters it needs.
- **Without motion** the name is drawn whole and the gust button does not appear.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Dust settles into the name | Specks land feet first, position tied to scroll | The band enters the window | Scroll | Name drawn whole |
| Dust blown away | Air drag, hang, then a walk home in whole pixels | Button, pointer path, tap, form sent | About 3 s, then the loop stops | Not offered |
| Spine pulled up | 14 pixels, three steps | Hover, focus | 0.12 s | Instant |
| Buttons, switches, links | Colour swap | Hover, focus | Instant | Same |

## Adapting

1. **Your titles.** One `li` per title: a `data-art` name, the title on two lines, a ticket of one or two lines.
2. **Your labels.** Write one function per title in `ART` with `R(colour, x, y, w, h)`, `R.disc` and `R.tri`; keep the title half flat, and set its colour in `--c`.
3. **Stock.** `is-out` turns a spine into a gap.
4. **The name.** Add letters to `FACE`, nine rows each. Two words work best: they stack on phones.
5. **Links and base row.** Up to four links a column.
6. **The form.** `LINES` names the lists; nothing is sent.

| Token | Role |
|---|---|
| `--wall`, `--wall-2`, `--board` | Wall, wall in shadow, shelf edge |
| `--paper`, `--ink` | Text, tickets and fields; text on them |
| `--dust`, `--dust-2` | Dust and secondary text; second dust tone |
| `--gold`, `--fault` | The action and focus; errors |
| `--tall` | Height of the tallest cartridge |
| `--t-*`, `--gut`, `--tap`, `--max-w` | Type scale, side gutter, control height, content width |
## Lineage

Art direction pass, December 2026: the catalogue lists became a shelf of nine drawn cartridges and the release section got its cartridge front; GSAP, ScrollTrigger and Lenis removed; Handjet and Host Grotesk replaced by drawn letters, Tiny5 and Bricolage Grotesque.
