---
title: Glaze lab triaxial
section: hero
subject: Witness Cone, an independent ceramics studio that sells cone 6 glaze recipes, each with its fired test tile.
aesthetic: "Twenty-one glazed test tiles in a triangle as wide as the window, streaked and pooled like real glaze, on plain white. The recipe is a card in the colour of the picked tile."
mode: light
style: clean
fonts:
  - "Inknut Antiqua 700 (Google Fonts): headline, tile name, dialog titles; inky, brush-cut"
  - "Alegreya Sans 400, 500, 800 (Fontsource via jsDelivr; the Google build drops lining figures)"
js: A short script turns tile buttons into in-place picks, computing the picked tile's colourant additions from the triaxial formula and rewriting the recipe beside the triangle and in a strip that stands in for the card when it is out of view, and runs an in-page cart (add, remove, place demo order) plus dialogs for the cart, recipe list and test notes; nothing navigates away or posts to a server.
libraries: []
tags: [ceramics, craft, shop, colour-blend, data-as-visual, progressive-enhancement]
use_when:
  - The product is a set of variants that come from mixing two or three ingredients (glazes, paints, dyes, inks, coffee blends, alloys) and the result is visual.
  - Visitors choose by result, not by name, and every variant can be bought on its own.
  - A craft or maker shop that wants a hero showing the work's real test record instead of lifestyle photography.
avoid_when:
  - The catalogue has no natural three-way mix. A triangle of arbitrary swatches is a colour picker in costume.
  - The variants are not visual, or there are only a handful of them.
  - The brand needs a photo-led or dark, high-drama hero.
---

## Why it works

**The bold idea is the triaxial blend, at full size.** Potters test colourants by laying tiles in a triangle: one corner per colourant, every tile between them a weighted mix. Here the triangle is the page. Row F is a little wider than the window and runs off both sides.

- **Glaze that behaves like glaze.** Each tile has streaks, a rust-brown break where the coat is thin at the top edge, a dark pool above the dip line, and bare speckled clay below. The surface comes from one photograph of a real streaked glaze; the colour of each tile is its own blend.
- **Saturated corners, honest middle.** Cobalt and copper are strong; the centre tiles go grey and brown, as a real blend does.
- **The words use the void.** The headline's four lines shorten with the slope of the triangle, and the text under it stops before row D.
- **The card** takes the colour of the picked tile, mixed in CSS from the same three corners. Text is white on every one of the 21 (5.8:1 at the lightest, tile F6). It stands in the void beside rows A to C and never lies on a tile.
- **When the card scrolls away, a strip keeps it.** One line in the same colour: tile code, its additions and Add. It sits at the top on wide windows and at the bottom below 1200px, so a tap on any tile changes something in view.
- **No two tiles ran the same way.** Copper and cobalt corners are smooth and pool dark; rutile brings heavy streaks; dip height, slope, drips, mottling and the size of the pattern differ on every tile.
- **White ground,** because a glaze is judged against white. Nothing else on the page has a colour.
- **Recipe in potter notation:** base, then "+" additions.

## Do not touch

- The weight formula and the corner amounts. If you change a corner amount, update the script's three amounts and recompute every tile's `aria-label` and the default readout from the formula. Never edit numbers by eye.
- The `--a`/`--c` values per tile. `--a` = `(5-r)/(5-k)` as a percentage (50% on F6), `--c` = `k/5`. The script copies them to the card.
- **The card is 21.2vw wide and its type scales with the window,** so it clears C3 and ends above D4 at every width from 1200px. Do not make it sticky: it would cover the right edge of the triangle.
- **The tile image shows glaze and foot;** `object-position` keeps the foot in view when the tile gets taller on phones.
- **The picked ring sits outside the tile,** so the code on the foot stays readable.
- Every control keeps its in-page result. Do not turn a button back into a link to `recipes`, `cart` and the like unless that route exists. Dialogs must keep a visible Close button and the opener focus return.
- Tile codes: the script reads row and position from the visible code (letter A–F, digit 1–6). Keep that format or the picks compute the wrong recipe.
- Accessibility: each tile's `aria-label` starts with its visible code ("D2 recipe: copper carbonate 1.2%, cobalt carbonate 0.4%, rutile 1.2%"), so label-in-name holds. Zero colourants are left out, as on a recipe card. The focus ring is a 3px tenmoku outline offset 6px, and the picked ring is a box-shadow so the two never fight.
- Figures: `lining-nums tabular-nums` on tile codes and table amounts, so the decimals line up. This needs the Fontsource build; Google's build of Alegreya Sans ignores `lnum` and leaves 1 looking like ı. Do not swap in a monospace font to "fix" figures.

## Adapting

1. New colours need new tile images: 520x416 WebP, glaze to about 80% of the height, clay below, hole at 12%. Then change the three `--glaze-*` tokens (they colour the card), the script's amounts, every `aria-label` and `data-note`, and the default recipe.
2. For a 4-row blend (10 tiles), use weights over 3 instead of 5 and a `--tile-w` near 25vw.
3. Keep the page white and the text a chosen dark.
4. Copy: the headline names the buyer's pain in the trade's own words, the lede gives the test conditions, the caption states the blend as a plain sentence, and each tile's note describes the fired surface. Keep them about this length. The headline has `text-wrap: balance` and a 12ch max-width; a much longer one needs it raised.
5. Layout: from 1200px the words and the card stand in the triangle's voids. Below that: words, triangle, card.
6. The cart, recipe list and test notes are in-page demos. To connect a real shop, replace the `submit` handler and `Place order` step with your checkout, and keep a visible fallback result for failures. Prices live in the `PRICE` constant and the button label.

| Token | Role |
|---|---|
| `--porcelain`, `--slip` | Page ground; dialog rules |
| `--tenmoku` | Text, buttons, focus ring, picked ring |
| `--oxide` | Credit, button hover |
| `--glaze-copper` | Copper corner, for the card |
| `--glaze-cobalt` | Cobalt corner, for the card |
| `--glaze-rutile` | Rutile corner, for the card |
| `--display`, `--font` | Inknut Antiqua, Alegreya Sans |
| `--fs-display`, `--fs-body`, `--fs-title` | Headline 37 to 90px, text 20px, dialog titles |
| `--fs-small` | Nav, recipe rows, notes (18px) |
| `--s-1` … `--s-8` | Spacing scale, 4px to 72px |
| `--gutter` | Page gutter, 16 to 48px |
| `--tile-w`, `--tile-h`, `--gap` | Tile size and spacing, in vw |
| `--radius` | 3px, tiles, card and buttons |

## Lineage

Art direction pass, December 2026: the triangle grew from a third of the page to the full width, flat colour tiles became streaked glaze, and the recipe became a card in the picked colour. Later the 21 tiles were each given their own surface and the card stopped riding over them.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/a1.webp` to `img/f6.webp` (21 files) | Glaze surface of a tea bowl with "hare's-fur" glaze (Jian ware), China, 11th-12th century; recoloured for each blend, each from its own crop, with a drawn dip line and clay foot | The Metropolitan Museum of Art | CC0 | https://www.metmuseum.org/art/collection/search/42455 |
