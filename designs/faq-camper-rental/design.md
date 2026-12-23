---
title: Distance sign
section: faq
subject: "The FAQ for Ripio Campers (fictional; \"ripio\" is Chilean for road gravel), a camper-van rental desk in Puerto Montt whose customers drive the Carretera Austral (Ruta 7) south to Villa O'Higgins."
aesthetic: The view from the driver's seat on a wet day. A real photograph of Ruta 7 through a windscreen with drops on it, a green distance sign, asphalt black, white lane dashes and reflector amber.
mode: dark
style: editorial
fonts:
  - Asap, variable wdth 75-100, wght 400-800 (Google Fonts). The only family. Condensed and heavy for the title and the kilometres, slightly narrow on the sign, normal width for reading
js: Opens all answers at once, opens the question a link points to, copies the depot address. The questions are native details elements and work without it.
libraries: []
tags: [accordion, details, road-trip, camper-van, rental, travel, chile, patagonia, photo, road-sign, wayfinding]
use_when:
  - An FAQ for something that happens along a route, where each answer belongs somewhere on the way.
  - Four to seven stages with a natural order, and one true photograph of the place.
avoid_when:
  - The answers have no geography or order.
  - You only have a stock landscape. The picture has to be the road people will drive.
---

## Why it works

**The one bold idea: the index is a road sign.** The first screen is what you see through the windscreen near Chaitén, and the table of contents is the distance sign at the side of that road: Pick-up 0, Ferries 46, Gravel 205, Argentina 900. Everyone knows how to read it, and it says how far away each problem is.

- **A true picture.** Rain, low cloud and an empty road tell customers more about Ruta 7 than sunshine would. The photograph was taken on the way into Chaitén.
- **The sign vocabulary carries on.** An open answer becomes a green plate with a white border. Stages are separated by a lane marking. The amber of road reflectors is used for what can be pressed.
- **Kilometres instead of icons.** Each stage starts with its distance at up to 184 px, which stays beside its questions while you read them.
- **Plain mechanics.** Questions are native disclosures. They can be searched in the page, printed and linked to.

## Do not touch

- The sign stands on the right verge, on its posts, below the skyline. The title stays in the light part of the sky: dark letters need the cloud behind them.
- Green is for signs only: the index and open answers.
- Links between answers (`#q-...`) open the question they point to.
- The kilometres are the real order of the route: within a stage, questions run from north to south. A question that belongs to no point ahead (spare wheels, border list, drop-off, return) carries no kilometre.

## Adapting

- Replace the photograph with your own road, with calm sky at the top left and a verge on the right.
- Six or seven lines is the most the sign can hold at 650 px height. One or two words each.
- On phones the picture is cropped to the hill and the sign overlaps its lower edge.

| Token | Role |
|---|---|
| `--road`, `--rain`, `--white` | Ground, body text, headings |
| `--sign`, `--sign-deep` | Sign green and its hover text |
| `--reflector` | Plus signs, focus, contact section |
| `--line` | Rules between questions |
| `--t-*` | Title, sign, question, kilometre and body sizes |
| `--s-*`, `--gutter`, `--ease` | Spacing, margin, easing |

## Photographs

| File | Shows | Author | Licence | Source |
|---|---|---|---|---|
| `img/chaiten.webp` | "Llegando a Chaitén": the road into Chaitén through a wet windscreen | Rodrigo Gomez | CC BY 2.0 | https://www.flickr.com/photos/rgomez74/2931144703 |

Cropped above the camera's date stamp and enlarged to 1600 px. Credited in the contact section.

## Motion

None beyond the plus turning into a minus and smooth scrolling to a stage, both off under reduced motion.

## Lineage

Art direction pass, December 2026: the thin route map, van and trip meter became one photograph and one sign.
