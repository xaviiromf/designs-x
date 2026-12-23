---
title: Aisle 14 bins and pallets
section: crud
subject: The night-shift record for Aisle 14 at Sowerby Ridge Distribution, a fictional regional warehouse in West Yorkshire that supplies 38 motor-factor branches; 6 bays by 4 levels of pallet racking plus a 4-slot staging lane at Dock 3.
aesthetic: "The front of a pallet rack at full size: gentian blue steel, orange beams that double as load meters, big kraft cartons, painted level letters. The rack ends on its last upright, on the page margin. One accent, orange."
mode: dark
style: technical
fonts:
  - "Hubot Sans (Google Fonts, variable wdth 75-125, wght 200-900), the only family: wdth 125 / 800-900 for the title and level letters, wdth 75 / 760 for codes and carton numbers, wdth 100 for text and interface"
js: "Session-only CRUD for pallets in one racking aisle: typed validation, sortable and searchable list with details, edit and cancel, delete with confirm and stacked undo, reset; pallets move between bins by drag, tap or keyboard with beam-capacity checks; sessionStorage with in-memory fallback; GSAP + Lenis choreography; runSelfTest() on #selftest."
libraries: ["GSAP 3.15 (ScrollTrigger, Flip, ScrambleTextPlugin, CustomEase)", "Lenis 1.3.26"]
tags: [warehouse, logistics, racking, pallets, inventory, drag-and-drop, capacity, dialog, undo, session-storage]
use_when:
  - Records live in physical places with a capacity, such as bins, shelves, bays, lockers, parking spaces, cold-store slots or berths.
  - Moving a record from one place to another is the main job, and some moves must be refused (weight, size, temperature, hazard class).
  - The team works at night or in a dim control room, and a dark tool fits.
  - The page can carry a scripted, choreographed section (detailed tier).
avoid_when:
  - Records have no location, or the locations do not form a grid you can draw. Use a plain table CRUD.
  - Hundreds of places. The elevation stops being readable after about 40 bins per aisle.
  - The data must persist or be shared between people. Everything stays in one browser tab.
  - A light, editorial page. The ground is a chosen racking blue, and the design depends on it.
---

## Why it works

**The bold idea: you move a pallet onto a beam, and the beam answers.** The rack is the page. It starts at the dock line on the left and runs out of the window on the right, with the beams of the next bay cut by the edge.

- **Bins large enough to work from.** Carton numbers are up to 56px, printed on the box, because the number is what a picker looks for. The bin code sits on the beam below, once.
- **The dock is where the work starts,** so it stands first, outside a painted dashed line. Everything moves from left to right.
- **One accent.** Orange is steel that carries load: the beam and its meter. Hold is a black and white tape and a printed word, not a second colour.
- **Level letters are painted signs,** Hubot Sans at its widest and blackest, with the rating under each.
- **Receiving happens on a pallet too.** Beside the fields stands the pallet being booked in, on a beam, and its label fills in as you type: plate, product, cases, weight, date, hold. The beam fills with the weight. Next to it is the whole aisle, small, with each free place a button that sets "Put it in"; places that cannot take the weight say "Over".
- **One rule moves everything.** `canPlace(pallet, bin, list)` checks that the bin is empty and the weight is within the rating. Drag, tap, keyboard, the form, the small rack and undo all call it.
- **Numbers are generated, never typed.** The tally is computed from the records.
- **On phones the bins stay large** and the aisle scrolls sideways under its level letters, which stay put.

## Do not touch

- **`canPlace` is the only move rule.** Do not add a check in one route (for example, drag) without moving it into `canPlace`, or the routes drift apart.
- **Integer tenths of a kilogram** for weights and sums. Never store or add decimals.
- **Orange only on beams, meters and the changed-row bar; white for actions.** Hold is tape and a word. If you add a state, give it a pattern or a word, not a hue.
- **The dock comes before the rack in the DOM,** as it does on screen, so the focus order follows the picture.
- **Only below 600px does the rack scroll sideways.** Above that it must fit, or a pallet dragged to the dock is clipped by the scroller.
- **Text is never hidden.** `html.intro` hides only uprights, beams and pallet bodies, and only with `prefers-reduced-motion: no-preference`. The scramble runs on one label per drop, the label strip is `aria-hidden`, and the pallet button's `aria-label` carries the real licence plate.
- **The readout mirrors the scanner tag.** Every word the tag shows also goes to the visible, polite readout under the rack, so touch, keyboard and screen-reader users get it. Move results go to the readout. Saves, deletes, undo, reset and filter counts go to the separate `#live` region.
- **Dialogs and undo bars animate opacity, not autoAlpha.** `visibility: hidden` on the first frame would stop focus from landing in the dialog or on the Undo button.
- **`#rows { overflow: clip }`** keeps rows that travel during a reflow from flying over the form.
- **The list switches to two-line rows below 900px** (LPN, Hold and bin on the first line; product and weight on the second, with weight right-aligned under the bin), and the "Sort by" select replaces the column headers, with both directions for every column so a header sort never leaves it blank. The seven-column grid needs about 816px, so a lower breakpoint brings back horizontal scroll.
- **`TODAY` is the real date, never earlier than 2026-10-22** (the newest seed), so received dates up to today are accepted and "Days in aisle" is live. The self-test only uses dates that hold on any later day.

