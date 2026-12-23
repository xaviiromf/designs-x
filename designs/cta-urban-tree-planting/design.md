---
title: Rings of the Mercer Road plane
section: cta
subject: Eastfield Street Trees, a fictional volunteer group that plants street trees with the council each winter and needs people for three Saturday planting days.
aesthetic: "A sawn trunk so large only half of it fits on the page: 76 drawn rings, four of them carrying their year and what happened, cracks, bark. White beside it, a chiselled black serif, one new-leaf green."
mode: light
style: organic
fonts:
  - "Eczar 600-700 (Google Fonts): title, headings and the writing along the rings"
  - "Karla 400-700 (Google Fonts): text and form"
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

**The bold idea: the tree tells its own story from the middle out.** The section of the felled plane is wider than the screen and runs off three sides. The years are written along their own rings, so reading outward is reading 1953 to 2024, and the last line sits against the bark, beside the form that plants the next one.

- **Drawn from a growth model.** 76 rings with real dry years, and one-sided growth after the 1987 storm, so the pith sits off centre. Uneven ring weights, broad plane-wood rays, saw marks and drying cracks make it a sawn face and not a target.
- **Two halves, two temperatures.** The wood is dense and warm; the bark side is empty white with the ask on it. Title, days and button stand where the next ring would grow.
- **One green.** It appears only on the chosen day and the button.
- **Eczar** has chiselled, angular joints, letters that look cut with a tool, and it stays readable bent round a curve.
- **One moment.** On load the section grows outward from the pith once (CSS clip-path, 1.6 s). Nothing else moves.

## Do not touch

- **Rings from the model.** Keep the year-by-year increments, the dry years and the one-sided growth after 1987. Regular, evenly spaced rings or a circle pattern would undo the idea. Each ring is the shared outline `#rs` scaled and moved (`<use>`), with `vector-effect: non-scaling-stroke` so every ring line stays the same weight.
- **Inked rings match the writing.** `y53`, `y76`, `y87` and `y24` are arcs of the same ring shape, set just outside the ring they name. From 1100 px the list "Read from the middle out" is visually hidden because the rings carry it; below 600 px only the years stay on the wood and the list shows.
- **The button names the day.** Its label is rewritten on every change of day; keep that if the copy changes.
- **The grow-in respects reduced motion** and is pure CSS: with no script or a reduced-motion preference the stump is simply there.
- **Accessibility.** The SVG has a title and description naming the four inked years. Radio cards are real labels around real radios, and the checked card is marked with a box-shadow so nothing shifts. Errors sit under their fields and are announced; the confirmation takes focus.

## Lineage

Art direction pass, December 2026: the small disc on grey became a trunk that leaves the screen, with its years written along the rings; the boxed day cards became a ruled list on the bark side.
Round 2 (December 2026), built to fill the organic gap in research/style-gaps.md. The rings were generated once by a small seeded model (increments by age and climate year, eccentric growth after 1987) and pasted in as static SVG.

## Adapting

Map the colour tokens, then the story. For another tree, set its species' wood colours (`--sapwood`, `--heartwood`, `--latewood`, `--ray`, `--bark`) and regenerate the rings with its own years: the planting year, two or three real events from the place's weather or history, and the year it fell or was cored. Keep the event list to four lines. Days: up to four radio cards, each with `data-date` (button), `data-long` (confirmation) and `data-meet` (meeting point). For a single date, keep one checked card so the button still names the day.

| Token | Role |
|---|---|
| `--page`, `--ink`, `--ink-soft`, `--rule` | Page, text, secondary text, hairlines |
| `--latewood`, `--bark`, `--cork` | Ring lines, bark, the dark line and cracks |
| `--leaf`, `--leaf-deep`, `--error` | Choice and button, hover, field errors |
| `--font-display`, `--font` | Eczar, Karla |
| `--trunk` | Width of the whole trunk (113vw on desktop) |
