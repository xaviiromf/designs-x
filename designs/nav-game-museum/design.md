---
title: Museum floor-plan navigation, a furnished building you point at
section: nav
subject: "The site navigation of The Coin Door, a fictional museum of arcade and home video games in the 1911 Gerland tram depot in Lyon, with six rooms on one floor."
aesthetic: "The museum with its roof off, in pixel art that fills the window: verdigris walls, a red and cream tram on its rails, and six furnished rooms, each on its own floor colour with its name painted across it."
mode: dark
style: retro
fonts:
  - "Pixelify Sans (Google Fonts, variable 400 to 700): the names painted on the floors, the wordmark and the headings, always at 700."
  - "Rethink Sans (Google Fonts, variable 400 to 800): everything that is read, 16 to 20px."
js: "Draws the building once on a low-resolution canvas fitted to the window in whole pixels, dims the other rooms and walks a visitor to the chosen door, lights rooms from a search, draws a strip of furniture at the head of each room, and runs the ticket dialog. No library."
libraries: []
tags: [header, menu, museum, floor-plan, map, pixel-art, canvas, search, dialog, booking, tickets]
use_when:
  - "A place with rooms, halls, stands or zones (a museum, a venue, a campus, a fair) whose navigation can honestly be its floor plan."
  - "The sections hold physical things that can be drawn, so each room is recognised before its name is read."
  - "The menu may be the first screen, with a slim bar taking over further down."
avoid_when:
  - "The sections have no spatial relation to each other. A plan of a building that does not exist is decoration."
  - "More than about eight destinations; rooms and names get too small."
  - "Nobody on the project will redraw the furniture for the new subject."
---

## Why it works

**The one bold idea: the menu is the building, furnished.** The first screen is the depot seen from above with the roof off. The arcade has a wall of upright cabinets and two pinball tables with people playing, the consoles sit under televisions with cushions in front, the pit is lined with glass cases of handhelds, and an old tram still stands in the hall. The six rooms are the six links, and their names are painted on their floors at up to 150px.

- **Pointing turns the lights off everywhere else.** The chosen room stays lit, a visitor in a yellow cap walks from the way in to its door, and one sentence appears in the hall.
- **The rooms are not equal.** The Arcade hall takes about two fifths of the building and the Handheld pit runs the full height with its name turned along it, as a pit would.
- **Search works on the building.** Typing "manual" lights the rooms that have one.
- **The colour follows you in.** Each room below the plan is a full band in its floor colour, headed by the same furniture in a row across the window.
- **The bar changes job.** Over the plan it gives the hours; once the plan has gone it carries the six rooms, with the current one in its colour. On narrow screens the wordmark goes back to the plan, and the search row folds into a magnifier, so the bar takes 60px instead of 112px.

## Do not touch

- **Whole pixels.** `S` (2, 3 or 4) scales the canvas, and every link, name and the visitor are placed in the same units. Never scale the canvas by a fraction.
- **`layout()` is the only source of positions.** Rooms, doors, hall, tram, links and the walk all read it. It has two versions: wide, and turned for phones.
- **The names are HTML text in real links,** fitted to the free floor by script; the furniture leaves that space empty.
- **Drawn once.** Nothing runs unless the visitor is walking. Room strips are drawn when they come near.
- **Dark names on the light floors** (Workshop, Café) turn pale when their room is dimmed.

## Adapting

Change `ROOMS` (name, note, search words, label colour) and the colour tokens of the same names, then give each room a function in `floor` and `furnish`. Each furniture function takes a position and an index for variety, and must work in the plan (a box) and in a strip (`strip` is true, 78 rows tall). Closing days live in `shut()`, prices in the ticket dialog.

## Motion

| Animation | Trigger | Timing | Reduced motion |
|---|---|---|---|
| The visitor walks along the hall to a door | Pointer, focus, first tap or search | 9 art pixels every 24ms, interrupted by the next choice | Stands at the door at once |
| The other rooms go dark | The same | 0.16s in three steps | Instant |

On touch the first tap shows the way and offers "Go in"; the second tap goes. Escape turns the lights back on.

## Tokens

| Token | Role |
|---|---|
| `--verdigris`, `--deep`, `--wall`, `--cap`, `--patina` | Page, bar, field borders, wall tops, secondary text |
| `--arcade`, `--consoles`, `--handhelds`, `--workshop`, `--reading`, `--cafe` | The six floors and the bands of the six rooms |
| `--plaque`, `--ink`, `--brass` | Text, dark text, door frames, primary action and focus |
| `--t-h2`, `--t-body`, `--s1` to `--s5`, `--bar` | Type scale, spacing, bar height |

## Lineage

Art direction pass, December 2026: the outlined tile plan became a furnished building that fills the first screen; Pixelify Sans and Rethink Sans replaced the family's shared faces; GSAP and Lenis were removed.
