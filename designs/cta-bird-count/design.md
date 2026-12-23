---
title: Take a square
section: cta
subject: Wenning Vale Ornithological Society (fictional) asking members and local walkers to sign up for one uncovered survey square in its Winter Bird Count, 9 and 10 January 2027.
aesthetic: A survey map that fills the window. White paper, grid blue, highlighter yellow, letters as big as their squares, and one real bird photograph in the square you choose.
mode: light
style: technical
fonts:
  - Hammersmith One (Google Fonts)
  - Cabin (Google Fonts, variable wght 400-700)
js: Choosing a tetrad widens its row and column and opens it to a photograph, its habitat and last winter's tally; the form below is renamed to match and its enlarged square is redrawn. Submit is handled in JS (no request is sent) and shows a confirmation with a way back.
libraries: []
tags: [sign-up, volunteer, map, grid, radio-group, survey, photography, birds, form]
use_when:
  - The ask is to claim one specific slot from a small, spatial or tabular set (survey squares, allotment plots, stall pitches, litter-pick routes, rota shifts on a grid).
  - Showing which slots are already covered is itself the persuasion ("8 of 25 still need someone").
  - The audience includes beginners who need to see what they are signing up for before they type anything.
avoid_when:
  - The ask is a generic "join the list" with no slots to choose from. The map would be costume.
  - There are more than about 40 or fewer than about 9 options. The grid stops reading as a map or becomes a toy.
  - Dark-mode pages. Highlighter on paper is the whole metaphor.
---

## Why it works

**The one bold idea: the chosen square opens.** The map is the first screen, edge to edge. Its 25 tetrads are radio buttons; the chosen one takes most of its row and column, the way a map sheet unfolds, and shows a bird of that habitat with the tetrad letter over it. The neighbours squeeze but never leave, so you still see which squares are covered.

**Yellow has one meaning.** Highlighter marks the squares that need somebody, then becomes the ground of the form that takes one. Covered squares are white with blue letters.

**The form stands beside the square itself.** From 900 px, the chosen tetrad is drawn again at four times the scale, cut into its four 1 km squares: letter, photograph, species and birds counted last winter, with the same river running behind and the true grid numbers. It changes with every choice.

**Water stops short of the letters.** Each letter carries a halo in the colour of its square, as names do on printed maps.

**The title sits at the foot.** The map speaks first; "Take a square" runs along the bottom like the name on a map sheet, with the whole request in one short paragraph.

**True survey detail.** Tetrads are lettered with the DINTY scheme (up each column from the south-west, no O). Numbers name grid lines. The river, its two becks and the reservoir are drawn cell by cell and stay joined when the tracks stretch.

**Type.** Hammersmith One descends from the lettering of London transport and British maps: sturdy, slightly irregular, clear at 60 or 400 px. Cabin, from the same humanist family of ideas, does the reading.

## Do not touch

- DINTY order, `--c` / `--r` on each label, and the alphabetical DOM order.
- The river paths: every segment ends at the height where its neighbour begins (0 to 100 in each cell).
- Only transitions on the two grid tracks, 280 ms from the pointer and none from the keyboard (`.at-once`).
- The letter on the photograph stays on the side away from the bird's head (`data-side`).
- Below 900 px the squares stay equal and the photograph opens under the map: a 70 px track cannot hold it.
- Taken squares are `disabled`; build the form data before the map fieldset is disabled.

## Adapting

1. Set `--highlight`, `--grid`, `--taken` and `--ink`. Keep one loud "needs you" colour on a white map.
2. Each open square carries `data-img`, `data-bird`, `data-place`, `data-habitat`, `data-species`, `data-birds`, `data-w`, `data-h`, `data-pos` (crop) and `data-side`.
3. For another grid size change the `repeat(5, …)` tracks, the `[1..5]` list in `tracks()` and the axis numbers.
4. `--open-col` and `--open-row` set how far the chosen square opens.
5. Send the form with `fetch` where the comment says so.

## Photographs

Cropped by the page only. All CC BY 2.0, from Flickr through Open Images. They show the species, not the fictional vale.

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| img/w-kingfisher.webp | Common kingfisher (*Alcedo atthis*) | Dhruvaraj S | CC BY 2.0 | https://www.flickr.com/photos/dhruvaraj/16464086171 |
| img/y-robin.webp | European robin (*Erithacus rubecula*) | ianpreston | CC BY 2.0 | https://www.flickr.com/photos/9750464@N02/19161573664 |
| img/m-tufted-duck.webp | Tufted duck (*Aythya fuligula*) | Smabs Sputzer | CC BY 2.0 | https://www.flickr.com/photos/10413717@N08/6918755029 |
| img/k-curlew.webp | Eurasian curlew (*Numenius arquata*) | Funk Dooby | CC BY 2.0 | https://www.flickr.com/photos/funkdooby/9266474735 |
| img/b-chaffinch.webp | Chaffinch (*Fringilla coelebs*) | Alan Cleaver | CC BY 2.0 | https://www.flickr.com/photos/alancleaver/2345292562 |
| img/f-long-tailed-tit.webp | Long-tailed tit (*Aegithalos caudatus*) | Trev Grant | CC BY 2.0 | https://www.flickr.com/photos/trevgrant/13943327907 |
| img/r-yellowhammer.webp | Yellowhammer (*Emberiza citrinella*) | robin_24 | CC BY 2.0 | https://www.flickr.com/photos/robin24/5321613432 |
| img/u-buzzard.webp | Common buzzard (*Buteo buteo*) | Des Irwin | CC BY 2.0 | https://www.flickr.com/photos/desirwin/2353885551 |

## Lineage


Art direction pass, December 2026: the map took the first screen; later the form gained the enlarged square.
