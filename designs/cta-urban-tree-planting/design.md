---
title: Rings of the Mercer Road plane
section: cta
subject: Eastfield Street Trees, a fictional volunteer group that plants street trees with the council each winter and needs people for three Saturday planting days.
aesthetic: A drawn cross-section of a felled street plane, 76 rings with real dry years and a storm in them and a ring counter's measuring line, laid on swept-paving grey; plane-wood tans and olive bark, heartwood-brown button, one grotesque.
mode: light
style: organic
fonts:
  - Karla (Google Fonts, variable wght 300-800 with italic), the only family. Headline 800 at -0.035em, ring years and day names 700 and 800 with tabular figures, body 400.
js: Keeps the sign-up button's label in step with the chosen Saturday, validates the name and email in place, and swaps the form for a confirmation with the meeting point and a way back to change the day. Nothing is sent anywhere.
libraries: []
tags: [volunteering, trees, community, civic, sign-up, events, svg, wood, form]
use_when:
  - A volunteer, community or conservation group asking people to come to a dated session (planting, clean-up, survey, repair day).
  - The cause has a long timescale that a natural record can show, such as tree rings, a growth record, a shoreline or a hedge's age.
  - A simple, script-light call to action with one form and up to about four dates.
avoid_when:
  - The organisation has nothing to do with growth, wood or time; the section would be decoration.
  - A sale, subscription or paid booking. The copy and the form are built around giving a Saturday morning.
  - Dark pages or brands that cannot take warm wood tones.
---

## Why it works

**The one bold idea: the reason to plant, read in the rings of the tree that just came down.** The section's drawing is a cross-section of the street plane a gale felled in November 2024, 76 rings from a nursery in 1949 to its last summer in 2024. The rings are generated from a growth model, not drawn as a pattern: each year adds an increment that shrinks with age and with real UK dry summers (1959, 1976, 1995, 2003, 2018, 2022), the year after planting is thin (transplant shock), and after the 1987 storm the increments grow one-sided, so the pith ends up off centre as in a leaning trunk's tension wood. Broad pale rays (plane wood is known for them), a drying crack, olive bark and a darker heartwood make it read as a real piece of wood. Four rings are inked darker and named in a list, so the drawing is a record, not a texture: 1953 planted by neighbours, 1976 the drought ring, 1987 the storm, 2024 the fall.

- **A ring counter's measuring line.** A pencil line runs from pith to bark with one dot per decade, two at 1950 and three at 2000, the way dendrochronologists mark a core. A one-line note explains the dots.
- **The ask carries the action.** "Plant the next row" sits beside the stump; the lede ties the felled tree to this winter's 120 trees. Three Saturdays are radio choices with street, what goes in and the time; the button always names the chosen day ("Sign me up for 27 February"). The confirmation gives the meeting point (the Mercer Road one meets "by the stump") and keeps a way back.
- **Grounded palette.** Swept-paving grey for the page (it is a street project), wood tones only in the drawing, one heartwood-brown button. Text is a chosen green-black, secondary text a shade of the paving.
- **Karla** is a grotesque with slightly irregular, hand-cut curves; at 800 it has the weight of a neighbourhood poster without turning into a display face, and its figures sit well in the year list.
- **One ambient moment.** On load the section grows outward from the pith once (a clip-path circle, 1.6s, CSS only). Nothing else moves.

Defaults checked: none of 1 to 14 appear. No cream ground or serif (1), the four years are a real chronological record, not an eyebrow set (5), the stump is a real natural form rather than a decorative blob.

## Do not touch

- **Rings from the model.** Keep the year-by-year increments, the dry years and the one-sided growth after 1987. Regular, evenly spaced rings or a circle pattern would undo the idea. Each ring is the shared outline `#rs` scaled and moved (`<use>`), with `vector-effect: non-scaling-stroke` so every ring line stays the same weight.
- **Inked rings match the list.** The rings with `ring--event` and the `yr` labels are exactly the years in "Read from the middle out".
- **Counter dots.** One per decade, two at 1950, three at 2000. Do not turn them into ticks or numbers.
- **The button names the day.** Its label is rewritten on every change of day; keep that if the copy changes.
- **The grow-in respects reduced motion** and is pure CSS: with no script or a reduced-motion preference the stump is simply there.
- **Order on phones:** heading, stump, form, ring notes. The stump stays above the form so the bold idea is on the first screens; the long notes come last.
- **Accessibility.** The SVG has a title and description naming the four inked years. Radio cards are real labels around real radios, and the checked card is marked with a box-shadow so nothing shifts. Errors sit under their fields and are announced; the confirmation takes focus.

## Lineage

Round 2 (December 2026), built to fill the organic gap in research/style-gaps.md. The rings were generated once by a small seeded model (increments by age and climate year, eccentric growth after 1987) and pasted in as static SVG.

## Adapting

Map the colour tokens, then the story. For another tree, set its species' wood colours (`--sapwood`, `--heartwood`, `--latewood`, `--ray`, `--bark`) and regenerate the rings with its own years: the planting year, two or three real events from the place's weather or history, and the year it fell or was cored. Keep the event list to four lines. Days: up to four radio cards, each with `data-date` (button), `data-long` (confirmation) and `data-meet` (meeting point). For a single date, keep one checked card so the button still names the day.

| Token | Role |
|---|---|
| `--pavement` | Page ground |
| `--kerb` | Rules, unchosen day outlines |
| `--slab` | Inputs and day cards |
| `--ink` / `--ink-soft` | Text; secondary text, a shade of the pavement |
| `--sapwood` / `--heartwood` | Outer and inner wood |
| `--latewood` | Ring lines |
| `--ray` | Rays across the rings |
| `--bark` / `--check` | Bark; drying crack and pith |
| `--action` / `--action-hover` / `--action-ink` | The button and the chosen day's outline; text on it |
| `--error` | Field errors |
| `--font` | Karla and fallbacks |
| `--t-xs` … `--t-xl` | Type scale, 13px to a fluid 44-72px headline |
| `--svg-label` | Ring year labels in viewBox units (15, or 24 on phones) |
| `--s-1` … `--s-9` | Spacing scale, 4 to 104px |
| `--gutter` / `--container` | Page gutter, 1280px content width |
| `--radius` | 4px on cards, fields, button, focus |
