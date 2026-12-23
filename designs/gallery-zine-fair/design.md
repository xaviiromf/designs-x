---
title: Zine covers on one table
section: gallery
subject: The covers on sale at Saddle Stitch Zine Fair, a fictional one-day zine fair in the Old Wash House, Partick, Glasgow.
aesthetic: A fair table seen from above. Eighteen two-colour risograph covers in very different hands lie overlapping on brown paper from edge to edge, with a green photocopied notice among them.
mode: light
style: bold
fonts: ['Dela Gothic One (Google Fonts). The notice and headings', 'Gabarito 400 to 600 (Google Fonts). All reading text', 'Covers are images, each set in its own Google Font']
js: Filters the table by topic, opens a cover in a full-window dialog with Previous, Next and arrow keys. No libraries, no motion except a small lift on hover.
libraries: []
tags: ['gallery', 'zines', 'risograph', 'covers', 'table', 'overlap', 'filter', 'dialog']
use_when: ['A set of objects that are each strongly designed and should be seen as a crowd', 'Items with real physical sizes worth comparing']
avoid_when: ['Images are uniform screenshots or portraits', 'Visitors must compare details in a strict grid or table']
---

## Why it works

**The idea: a table you lean over.** Eighteen zines lie on brown paper from one edge of the screen to the other, overlapping, running off the sides, at their real relative sizes. An A6 is half an A5, a DL is tall and thin, a square is a square. The fair's own notice is just another sheet on the table, cheap green copier stock, and it carries the headline, the date and the filter.

- **Eighteen voices, not one voice eighteen times.** Every cover has its own typeface, its own layout and its own idea of what a cover is: a wood-type broadside, a tiny line of italic under a moon, a shouting photocopy, a typed seed ledger, a darning pattern with a red patch, a page of small ads with all but the poem struck out. If two covers could be by the same person, redraw one.
- **They are printed, not coloured.** Each cover was set as two grey plates, screened into dots at different angles, inked with two riso colours that multiply where they overlap, slightly out of register, with pinholes and uneven solids. The result is one small WebP per cover, so the page does no work.
- **The table stays put.** A cover rises a little when pointed at. Choosing a topic lets the brown paper swallow everything else and leaves the matches lying where they were.
- **Picking one up.** It opens full window on the same brown paper with the title, the maker, one sentence, and one paragraph of facts: price, table, where that table is, format, inks. Previous and Next stay inside the chosen topic; the arrow keys do the same.
- **Type.** Dela Gothic One for the notice, wide and heavy like a rubber stamp but still quieter than the covers. Gabarito for all reading text.

## Tokens

`--kraft` #C49B6C table paper, `--flyer` #BCE5C3 notice, `--ink` #1D1A17, `--ink-2` #47423B, `--paper` #F7F4EC. The colour comes from the covers. `--u` is one unit of a 1440 wide table (780 on narrow screens) and `--mm` is a millimetre of a real cover on it.

## Covers

Each `li` holds two positions, wide (`--x --y --r`) and narrow (`--mx --my --mr`), and its size in millimetres (`--w --h`). Order in the markup is stacking order. Small turns only, up to 7 degrees, as on a table people have been handling.

To add a cover: set two grey plates at 3.6 px per millimetre, screen each at about 8 px pitch at double size (15 and 45 degrees, yellow at 5), multiply the inks on #F7F4EC, reduce by half.

## Photographs

All adapted: cropped, turned to grey, screened and printed in two colours. Source set: Open Images. Licence for all: CC BY 2.0, https://creativecommons.org/licenses/by/2.0/

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| img/night-bus.webp | Old double-decker bus | Jessica Paterson | CC BY 2.0 | https://www.flickr.com/photos/modernrelics/467624681 |
| img/allotment-soup.webp | Summer squash | Alice Henneman | CC BY 2.0 | https://www.flickr.com/photos/alicehenneman/5873936116 |
| img/tenement-stairs.webp | Stair rail and wall | Tom Wild | CC BY 2.0 | https://www.flickr.com/photos/95299345@N08/8680644748 |
| img/small-dog.webp | Terrier | ilovetoby8397 | CC BY 2.0 | https://www.flickr.com/photos/ilovetoby8397/235979174 |
| img/brine.webp | Jars of pickles | Robert Judge | CC BY 2.0 | https://www.flickr.com/photos/bobjudge/2200427208 |
| img/river.webp | Dock cranes | Kris Arnold | CC BY 2.0 | https://www.flickr.com/photos/wka/19765603081 |
| img/gull-fight.webp | Gull, upper | Marieke IJsendoorn-Kuijpers | CC BY 2.0 | https://www.flickr.com/photos/mape_s/333820217 |
| img/gull-fight.webp | Gull, lower | Mervi Eskelinen | CC BY 2.0 | https://www.flickr.com/photos/tasselflower/7386102780 |
| img/ferry-blues.webp | Ferry at a pier | Phillip Capper | CC BY 2.0 | https://www.flickr.com/photos/flissphil/8074732 |

The other covers and `img/kraft.webp` were drawn or generated for this design.

## Accessibility

Every cover is a button named by title and maker. Filtered-out covers are inert. The list under the table shows every cover again, whole and at its real size against the others, with title, maker, table and price as text, and opens the same view. The dialog takes focus on its title, closes with Escape, and returns focus to the cover. With reduced motion nothing moves.

## Lineage

Art direction pass, December 2026.

## Adapting

- **Data.** Edit `COVERS` (title, maker, table, price, format, pages, binding, print, inks, motif, topic, blurb, img, alt). Add formats to `FORMATS` in millimetres, rows to `ROWS`, topics to `TOPICS` (the chips and counts are generated). The self-check warns in the console when a field has no entry in its map.
- **Real scans.** Set `img` to an image URL and `alt` to a description; the renderer outputs `<img loading=lazy>` at the same format size and skips the drawn plates. The register snap only applies to drawn covers.
- **Retime or remove the signature.** `--dur-snap` (hover and Previous/Next), `--dur-arrive` (lightbox arrival) and `--ease-snap`. To remove it, delete the `.plate-b` transform rules; the covers stay as printed. The offset range is `d = .8 + r() * 1.6` in `coverArt` (0.8 to 2.4 units).
- **Longer titles** wrap in captions (balanced); cover art titles wrap at 13 characters (9 for DL) and scale to fit.

| Token | Role |
|---|---|
| `--ground` | Page ground, a coloured copier stock |
| `--sheet` | Cover stock and dialog surface |
| `--blue` | All text, borders, focus rings, radio marks |
| `--pink` | H2 off-register plate only |
| `--yellow` | Checked chip and button hover fill, always under blue text |
| `--steel` | Paper edges and staples (3:1 non-text) |
| `--backdrop` | Dialog backdrop, blue at 86% |
| `--riso-*` | Cover ink set; data only, named in text in the dialog |
| `--font` | Darker Grotesque with Arial Narrow and system fallbacks |
| `--step--1` to `--step-4` | Type scale: captions, body and dateline, lede, by-line, dialog H3, H2 |
| `--space-1` to `--space-8`, `--gutter`, `--max` | Spacing scale, side gutter, max width |
| `--radius-control` | Chips and buttons only; covers stay square |
| `--dur-snap`, `--dur-arrive`, `--ease-snap`, `--dur-press`, `--ease-release`, `--ease-out` | Motion timings |
