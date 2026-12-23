---
title: Flea-market stall stock book with a packed crate
section: crud
subject: "Lot 14, a two-person second-hand video game stall at the Sunday flea market in Bologna: the stock book where Ilaria and Teo add an item when they buy it, update it when they test or reprice it, and delete it when it sells."
aesthetic: "A wooden crate seen from above, edge to edge of the window, with every item of the stock drawn as a large pixel object (cartridges with label pictures, disc cases, consoles, pads) and a yellow price sticker on each; a paper stock book lies under it."
mode: dark
style: retro
fonts:
  - "Jersey 25 (Google Fonts). Display only: the heading, card titles, price stickers and totals."
  - "Figtree (Google Fonts, variable 400-800). Everything else, body 17px, labels 15px, tabular figures in the table."
js: Keeps typed records in sessionStorage (with an in-memory fallback), packs them first-fit into a ten-column crate grid, renders the crate, detail, stock book and totals, runs the add/edit dialog, delete with Undo and the self test, and adds the lamps-on load, the dialog swing and the scroll-stamped tally.
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [inventory, grid, packing, flea-market, games, table, dialog, form, tally]
use_when:
  - Records have a category that can honestly be turned into a size, so a packed grid shows the stock at a glance (stock, storage bins, shelf space, seats).
  - A small team keeps a session-length list of typed records and needs totals, sorting, filters and an undoable delete.
  - The brand has a physical, hand-made world (tags, string, crates, stickers) that can carry the micro-interactions.
avoid_when:
  - Thousands of records. The crate is a picture of a few dozen things; beyond about 60 tiles it turns into noise.
  - Records with no natural size or kind. Then the crate is decoration and the stock book table alone is the right design.
  - Light, corporate or finance brands. The rust ground and the pixel tiles are loud by design.
---

## Why it works

**The one bold idea: the stock is a picture of the stock.** The crate fills the window from edge to edge and holds 22 drawn things, each on 36 art pixels per cell. A record's kind decides the space it takes (1x1 cartridge, 1x2 disc, 2x2 console, 2x1 accessory) and the words in its name decide how it looks: "Racing disc in a cracked case" has a road on the cover and a crack in the plastic, "label torn" is torn, "end label faded" is faded.

- **One line of heading, then the crate.** Title, one sentence and the add button share a row; there is no legend and no side panel. What a tile is can be seen.
- **The price sticker is the only label on a thing.** Yellow means money and nothing else; a tick on the sticker means it was tested; a paper corner says how many.
- **The card.** Picking a thing up lays a paper card over the half of the crate the thing is not in, so the choice stays visible. On narrow screens the card follows the crate.
- **The stock book is paper.** A cream ledger from edge to edge under the crate, with a thumbnail of the same drawing on every line, so book and crate read as one list. On phones each record is two lines.
- **On a phone the crate slides sideways** with cells of 66px, big enough for a thumb. A paper tab with an arrow sits on the cut edge, slides it along and turns round at the end.
- **Cheap to run.** Each drawing is painted once into a small canvas, kept in a cache and copied after that; nothing runs between interactions.

## Do not touch

- **The packer and its tests.** `pack`, `placeItem`, `unplaceItem`, `firstFit`, `fits` and `moveItem` are pure; `runSelfTest()` must keep logging `SELFTEST PASS` at `#selftest`.
- **Size is kind.** Four kinds, four shapes, 36 art pixels to a cell.
- **Yellow is money,** plus the button that puts money in the crate.
- **Names draw the pictures.** `SCENES` keys are matched against the item's words; a hash of the id fills in what the words leave open, so a new record always gets a picture and always the same one.
- **Hard cuts.** The deal, the tag and the sticker are stepped; do not soften them into fades.
- **Paper areas remap the tokens** (`.detail`, `.book`), so components inside need no variants.

## Motion

