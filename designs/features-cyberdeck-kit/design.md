---
title: Cyberdeck kit features that assemble on scroll
section: features
subject: Moth-1, an open-hardware cyberdeck kit (a pocket Linux computer you solder yourself) by Dusklight Labs, a two-person workshop in Tallinn, sold as six modules for EUR 289 with a reservation form.
aesthetic: "A page of green solder mask with one large isometric pixel drawing of the kit. It starts taken apart, then builds itself module by module as the text goes by, and ends on a field of plated gold."
mode: dark
style: retro
fonts:
  - "Silkscreen (Google Fonts): the title, step numbers, module names and the price, in the lettering printed on circuit boards."
  - "Schibsted Grotesk (Google Fonts, 400 to 800): headings, copy, form."
js: "Draws six modules once in isometric pixels, moves them to the step being read in seven frames, and runs the reservation form (nothing is sent) and the bill of materials dialog. No libraries."
libraries: []
tags:
  - "hardware"
  - "kit"
  - "isometric"
  - "pixel-art"
  - "exploded-view"
  - "steps"
  - "sticky"
  - "dialog"
  - "form"
use_when:
  - "A product made of parts that go together in a real order (a kit, furniture, an instrument, a machine)."
  - "Four to eight features that are physical things and can be drawn."
  - "The price and one reservation or order form close the page."
avoid_when:
  - "Features that are services or ideas; there is nothing to stack."
  - "More than eight parts: the stack grows taller than the window."
  - "Brands that need photographs of the finished product first."
---

## Why it works

**The one bold idea: the features are the assembly.** One drawing stays beside the text. In the first window the deck hangs in the air in four layers; from step 1 it is built from the sled up, and each feature arrives above the place where it is soldered.

- **The drawing carries the detail.** Two orange cells, a blue compute module with its shield, forty gold pins, forty-eight keys with two orange spaces, a terminal with a moth, an antenna. Nothing is a labelled box.
- **The board is clean.** No traces run behind the words; the green is flat, and dashed assembly lines appear only between the parts they join.
- **Text is small, picture is large.** The title sits low in the left column with the space above it left empty; the drawing takes two thirds of the window.
- **Numbers belong to the build.** 1 to 6 are the order of the bags in the box, so the big figures are instructions.
- **Gold closes it.** Price, facts and the reservation sit on one flat field of the colour of the contacts.
- **Cheap.** Each module is painted once on its own sheet; a step moves seven frames of image copies and then nothing runs.

## Do not touch

- **Units.** The deck is 150 by 76 units, one art pixel to a unit; `at` is the only place where three dimensions become two.
- **Painter's order.** `MODS` is drawn in build order, which is also back to front; keep new parts in that order.
- **`goal` is the choreography:** 0 is taken apart, 1 to 6 hover the module being read, 7 is finished.
- **Steps are read, not hijacked.** The page scrolls natively; the drawing follows the last step above the reading line.
- **The list is complete without the drawing,** which is hidden from assistive technology.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Module arrives | All modules move to their heights for the step, the new one from 40 pixels above | A step crosses the reading line | Seven frames in 0.32 s | Placed at once |
| Deck taken apart or back together | Hard cut, the drawing changes size | Between the intro and step 1 | Instant | Same |
| Buttons, switches, links | Colour swap | Hover, focus | Instant | Same |

## Adapting

1. **Your parts.** Write one `draw` per module with `box`, `flat`, `front`, `side` and `dot`, and give it `z` (height when built) and `lift` (its layer when taken apart).
2. **Size.** Change `D` for another footprint, and the sheet size and origin with it.
3. **Assembly lines.** The corners for each step are listed in `draw`.
4. **Copy.** A heading of two lines, about 40 words, one line of figures per step.
5. **Colour.** `--mask` is the page and the shadow tone is mixed from it; `--gold` is the action and the last section.
6. **The form.** `check` holds the rules; nothing is sent.

| Token | Role |
|---|---|
| `--mask`, `--mask-lo` | Page, and the shadow under the deck |
| `--silk` | All text on green; the specification lines are bold, not paler |
| `--gold`, `--gold-hi`, `--ink` | Numbers, the action and the last section; hover; text on gold |
| `--fault` | Errors on gold |
| `--t-*`, `--gut`, `--tap`, `--max-w` | Type scale, side gutter, control height, content width |
## Lineage

Art direction pass, December 2026: the trace network behind the text and the block puzzle were removed for one isometric exploded drawing that builds itself; GSAP and Lenis removed; Handjet and Host Grotesk replaced by Silkscreen and Schibsted Grotesk.
