---
title: Colony year rota
section: team
subject: The Otway Shore team (fictional), the rangers, researchers and caretaker of a Magellanic penguin colony on the shore of Seno Otway, an hour's drive from Punta Arenas in Magallanes.
aesthetic: A ranger station's season board on burrow sand. Pale sand ground, the penguin's own blue-black for ink, tussock-grass green for who is on the shore, and the pink bare skin round a Magellanic penguin's eye for the month you choose. Four real photographs of the colony sit above the year, each pinned by a leader line to the day it was taken. One humanist sans.
mode: light
style: patagonian
fonts:
  - Merriweather Sans, variable wght 400-800 and italic 400 (Google Fonts), the only family
js: "Month buttons: choosing a month moves the highlighted column, marks each person as on the shore, on call or away, and rewrites one sentence saying what the penguins are doing and how many of the team are there. Opens on the current month. Plain JavaScript, instant from the keyboard."
libraries: []
tags: [rota, season, calendar, wildlife, seabirds, conservation, rangers, photographs, chile, field-research]
use_when:
  - A team whose people come and go with a season (wildlife reserves, ski patrols, harvest crews, summer camps, festival staff) and visitors need to know who will be there when they come.
  - You have real photographs of the subject with dates, and the dates mean something on the team's calendar.
  - Six to ten people with one or two lines each.
avoid_when:
  - A year-round office team where everyone is always in; the bars would all be the same length.
  - You need portraits of the people. This design has none on purpose; the photographs are of what the team looks after.
  - More than about twelve people, or a rota that changes week by week. The half-month grid is the finest it reads.
---

## Why it works

**The one bold idea: the team is laid on the colony's year.** One August-to-July axis, cut into 24 half-month columns, is shared by the penguins and the people. The penguins' row is a blue-black band (Arrive, Eggs, Chicks, Moult, mid September to mid April); under it each person has a tussock-green bar for the months they are on the shore, hatched for on call. Read down any column and you see who you would meet that month; read across and you see that the team swells and thins with the birds, down to one winter caretaker with the shore to himself. A rota is the true shape of a seasonal team, so the structure itself is the information.

