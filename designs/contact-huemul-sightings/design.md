---
title: Huemul sighting report on the Carretera Austral
section: contact
subject: Registro Huemul Aysén (fictional), a citizen-science programme run from a ranger station in Cochrane that collects sightings of the endangered huemul deer along the Carretera Austral in Aysén, Chile.
aesthetic: A road seen from above runs down the left quarter of the page, asphalt with a yellow line and then gravel, with town names painted on it and a yellow warning sign for a pin. Four wild huemul photographs bleed off the right edge beside it. It ends in a plain report on road-sign yellow.
mode: light
style: patagonian
fonts:
  - Overpass (Google Fonts, 400, 600, 800 and italic), a highway-sign face, the only family
js: The pin is a slider on the road (drag it, click or tap the road, or use the arrow, Page, Home and End keys); it finds the nearest town and the nearest earlier photograph and writes them at the head of the form. The form checks four required answers, shows a summary with a reference and can start again. Plain script, no libraries.
libraries: []
tags: [wildlife, sightings, citizen-science, map, route, latitude, form, conservation, photographs, chile]
use_when:
  - A report or enquiry form where the first question is where, and the places lie along one route (a road, a river, a rail line, a coast path, a ski lift line).
  - You have earlier records (photos, incidents, finds) with positions on the same route, and seeing them beside the new report helps the person answer.
  - A conservation, wildlife, road-safety or utilities programme that needs good location data from the public without asking them for coordinates.
avoid_when:
  - The places are spread over an area, not along one line; use a real map instead.
  - The form is short (a name and a message); the strip would outweigh it.
  - The exact location must be captured precisely; the pin gives a latitude to two decimals and the text field does the rest.
---

## Why it works

**The one bold idea: the page is the road.** The question is "where on the Carretera Austral?", so the Carretera Austral takes a quarter of the window from the first pixel to the form, three screens long, spaced by true latitude from Coyhaique to Villa O'Higgins. You answer by putting a sign on it.

- **Road furniture is the design language.** Asphalt, a white edge line, a dashed yellow axis, names painted in the lane, a warning-sign diamond. The line stops a little past Villa Cerro Castillo and the surface turns to gravel: two wheel tracks with loose stone heaped between them, all the way south, cut once by the fjord where the ferry leaves Puerto Yungay.
- **The animal comes first.** A buck standing in falling snow fills the first screen; the title sits in the dark forest above his antlers. A pair, a sleeping young one and a doe on a slope follow at full column width.
- **Your mark becomes the first line of the report.** "Between Coyhaique and Villa Cerro Castillo, 45.80° S", large, on yellow. If you skipped the road the form says that is fine.
- **A report, not a stack of boxes.** Ten rows split by black lines, question on the left, answer on the right.
- **It ends on the paved road.** What happens to a report is four white dots along a painted line across the page, the same dots that mark the photographs.
- **One yellow, one job.** It marks the axis, the pin, the button and the report; nothing else is coloured, apart from the blue of the crossing.

## Do not touch

- Positions are `(lat - 45.4) / 3.2` of the strip's height. Add towns and records by latitude, never by eye.
- A finger on the road scrolls the page and a tap places the pin; only the pin itself drags on touch. Keep `touch-action: none` on the pin alone.
- The pin must work from the keyboard and speak its place through `aria-valuetext`.
- The title stays in the dark band of forest above the antlers; the first screen is never shorter than 720 px on wide windows for that reason.
- White on asphalt 15:1, white on gravel 5.6:1, ink on yellow 11:1, dark red errors on yellow 6:1.
- "We never publish the exact place" is a promise to the animals. Keep it near the top.

## Motion

Almost none. The pin glides 0.2 s to where you click and follows the hand directly from the keyboard; buttons change colour in 0.18 s; in-page links scroll smoothly. With reduced motion all of it is instant. Nothing is animated on load or on scroll.

## Photographs

All observed in Aysén, all exported again from the originals for this version. Nothing recoloured.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/huemul-buck-snowfall.webp` | Huemul (*Hippocamelus bisulcus*) | nleiva | CC BY 4.0 | https://www.inaturalist.org/photos/450908607 |
| `img/huemul-pair-scrub.webp` | Huemul (*Hippocamelus bisulcus*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/421951823 |
| `img/huemul-young-resting.webp` | Huemul (*Hippocamelus bisulcus*) | Cesar Ormazabal | CC BY 4.0 | https://www.inaturalist.org/photos/489518122 |
| `img/huemul-doe-slope.webp` | Huemul (*Hippocamelus bisulcus*) | Cesar Ormazabal | CC BY 4.0 | https://www.inaturalist.org/photos/489518889 |

- `--ink` is the forest in shade behind the buck (#181918); `--asphalt` the same, lifted.
- `--gravel` is the winter grass in shade beside the pair, deepened for white text.
- `--snow` is the snow under the buck, lifted.
- `--line` is not from a photograph: it is the yellow of Chilean road signs.

The young huemul photograph is cropped at the left edge to remove part of a hand.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style.

Art direction pass, December 2026. The gravel, the crossing and the four steps on the road were drawn in a second look at the lower page.

## Adapting

1. Set the range: change `45.4` and `3.2` where the positions are written, and `N` and `S` in the script.
2. Place towns (`.town`) and earlier records (`.rec`) with `--y` as a percentage and `data-lat`.
3. If the surface or character of your route changes, move the 27.5% stop in `.strip`, `::before`, `::after` and `.ripio` together. `.ripio` is one repeating drawing; `.ferry` is placed by latitude.
4. One photograph per record, each with date, place and credit under it; the first needs a dark, empty upper third.
5. For a river, a railway or a coast path, repaint the strip; the pin, the sentence and the form stay.

| Token | Role |
|---|---|
| `--asphalt`, `--gravel` | The two road surfaces |
| `--snow`, `--ink` | Page; text and buttons |
| `--fjord` | The ferry crossing |
| `--line`, `--line-2` | Axis, pin, report ground; hover |
| `--red` | Error mark |
| `--road`, `--axis` | Width of the road; where the pin runs |
| `--t-h2`, `--t-town`, `--t-l`, `--t-b`, `--t-s` | Type scale |
