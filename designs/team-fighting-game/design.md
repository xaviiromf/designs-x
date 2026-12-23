---
title: Fighting-game team as a character select with drawn portraits
section: team
subject: "Kestrel Row, a fictional fighting-game team from Valparaíso: six players, a coach and an analyst, their 2026 results and a form to request a coaching set."
aesthetic: "Arcade versus screen in flat ink drawing: the window cut on a slant into red and blue, one large portrait on each side with heavy outlines and hard shadow planes, names in a fat brush face, eight faces in a row below."
mode: dark
style: retro
fonts:
  - "Potta One (Google Fonts, 400): names, title, headings and scores. A thick brush face with the feel of arcade logos."
  - "Barlow (Google Fonts, 400 to 700): everything that is read, 18 to 21px."
js: "Draws eight portraits as SVG from one shared skeleton and a short recipe each, puts the chosen person on the red side and the last one on the blue, and runs the request form (nothing is sent). No library."
libraries: []
tags: [team, roster, esports, fighting-game, versus, character-select, portrait, illustration, svg, results, form]
use_when:
  - "Teams of six to ten people with personality: esports, bands, kitchens, small studios."
  - "You have no photographs, or want everybody drawn by the same hand."
  - "People are the reason to get in touch."
avoid_when:
  - "Large staff directories."
  - "Formal firms, or people who would not enjoy being drawn."
  - "Real people, unless they agree to the drawing."
---

## Why it works

**The one bold idea: two teammates face each other across the whole screen.** A versus screen introduces fighters by drawing them as large as it can, so this one does: a red half, a blue half, a face in each that fills the height, and a name as wide as the shoulders.

- **Eight different people.** Jaw, brow, eyes, mouth, hair and one object each: the captain's headset, square glasses and a shout, a cap, a pink bun, an afro and hoops, a fringe, a grey beard, round glasses under a bob. They can be told apart in the row at the size of a stamp.
- **One rule for choosing.** The person you pick takes red and the last one moves to blue, so any two can be compared without a second control.
- **Words are few.** Name, role, game, best result and two sentences.
- **Results are scores first,** gold when won, plain when lost.

## Do not touch

- **The slanted cut** (`clip-path` on `.side.a`) and its lean. The rays start behind each head.
- **Line weights:** 9 to 10 for outlines, 11 to 17 for eyelids and brows, 4 to 7 for detail. Thinner lines make it look like clip art.
- **Hard shadow on one side of the face.** The right portrait is mirrored so that both are lit from outside.
- **Red is the choice and blue the comparison,** in the halves, the text strips and the row.

## Adapting

Edit `P` for the text and `LOOK` for the drawings. A new person needs a skin pair, a jaw (`narrow`, `square`, `round`, `long`), brows, `lid`, `mouth`, and two hair shapes, `back` and `front`, on a 600 by 600 sheet with the eyes at 262. `staff: 1` gives the dark jacket.

## Motion

| What | Values |
|---|---|
| A new portrait slides in from its own side | once per choice, 70px, 220ms |

Off with reduced motion. Nothing loops.

## Tokens

| Token | Role |
|---|---|
| `--red`, `--red2` | First side: ground, rays and text strip |
| `--blue`, `--blue2` | Second side |
| `--wine`, `--wine2` | Results ground, tiles in the row |
| `--bone`, `--ink`, `--soft` | Light text and form ground, outlines and dark text, quiet text |
| `--gold` | Wins and focus |

## Lineage

Art direction pass, December 2026: 20-pixel sprites in a grid with a panel became two drawn portraits at full height; Potta One and Barlow replaced the shared family faces; stat bars, life bars, hit sparks, GSAP and Lenis were removed.
