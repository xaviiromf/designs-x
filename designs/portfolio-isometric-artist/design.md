---
title: Portfolio of an isometric pixel artist, a harbour city built from her commissions
section: portfolio
subject: "The portfolio of Juno Achterberg, a fictional isometric pixel illustrator in Rotterdam who draws tilesets and key art for games, illustrations for magazines and wayfinding maps for festivals and campuses."
aesthetic: "A city drawn pixel by pixel from corner to corner: canal houses, office slabs, parks with striped tents, a tram, a container yard and a ship, with JUNO standing on the quay as four yellow buildings and the words on open cobalt water."
mode: dark
style: retro
fonts:
  - "The name JUNO is not type: it is four buildings, letters seven tiles deep with cream roofs."
  - "Hanken Grotesk (Google Fonts, variable 400 to 800): all text. 800 for headings, 17 to 20px for reading. A plain face, because the drawing does the talking."
js: "Draws the city, six project pictures and a house in four stages on low-resolution canvases from one small set of isometric functions, once each; keeps an index of which building is under the pointer, shows whose commission it is, opens project sheets, and runs the enquiry form (nothing is sent). No library."
libraries: []
tags: [portfolio, illustrator, pixel-art, isometric, city, canvas, procedural, harbour, projects, dialog, form, contact]
use_when:
  - "An illustrator, architect, map maker or studio whose whole body of work can stand in one picture."
  - "There are roughly 40 to 120 pieces with a kind, a client and a year, and a handful worth a page of their own."
  - "The first screen should prove the skill before any claim about it."
avoid_when:
  - "Photographic or painterly work; the drawing style would speak over it."
  - "A name longer than about six letters, unless the initials will do."
  - "Work with no categories. Houses, offices and parks each stand for a kind."
---

## Why it works

**The one bold idea: the portfolio is a city, and her name is part of it.** The quay runs across the window as one diagonal. Above it stands the city; below it is open water, which is where the text goes. JUNO stands on the quay as four office buildings, readable from their roofs.

- **Every building is a commission.** 26 pairs of canal houses are games, 25 office slabs are magazine work, 19 parks with tents are maps. Pointing at one names the piece, the client and the year. The six with a project sheet open it.
- **The harbour tells the place.** Container stacks, two gantry cranes, a ship at the berth and a tram behind the name say Rotterdam without a landmark.
- **Six pictures, edge to edge.** Each project has its own scene (a lighthouse island, a night market, a city block, a terminal, a festival field, a campus) drawn with the same parts. The pictures touch, with no cards or gaps.
- **Sixty hours, one house.** The same house as a wire sketch, plain volumes, finished pixels and a revision, in columns as wide as their share of the time.
- **Every address.** Eight islands, one a year, with a house, an office or a park for each commission of that year. Picking one lists its titles and clients on yellow, for reading and for people who cannot point.

## Do not touch

- **Two across, one down.** Every slanted edge is made of steps of exactly two pixels by one, because walls are painted column by column. Do not draw a line or a polygon with canvas paths here: they come out soft.
- **One light.** Walls facing down-left take the light tone, walls facing down-right the dark one, roofs their own.
- **Whole-number scales.** One art pixel is 1, 2 or 3 CSS pixels. Never scale the city to fit.
- **Order.** Lots are painted back to front by `x + y`. Anything new must be pushed to `things` with its own depth.
- **The water stays empty** at the lower left on desktop and in the lower half on phones.
- **Drawn once.** Nothing repaints until the window changes size; project pictures wait until they are near.

## Adapting

Edit `CONTACT` and `DATA`. The number of buildings follows the rows in `commissions` (up to 240, the index is one byte). For another name add letters to `LET`, seven rows each. A new project needs an entry in `SCENE`: a ground colour and a function that calls `box`, `house`, `office`, `park`, `tent`, `tree`, `crate`, `ship`, `boat` and `crane`.

## Motion

None. The page responds with labels and sheets, at once.

## Tokens

| Token | Role |
|---|---|
| `--water`, `--deep`, `--wave` | Page and harbour, contact ground, ripples (repeated in the canvas) |
| `--white`, `--ink`, `--sky`, `--yellow` | Text, dark plates, quiet text, action and focus |
| `--t-h2`, `--t-body`, `--pad`, `--s2` to `--s5` | Type and spacing |

## Lineage

Art direction pass, December 2026: a bar chart of cubes became a full-screen isometric city; the shared pixel face was replaced by letters built as buildings and Hanken Grotesk; GSAP and Lenis were removed. After review the closed list of commissions became eight islands, and the campus got its sports field and pond.
