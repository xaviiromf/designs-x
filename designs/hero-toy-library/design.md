---
title: Toy library shelf hero
section: hero
subject: Brindle Street Toy Library, a fictional volunteer-run community toy library in an old fire station, where households pay £15 a year (or what they can) to borrow four toys at a time for three weeks.
aesthetic: "One birch shelf running off both sides of the screen with four real toys photographed close, and one empty place where a toy is out. Sunflower wall, navy board-cut letters under the shelf."
mode: light
style: playful
fonts:
  - "Londrina Solid 400 and 900 (Google Fonts): title, headings, tag names, numerals; letters that look cut from a board"
  - "Andika 400 and 700 (Google Fonts): all text; a face drawn for people learning to read"
js: "Sets the toys down on the shelf on load, widens the chosen toy and writes its tag, keeps counts and holds in step, tips the step blocks onto their faces, runs the membership dialog."
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [toy-library, lending, membership, children, community, shelf, photography, dialog, form]
use_when:
  - A lending or sharing service for families (toy library, baby-kit library, tool library for children's clubs, a nursery's resource loan) where showing the actual stock is the pitch.
  - The hero must explain membership and a borrowing rule (how many, how long) without a separate pricing section.
  - You want a warm, friendly first screen for parents that is still specific and calm, not cartoonish.
avoid_when:
  - The stock is not physical or not drawable at a glance (software, services, subscriptions).
  - A shop that sells rather than lends. The counts, the tag and the hold flow all assume a loan.
  - A brand that must read as premium or quiet; the painted primaries and block buttons are cheerful by design.
---

## Why it works

**The bold idea: the shelf goes from wall to wall.** The first thing on the page is not a sentence but a birch board with four toys on it, photographed near enough to see the beater resting on the bars and the grain in the blocks. The words come under it, where a child would stand.

- **An empty place is information.** The pull-along duck is out, so its place shows the duck's shape painted on the wall, as on a tool board, and the library's date slip with the day it is due back. The label still works and offers the queue.
- **Fewer, larger.** Four photographs in place of nine drawings. Choosing one widens it and hangs its tag from the shelf: age, tub, pieces to count, loan.
- **Colour comes from paint.** Sunflower wall and navy letters are plain and loud; the reds, greens and blues belong to the toys. The tomato button is the only painted control.
- **Two honest voices.** Londrina Solid looks cut out with a jigsaw. Andika was drawn for early readers, which is who this place is for.
- **The rule is real in the interaction.** Holding a toy takes a copy off the shelf (the label count drops) and counts toward the household's four.
- **The shelf goes on into the next room.** "How borrowing works" is the same board on a blue wall: four numeral blocks stand on it and each step hangs under its block on a tag. The steps are in order, so they are numbered.
- **Hours you can read from the pavement.** The three opening times are set as large as a door sign.

## Do not touch

- **The two bands below the fold are anchor targets.** "How borrowing works" and "Opening times" exist because the header links point to them. The hero itself is the header, the intro and the shelf; port the bands only if the target page has nowhere else for those facts.

