---
title: Toy library cubby-shelf hero
section: hero
subject: Brindle Street Toy Library, a fictional volunteer-run community toy library in an old fire station, where households pay £15 a year (or what they can) to borrow four toys at a time for three weeks.
aesthetic: A white-painted birch-ply cubby unit on a buttercup playroom wall, stocked with nine wooden toys drawn as squat painted volumes in non-toxic toy paint (tomato, sunflower, leaf, cobalt, beech), set in Fredoka at a wide, round width.
mode: light
style: playful
fonts:
  - Fredoka (Google Fonts, variable wdth 75-125 and wght 300-700), the only family. H1 at wdth 112 / 600, section headings and tag titles at wdth 110-112 / 600, numeral blocks at wdth 125 / 700, body at wdth 100 / 400, labels at 500-600, tabular figures in the tag and hours.
js: Stocks the shelf on load (each toy is set down in its cubby, squashes and settles), tips the step numeral blocks onto their faces when they scroll in, runs Lenis, swaps the toy's luggage tag when a cubby is chosen (hold or queue, with a four-toy limit and live shelf counts), opens the membership dialog with a validated join form and a confirmation, and routes in-page anchors through Lenis with focus on the target.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [toy-library, lending, membership, children, community, shelf, svg, dialog, form]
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

**The one bold idea: the shelf is the hero.** The right half of the first screen is the library's own cubby unit, three by three, with a real toy in each cubby and a shelf-edge label saying how many copies are in ("2 of 3 in", "Both out"). It answers the three questions a parent has (what can my child borrow, how does it work, what does it cost) by showing the thing itself instead of describing it. Every cubby is a button; choosing one hangs that toy's tag below the shelf.

