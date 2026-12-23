---
title: Quotes over a life-size keyboard
section: testimonials
subject: Three testimonials for Thorne & Daughter, a fictional piano workshop, each standing on a stretch of the piano it is about.
aesthetic: "Three full-height panels in the felts of a piano: name-board red, bushing green, hammer cream. A quote in large old-style Didone type; under it a photograph-like keyboard at real size, edge to edge, with a tuning curve rising from its keys on thin strings."
mode: dark
style: editorial
fonts: 
  - Old Standard TT 400, 700 and 400 italic (Google Fonts), the only family. Quotes at 33 to 74px in regular; the face of nineteenth-century scores and concert bills.
js: none
libraries: []
tags: [testimonials, quotes, music, piano, keyboard, craft, felt, red, serif, data, no-js, full-bleed]
use_when: 
  - A handful of strong quotes, each about one object that was repaired or made.
  - There is a before and after that can be measured.
  - "The object has a part everyone knows by hand: keys, strings, handles, tools."
avoid_when: 
  - More than five testimonials; each one takes a full screen.
  - Quotes longer than about 25 words.
  - The numbers behind the drawing are not real.
---

## Why it works

**The bold idea: the quote stands on the piano.** A white key is about 89 pixels wide on a desktop screen, close to the 23 millimetres of a real one. The keyboard runs off both sides, so the reader sits in front of it.

- **The chart belongs to the keys.** One string rises from each key to the pitch it was given back with. The dots on the strings are where the note sat the day the piano came in. No axis or legend is needed: the further a dot hangs under the line, the flatter it was.
- **Three pianos, three places.** The grand shows the middle of the keyboard. The school upright starts at its first key, beside the black cheek of the case, with its silent keys stuck down. The old upright from Leipzig has yellowed ivory, with the joint across each key.
- **Three felts.** Red lies under a name board, green lines the keys, cream makes the hammers. They change the room without changing the layout.
- **It ends on the board in front of the keys.** The last keyboard is mirrored in black lacquer, and the workshop signs there in gilt, as makers do, with one address to write to.
- **One voice at a time.** Every panel is a full screen with one quote. The work done is set small at the side.

Contrast: text 8.8:1 on red, 9.1:1 on green, 12.4:1 on cream; labels 5.6:1 or more.

## Files

| File | What it is |
|---|---|
| `img/keys-grand.webp`, `img/keys-school.webp`, `img/keys-leipzig.webp` | 1800 × 420px strips of 20 white keys, rendered for this design |
| `img/felt.webp` | Seamless neutral fibre tile, blended into the ground colour |

No photographs.

## Motion

None. Nothing on the page moves.

## Do not touch

- The strip and the chart share one width, `--w`. Scale them together or the strings leave their keys.
- On phones the small text carries a .3px stroke of its own colour: the family has no medium weight and the regular is too thin on felt.
- The keyboard always touches the bottom of its panel and both sides of the window.
- Gold is the piano as it left, the pale red is the piano as it came in, in every panel.
- Quotes have quotation marks that hang in the margin and no full stop at the end.

## Adapting

1. Replace quote, name, role and the line about the work in each `article`.
2. The chart is an SVG 1800 units wide: key `n` from the left of the strip is 89 units wide, and black keys sit on the boundaries. One cent is 2.1 units. Write the dots as zero-length segments in `.arrived` and the curve as points in `.left`; draw a `.string` for each point.
3. `aria-label` on each `figure` says in words what the chart shows. Rewrite it with the data.
4. For another craft, replace the strip with a life-size picture of the thing people touch, and let the measurement grow from it.

| Token | Role |
|---|---|
| `--red`, `--green`, `--cream` | The three felts |
| `--ivory`, `--ink` | Text on the dark felts, text on cream |
| `--lacquer`, `--gilt` | Closing board, the workshop's name |
| `--left`, `--came` | Per panel: curve as it left, dots as it came in |
| `--t-quote` | Quotes, 33 to 74px |
| `--t-1`, `--t-0` | 26, 19px |
| `--w` | Width of the strip of keys, 1800px, or 1080px on phones |

## Lineage

Art direction pass, December 2026.


