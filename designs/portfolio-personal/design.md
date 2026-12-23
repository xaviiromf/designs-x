---
title: Name through time
section: portfolio
subject: Personal portfolio of Renata Oyarzún, a fictional independent full-stack developer in Concepción, Chile, who maintains two open-source libraries (pliego and ascensor) and takes client contracts.
aesthetic: A signature standing on a working calendar. Casual sign-painter lettering in bottle green on pink, going from hairline to ultra black, with contracts as red-orange blocks in the band under it.
mode: light
style: playful
fonts:
  - Recursive, variable wght 300-1000, CASL 0-1, MONO 0-1 (Google Fonts). The only family. Its letters keep the same width at every weight, which the whole idea depends on
js: Builds the timeline, letter weights, figures table and contact links from two objects, DATA and CONTACT. Moving along the name reads out each quarter.
libraries: []
tags: [personal, developer, freelance, open-source, variable-font, timeline, lettering, interactive, table]
use_when:
  - One person with several years of dated work and one figure that grew with it.
  - A name of eight to sixteen letters.
avoid_when:
  - There are no honest figures behind the growth. The weights would be a lie.
  - The portfolio is visual work. Lead with the pictures.
---

## Why it works

**The one bold idea: the name is the chart.** Each letter stands at a moment between 2021 and 2026 and is as heavy as Renata's library was popular at that moment, so the name starts as a thin line and ends as a slab. The calendar runs in a band directly under the letters, in the same green, and the tail of the y goes down into it.

- **One gesture, no dashboard.** Axis, bars, lines and legend became one word pair and one band. The exact numbers are in a sentence below and in a table further down.
- **The font does it honestly.** Recursive has the same advance width at every weight, so letters gain weight without moving. Going back in time thins the letters that had not happened yet.
- **The band has real content.** Contracts are links to their case, releases stand on either side of them (pliego above, ascensor below in yellow).
- **The libraries obey the same rule.** Each install command runs the width of the page, as heavy as its downloads: pliego is ultra black, ascensor is at less than half and lighter.
- **Results before stories.** Each case leads with its before and after figure at 130 px, then five lines of text.

## Do not touch

- The name is whole and stands on the band. The height of `.word` ends just inside the tail of the y, so that the two touch.
- Letters are aligned with the quarters: `data-from` and `data-to` on each word are row numbers of `DATA`. Break the name where no contract is cut in two.
- The band is the colour of the letters, so the name and the calendar are one shape.
- The real `h1` is visually hidden text; the weighted letters are hidden from screen readers.

## Adapting

- Edit `DATA` and `CONTACT` at the top of the script. Weight follows `pliego`; use your own main figure.
- For another name, measure both words in em at your weight and put the sum in `--f` and in the column fractions of `.row`.
- Below 760 px each word becomes its own row with its own years.

| Token | Role |
|---|---|
| `--ground`, `--ink`, `--pale` | Pink page, green letters and band, light text on green |
| `--hot`, `--deep` | Contracts, results and contact field, and the text on them |
| `--f` | Size of the name, solved to fill the width |
| `--band` | Height of the band |
| `--t-*`, `--s-*`, `--gutter`, `--ease` | Type, spacing, margin, easing |

## Motion

Letters change weight in 0.35 s when the pointer or the arrow buttons move through time. Nothing plays by itself. Reduced motion changes at once.

## Lineage

Art direction pass, December 2026: the three stacked charts became the name. The first version cut the name in half with the calendar; it could not be read, so now it stands on it.