## Motion

All JS motion runs inside `gsap.matchMedia` with `motion` (no-preference), `reduce` and `fine` ((hover: hover) and (pointer: fine)) conditions. Lenis runs from `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`). It stops while a dialog is open and is destroyed in the cleanup, which also restores `lagSmoothing(500, 33)`, removes every listener and kills the follower's quickTo tweens. Effects go through an `fx` object whose defaults are instant, so every flow works with the motion layer removed. Durations are `--d-*` tokens. GSAP eases mirror the CSS ones: expo.out = `--ease-out`, power3.out = `--ease-release`, power2.out = `--ease-press`. The custom ease is `CustomEase.create('lower', 'M0,0 C0.25,0.1 0.35,1 0.7,1.1 0.82,1.13 0.9,1 1,1')`. The plan's path had a dangling control pair, so it was fixed to a valid cubic with the same decelerate, sink and settle.

| What | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Toolbar links and Reset rise from 40% opacity | LD8 | load (fonts ready, 1.2s fallback) | y 6 to 0, 0.4s expo.out, stagger 0.06, at 0s | none |
| Uprights rise from the floor | SC16 | load | scaleY 0 to 1, 0.6s, stagger 0.05, at 0.1s | static |
| Beams draw, level A first | SC16 | load | scaleX 0 to 1, 0.7s, 0.08s per level plus 0.025s per bay, at 0.35s | static |
| Pallets lowered, A to D, then the dock slides in | custom "lower" | load | each load appears solid (opacity set to 1 at its start), then y -40 to 0, 0.5s, 0.5s spread across all loads from 0.75s; its beam dips 0.75px and springs back (half the signature); dock x -16 to 0, 0.5s, stagger 0.08 at 1.15s | in place |
| Section spy and sliding bar under Rack, Pallets, Receive | NV6, NV4 | section crosses 50% of the viewport; hover (fine) and focus-visible preview | x and scaleX, 0.4s power3.out (0.35s for hover) | jumps |
| Section links glide and focus the heading | NV6 | click | `lenis.scrollTo`, 1.0s expo-out, offset by the toolbar | native jump |
| Toolbar rule when stuck | SC16 | sentinel passes the top | scaleX 0 to 1, 0.5s expo.out, reverses | static when stuck |
| Table row rules draw | SC16 | table at top 85%, once | scaleX, 0.8s expo.out, stagger at most 0.025 (1s cap) | static |
| Totals tween on change | SC13 | a move, receive, edit, delete, undo or reset | 0.45s power2.out from the old value; filter counts 0.3s | final values |
| Scanner tag follows the pointer over the rack | CU1 | fine pointer over the rack | quickTo x/y 0.35s power3, 16px offset, flips at the rack edge; text rolls in yPercent 100 to 0, 0.25s | none (readout only) |
| Crosshair: level beams, bay uprights, bin code underline | CSS | pallet hover or focus-visible; table row hover or focus | 0.25s | instant |
| Pallet and button press | MI1 | press | scale 0.97 in 0.12s, release 0.45s power3.out (CSS `scale`, composes with GSAP transforms) | none |
| Pick-up and carry | CD4 | mouse or pen moves 6px after press | lift scale 1.04 plus shadow 0.25s; follows with quickTo 0.15s; tilt clamp(-8, 8) from pointer velocity, quickTo 0.2s, settles after 80ms still; bounded to the rack and dock; Lenis stopped until the drop; Escape, window blur and pointercancel send it home | follows, no lift or tilt |
| Beam preview under the hovered bin | signature | drag over an empty bin | scaleX to weight over rating, 0.3s expo.out; over the rating it turns red and runs past the upright, up to 1.25 times the beam | instant |
| Landing | signature, Flip, TX4 | drop, tap a target, Enter on a target, Send to dock 3, form save | Flip 0.3s (drag) or 0.7s power3.inOut; lower 0.5s; beam y 0 to 1.5px in 0.1s, back with elastic.out(1, 0.5) in 0.45s; meter 0.4s expo.out| instant place |
| Refused drop | signature | drop on an occupied or overweight bin | pallet home 0.45s power3.out; beam flashes over-red once, opacity 1 to 0 in 0.6s; the readout says what happened and where it fits ("LP-004190 (846.0 kg) is too heavy for 14-02-D, rated 800 kg. It went back to dock 3. Levels A to C take it.") | text only |
| Keyboard target marker | NV4 | arrow keys in pick-up mode; arrows stay on the same level or bay when there is a free bin there | dashed frame travels x/y 0.2s power3.out | jumps |
| Empty-bin targets | CSS clip-path draw | hover; always drawn on touch | 0.25s | instant |
| Selection, undo and dialog buttons | HV4, MI1 | pointer enters (fill from that side, leaves by the exit side); focus-visible fills | 0.3s in, 0.2s out | colour change |
| Reset sample aisle, Cancel edit | HV2 | hover, focus-visible | underline sweeps in from the left and out to the right, 0.3s | static underline |
| Filter pill | NV4 | change, hover (fine), focus-visible | clip-path inset, 0.4s power3.out | jumps |
| Row reflow on search, filter and sort | CD5 | debounced input (120ms), filter change, sort | Flip 0.6s power3.inOut, stagger 0.01, leaving rows fade 0.25s. Rows that would cross more than three rows fade in where they land (search and filter only), and rows travel inside a clipped tbody | instant |
| Sort arrow | CSS | direction change | rotate 180deg, 0.3s | instant |
| Changed-row edge bar | state change | add, save, move, undo | orange bar scaleY 1 to 0, 1.6s | shown 2s, then removed |
| Search and form focus rule | MI4 | focus | bottom rule scaleX 0 to 1, 0.3s | instant |
| Label, beam and small rack follow the form | signature, `mirror()` | typing, or choosing a place in the list or the small rack | text at once; beam meter 0.45s ease-out | instant |
| Field errors | MI4 | invalid submit | grid-template-rows 0fr to 1fr, 0.25s; no shake | instant |
| Hold checkbox tick | MI4 | check | stroke-dashoffset 1 to 0, 0.3s; 0.12s out | instant |
| Submit label and form heading | MI2 | save; edit or cancel | "Received" or "Saved" for 1.2s, 0.35s; heading 0.3s | instant |
| Received pallet arrives | custom "lower" | rack next in view | appears solid, y -40 to 0, 0.5s | in place |
| Show it in the rack | NV6 | link | Lenis glide, focus the pallet, pulse scale 1.04 yoyo 0.25s | focus ring only |
| Details and confirm dialogs | CD7 | open, close, Escape, backdrop click | opacity, y 12, scale 0.98, 0.45s expo.out; out 0.25s; bottom sheet (yPercent 100) below 600px; backdrop 0.3s | instant |
| Undo bars | D3 | delete, undo, dismiss | yPercent 100 to 0, 0.35s; out 0.25s | instant |