- **Counts and the tag agree.** `TOYS` in the script holds pieces, copies and copies in; the cubby label, its `aria-label` and the tag are all written from it. A hold decrements `inn`; four holds is the household limit.
- **The buttons are blocks.** `::before` is the painted face and `::after` the side face, both inside the button's own stacking context (`isolation: isolate`). A press moves the face down onto its base; the release springs back with a small overshoot. Do not replace this with a box-shadow transition (only transform animates).
- **Accessibility.** Cubbies are `<button aria-pressed>` with a label that includes availability; pressing the chosen cubby again puts the toy back. The tag is `aria-live="polite"`, and after a hold, queue or "Put it back" focus moves to the next sensible control (the new tag's button, or the cubby). The dialog is native `showModal()`, closes on Escape, the backdrop or either Close button, and returns focus to whichever Join button opened it; "Back to the shelves" lands focus on the shelf. Form errors are inline `role="alert"` messages tied with `aria-describedby`. Toy drawings are `aria-hidden`; the button labels carry their meaning.
- **The shelf comes first, in the markup too.** Focus order follows what is seen: toys, title, button, tag. Up to 1080 px the shelf slides sideways and a chosen toy's tag moves directly under it.
- **Out on loan is an empty place.** `.cubby.out` has no photograph: `.bay` holds the painted shape and the date slip. Keep it a real button: its tag offers the queue. The last date on the slip and `due` in `TOYS` are the same day.
- **Hidden states only under `html.js`.** Toys start at opacity 0 only when the script runs.

## Motion

House curve: `power3.out` for arrivals, `back.out` for anything a hand sets down or presses (the overshoot is the toy's bounce), `elastic.out(1, .42)` only for the squash settling, `power2.in` only on the dialog's short exit. Everything is built inside `gsap.matchMedia`; Lenis runs on `gsap.ticker` and stops while the dialog is open. The words and both calls to action are on screen and usable from the first frame: the load sequence is the shelf being stocked, nothing else.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Toys are set down on the board, left to right | signature | LD (staggered entrance) | Load | 0.6s `bounce.out`, 0.11s apart | Shown |
| Chosen toy widens | response | flex-grow | Click, tap, Enter | 0.4s | Instant |
| Step numeral blocks tip over onto their faces | entrance | SC1 variant (rotate from -90deg about the bottom-right edge) | Scroll, block top at 88% of the viewport, once | 0.5s `back.out(1.7)`, stagger amount 0.3s | Upright |
| Toy's tag swings on its string when it changes | response | MI (small rotation about the eyelet) | Choosing a toy, hold, queue, "Put it back" by pointer; keyboard swaps the text at once (`event.detail === 0`) | 0.24s `back.out(2.4)`, from 2.5deg | Text swaps, no swing |
| Block buttons lift off their base | response | HV (CSS transform on face and side face) | Hover and `:focus-visible` | 0.2s overshoot curve, 2px | No transition |
| Block buttons press onto their side face | response | MI1 | `:active` | 0.08s down, 0.2s spring back | No transition |
| Wordmark, "All opening times" and the phone link | response | Underline colour change | Hover and focus | 0.12s | Instant |
| Nav underline rolls out | response | HV1 (scaleX) | Hover and focus | 0.18s | Shown at once |
| Membership card opens out from a strip across its middle | response | clip-path inset opening plus opacity | Either Join button | 0.26s `power3.out` | Opens at once |
| Membership card closes | exit | Reverse of the opening, from its current value | Close, Not now, Escape, backdrop, Back to the shelves | 0.16s `power2.in`; stops catching clicks at once | Closes at once |

## Lineage

Whole-page pass, December 2026: the blank place got its painted duck and date slip; the steps moved onto a second shelf with tags; the opening times became large.
Art direction pass, December 2026: nine drawn toys in a boxed grid became four photographed ones on a shelf from edge to edge, with the title below it.
Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection.

## Adapting

Map a brand onto the paints first, then redraw the toys as the real stock. Keep four or five places on the shelf, one of them empty when something is out, and keep at least one item out on loan, so the outline state and the queue path stay visible. Keep each label short ("Pull-along duck", "Pound-a-peg"); on phones a label wraps into name over count. The H1 works at up to about 40 characters; longer, drop `--t-xl`.

| Token | Role |
|---|---|
| `--display`, `--font` | Londrina Solid, Andika |
| `--t-xs` ... `--t-xl` | Type scale, 15px to the fluid 58-140px title |
| `--w` (on each `li`) | A toy's share of the shelf |
| `--at` (on each photo) | Crop point |
| `--birch`, `--beech`, `--beech-deep` | Tag eyelet, step blocks |
| `--wall` | Page ground, the painted wall |
| `--wall-deep` | Blue room behind "How borrowing works" |
| `--wall-shade`, `--wall-duck` | The wall behind an empty place, and the missing toy painted on it |
| `--ink` | All text, outlines, the selected label |
| `--ink-soft` | Secondary text on the wall (a shade of its yellow) |
| `--ink-soft-paper` | Secondary text on white (tag, dialog) |
| `--paper` | Shelf labels, the tag, the dialog |
| `--beech`, `--beech-deep`, `--beech-dark` | Unpainted toy wood, wood in shadow, holes cut into wood |
| `--tomato`, `--sun`, `--leaf`, `--cobalt`, `--orange`, `--sky` | Toy paints (and their `-deep` shades) |
| `--tomato-ink`, `--tomato-base` | Primary button face (5.3:1 with white) and its side face |
| `--scrim` | Dialog backdrop |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |
| `--r-block`, `--r-unit`, `--r-cubby`, `--r-label`, `--r-dialog` | Radii of blocks and buttons, the unit, a cubby, paper labels, the membership card |
| `--block-depth` | How far a block's side face shows below it |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/xylophone.webp` | Painted wooden xylophone with two beaters | Frédérique Voisin-Demery | CC BY 2.0 | https://www.flickr.com/photos/vialbost/9272785557 |
| `img/blocks.webp` | Painted and plain building blocks | sarah taher | CC BY 2.0 | https://www.flickr.com/photos/127128809@N03/16156357831 |
| `img/cube-puzzle.webp` | Six interlocking puzzle pieces | David Singleton | CC BY 2.0 | https://www.flickr.com/photos/dps/136565237 |
| `img/cubes.webp` | Heap of orange and plain cubes | Staccabees | CC BY 2.0 | https://www.flickr.com/photos/44689913@N04/4115900527 |
