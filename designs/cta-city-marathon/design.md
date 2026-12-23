---
title: One lap of the city
section: cta
subject: The fictional Merriton Marathon opening entries for its race on Sunday 18 April 2027 (16,000 places, first come first served, entries close 28 February 2027).
aesthetic: The race poster and the course map are the same sheet. A white city on a hi-vis yellow-green sea, a thick blue racing line through its streets, and the date in black across the full width of the water.
mode: light
style: bold
fonts:
  - Anybody 900, variable width 50-150 (Google Fonts). The date, name, numbers, wave letters and headings
  - Pathway Extreme 400-800 (Google Fonts, variable). Text, labels and form
js: Solves the width axis of the date so it fills any window, validates the short entry form, changes the price for club members and prints a race bib with a repeatable number. Opens the entry rules in a dialog.
libraries: []
tags: [sign-up, sport, running, marathon, event, map, form, validation, dialog, variable-font]
use_when:
  - A dated event that happens in a place (races, rides, walks, processions, open studios), where the date and the route are the two things people ask first.
  - The sign-up is one short form with one real choice, and the confirmation can be the actual artefact.
avoid_when:
  - The event has no route or site to draw.
  - Sign-up needs payment, accounts or uploads. This is a reserve-then-pay flow and nothing is sent.
---

## Why it works

**The one bold idea: the map is the poster.** The whole first screen is Merriton from above. The course is a blue line as thick as a street block, with a white tick at every kilometre, and the sea below the harbour is the space where the date stands, 18 APRIL, as wide as the window.

- **Three colours do everything.** Hi-vis yellow-green is water, streets and river; white is land; blue is only ever the racing line. Black is type and buttons. The same yellow-green marks the chosen wave and becomes the bib at the end.
- **The facts sit where they happen.** Five labels on the course hold what a runner wants to know: where it starts, the first water, halfway, the one climb, the finish. Each plate hangs from its own dot. There is no separate list on a wide screen; on a phone the map carries numbered dots and the list follows with the same numbers.
- **The lap is to scale.** Labels and ticks are placed by distance along the line, so 35 km really is five sixths of the way round.
- **The page never leaves the map.** The form stands on a white island in the same yellow-green sea. Race day is the course unrolled over the clock, one blue line from 07:00 to the sweep bus at 15:48, spaced by real time. The footer is the same map at three times the size, over the two streets between start and finish.
- **A short form with one loud choice.** Name, email, birthday, club, then five letters the size of start-pen signs. The price beside it is as large as the date and drops to £58 when a club is typed.

## Do not touch

- Nothing else on the page may be blue at rest. Buttons turn blue only under the pointer.
- The date keeps its height and changes its width (`font-stretch`). Do not scale it with a transform, which would thicken the stems unevenly.
- The map is anchored to the right edge, so the coast always leaves room for the name on the left.
- Labels stand on white plates because streets run behind them.

## Adapting

- The course drawing is one group, `#city`; the footer shows it again with `<use>` and its own `viewBox`.
- Race day: each item's `--t` is hours after 07:00.
- The map is one drawing with streets as strokes: land path, lanes, streets, avenues, park, river, route. Replace the paths with a simplified trace of the real city and keep `pathLength="42.195"` so distances stay true.
- A longer date still fits: the width axis goes down to 50%. Past about ten characters, use two lines.
- Bib numbers come from `base` (first number of each wave) and a hash of the name.

| Token | Role |
|---|---|
| `--sea` / `--land` | Water, streets, chosen wave, bib / the city and the entry ground |
| `--park`, `--tree` | The park on the course and hover on a wave |
| `--line` | The racing line, focus in fields and pressed buttons |
| `--ink`, `--ink-soft`, `--error` | Type and buttons, hints, form errors |
| `--font-display`, `--font-text`, `--t-*`, `--s-*` | Type and spacing scales |

## Motion

On load the racing line runs the course once in 2.4 s, then the kilometre ticks appear. Buttons and waves respond in 0.15 s. With reduced motion the course is complete from the start. Nothing else moves.

## Lineage

Second look, December 2026: the form section became an island, race day and a map footer were added, and the plates were tied to their dots.

Art direction pass, December 2026: new composition, map, typeface and colour; the form was shortened, and GSAP and Lenis were removed.