Touch: there is no drag in a scrolling page. `touch-action: none` is set on pallets only for a fine primary pointer (mouse or pen), so a finger on a pallet still scrolls the page. Tap a pallet to pick it up, tap "Move here" (or "Too heavy", which explains the refusal), and the same landing plays. There is no follower and no hover preview; buttons fill on `:active`. Load order: the libraries are deferred, and the inline script sets `html.js` and `html.intro` (the hidden rack structure, only with no-preference) before first paint. A 2s timer releases `html.intro` if the libraries are slow, and once it has fired the load sequence is skipped, so a late library never blanks and replays the rack. If they fail, `html.js` is removed and every flow keeps working with instant changes.

## Adapting

1. **Tokens first.** Change `--shed`, `--deck`, `--deck-2` (the building), `--upright` (the frame colour your racking really uses), `--beam` (the beam colour, also the load meter), `--kraft`, `--kraft-seam` and `--kraft-ink` (the load), `--label` (location labels and actions), `--hold` (your floor-marking colour) and `--over`. Keep text at 4.5:1 or better on `--shed`, `--deck` and `--deck-2`, and upright lines at 3:1 on `--deck` at their idle opacity. To swap the family, pick one with a width axis and working `tnum` and keep the `--wd-*` roles; without a width axis, use a separate condensed face for `.code` and its siblings.
2. **Your aisle.** At the top of the script: `BAYS` (match `--bays` in CSS), `LEVELS` (top to bottom), `RATING` (per bin, in tenths of a kg), `DOCKS` and `DOCK_RATING`, `MIN_T`, `MAX_T` and `MAX_CASES`. Bin codes are built as `14-BB-L`; change the prefix in `RACK` for another aisle. `SEED` rows are `[lpn, product, cases, 'kg', received, hold, bin]`; keep one pallet that a level refuses so the rule shows. Bump the version in `KEY` when the record shape changes.
3. **Another kind of place.** Rename the copy (bins, beams, dock) and keep the model. Capacity can be anything comparable: replace `tenths` and `ratingOf` with volume, temperature class or slot size, and `canPlace` still decides everything.
4. **Retime or remove motion.** Retime with the `--d-*` tokens (load sequence, lift, drag, follow, travel, drop, lower, scramble, return, flash, reflow, count, dialog, undo, edge) and the `--dur-*` tokens for CSS transitions. To drop an effect, delete its override in the motion layer: `fx.land`, `fx.lift`, `fx.refuse`, `fx.reflow`, `fx.count`, `fx.follow`, `fx.arrive`, `fx.pulse`, `fx.flashRow`, `fx.dialogIn` / `dialogOut`, `fx.undoIn` / `undoOut` and `fx.scrollTo` all fall back to instant defaults. Removing GSAP and Lenis entirely leaves a working page with CSS transitions, tap-to-move and native scroll.
5. **Real backend.** All changes pass through `createPallet`, `updatePallet`, `removePallet`, `restorePallet` and the `p.bin = code` line in `tryMove`, each followed by `save()`. Replace `store` with fetches, await the server before `render()`, and repeat `validateRecord` and `canPlace` on the server. Run `#selftest` after any change to a parser, the move rule or the seeds.

