---
title: On the shore in December
section: team
subject: The Otway Shore team (fictional), the rangers, researchers and caretaker of a Magellanic penguin colony on the shore of Seno Otway, an hour's drive from Punta Arenas in Magallanes.
aesthetic: A Magellanic penguin standing at the full height of the window, and beside it the people who look after the colony, their names large, heavy when they are on the shore and light when they are away. Along the bottom the year is a tide with small penguins crowding the beach it leaves.
mode: light
style: patagonian
fonts:
  - Sansita (Google Fonts, 400 and 800), a warm, slightly swelling sans, for the title, names and dates
  - Merriweather Sans (Google Fonts, 400 and 700) for reading text
js: "Month buttons on the tide: choosing a month changes the title, sets each name heavy or light, updates each person's status and rewrites one sentence about the colony and the team. Opens on the current month. Plain JavaScript."
libraries: []
tags: [rota, season, calendar, wildlife, seabirds, conservation, rangers, photographs, chile, field-research]
use_when:
  - A team whose people come and go with a season (wildlife reserves, ski patrols, harvest crews, summer camps, festival staff) and visitors need to know who will be there when they come.
  - You have real photographs of the subject with dates, and the dates mean something on the team's calendar.
  - Six to ten people with one or two lines each.
avoid_when:
  - A year-round office team where everyone is always in; every name would have the same weight.
  - You need portraits of the people. This design has none on purpose; the photographs are of what the team looks after.
  - More than about twelve people, or a rota that changes week by week. The dates are half months; it goes no finer.
---

## Why it works

**The one bold idea: people and penguins share one year, and the year is a tide.** The band along the bottom is sea, high in winter and low in summer. Penguins stand on the beach it uncovers from September to April. The month buttons sit in the water; press one and the team changes above it.

- **A penguin at full height.** One photograph, uncropped, from the crown to the feet, held still at the left while the names pass.
- **Weight says who is here.** On the shore or on call, a name is Sansita 800 in feather black. Away, it is Sansita 400 in haze grey. No badges, no bars, and the same thing is written beside the role.
- **The title answers the question.** "On the shore in December" changes with the month, and the sentence under it counts the team.
- **Each person's dates are in words** at the end of their note, so the page works without the chart.
- **Four pictures close the season**, uncropped, two to a row and edge to edge, so the birds are as big as the one at the top. Each has its real date.
- **One warm colour, from the bare skin round the eye**, marks the chosen month and nothing else.

## Do not touch

- The tide sticks to the bottom of the names column. It must stay last in `.main` for that to work.
- Birds are a drawing, not a count. The text never gives a number of penguins.
- `data-site` and `data-call` are half months from 1 August. The status, the weight and the sentence all come from them.
- The away grey is for large names only (4.3:1). Notes stay in ink.
- The standing bird was photographed on Isla Magdalena, not at Seno Otway. The credit says so; keep it.
- On phones the tide has its own drawing, with eight birds, and the months shrink to their initials so all twelve fit. The full name stays in each button's label.
- The birds need the bill, the white face band and the breast band. Without those they turn into bottles.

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

Added in the art direction pass: `img/penguin-standing-full.webp`, Magellanic penguin (*Spheniscus magellanicus*), Isla Magdalena, Strait of Magellan, 12 March 2016, Paul Asman, CC BY 4.0, https://www.inaturalist.org/photos/164201336. Uncropped, not recoloured. It is now the lead photograph.

Colours now in use: `--ink` from its back feathers, `--ground` from its breast in shade, lifted, `--off` from the same feathers in haze, `--sea` from the sheen on its flipper, `--eye` from the bare skin round its eye, lifted. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style. Built against the style's warning about cyan on a dark ground (default 12): this one is light, and its only blue is the blue-black of the penguin itself.

Art direction pass, December 2026.

Second pass, December 2026: fewer and larger birds on the tide, the whole year visible on phones, the closing pictures in two rows.

## Adapting

1. Start with one upright portrait photograph that holds a whole animal, tool or building, about 2:3.
2. Write people into `.person` with their half months; keep the names short enough for one line at `--t-name`.
3. Redraw the tide: one height per month for the water and one number of figures for the beach. Snow, harvest or visitors work the same way.
4. Rewrite the twelve colony sentences in the script.

| Token | Role |
|---|---|
| `--ground`, `--ink` | Page; text and names on the shore |
| `--off` | Names of people who are away |
| `--sea`, `--sea-2` | Tide, focus; hovered month |
| `--eye` | Chosen month, selection |
| `--display`, `--font` | Sansita, Merriweather Sans |
| `--t-h2`, `--t-name`, `--t-l`, `--t-b`, `--t-s` | Type scale |
| `--bird`, `--gutter` | Width of the penguin; margin |
