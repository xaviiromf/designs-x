---
title: Forty metres of forest, from the top
section: nav
subject: The navigation of Ulmo Alto (fictional), a private temperate-rainforest park on the road to Lago Chapo in Los Lagos, Chile, with trails, visit planning, day-pass booking and a guide to where each species lives in the forest.
aesthetic: A forest read downwards. A narrow dark rail holds one enormous condensed numeral, the height you are looking at in metres, that counts down from 40 as the page scrolls past an ulmo crown against blue sky, a coigüe trunk seen from its foot, and the floor. Large uncluttered photographs; a book serif for reading.
mode: dark
style: valdivian
fonts:
  - Six Caps (Google Fonts, 400), extremely tall and narrow, for heights and distances only
  - Gelasio (Google Fonts, 400, 600 and italic) for everything else
js: The height counter and the current link follow the scroll; on narrow screens the rail becomes a bar at the bottom with a menu that opens above it (closes with Escape, a tap outside or a choice). The day-pass form checks itself, totals the price and confirms in place. Plain script, no libraries.
libraries: []
tags: [rainforest, park, sidebar-nav, section-spy, scroll-marker, species-guide, booking, chile, photography, menu, form]
use_when:
  - A park, reserve, botanic garden, reef, cave or mine where what you see depends on height or depth, and the site's content can be ordered along that axis.
  - A guide-style site whose navigation should teach something on every page (where to look), not only list pages.
  - Wide screens can spare a 324 px rail, and phones can live with a menu sheet and a one-line readout in a fixed 60 px bar.
avoid_when:
  - The content has no honest vertical (or depth) order; a ruler of invented heights would be decoration.
  - More than about ten species or items; the bands run out of room in a 900 px tall window.
  - A light, airy brand; the rail is built as the shade under the canopy.
---

## Why it works

**The one bold idea: the page is one tall tree, and the navigation is how high up it you are.** The rail's numeral starts at 40 m in the ulmo's crown and falls as you scroll: 26 at the woodpecker, 8 at the copihue, 2 at the firecrown, 20 cm at the chucao, 0 on the ground. The links under it are heights first, names second.

- **A numeral shaped like a tree.** Six Caps is about five times taller than it is wide. At two thirds of the window's height it still fits a quarter of its width.
- **A real trunk.** One photograph looks straight up a coigüe from its foot; the woodpecker and the copihue lie over it at the top and at the bottom.
- **Light falls off.** Blue sky first, broken light in the crowns, then shade, then the wet dark of the frog's rock. The order of the photographs does it; there is no effect.
- **Animals large.** The firecrown takes the full width of the page and the chucao and the frog share the floor.
- **Trails use the same numerals**, now as kilometres, so the two scales of the park read alike.

## Do not touch

- Heights are where to look, not measurements of these photographs. Keep the ranges in the links.
- `data-h` on a stretch gives its top and bottom height; the trunk picture is split where `#climbers` begins. Change the page order and the counter follows by itself.
- The counter is `aria-hidden`; the links carry `aria-current` for the same information.
- The title sits in the empty sky at the left of the ulmo. Keep it clear of the flowers.
- On phones the bar stays at the bottom, in reach of the thumb, and the menu opens above it.
- The numeral's size is `100vh - 330px`, which leaves room for the links and the button at any height.

## Motion

| Moment | What moves | How |
|---|---|---|
| Scrolling | The height numeral | Text changes once per metre, then per 10 cm; no tween |
| Links in the rail | The page | Native smooth scrolling |
| Hover | Buttons | Ground colour, 0.18 s |

Nothing is hidden and revealed. With reduced motion, links jump and the numeral still follows.

## Photographs