- **Grounded in real toy-library practice.** Toy libraries tag every toy with its age range and a parts count, because volunteers count pieces back in at the desk. The tag here carries exactly that: who it suits, what is in the tub, pieces to count, copies on the shelf, loan length. The notes are the kind a volunteer writes ("Marbles are a choking risk. Count them back into the tube: it holds exactly 20."). A toy that is out on loan is drawn as a dashed pencil outline in its cubby, the way a gap on a shelf shows what is missing.
- **Playful from the objects, not from a kit.** Every form is a wooden toy's: rings that are pills because a ring seen side-on is a pill, a bench with pegs, skittles from one turned profile, a shape sorter with a star hole. The proportions are squat and the paint is the flat, slightly chalky palette of water-based toy paint. Radii change with the object (default 4 avoided): 9px block corners on buttons and numeral blocks, 14px on the shelf unit's outer rim, 4px inside a cubby, 3px on paper labels, 22px on the membership card, and a clipped-corner luggage tag with a reinforced eyelet. There is no soft grey card shadow anywhere: buttons and numeral blocks show a solid side face below them, as a painted block does, and toys sit on a small contact shadow.
- **Colour.** A buttercup wall (#FFE6A1) is the ground; cobalt-navy ink (#1B2A5C) is the text and outlines. Tomato, sunflower, leaf and cobalt are paints and stay on toys, the numeral blocks and the primary button. There is no purple anywhere and no gradient (default 12 avoided); the blue is a painted cobalt next to red, yellow and green, not a purple-to-blue wash. Secondary text is a dark shade of the wall's yellow (#6B4F10, 6.2:1), never grey.
- **Words.** Copy is the library talking to a parent: "Borrow toys like library books." The rules are concrete (four toys, three weeks, renew once, £15 or what you can, no fines). Buttons say what happens: "Join for £15 a year", "Hold one for Saturday", "Join the queue", "Put it back".
- **The rule is real in the interaction.** Holding a toy takes a copy off the shelf (the label count drops) and counts toward the household's four. At four, the tag says so instead of offering another hold. A toy with no copies in offers the queue and the due date.
- **Numeral blocks are a real sequence.** "How borrowing works" is four steps in order, so they are numbered, on the numeral blocks from the baby shelf (beech block, painted face, side face). They sit beside the step text, not as icon tiles above headings; they are the one place the toys' blocks leave the shelf.

## Do not touch

- **The two bands below the fold are anchor targets.** "How borrowing works" and "Opening times" exist because the header links point to them. The hero itself is the header, the intro and the shelf; port the bands only if the target page has nowhere else for those facts.

- **The shelf leads.** Nine toys, three by three on wide screens and on phones. On phones the shelf moves up directly under the two buttons (CSS order) so the toys are on the first screen; the opening-hours line moves below it.
- **Counts and the tag agree.** `TOYS` in the script holds pieces, copies and copies in; the cubby label, its `aria-label` and the tag are all written from it. A hold decrements `inn`; four holds is the household limit.
- **Out-on-loan is an outline, not a greyed toy.** `.cubby.out` draws the same SVG as dashed beech strokes. Keep it a real button: its tag offers the queue.
- **The buttons are blocks.** `::before` is the painted face and `::after` the side face, both inside the button's own stacking context (`isolation: isolate`). A press moves the face down onto its base; the release springs back with a small overshoot. Do not replace this with a box-shadow transition (only transform animates).
- **Accessibility.** Cubbies are `<button aria-pressed>` with a label that includes availability; pressing the chosen cubby again puts the toy back. The tag is `aria-live="polite"`, and after a hold, queue or "Put it back" focus moves to the next sensible control (the new tag's button, or the cubby). The dialog is native `showModal()`, closes on Escape, the backdrop or either Close button, and returns focus to whichever Join button opened it; "Back to the shelves" lands focus on the shelf. Form errors are inline `role="alert"` messages tied with `aria-describedby`. Toy drawings are `aria-hidden`; the button labels carry their meaning.
- **Hidden states only under `html.js`.** Toys and their contact shadows start at opacity 0 only when the script runs; the end script removes `js` at once if GSAP, ScrollTrigger or Lenis is missing, and reduced motion shows everything.

## Motion

House curve: `power3.out` for arrivals, `back.out` for anything a hand sets down or presses (the overshoot is the toy's bounce), `elastic.out(1, .42)` only for the squash settling, `power2.in` only on the dialog's short exit. Everything is built inside `gsap.matchMedia`; Lenis runs on `gsap.ticker` and stops while the dialog is open. The words and both calls to action are on screen and usable from the first frame: the load sequence is the shelf being stocked, nothing else.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Toys are set down in their cubbies, squash on contact and settle; each contact shadow spreads as its toy lands | signature | LD (staggered entrance) with squash-and-stretch, transform-origin at the toy's base | Load, t 0.15s, reading order | Each: 0.3s `power3.out` drop from 34px, 0.07s squash (scaleX 1.1, scaleY .86), 0.55s `elastic.out(1,.42)` settle; starts spread over 0.72s | All toys in place |
| Step numeral blocks tip over onto their faces | entrance | SC1 variant (rotate from -90deg about the bottom-right edge) | Scroll, block top at 88% of the viewport, once | 0.5s `back.out(1.7)`, stagger amount 0.3s | Upright |
| Toy picked up | response | HV (CSS transform) | Hover and `:focus-visible` on a cubby | 0.2s, overshoot curve; lifts 7px and tilts 2.5deg | No transition |
| Toy pressed | response | MI1 | `:active` | 0.1s, scale .95 | The same, no transition |
| Toy's tag swings on its string when it changes | response | MI (small rotation about the eyelet) | Choosing a toy, hold, queue, "Put it back" by pointer; keyboard swaps the text at once (`event.detail === 0`) | 0.24s `back.out(2.4)`, from 2.5deg | Text swaps, no swing |
| Block buttons lift off their base | response | HV (CSS transform on face and side face) | Hover and `:focus-visible` | 0.2s overshoot curve, 2px | No transition |
| Block buttons press onto their side face | response | MI1 | `:active` | 0.08s down, 0.2s spring back | No transition |
| Wordmark, "All opening times" and the phone link | response | Underline colour change | Hover and focus | 0.12s | Instant |
| Nav underline rolls out | response | HV1 (scaleX) | Hover and focus | 0.18s | Shown at once |
| Membership card opens out from a strip across its middle | response | clip-path inset opening plus opacity | Either Join button | 0.26s `power3.out` | Opens at once |
| Membership card closes | exit | Reverse of the opening, from its current value | Close, Not now, Escape, backdrop, Back to the shelves | 0.16s `power2.in`; stops catching clicks at once | Closes at once |

## Lineage

Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection.

## Adapting

Map a brand onto the paints first, then redraw the toys as the real stock. Keep nine cubbies (or six on a narrow brand: two rows of three) and keep at least one item out on loan, so the outline state and the queue path stay visible. Keep each label short ("Pull-along duck", "Pound-a-peg"); on phones a label wraps into name over count. The H1 works at up to about 40 characters; longer, drop `--t-xl`.

| Token | Role |
|---|---|
| `--wall` | Page ground, the painted wall |
| `--wall-deep` | Skirting band behind "How borrowing works" |
| `--ink` | All text, outlines, the selected label |
| `--ink-soft` | Secondary text on the wall (a shade of its yellow) |
| `--ink-soft-paper` | Secondary text on white (tag, dialog) |
| `--paper` | Shelf labels, the tag, the dialog |
| `--cubby`, `--cubby-shade` | Inside of a white-painted cubby and the shadow band under the shelf above |
| `--birch`, `--birch-line` | Exposed ply edges of the unit and the glue line |
| `--beech`, `--beech-deep`, `--beech-dark` | Unpainted toy wood, wood in shadow, holes cut into wood |
| `--tomato`, `--sun`, `--leaf`, `--cobalt`, `--orange`, `--sky` | Toy paints (and their `-deep` shades) |
| `--tomato-ink`, `--tomato-base` | Primary button face (5.3:1 with white) and its side face |
| `--shade` | Contact shadow under each toy |
| `--scrim` | Dialog backdrop |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |
| `--r-block`, `--r-unit`, `--r-cubby`, `--r-label`, `--r-dialog` | Radii of blocks and buttons, the unit, a cubby, paper labels, the membership card |
| `--block-depth` | How far a block's side face shows below it |
| `--font` | Fredoka and fallbacks |
| `--t-xs` ... `--t-xl`, `--t-num` | Type scale, 13px to the fluid 42-76px H1; 34px numerals |
| `--s-1` ... `--s-9`, `--gutter`, `--container` | Spacing scale (4 to 104px), side gutter, 1320px max width |