| Token | Role |
|---|---|
| `--shed` | Page ground, the cladding under high-bay LEDs; text on white buttons |
| `--deck`, `--deck-2` | Rack back, panels, dialogs, inputs; row hover, filter pill, undo bars |
| `--upright` | Uprights, bay numbers, toolbar rule when stuck |
| `--beam` | Beam lips (100%), beam web (22% in `--shed`, 45% on the crosshair) and load meters (100%) only |
| `--kraft`, `--kraft-seam`, `--kraft-ink`, `--timber` | Carton loads, seams, text on cartons, pallet deck boards |
| `--label` | Text, primary buttons, outlines, focus ring, scanner tag |
| `--muted` | Secondary text, field borders |
| `--over` | Overload preview, refused flash, errors, Remove buttons |
| `--fill`, `--scrim`, `--lift`, `--rule` | Primary hover fill, dialog backdrop, pick-up shadow, row rules |
| `--font`, `--wd-code`, `--wd-body`, `--wd-sign` | Hubot Sans; font-stretch 75%, 100%, 125% for codes, body and signs |
| `--fs-xs` to `--fs-xl`, `--fs-2xl`, `--fs-no` | 15, 17, 18, 22, 28px; fluid H2 32 to 76px; carton number 28 to 56px |
| `--w-*`, `--lh-*`, `--tr-code` | Weights, leading, +0.02em tracking on codes |
| `--sp-1` to `--sp-8`, `--gutter`, `--max` | 4 to 72px spacing; 16 to 44px gutter; no maximum, the rack bleeds |
| `--r-pallet`, `--r-control`, `--r-dialog` | 2, 6, 10px radii by hierarchy |
| `--bays`, `--axis`, `--bin-h`, `--beam-h`, `--upright-w`, `--toolbar-h` | Rack geometry (bins 90px tall below 600px, 104 to 152px above) |
| `--dur-*`, `--ease-*` | CSS transition durations and curves |
| `--d-*` | GSAP durations read by the motion layer |

## Lineage

Art direction pass, December 2026: the same rack, drawn larger and lit. Bins grew by half, the ground went from night navy to gentian blue, yellow left, and the level loads are readable from the aisle. A later pass put the pallet, its label and a small rack beside the receive form.