All six are wild, research-grade iNaturalist observations from southern Chile (Los Ríos and Los Lagos). The woodpecker is the lead photograph and is used only here among the valdivian designs.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/magellanic-woodpecker.webp` | Magellanic woodpecker (*Campephilus magellanicus*) | Nicolas Olejnik | CC BY 4.0 | https://www.inaturalist.org/photos/29163501 |
| `img/ulmo-in-flower.webp` | Ulmo (*Eucryphia cordifolia*) | Cristian Riquelme | CC BY 4.0 | https://www.inaturalist.org/photos/62187459 |
| `img/copihue-flower.webp` | Copihue (*Lapageria rosea*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/84006513 |
| `img/green-backed-firecrown.webp` | Green-backed firecrown (*Sephanoides sephaniodes*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/84006496 |
| `img/chucao-on-litter.webp` | Chucao tapaculo (*Scelorchilus rubecula*) | Mark Wagner | CC BY 4.0 | https://www.inaturalist.org/photos/15053210 |
| `img/darwins-frog-on-rock.webp` | Darwin's frog (*Rhinoderma darwinii*) | Edu Vergara | CC BY 4.0 | https://www.inaturalist.org/photos/239066087 |

Palette sampling (PIL; k-means on named regions, or the median of pixels in a hue band):

- `--ground` #1E251F: between the forest shade behind the copihue (`copihue-flower`, right-hand background, centres #1D1E19 and #282B25) and the moss shade behind the frog, kept visibly green.
- `--rail` #29332A: the moss shade above the Darwin's frog (`darwins-frog-on-rock`, top third, centre #2A3429).
- `--text` #E4E6D8: the ulmo's petals (`ulmo-in-flower`, centre #D1D2C3), lifted for 12:1 on the ground.
- `--copihue` #A82D4E: the copihue's bell (`copihue-flower`, median of saturated reds, #A82D4E); `--bloom` #EA97AD is the same hue lifted for the marker and links: 7.1:1 on the ground, 5.0:1 on the current band (`--rail-2`).
- `--olive` #A3AE84: the firecrown's back (`green-backed-firecrown`, hue 40-70 median #6F7833), lifted for 6.7:1 on the ground and 4.7:1 on the current band.

In the art direction pass all six were exported again from the originals, larger, and one was added: `img/coigue-trunk-up.webp`, coigüe (*Nothofagus dombeyi*), Araucanía, 10 November 2008, William Stephens, CC BY 4.0, https://www.inaturalist.org/photos/64819092. Nothing was recoloured.

Colours now in use: `--shade` from the shade behind the copihue, `--petal` from the ulmo flower, `--moss` from new leaves against the light, `--copihue` from the bell, `--sky` from the sky above the ulmo. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the valdivian style. The rail first put the height tag on the marker line inside the bands, where it covered species names; the ruler got a 56 px gutter for the ticks and the tag. A first build created the menu timeline at load, which rendered its closed clip-path on the desktop rail; it is now built only on the first open on a narrow screen. After review: the phone bar grew from 60 to 83 px when the readout lengthened (now fixed height, one line); `--bloom` and `--olive` were lifted a step so the current band's link and range pass 4.5:1; field borders went from `--line` (1.6:1) to `--olive`; the storey ranges are no longer `aria-hidden`, so screen readers hear "15 to 40 m"; anchor travel went from 1.2 to 0.8 s.

Art direction pass, December 2026. A right margin was added to the first text on phones the same month.

## Adapting

1. Decide the axis: height in a forest, depth in a reef or a mine, floors in a tower.
2. Order the page along it and give each stretch `data-h="top,bottom"`.
3. Find one tall photograph of the thing itself for the middle of the page and lay two others over it.
4. Keep the links as ranges, and one button.

| Token | Role |
|---|---|
| `--shade`, `--petal` | Ground; text |
| `--moss` | Current height, focus |
| `--copihue`, `--copihue-2` | Button; hover |
| `--sky` | Behind the first photograph |
| `--tall`, `--font` | Six Caps, Gelasio |
| `--rail`, `--pad` | Width of the rail; inner margin |
| `--t-h2`, `--t-h3`, `--t-l`, `--t-b`, `--t-s` | Type scale |
