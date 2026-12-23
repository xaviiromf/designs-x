---
title: The coat front is the menu
section: nav
subject: The site menu and one-page site of Hilván, a fictional label in Valdivia that cuts small runs from cloth left over at mills.
aesthetic: "A sheet of dot-and-cross pattern paper the size of the window lies on green loden with a rust and blue windowpane check. Its cut edge, side seam and armhole, runs across the whole page, and each menu item hangs from a notch in it. Light geometric type, six garments laid out as pattern pieces, each cut from its own woven cloth."
mode: light
style: editorial
fonts: 
  - Jost 300 to 600 (Google Fonts, variable), the only family. Light at 40 to 96px for headings, regular for the menu and text. A geometric face that sits well beside drafting lines.
js: "IntersectionObserver marks the current section in the strip; a toggle unrolls the menu on small screens; garment links preselect the form; the chosen garment is laid out beside it; the fitting request is validated and answered in the page."
libraries: []
tags: [fashion, navigation, menu, sewing-pattern, textile, paper, sticky-header, svg, swatches, form, sans, green]
use_when: 
  - The main menu deserves to be the picture of the first screen, and there are four to six destinations.
  - "The trade has a drawing of its own: a pattern, a chart, a plan, a score."
  - A small run of products that differ first of all in their material.
avoid_when: 
  - More than six top-level items, or names longer than three words.
  - The site is entered mostly through deep links; the opening menu is only on this page.
  - The products need photographs to be understood.
---

## Why it works

**The bold idea: the menu is a pattern piece.** The front of the Faro coat lies on its side at close to life size, so large that only its cut edge fits: side seam, underarm point, armhole, shoulder. Cutters mark an edge with notches. Here each notch is a way into the site.

- **One edge does the layout.** The words follow it down into the armhole and up again. Nothing else aligns them, and nothing else is needed.
- **It is the right paper.** Dots and crosses at one-inch steps, a dashed seam allowance, a grainline arrow, "Cut 2".
- **It is the right cloth.** The ground is a woven loden twill with a windowpane check, computed yarn by yarn. The six cloths of the run come from the same loom: melton, linen, herringbone, twill, denim, gingham.
- **The run is cut, not photographed.** Each garment lies on the paper as its own pieces, fronts, sleeves, collar, with seam line, grainline and pocket marks. Beside the fitting form the piece you pick is laid out again; until you pick, it is bare pattern.
- **The same gesture stays.** Past the first screen the menu becomes a strip of the same paper, and a notch opens under the section you are in.
- **Phones get the piece upright.** The edge runs down the left side and the items hang to the right of it, large enough for a thumb.

Contrast: chalk on cloth 8.3:1, on the yarns of the check 4.5:1 or more, ink on paper 12.2:1, errors 5.9:1.

## Files

| File | What it is |
|---|---|
| `img/loden.webp` | Seamless 384px tile, the ground |
| `img/melton.webp`, `linen`, `herringbone`, `twill`, `denim`, `gingham` | Seamless 240px tiles, one per cloth of the run |

All are generated for this design; no photographs.

## Motion

Small and mechanical. A notch opens wider under the pointer or focus (200ms) and a rust thread runs under the word. In the strip the notch of the current section opens. Anchors scroll smoothly. Reduced motion turns all of it off.

## Do not touch

- The edge stays one continuous curve from one side of the window to the other, and items stay attached to it.
- Notches are cut out, never drawn on: they show the cloth.
- No rounded corners, cards or icons; rust is for marks, not for text.
- The cut pieces stay flat, with no shadows or folds, and keep the gap between them. Closed up they become clip art of clothes.

## Adapting

1. Menu items live twice: in `.cuts` (first screen) and in `.strip`. Their notches sit at `--x`, `--y` in `.n1` to `.n5`; `--drop` is the length of the pencil line and `--tilt` turns the notch to the edge. Phones have their own `--x`, `--y` and `--reach`.
2. If you redraw the edge, change the `edge`, `print` and `line dash` paths together, then move the notches onto it.
3. Swap a cloth by replacing its tile. Any seamless 240px square works, including a scan of your own fabric.
4. The garments are six `<symbol>`s after the hero. The outline is one path filled with a cloth pattern; the dashed line is the same outline 5 units in. `CUTS` in the script ties each option of the form to a symbol and a cloth.
5. The fitting form ends in the page. Send its fields from the `submit` handler to your own endpoint and keep the confirmation.

| Token | Role |
|---|---|
| `--cloth`, `--chalk` | Loden behind the tile, text on it |
| `--paper`, `--dot` | Pattern paper and its printed marks |
| `--ink`, `--ink-2` | Text and lines on paper |
| `--thread` | Rust yarn, marks only |
| `--error` | Form errors |
| `--t-h1`, `--t-nav`, `--t-h2` | Headline 40 to 90px, menu 38 to 77px, section titles 42 to 96px |
| `--t-1`, `--t-0`, `--t-s` | 24, 19, 17px |
| `--strip` | Height of the sticky strip, 72px or 60px |

## Lineage

Art direction pass, December 2026. Second pass, December 2026: six plain bolts of cloth became the cut garments, and the fitting form got the chosen one.


