---
title: Stand well back
section: gallery
subject: An exhibition of five museum pictures typed on a typewriter, at the Platen Room, a small fictional gallery.
aesthetic: The office supply cupboard. Thin coloured second sheets in mint, pink and airmail blue, a black and red ribbon, a worn typewriter face struck up to three times in one place, and warning-sign lettering for everything that is not typed.
mode: light
style: ascii
fonts:
  - Alumni Sans, variable wght 400-800 (Google Fonts)
  - Cutive Mono 400 (Google Fonts), only for the typed pictures
js: "Measures where the ink of 83 keys falls in the real font, builds about 1,900 single, double and triple strikes from them, and types each picture line by line on a canvas by choosing the strike closest to it in tone and shape. One slider sets how far away the visitor stands, from across the room to 11 cm, and one button swaps the sheets for the originals line by line. Pictures can be clicked to step closer and dragged when close."
libraries: []
tags: [ascii-art, typewriter, exhibition, museum, canvas, image-conversion, zoom, public-domain, photography, condensed-sans]
use_when:
  - A small number of strong pictures (about three to eight) deserve to be looked at one by one, from far and near.
  - The way a picture is made is the reason to show it (halftone, weaving, mosaic, engraving, print).
  - The brand can carry several flat, light colours in a row.
avoid_when:
  - There are dozens of pictures to browse or filter. This is a wall, and it has no grid view.
  - The pictures must be seen in faithful colour first. Here the original is the second view.
  - The pictures are soft and low in contrast. Typing needs a clear pattern of light and dark.
---

## Why it works

**The bold idea: you choose where to stand.** A typed picture is two different things at two distances, and the title is the instruction for seeing it. One slider moves the visitor from across the room, where the letters close up into a woodblock print, to nose against the paper, where a petal is a loose ring of `!`, `;` and `E`. Nothing else on the page competes with that move.

- **The conversion is done from the machine, not from a ramp.** On load the page strikes every key of the real typeface and measures its ink in a 4 by 5 grid. Then it adds overstrikes, the way picture typists got their blacks: every third pair, and the darkest pairs hit once more. For each place on the sheet it picks the strike nearest in tone and in shape, so edges follow the picture, and it carries what is left over to the places after it.
- **Tone is handled like a print.** Stretch, a little local contrast, a sharpening pass and a curve per picture (`OPT`), so petals keep their folds and the sky behind Cape Horn stays paper.
- **The proportions are a typewriter's.** Lines are fed at 1.36 letter widths, tighter than single spacing, so rows close up and circles stay round.
- **Close up it is ink.** Every key sits slightly off, always by the same amount, as on a real machine. Ribbon weave and uneven pressure appear once the letters are large enough to show them.
- **Two halves of one ribbon.** Hokusai's red mountain is typed in the red half and everything else in the black. That is the whole colour range a typewriter has, and it is enough.
- **Coloured sheets make the rooms.** Offices kept carbon copies on tinted paper. Each picture gets its own sheet, edge to edge, so the page needs no cards, frames or rules.
- **The first screen shows the whole print.** Hokusai's sheet is as large as the window allows and no larger, off the left edge, with its caption and the one control in the free column. The control comes right after the title in the keyboard order.
- **Coming close lands on something.** Each picture has its own point of approach (`at` in `OPT`): the edge of night on the Moon, the red shoulder of Fuji.
- **The distances are worked out.** A pica letter is 2.54 mm wide; the size of a letter on screen gives how far from such a sheet you would be.

**Rejected first idea:** a cream page, a serif headline, a row of framed thumbnails and a typed caption in Courier. Also rejected: green characters on black, and any conversion with the usual `.:-=+*#%@` ramp, which turns every picture into the same picture.

**Defaults:** the monospace (default 5) appears only as the picture. All reading text is Alumni Sans, a condensed sans that carries the tone of a safety sign.

## Do not touch