House stepping: hard cuts on a visible frame rate (25 to 80 ms), `steps()` and `visibility` delays in CSS, `gsap.timeline().set()` frames in the script; nothing larger than a few pixels eases. Lenis runs on `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`, `lenis.on('scroll', ScrollTrigger.update)`); the load waits for the fonts (raced with 1.5 s) and a visible page. Everything is inside `gsap.matchMedia` (motion / reduce); the cleanup removes the ticker, Lenis, the ScrollTrigger, the ResizeObserver and pending calls. Presses and touch chalk are held in plain JavaScript in every mode.

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Lamps come on | Tokens swapped to two rust tones (`--unlit-hi`, `--unlit-lo`) per element half | Load, after fonts and a visible page | Whole section unlit, then the left half cuts to colour after `--d-unlit` 0.4 s, the right half `--d-lamp` 0.15 s later; two cuts, no flash | Lit from the start |
| Tidy the crate | CSS `deal` keyframe, `visibility` from hidden, 1 ms steps(1) | Tidy the crate, any sort change, Reset | Empty for `--d-clear` 0.12 s, then one tile every `--d-deal` 0.025 s in sort order (22 tiles in about 0.67 s) | Instant |
| Tile dealt in | Same keyframe on one cell | After add, edit or Undo | Hidden for 0.12 s, then cut in with its tag hung | Instant |
| Price tag | `visibility` with a transition delay | Hover (fine pointers), keyboard focus on a tile, selection (pinned); touch: a tap selects | String 22 px at once, the paper tag `--d-tag` 0.08 s later; hangs from the top-right corner, flipped to the left near the right wall | String and tag at once |
| Tally stamped | ScrollTrigger scrub on the tally, start top bottom, end top center | Scroll | Marks shown = floor(progress x count), one at a time, hard cuts; the figure is always the true number | All marks shown |
| New and struck marks | Re-render of the tally | Add (a new mark), delete (the last mark struck in fault red until Undo or the next change) | Instant | Instant |
| Button sticker | CSS `stamp` keyframe, steps(1, end) | Hover, focus-visible, and on press (touch and keyboard equivalent) | 8-point stepped star at half size for 0.07 s, then full size (`--d-stamp` 0.14 s), overlapping the top-right corner; the face swaps to its pair (yellow to pale yellow, outline to paper, fault outline to fault) | Full size at once |
| Till flag press | Class `is-down` held at least `--d-hold` 0.14 s from pointerdown, Space or Enter | Press | A paper flag on a 6 px stem pops up above the top edge; the face inverts to rust-deep with the hue as ink | Same (a state, not motion) |
| Chalk lines | Two canvas-drawn 3 px images per link, generated once from a seed of its text | Hover, focus-visible; touch: press, held `--d-chalk-hold` 0.2 s | First jagged 2 px line at once, the second 3 px below it `--d-chalk` 0.06 s later; the rest underline hides while chalked | Both at once |
| Field tag tied on | `visibility` with a delay | Focus in a field | Twine string through the hole, then the knot `--d-knot` 0.07 s later; reading beside the field updates on input | Both at once |
| Error line | Text in a reserved line, fault bar under the tag | Blur with an invalid value, submit | Instant; cleared as soon as the value is valid; focus moves to the first bad field | Instant |
| Dialog hung on a peg | `gsap.timeline().set` rotation from the top-left corner | Add an item, Edit; Close, Escape, backdrop, Close without saving | Opens at 4°, 2°, level, `--d-peg` 0.07 s apart; closes at 2°, 4°, then gone. Lenis stopped while open; a forced close is settled | Instant |
| Success | Plain JS, then the tile deal and tag | Valid submit | Dialog closes, tile dealt with its tag hung, tally mark, status line with figures, focus on the detail heading | Instant |
| Tile lifted and held | Class `is-held`: the tile translated 4 px left and 6 px up over a hard `drop-shadow` in `--scrim`, CSS `steps(2, end)`; the face runs a `shiver` keyframe (1 px right, down, left, up, `steps(1, end)`, infinite) | Drag past 4 px (mouse, pen) or a `--d-grab` 0.25 s hold (touch); the cell then follows the pointer in whole pixels | Lift `--d-lift` 0.08 s; one shiver round `--d-shiver` 0.16 s, only while held | Lifts at once, no shiver |
| Landing mark | A `.drop` block on the floor's grid, clamped to the floor | While dragging | Paper 2 px inset outline where it fits; fault outline and hatch where it overlaps or runs out of the crate; hidden when wholly outside | Same (a state, not motion) |
| Dropped | Fits: layout updated and the crate re-rendered (a hard cut, nothing travels); does not fit: class `is-back`, the cell's transform cleared through `steps(4, end)` | Release; pointercancel always goes back | Back in `--d-back` 0.16 s; status line "Moved ... to row 3, column 7." | Instant |
| Delete and Undo | Plain JS | Delete, then Delete it (asks first); Undo | Tile removed leaving a gap, last tally mark struck, status with Undo focused; Undo puts it back in its own space | Instant |
| Thing picked up | `translateY(-4px)`, no transition | Hover, selection | Instant | Same |

## Adapting

1. **Find the size in your records.** The crate is right only when a category can honestly be a size. Rename `KINDS` and keep at most four shapes.
2. **Draw your things.** `drawItem` has one branch per kind and `block`, `disc` and `into` as tools; `SCENES` holds the label pictures. Light comes from the upper left.
3. **Replace the records.** Edit `SEED` and the parser limits; keep a message for every rule. Change `KEY` so old session copies are not read.
4. **Colour.** `--rust` and its two tones are the wood, `#FBF1E2` the paper, `--price` money. Recompute the unlit pair so the heading stays readable before the lamps come on.
5. **Copy.** One heading of about 20 characters and one sentence; buttons say what happens.
6. **Retime.** Every duration is a `--d-*` token on `:root`.
## Lineage

Art direction pass, December 2026: the packed grid of flat coloured tiles beside a legend became a full-width crate of drawn objects with a paper stock book; Handjet and Host Grotesk replaced by Jersey 25 and Figtree.
