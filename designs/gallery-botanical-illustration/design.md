---
title: Nine sheets hung edge to edge
section: gallery
subject: The wall of a fictional print shop, the Plate Room, showing nine real botanical plates from 1675 to 1822 and taking requests for prints.
aesthetic: "Nine historic flower paintings touching each other in one long horizontal band, almost the full height of the window, on a wall the colour of poppy seed. One old-style typeface, large italic plant names, petal-pink text."
mode: dark
style: editorial
fonts: 
  - EB Garamond 400 to 600, roman and italic (Google Fonts, variable), the only family. The italic at up to 102px names the plants as a plate caption does; old-style figures in running text.
js: "One array, PLATES. A native horizontal scroller with snap; the label follows the plate nearest the middle; buttons and arrow keys step it; radios filter the sheets by century; a full-screen dialog shows the plate enlarged with a print request handled in the page."
libraries: []
tags: [botanical, illustration, archive, museum, open-access, public-domain, photograph, horizontal, scroll-snap, filter, dialog, form, serif]
use_when: 
  - A small set of pictures of similar height that gain from being seen side by side (plates, posters, textiles, prints).
  - The pictures are good enough to carry the page with almost no interface.
  - Real sizes are known, so an index can show them at one scale.
avoid_when: 
  - More than about fifteen items; the wall gets long and an index should come first.
  - Pictures of very different shape, or low resolution. They fill the window here.
  - The page must open with an explanation. The words are deliberately few.
---

## Why it works

**The bold idea: the sheets touch.** Nine paintings by eight hands hang in one band with no gaps, frames or cards. The papers do the separating: cold white, blue sky, bare vellum, pink, buff. The eye enters at the poppy, then runs right.

- **The pictures are the originals.** They replace drawings made for this page. Nothing drawn in a browser could show how Herolt built a petal or how Edwards coiled a tendril.
- **A dark column, then colour.** The title sits in a narrow plum column that scrolls away with the wall, so the first screen is one third silence.
- **On a phone the sheet is whole.** The title crosses the top and the wall below it is never taller than a screen-wide sheet, so no flower is cut and the next one shows at the edge.
- **One label.** The plant's name in large italic, the painter and the date belong to whichever sheet is in the middle.
- **The index is to scale.** Every sheet keeps its real size against the others: the water lily print is more than twice as tall as the passionflower, which the wall hides.
- **The colophon is set as large as the index title.** The nine names return in italic, each linked to its original.
- **Looking closer is really closer.** The dialog shows the sheet at about its scan size and scrolls in every direction, with the facts and the print request beside it.
- **Light.** No library, native scrolling, two image sizes, and only the first two plates load at once.

Contrast: petal on wall 12.1:1, secondary 7.9:1, ink on panel above 14:1, error on panel 7.3:1.

## Photographs

Museum photographs of the works, cropped to the sheet and resized.

| File | Work | Maker | Licence | Source |
|---|---|---|---|---|
| `img/poppy.webp`, `img/poppy-s.webp` | A Poppy in Three Stages of Flowering, with a Caterpillar, Pupa and Butterfly | Johanna Helena Herolt | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 366733](https://www.metmuseum.org/art/collection/search/366733) |
| `img/passionflower.webp`, `img/passionflower-s.webp` | Winged passionflower (Passiflora alata), 1799 | Sydenham Teak Edwards | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 385749](https://www.metmuseum.org/art/collection/search/385749) |
| `img/pancratium.webp`, `img/pancratium-s.webp` | Pancratium (American narcissus), about 1752 | Georg Dionysius Ehret | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 406106](https://www.metmuseum.org/art/collection/search/406106) |
| `img/waterlily.webp`, `img/waterlily-s.webp` | The Blue Egyptian Water Lily, 1804 | P. C. Henderson and J. C. Stadler for R. J. Thornton | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 395106](https://www.metmuseum.org/art/collection/search/395106) |
| `img/thistle.webp`, `img/thistle-s.webp` | Study of a thistle, before 1822 | James Sowerby | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 359630](https://www.metmuseum.org/art/collection/search/359630) |
| `img/caper.webp`, `img/caper-s.webp` | Study of Capers, Gorse, and a Beetle, 1693 | Maria Sibylla Merian | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 399922](https://www.metmuseum.org/art/collection/search/399922) |
| `img/sebastiana.webp`, `img/sebastiana-s.webp` | Study of a Plant with Red-Purple Flowers (Sebastiana africana purpurea), 1695 | Maria Moninckx | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 426478](https://www.metmuseum.org/art/collection/search/426478) |
| `img/carnation.webp`, `img/carnation-s.webp` | A Carnation ("Hollandia Liberata"), 1675 | Zacharias Blijhooft | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 405845](https://www.metmuseum.org/art/collection/search/405845) |
| `img/orchid.webp`, `img/orchid-s.webp` | Study of an orchid, "Vanda Roxburgia", before 1822 | James Sowerby | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [The Met 359629](https://www.metmuseum.org/art/collection/search/359629) |

The credits are in the page's colophon, each linked to its record.

## Motion

Smooth native scrolling when stepping with the buttons, none from the keyboard. The label fades out and in over 140ms. Reduced motion turns both off.

## Do not touch

- No gaps, borders or shadows between sheets, and no captions on them.
- Names, dates, media and sizes come from the museum's records; old plant names stay as the work gives them.
- The sheets in the index share one `--cm` unit.
- Vertical wheel always scrolls the page.

## Adapting

1. Replace the nine list items on the wall, the nine in the index (with `--w` and `--h` in centimetres) and the `PLATES` entries, in the same order.
2. Export each picture 1560px tall for the wall and the close view, and 820px tall for phones and the index.
3. Take the wall colour from the darkest warm tone in your pictures and the text colour from the palest one.
4. `data-c` holds one or more filter keys per sheet. Filter by anything true of the works.
5. The print request ends in the page. Send `size`, `name`, `email` and the plate from the `submit` handler to your own endpoint, and keep the confirmation.

| Token | Role |
|---|---|
| `--wall`, `--wall-2` | Ground, button hover |
| `--petal`, `--petal-2` | Text and secondary text on the wall |
| `--sheet`, `--ink`, `--ink-2` | Close-view panel, its text and secondary text |
| `--error` | Form errors |
| `--t-name`, `--t-title`, `--t-h` | Plant name 42 to 102px, title 42 to 70px, index heading 35 to 61px |
| `--t-1`, `--t-0`, `--t-s` | 24, 19, 17px |
| `--hang`, `--band` | Height of the wall and of the label under it |
| `--cm` | One centimetre of the real sheets in the index |

## Lineage

Art direction pass, December 2026. A second pass fixed the phone opening, enlarged the index so that two rows fill the width, and reset the colophon.