- `LEAD`, `strike()` and `measure()` belong together: the ink is measured with the same drawing that is printed. Change the typeface or the line feed and the page measures again by itself, but never replace the measuring with a fixed ramp.
- Whole-pixel letters at normal distance. The sheet is always drawn 1:1 there; scaling it blurs the type.
- One slider and one button for the whole exhibition. Controls on each picture would double the interface.
- The original must be one press away, and the caption must credit it.
- Each canvas has `role="img"` and one sentence. Letters are never exposed to a screen reader.
- Escape steps back. Shift with the arrow keys moves over a sheet when close. The slider works with plain arrow keys.

## Motion

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| A sheet is typed from the top, at the speed it is worked out | signature | When it is less than a screen away | About 1.8 s | The photograph stays until the whole sheet is ready, then changes at once |
| Step closer or back | signature | Click or tap on a picture | 0.62 s ease-out, can be interrupted | Immediate |
| Distance follows the slider, or two fingers on a picture | response | Drag, pinch (arrow keys: immediate) | Direct | Direct |
| Typing swapped for the originals from the top line | response | Button (from the keyboard: immediate) | 0.7 s ease-out | Immediate |
| Button colour | response | Hover, press | 0.12 s | None |

Nothing is drawn unless something changes. Measuring, toning and typing are generators that one loop (`tick`) runs for about 7 ms of each frame, sheets in view first, so the page scrolls while it types. While a sheet is typed only its new lines are drawn. On a slow computer the typing takes longer; it never stops the page.

## Photographs

All five are from The Met's Open Access collection (public domain, CC0). They are cropped to the image, without mounts or borders. The page shows them unretouched when the originals are on.

| File | Subject | Maker | Licence | Source |
|---|---|---|---|---|
| `img/fuji.webp` | South Wind, Clear Sky, also known as Red Fuji, woodblock print, about 1830–32 | Katsushika Hokusai | CC0 | https://www.metmuseum.org/art/collection/search/55736 |
| `img/flowers.webp` | [Flower Study, Rose of Sharon], albumen silver print, about 1854 | Adolphe Braun | CC0 | https://www.metmuseum.org/art/collection/search/265726 |
| `img/moon.webp` | The Moon, salted paper print, 1857–60 | John Adams Whipple and James Wallace Black | CC0 | https://www.metmuseum.org/art/collection/search/263204 |
| `img/horn.webp` | Cape Horn near Celilo, albumen silver print, 1867 | Carleton E. Watkins | CC0 | https://www.metmuseum.org/art/collection/search/283222 |
| `img/lightning.webp` | [Spiral of Lightning in a Thunderstorm], albumen silver print, 12 May 1886 | Charles Moussette | CC0 | https://www.metmuseum.org/art/collection/search/287289 |

The colours are the paper's and the ribbon's, not the pictures': the point is what survives when a picture has only those. Small greyscale copies (Hokusai's in colour) sit in the script as data URIs, so the page can read their pixels when opened from disk.

## Lineage

Round 4 (December 2026), from [bas3line/ascii](https://github.com/bas3line/ascii) (ascii.rest) commit c0db8a4, MIT, Copyright (c) 2026 bas3line. Taken and adapted: choosing each character by comparing measured ink in blocks of its cell, from `src/kit/image.ts` and `src/kit/glyphs.ts`. Added here: measuring the page's own font in the browser, overstrikes, the two-colour ribbon, tone mapping, carrying the error, the sheet you can approach. The licence text is in the script. Nothing is loaded from ascii.rest.

## Adapting

Replace the files in `img/`, the matching small copies in `SRC` (about 400 to 600 px wide, WebP) and one line each in `OPT`: `gamma` below 1 opens highlights, `ink` below 1 darkens middle tones, `local` lifts local contrast, `cell` is the letter width in CSS pixels, `at` the point the visitor comes close to. Set `red: 1` only for a picture with a real red shape in it. The title is sized to fill the width with 15 characters.

| Token | Role |
|---|---|
| `--mint`, `--pink`, `--blue`, `--bond` | One sheet of paper per picture. Keep them light: they are the whites |
| `--ribbon`, `--ribbon-red` | The two inks, also used by the control bar |
| `--red-text` | The red shaded for links and focus on the sheets |
| `--sans`, `--typed` | Everything read; the machine |