- **Photographs pinned to their dates.** Four research-grade iNaturalist photographs of Magellanic penguins, all observed at Seno Otway, sit above the axis. A thin leader runs from the middle of each one to a tick on the day it was taken (14 Nov, 26 Nov, 3 Feb, 18 Mar). The leaders converge inside the penguin band, so the pictures prove the season the band claims. The captions say what the bird is doing and credit the photographer, licence and record in the same line.
- **Choosing a month answers a visitor's question.** Twelve month buttons (`aria-pressed`) move a rose column through the chart, rewrite each person's tag (On the shore, On call, Away) and rewrite one sentence: "December. Chicks are hatching in the burrows. Five of us are on the shore and one is on call." The sentence is `aria-live`. The page opens on the current month, worked out from the visitor's clock, because the usual question is "who will be there when I come?".
- **Colours from the colony.** The ground is burrow sand from the burrow photograph, lifted to a pale warm grey (not cream: it is greyer and darker than default 1's ground). Ink is the penguin's blue-black back. On-shore bars are the tussock grass the burrows are dug under. The one accent is the bare pink skin round a Magellanic penguin's eye, deepened for the selected month and lifted for its column; it appears nowhere else.
- **One family.** Merriweather Sans is a sturdy screen humanist with real italics, so species names can be set in italic as convention asks, and its figures stay clear at 13px in the captions. Headline 750, names 750, text 400.
- **Quiet support.** No cards, no portraits, no icons. Rules between rows separate people (they encode rows); faint month lines sit only in the months area. On phones the names sit above full-width bars and the label blocks cover the month lines, so text never sits on a gridline. The penguins' band keeps its labels there in a smaller size ("Arr." on screen, "Arrive" for screen readers), and the month column starts at the buttons.

Defaults checked: no cream-and-terracotta (1), no cards (4), no eyebrows or middle-dot meta strings (5), nothing lifts on hover (8). Hairline rules exist only between rows of a table-like list, not as broadsheet decoration (3).

Signature check: team-structural-engineers also highlights a column when you choose a header, but its matrix is a sign-off register of people against jobs. Here the column is a month on a breeding-year axis that the penguins and the people share, it rewrites a sentence about what the colony is doing, and four dated photographs are pinned to that axis. The click is similar; what it answers is not.

## Do not touch

- **The shared column template.** `.frieze` and `.chart` use the same `grid-template-columns: var(--label) repeat(24, 1fr)`. The leader SVG's viewBox is 10 units per half month, so the ticks only land on the right day while both grids match. If you change the axis, recompute the leader endpoints (`x = (half-month index + fraction) * 10`).
- **Dates from the records.** Each photograph's date is its iNaturalist observation date. Do not move a photo or its tick to suit the layout.
- **Half-month bars.** `data-site` and `data-call` hold half-month indices (0 = 1 to 15 August, 23 = 16 to 31 July); the bar's `grid-column` is index + 2. Keep both in step; the script reads the data, the CSS draws the bar, and each bar carries a visually hidden sentence for screen readers.
- **The status tag text.** It names the state in words; colour only repeats it.
- **Keyboard.** A month chosen with Enter or Space (`event.detail === 0`) moves the column with no transition. Pointer clicks slide it in 0.18s (transform only).
- **`[hidden] { display: none !important; }`** stays, though nothing uses it yet.

## Photographs

All four were observed at Seno Otway, Magallanes. The palette tokens are sampled from them with PIL (median of a named region), then shaded for contrast.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/penguin-shingle-kelp.webp` | Magellanic penguin (*Spheniscus magellanicus*) | Jean Jacques Godon | CC BY 4.0 | https://www.inaturalist.org/photos/68727073 |
| `img/penguin-burrow-tussock.webp` | Magellanic penguin (*Spheniscus magellanicus*) | Nick Blewden | CC0 1.0 | https://www.inaturalist.org/photos/57036814 |
| `img/penguin-nest-grass.webp` | Magellanic penguin (*Spheniscus magellanicus*) | patrickc | CC BY 4.0 | https://www.inaturalist.org/photos/13789346 |
| `img/penguin-in-burrow.webp` | Magellanic penguin (*Spheniscus magellanicus*) | alvarosaurus | CC BY 4.0 | https://www.inaturalist.org/photos/14263982 |

- `--sand` from the burrow sand in `penguin-in-burrow.webp` (median #908D88), lifted to #DDDBD6; `--sand-2`, `--rule` and `--ink-2` are the same sand stepped down.
- `--ink` from the penguin's back in `penguin-in-burrow.webp` (median #2F3948), deepened to #1F2733.
- `--tussock` from the tussock grass in `penguin-burrow-tussock.webp` (median #84945C), shaded to #56653A for bars and the On the shore tag (white text on it is 6.3:1).
- `--rose` and `--rose-tint` from the bare skin round the eye in `penguin-nest-grass.webp` (median #B09991), deepened to #8C5B56 (white text 5.6:1) and lifted to #E9D7D1.

Lead photograph: `penguin-burrow-tussock.webp`.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style. Built against the style's warning about cyan on a dark ground (default 12): this one is light, and its only blue is the blue-black of the penguin itself.

## Adapting

Replace the people, the season band and the photographs, then re-sample the palette from the new photographs. A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Keep the photos' real dates and recompute the leader lines.

- **Another season.** Change the twelve month buttons and `names` if the year should start elsewhere (a ski patrol might run June to May); the column maths stays the same.
- **Copy.** Name, role (under 40 characters), one sentence of what a visitor would see them doing. Notes past three lines make the rows tall.
- **The sentence.** `colony[]` holds one line per month about the subject; keep it plain and certain.

| Token | Role |
|---|---|
| `--sand` | Page ground |
| `--sand-2` | Month lines, button hover |
| `--rule` | Row rules, Away tag border |
| `--ink` | Text, penguin band, axis rule, focus ring |
| `--ink-2` | Secondary text and credits |
| `--tussock` | On the shore bars and tag, On call hatching |
| `--rose` | The chosen month button, text selection |
| `--rose-tint` | The chosen month's column |
| `--on-rose` | Text on `--rose` |
| `--f-text` | Merriweather Sans and fallbacks |
| `--t-xs` ... `--t-xxl` | Type scale, 13px captions to the fluid headline |
| `--s-1` ... `--s-9` | Spacing scale, 4 to 104px |
| `--label` | Width of the people column (0 on phones) |
| `--bar` | Bar thickness |
| `--max`, `--gutter` | Section width and side gutter |
