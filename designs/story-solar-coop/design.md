---
title: 236 neighbours own this roof
section: story
subject: Hollins Road Solar Co-operative, a fictional community energy co-op that owns a 288-panel array on the roof of Hollins Road Baths, explaining to its 236 members how the roof earned £12,980 in the year to 31 March 2026 and where every pound went, with a calculator for what one member's shares paid.
aesthetic: The array seen straight from above, edge to edge, with the number of owners lit across it in sun yellow; panel navy, sun yellow and pool aqua, each used as a whole field.
mode: light
style: bold
fonts:
  - Bowlby One (Google Fonts). The number on the roof, headings, sums printed on the panels, the calculator result
  - Fira Sans 400/500/600 (Google Fonts). Text, navigation, form, tables, with tabular figures in columns
js: Builds the 288-panel roof from one DATA object (largest-remainder apportionment per chapter), repaints it for the chapter being read, runs the share calculator with in-page validation, and checks that every sum and printed figure matches DATA.
libraries: []
tags: [scroll, sticky, unit-chart, solar, cooperative, community-energy, calculator, form, details]
use_when:
  - A member-owned organisation explaining where money came from and where it went, in four to six steps that are a real sequence.
  - The subject is one physical thing made of countable units (panels, seats, plots, moorings) that can be repainted at each step.
  - The section should end in a personal answer without leaving the page.
avoid_when:
  - The figures do not divide sensibly into a few hundred units, or readers need exact values more than proportions.
  - The headline number has more than four digits. It would not fill the roof.
---

## Why it works

**The one bold idea: the owners are written on the roof.** The first screen is the array itself, cropped by all the edges, with 236 lit across the panels at almost the full width of the window. The silver frames run over the figure, so it belongs to the roof and not to the page. The sentence finishes underneath: neighbours own this roof.

- **Then the same roof becomes the chart.** All 288 panels stay in place while the story runs beside them: empty frames for the money raised, fitted panels, a row for each month, the split between baths and grid, and the split of the income. The amounts are printed on the panels they describe, so there is no legend to decode.
- **Three whole fields.** Panel navy for the roof, pool aqua for the words, sun yellow for what the sun and the members earned. The calculator at the end is a full yellow field because it is the reader's own money, and above it lie all 288 panels once more, with the reader's own share lit. It follows the amount as it is typed.
- **A poster face, then a plain one.** Bowlby One is a fat wood-type face of the kind used on co-op and jumble-sale bills. It appears only at 34 px and above. Everything that has to be read closely is Fira Sans at 17 to 25 px.
- **Every figure is checked.** The script asserts that months, sales, payouts and printed numbers agree.

## Do not touch

- The number sits under the frame lines (`z-index` 1 below 2 and 3). Above them it turns into a label.
- 24 by 12 is 288 panels, in the chart. The first screen is a crop of the array at real panel proportions, not a count.
- Labels printed on light panels stand on a plain patch of the same colour (`.tag`), or the frame lines cut through the letters.
- `apportion()` keeps the painted panels adding up to 288. Rounding does not.

## Adapting

- Change `DATA` first; `#selftest` in the address logs whether everything still adds up. Then change the figures in the text, which carry `data-k` names.
- Change the number in `.big` and its size: 45.5vw fits three digits of Bowlby One.
- Other units work if they tile: seats seen from above, allotment plots, berths. Redraw `.array` and `.cell` together.

| Token | Role |
|---|---|
| `--panel`, `--gap`, `--frame`, `--cell` | Panel glass, roof between panels, silver frame, printed cell lines |
| `--sun` / `--pool` / `--cloud` | Lit panels and the calculator / the text field and the baths / the grid and repaid capital |
| `--steel`, `--deep` | Running costs, inverter reserve |
| `--ink` | All text and controls (14:1 on aqua, 10:1 on yellow) |
| `--font-display`, `--font-text`, `--t-*`, `--s-*` | Type and spacing scales |

## Motion

On load the number lights from left to right in 24 steps, one column of panels at a time (1.3 s, once). When the chapter changes, the panels repaint in 0.35 s with a short stagger across the roof. The band over the calculator changes at once, without animation. Under reduced motion all of it is immediate. Nothing runs while the page is still.

## Lineage

Art direction pass, December 2026: new first screen, colour, type and labels; the data model and calculator are the original ones. Later the same month the calculator got its own band of panels.
