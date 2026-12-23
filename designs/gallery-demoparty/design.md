---
title: Demoparty winners gallery
section: gallery
subject: Rasterline, a demoparty held every Easter in Bergen, showing the twelve podium entries of its 2026 competitions (64k intro, 4k intro, Oldschool demo, Pixel graphics, Tracked music, Wild) with a filter by competition, a detail dialog for each entry and the entry rules for 2027.
aesthetic: "An indigo home-computer screen. Raster bars run from edge to edge of the first window and part around the title; below, twelve pixel pictures fill the page with no gaps, cut by flat fields of one hue per competition."
mode: dark
style: retro
fonts:
  - "Workbench (Google Fonts): titles and competition names, built from scan lines."
  - "Albert Sans (Google Fonts, 400 to 800): captions, rules, controls."
js: "Paints twelve pictures of 192 by 128 pixels, each once and shortly before it comes into view; swings the raster bars on a canvas one pixel wide; the competition filter and the entry dialog. No libraries."
libraries: []
tags:
  - "gallery"
  - "demoscene"
  - "pixel-art"
  - "raster-bars"
  - "mosaic"
  - "filter"
  - "dialog"
  - "event"
use_when:
  - "Winners or a selection of about twelve works that belong to categories."
  - "Works that can stand edge to edge and be seen large."
  - "Events and archives with a retro computing subject."
avoid_when:
  - "Works that need quiet space around them, or many different proportions."
  - "Hundreds of items; use a plain grid with paging."
  - "Pages where colour already carries another meaning."
---

## Why it works

**The one bold idea: the pictures are the page.** The first winner is as wide as the window; the rest lock together with nothing between them. The only pauses are flat fields with the name of the next competition.

- **Twelve real pictures.** Each one shows what its title says and uses a classic effect to do it: a flooded tunnel, rain on wooden houses, a sum on fire, a folded sheet, dough as a twister, guards on the border of the screen, a mountain under the moon, a cube on a calculator.
- **Raster bars where they belong.** Full width, one hue each, from dark to white and back, one step to a line of four screen pixels. They leave a calm band and the title sits in it. The opening ends early, so the first winner glows at the foot of the first window. On tablets and phones the title takes the full width, the competitions sit in one row that scrolls, and the first picture comes before its label.
- **Winners are twice as large,** and change side from one competition to the next.
- **Captions are solid tags** on the lower left corner: title, group, place.
- **Colour means competition:** the chip, the field, the place and the rule share it. Yellow is only for the action and focus.
- **The rules are plain** eight short paragraphs on the ground, and the greetings are one line at the end.

## Do not touch

- **Pictures are functions.** `PICTURES` maps a name to a drawing; `ramp` picks from a short list of colours and dithers between two steps.
- **Painted late, painted once.** An observer paints each canvas when it is about to appear; the dialog copies the finished picture.
- **The bars cost almost nothing:** a canvas one pixel wide, stretched by the browser, and no frame is drawn once they rest.
- **Every tile is a button** and carries its data; the filter hides whole competitions, and Previous and Next stay inside the filter.
- **Arrow keys** move between entries in the dialog; focus returns to the entry you were reading.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Raster bars swing | Each bar follows a sine and passes in front of or behind its neighbours | Load, the pointer moving over the opening, scrolling it | Eases out in about 2 s, then stops | One still composition |
| Tag takes its hue | Colour swap | Hover, focus on a picture | Instant | Same |
| Filter, dialog, buttons | Hard cut | Click, keys | Instant | Same |

## Adapting

1. **Your works.** Replace each `canvas.still` with an `img` of 3:2, or write a function in `PICTURES`. Keep the text of the caption short.
2. **Your categories.** One `section.comp` each with a name field; give it a hue in `--c-*`. Three works fit the first layout, two the second, one the last.
3. **Side.** The rule for `.c-old, .c-mus` puts the winner on the right.
4. **Bars.** `BARS` lists hue, half thickness, place and phase. Leave the words on the calm band.
5. **Dialog.** Fields are filled from the data attributes of the tile.

| Token | Role |
|---|---|
| `--screen`, `--ink` | Ground; captions, dialog and text on bright fields |
| `--text`, `--soft` | Text and secondary text |
| `--c-64k` to `--c-wild` | One hue for each competition |
| `--go` | The action and focus |
| `--t-*`, `--gut`, `--tap` | Type scale, side gutter, control height |
## Lineage

Art direction pass, December 2026: the framed panel with side bars became full-width raster bars and a wall of twelve new pictures; the sine scroller, chunky reveals and gradient title were removed, and GSAP, ScrollTrigger and Lenis with them; Handjet and Host Grotesk replaced by Workbench and Albert Sans.
