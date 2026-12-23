---
title: Weigh-in
section: crud
subject: Fennick Road Vets (fictional), a two-vet surgery whose nurse and receptionist keep Thursday 22 October 2026's patient list at the front desk and weigh every animal on arrival.
aesthetic: "The clinic's weighing scale from a hand's width away: a white dial so close that it runs off the top, the right and the bottom, on bandage lime, with a level red needle the patient's name stands on. The day's list is plain and white beside it."
mode: light
style: professional
fonts:
  - "Reddit Sans Condensed (Google Fonts, 400 to 700): numerals on the dial, the reading, patient names and weights"
  - "Reddit Sans (Google Fonts, 400 to 700): owners, reasons, labels and the form"
js: "Plain JavaScript: create, edit, delete and undo in sessionStorage, search, sort and filter, and a dial whose face turns to the chosen weight on one short spring. No libraries."
libraries: []
tags: [records, veterinary, clinic, appointments, weight, dial, spring-scale, needle, inline-svg, dialog, inline-confirm, undo, session-storage, variable-font]
use_when:
  - A desk or counter list of animals, people or items where one measured number is read first and its trend matters (weights at a clinic, parcels at a depot, dough at a bakery).
  - Records are short and typed, there are tens rather than thousands, and staff work through them in time order on one day.
  - You want a CRUD screen with one memorable object, an instrument that shows the value of the selected record, and quiet controls around it.
avoid_when:
  - There is no single measured quantity. Without it the scale is decoration.
  - The list runs to hundreds of rows or needs paging, bulk edits or column filters. Use a data table.
  - Dark, dense operations dashboards. The design depends on a white page, a white dial and one bright ground.
---

## Why it works

**The one bold idea: you are standing over the scale.** The dial used to be a gauge in a card. Now only a slice of it fits in the window, with numerals the size of a hand. The needle stays level and the face turns behind it, so the figures around the weight are always the ones in view.

- **The needle is the layout.** The patient's name stands on it and the reading hangs from it. Beneath are the last weights, with today's as a red dot.
- **Lime ties the two halves.** The chosen row in the list is the same lime and runs into the dial's ground, so the eye goes from Duchess in the list to Duchess on the scale.
- **Compare by pointing.** Move over another patient and a dashed needle shows where they would read, with one sentence giving the difference.
- **The list is quiet.** No cards, chips or badges: time, name, reason, weight. Names and weights share the large condensed face so both columns can be scanned. Overdue vaccines are bold; "Handle with care" is the one orange label.
- **Sort and show are words,** underlined when active.

## Do not touch

- **The dial is cropped on purpose.** Keep the hub on the right edge; never shrink it until it fits.
- **Red is the needle** and today's weight. Errors and deleting use the darker `--alarm`.
- **The scale changes range** (1, 2, 5, 10, 20, 50 or 100 kg) like a clinic scale. `RANGES` and `readText` keep its precision honest.
- **The last weight is this visit's weight.** The record rules enforce it.

## Motion

Choosing a patient swings the face to the new weight with one overshoot in 0.85 s, the reading counting with it; a new choice interrupts it. A row you just saved is orange for a moment. Reduced motion sets the dial at once.

## Lineage

Round 1, restyled in Round 2 (December 2026), from the round-dial scales in consulting rooms.

Art direction pass, December 2026: the dial was enlarged until it cropped, the chips became words, and GSAP, Flip and Lenis were removed.

## Adapting

1. **Anything weighed or measured**: parcels, babies, boat loads, tyre pressures. Change `SPECIES`, `SEED`, `RANGES` and `readText`.
2. **Real dates.** `CLINIC_DAY` is fixed so the sample is stable; use today's date.
3. **Colour**: `--lime` can be any light, strong colour that holds `--ink` at 7:1. Keep the dial white.
4. **The dial's drawing** is static SVG in a 640 by 560 box; the text on it is sized in container units, so it scales with its column.
5. **Below 1000px** the list is the screen. Over it stays a slim cut of the dial, just the needle, the name and the weight; choosing a row opens the whole chart above the list and "Back to list" closes it.
6. **Numerals never get cut** by the panel: `fadeNums` lets them go before they reach its edge, at any height.

| Token | Role |
|---|---|
| `--lime` | Ground of the dial, chosen row, head of the form |
| `--ink`, `--ink-2`, `--ink-3` | Text; quiet text on white; quiet text on lime |
| `--needle`, `--alarm`, `--sticker` | Needle; errors and delete; care label |
| `--paper`, `--line` | Page and dial; row rules |
| `--font-cond`, `--font` | Names and numbers; everything else |
| `--fs-name`, `--fs-l`, `--fs-h` | Names, weights, title |
