---
title: Botanic garden footer with a year of opening hours
section: footer
subject: The site-wide footer of Merrow Park Botanic Garden (fictional, founded 1871), a free city garden run by Dunmore City Council with the Friends of Merrow Park, answering "can I get in, and until when?" for any day of the year and turning regular visitors into members.
aesthetic: A year of daylight as one field of colour, from night green through three twilights to primrose. Today's opening time is set inside the open hours at half the height of the chart, in light Literata.
mode: light
style: clean
fonts:
  - Literata (Google Fonts, variable opsz 7-72, wght 400-500 roman and italic 400), for the today line, the h2s, membership prices and the italic plant binomials
  - National Park (Google Fonts, variable wght 400-600), for body, links, chart axis and month labels, readout, form controls and buttons
js: "The sky for every day of the year worked out from the garden's latitude, live opening status in the garden's own time zone, month radios, a pointer line that reads any day and hour, membership choice with a live button, two dialogs and a newsletter form. Nothing is sent anywhere."
libraries: []
tags: [botanic-garden, footer, opening-hours, chart, daylight, serif, membership, public-park, data, green]
use_when:
  - A place with opening hours that change through the year (gardens, parks, zoos, castles, lidos, ski lifts) and visitors who mostly come to the footer to ask "is it open, and until when?".
  - The hours depend on something drawable (daylight, tides, seasons), so a chart can explain the rule instead of a table of exceptions.
  - A membership or friends scheme with three to five tiers that should feel like a price list, not a SaaS pricing page.
avoid_when:
  - Fixed hours all year. The chart would be twelve identical bars; use a two-line today block instead.
  - Hours that vary by day of the week more than by season. The chart is per month and cannot show a Monday closure.
  - A dark or loud brand. The page is deliberately quiet so the chart is the one thing people remember.
---

## Why it works

**The one bold idea: the footer opens with the whole year of daylight, and today's answer stands in it.** Across is the year, down is the day from 03:00 to 23:00. Dark green is night, three greens are the twilights, pale leaf is daylight, primrose is when the gates are open, cream is when the glasshouses are too. The question every visitor has, when does it open, is answered in type half as tall as the chart, hanging from the 08:00 line.

- **The colour is the data.** No panel, no frame, no key: the bands run off both edges and are named where they are. The step in March and October is the clock change. The thin gap before 26 December is the one day the garden shuts.
- **Cyclamen means today.** One line crosses the chart at today's date, with a dot at the present hour. The same colour marks the chosen membership and the Join button, and nothing else.
- **The chart is the control.** Point at any day and hour and the strip says what is open. The months under it are as wide as the months are long, and the chosen one is a shaded column standing on its name.
- **The page goes from day to dusk to night.** Membership is on the green of early twilight; addresses and the newsletter are on night green.
- **Literata at two sizes.** Very large and light for the time and the headings; National Park, drawn from park signs, does the rest.

## Do not touch

- The scale: 365 units across, 1200 minutes down from 03:00. `--h` on the axis and names is a clock hour; `--x` is a percentage of the year.
- The number starts at 08:00 on the chart (`.now` top is 5/20) and must stay inside the cream and yellow. The status line beside it starts below 10:00, wholly on the cream. Under 992 px it fills the yellow band from 08 to 10 and the number stands in the cream below it.
- The order of the six fills in `drawYear()`: each is drawn over the last.
- `sun()` is checked against the printed sunrise and sunset by `#selftest`. Change `lat` and `lon` together with the month table.
- The garden's own time zone (Europe/London) decides open and closed, not the visitor's.

## Motion

CSS only. On load the bands open from noon outwards, night first and glasshouses last, over 1.5 s; then the line for today drops. After that nothing moves by itself. Readout values roll in 0.35 s, dialogs rise in 0.4 s, the pointer line follows directly. Reduced motion: everything is in place and scrolling is instant.

## Adapting

1. Edit `DATA.months` (closing times, sunrise and sunset on the 15th), `closed`, `lat` and `lon`. The chart, the big time, the notes about the clocks and the readout follow.
2. For another country change the time zone in `gardenNow()` and the clock-change rule in `lastSunday` and `drawYear()`.
3. Colours: keep a strict run from dark to light. Text on `--open` and `--glass` is `--ink`; text on the three darkest greens is white.
4. If you open at different times through the week, use another design: this one says one thing per day of the year.
5. Edit `DATA.flowers`, four short lists by season.
6. Send both forms with `fetch` in their submit handlers.

| Token | Role |
|---|---|
| `--night`, `--dusk-3`, `--dusk-2`, `--dusk-1`, `--day` | The sky, from night to daylight |
| `--open`, `--glass` | Gates open, glasshouses open; also the chosen month and membership |
| `--accent` | Today, Join, focus on light grounds |
| `--ink`, `--ink-soft` | Text (redefined as white inside `.dark-end`) |
| `--step-*`, `--s-*`, `--dur-*`, `--ease-*` | Type, space and timing scales |

## Lineage


Art direction pass, December 2026.
