---
title: Swim school badges on a towel
section: features
subject: Harbour Baths Swim School, a fictional children's swim school teaching ages 3 to 11 in a Victorian baths' warm learner pool and main pool, in seven badge stages, small groups and ten-week terms.
aesthetic: The seven stage badges drawn as woven cloth patches with overlocked (merrowed) edges, sewn onto a white terry towel with woven coral hem stripes, on pale pool tile with lane-rope dividers; DynaPuff's puffy letters stand in for satin-stitch embroidery.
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

**The one bold idea: the levels are the badges themselves.** Children's swim schools award a cloth badge for every stage, and families sew them onto towels and swim bags. The seven stages here are drawn as those patches, each a different shape and cloth colour, with a thick overlocked edge in a contrasting thread, a satin-stitch sheen and a puffy embroidered numeral and motif (bubbles, kicks, a fish, 10 m, 25 m, waves, 100 m). They sit on the towel the child brings every week, so the whole row reads as one child's collection so far. Choosing a badge shows what a child must do to earn it, which is the question every parent asks first.

- **Playful from the objects.** The forms come from swimming kit, not from a rounded UI kit: patches, terry loops, a coral woven hem stripe, lane-rope floats as dividers, and a primary button shaped like a kickboard (rounder nose, squarer tail, a moulded edge along its bottom). Radii follow the object (default 4 avoided): 6px towel hem, 18px laminated stage card, 22px/10px kickboard, 10px form fields, and the badges' own shapes (circle, rounded square, shield, hexagon, rosette, oval, star). Nothing has a soft grey shadow: the stage card is a heavy 3px teal outline like a laminated poolside card, and the kickboard's depth is its moulded edge.
- **Colour.** Pale pool tile (#D6F1F0) with its grout grid, deep pool teal ink (#0E3A47). The badge cloths are the saturated thread colours of real woven badges (tomato, orange, sunflower, grass, royal blue, navy, gold), kept to the patches and the lane rope's red, white and blue floats. This is not default 12: the only blues are a royal badge, a navy badge and lane floats on a light tile ground, there is no purple and no cyan on dark. Secondary text is a darker shade of the tile (#2C5F66, 6.0:1), and on white a teal grey (#4A6B70, 5.8:1).
- **Facts a parent can act on.** Each stage card lists four things the child can do, written as a teacher would tick them off ("Surface dives to touch the floor at 1.2 metres"), plus group size, pool, depth, water temperature and how long the stage usually takes. The three other features are equally concrete: four children to a teacher in the water up to Stage 3, a warm gallery behind glass, and a free trial with the price per lesson.
- **Structure is information.** The lane ropes divide the features the way ropes divide lanes; on phones they turn horizontal between the stacked lanes. The stage numbers are a real sequence.
- **The trial flow lands on a badge.** The form asks what the child does in the water today, then answers with the starting stage, drawn as its badge, the slot and the teacher, and what to bring (a swim nappy only for three-year-olds). "Change the answers" goes back with everything kept.

## Do not touch

- **Seven badges, seven shapes.** Shape and cloth colour tell the stages apart before the numeral is read; two stages must never share both. Keep the merrowed edge (`.merrow` plus the dashed `.merrow-st` stitch layer) and the satin pattern; without them the patches read as flat icons.
- **The towel holds the row.** Badges sit inside `.towel`, with the woven hem stripes top and bottom. On narrow screens they wrap four and three, centred, never into a sideways scroller.
- **Selection is shape plus label.** The chosen badge grows a little and tilts; its name label turns to a filled teal pill. It never relies on colour alone. `aria-pressed` on each badge button and `aria-live` on the stage card keep it announced. Arrow keys move along the row and change the card at once: a `kbd` class on the row switches the badges' transition off until the next pointer press, so keyboard selection never travels.
- **Dialog.** Native `showModal()`; Escape, the backdrop, Close, Not now and Done all close it and return focus to "Book a free trial swim". Errors are inline `role="alert"` text tied with `aria-describedby`, and focus goes to the first field in error.
- **Simple tier.** No library. Hover and press responses are CSS transitions under 200 ms with a small overshoot (a press may bounce; nothing eases in), switched off under reduced motion. The dialog fades in for 0.2 s with `@starting-style`. There is no ambient motion.

## Lineage

Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection.

## Adapting

Swap the stages first: names, the four can-do lines, class, pool and time per stage live in `STAGES` in the script and in the seven badge buttons. Redraw a motif per badge if the activity is not swimming (a belt knot, a treble clef), keep the numeral. Then map brand colours onto the cloth tokens; keep every cloth dark or light enough that its numeral thread contrasts (navy thread on sunflower, orange and gold; white on the rest).

| Token | Role |
|---|---|
| `--tile`, `--grout` | Page ground and its tile joints |
| `--ink` | All text, the stage card outline, the selected label |
| `--ink-soft`, `--ink-soft-paper` | Secondary text on tile and on white |
| `--towel`, `--terry`, `--hem` | Towel and stage card, terry loops, woven hem stripe and text-button underline |
| `--foam`, `--foam-edge` | Kickboard button and its moulded edge |
| `--tomato`, `--orange`, `--sun`, `--grass`, `--royal`, `--navy`, `--gold`, `--thread-white` | Badge cloths and threads |
| `--float-red`, `--float-white`, `--float-blue` | Lane rope floats |
| `--scrim` | Dialog backdrop |
| `--error`, `--error-ink` | Invalid field border and error text |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |
| `--r-towel`, `--r-card`, `--r-kick`, `--r-field` | Radii of the towel, stage card and dialog, kickboard, fields |
| `--font-puff`, `--font-text` | DynaPuff and Mulish with fallbacks |
| `--t-xs` ... `--t-xl` | Type scale, 13px to the fluid 34-58px H2 |
| `--s-1` ... `--s-9`, `--gutter`, `--container` | Spacing scale (4 to 104px), side gutter, 1240px max width |
