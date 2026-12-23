---
title: Swim school badges on a towel
section: features
subject: Harbour Baths Swim School, a fictional children's swim school teaching ages 3 to 11 in a Victorian baths' warm learner pool and main pool, in seven badge stages, small groups and ten-week terms.
aesthetic: "A pool seen from above: blue water, a real-looking lane rope across the whole screen, and a white terry towel laid over the edge with seven big sewn patches. Inflatable lettering in white on the water."
mode: light
style: playful
fonts:
  - DynaPuff (Google Fonts, variable wdth 75-100 and wght 400-700). Headings, the school name, badge numerals and badge names, the stage card title, buttons. H2 at wdth 90 / 600, badge numerals at wdth 100 / 700.
  - Mulish (Google Fonts, variable wght 400-700). Everything you read at length, at 400 for body, 600-700 for facts, labels and text buttons.
js: Swaps the stage card when a badge is chosen (click, or arrow keys along the towel), and runs the free-trial dialog with a validated form whose answers pick a starting stage and a trial slot, shown with that stage's badge and a way back to change the answers.
libraries: []
tags: [swimming, children, lessons, badges, levels, booking, dialog, form, svg]
use_when:
  - A children's activity with real graded levels and a physical reward for each (swimming, gymnastics, martial arts belts, music grades, scouting badges), where the progression is the main feature.
  - Parents are the reader and need concrete facts per level (group size, where, how long) more than adjectives.
  - The page cannot load GSAP; everything here is CSS and a little plain JavaScript.
avoid_when:
  - Adult or professional training, where embroidered badges would read as childish.
  - More than about nine levels; the towel row stops reading as a collection.
  - Levels with no tangible award; the badges would be decoration.
---

## Why it works

**The bold idea: the levels are the badges, sewn on the towel.** Children's swim schools award a cloth badge for every stage and families sew them onto towels. Here the towel lies over the pool edge from side to side, and the seven patches are the navigation, each about 200 px across.

- **One horizontal.** Water, lane rope, towel, hem stripe, water again. Every division on the page is a thing that crosses a pool from side to side.
- **Real surfaces.** The water and the terry cloth come from photographs. Rope and patches are drawn, with ribbed floats, satin stitch and overlocked edges, so they hold up next to them.
- **No boxes.** What earns the badge is printed on the towel under it: stage name, four things the child can do, class, pool and time.
- **Facts a parent can act on.** Each line is written as a teacher would tick it off ("Surface dives to touch the floor at 1.2 metres").
- **On a phone the towel slides sideways**, two patches and the edge of the third, and the stage stays directly under the finger.
- **The other features are three more lanes.** Below the towel the page looks down from the parents' gallery: four children kicking towards their teacher, one floating on their back, and a kickboard that is the booking button. Text sits in the deep water on the left, pictures in the bright water on the right.
- **The trial flow lands on a badge.** The form asks what the child does in the water today, then answers with the starting stage, drawn as its badge.

## Do not touch

- **Seven badges, seven shapes.** Shape and cloth colour tell the stages apart before the numeral is read; two stages must never share both. Keep the merrowed edge (`.merrow` plus the dashed `.merrow-st` stitch layer) and the satin pattern; without them the patches read as flat icons.
- **The towel holds the row.** Seven across from 980 px, four and three on tablets, a sideways strip on phones. The hem stripe is always the last thing on the cloth.
- **Selection is shape plus label.** The chosen badge grows a little and tilts; its name label turns to a filled teal pill. It never relies on colour alone. `aria-pressed` on each badge button and `aria-live` on the stage card keep it announced. Arrow keys move along the row and change the card at once: a `kbd` class on the row switches the badges' transition off until the next pointer press, so keyboard selection never travels.
- **Dialog.** Native `showModal()`; Escape, the backdrop, Close, Not now and Done all close it and return focus to "Book a free trial swim". Errors are inline `role="alert"` text tied with `aria-describedby`, and focus goes to the first field in error.
- **Simple tier.** No library. Hover and press responses are CSS transitions under 200 ms with a small overshoot (a press may bounce; nothing eases in), switched off under reduced motion. The dialog fades in for 0.2 s with `@starting-style`. There is no ambient motion.

## Lineage

A second pass (December 2026) replaced three text columns under the towel with the three drawn lanes.
Art direction pass, December 2026: the badge row and the outlined card became one towel across the page, over photographed water with a full-size lane rope.
Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection.

## Adapting

Swap the stages first: names, the four can-do lines, class, pool and time per stage live in `STAGES` in the script and in the seven badge buttons. Redraw a motif per badge if the activity is not swimming (a belt knot, a treble clef), keep the numeral. Then map brand colours onto the cloth tokens; keep every cloth dark or light enough that its numeral thread contrasts (navy thread on sunflower, orange and gold; white on the rest).

| Token | Role |
|---|---|
| `--deep` | Deep water under the photographs |
| `--ink`, `--ink-soft-paper` | Text and secondary text on the towel |
| `--towel`, `--hem` | Towel, woven stripe |
| `--patch` | Badge size |
| `--t-xs` ... `--t-xl` | Type scale, 14px to the fluid 46-136px title |
| `--s-1` ... `--s-9`, `--gutter` | Spacing scale, side gutter |
| `--foam`, `--foam-edge` | Kickboard button and its moulded edge |
| `--tomato`, `--orange`, `--sun`, `--grass`, `--royal`, `--navy`, `--gold`, `--thread-white` | Badge cloths and threads |
| `--scrim` | Dialog backdrop |
| `--error`, `--error-ink` | Invalid field border and error text |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |
| `--r-towel`, `--r-card`, `--r-kick`, `--r-field` | Radii of the towel, stage card and dialog, kickboard, fields |
| `--font-puff`, `--font-text` | DynaPuff and Mulish with fallbacks |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/water.webp` | Sunlit water from above, cropped, shifted from green to pool blue | balabanovic | CC BY 2.0 | https://www.flickr.com/photos/balabanovic/15156932662 |
| `img/terry.webp` | Terry cloth, a small area of a purple towel made into a repeating white cloth | F Delventhal | CC BY 2.0 | https://www.flickr.com/photos/krossbow/4640617646 |
