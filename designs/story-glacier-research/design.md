---
title: Bring the ice back
section: story
subject: Tarrant Glacier Station, a fictional research station in the Kenai Mountains of Alaska (60°N), whose two-person team has surveyed the glacier front from one rock cairn, T3, every September since 1986, laying down forty years of retreat on one photograph and opening the record to researchers.
aesthetic: A glacier photograph fills the screen, with 41 yearly lines laid on the lake in true perspective and the retreat in metres painted across the water in survey orange. Scrolling goes back in time and white ice covers the lake until it stands at your feet.
mode: light
style: technical
fonts: 
  - Radio Canada Big (Google Fonts, 700), the metres, headings and station name
  - Radio Canada (Google Fonts, 400, 600), everything you read
js: "Scroll, a year slider, six year buttons and a play button all move one value, the year, which redraws the ice over the photograph. A data request form and a copy button for the citation. No library. Nothing is sent anywhere."
libraries: []
tags: [science, glacier, climate, photograph, scroll-story, perspective, timeline, slider, data-request, form]
use_when:
  - A long-term monitoring record (glacier fronts, coastline, treeline, river channel, shoreline erosion, a dune) whose story is the same measurement repeated over many years from one fixed point.
  - The data fits one drawing that can carry every year at once, so the scroll can build the classic summary diagram line by line and stop on it.
  - "The section has to end in something a researcher can use: request the data, cite it, write to the team."
avoid_when:
  - The series has fewer than about ten points, or the points do not share a place on one drawing; the line-by-line build becomes decoration.
  - Readers need exact values while scrolling. The walk is a narrative; the table under "All 41 front positions" is the reference.
  - Pages that cannot afford a first section 560svh long, even with the year buttons and the links past it.
---

## Why it works

**The one bold idea: you stand at the cairn and the ice comes back to you.** The page opens in 2026, with the ice 1,870 m away at the end of the lake. Scroll and the years run backwards. Each line comes nearer, the water disappears under white, the number falls, and in 1986 it says 0 m. The number always belongs to the survey named under it and matches the table; only the line glides between surveys.

- **The lines are where they would be.** They lie on the lake surface as seen from the shore, so the early years are wide apart at your feet and the last twenty crowd together against the ice. The distance is felt before it is read.
- **The number is the size of the loss.** It covers the water where the ice was. Everything else in the picture is small.
- **One orange, for survey paint.** The metres, the current line and the slider thumb. The rest is the photograph, white, and near black.
- **The same 1,870 m again, flat.** Perspective hides the recent years, so the record shows them as 40 blocks to scale, darker for a larger loss.
- **A crevasse beside the form** is the only other picture. It shows close up what the first one shows from far away.

## Do not touch

- `HORIZON`, `FRONT`, `MID` and `HALF`. They tie the drawing to this photograph, in units of 1024 by 639: the vanishing line, the foot of the ice, and the middle and half width of the front.
- The direction. Opening at 1986 would start with a white screen and give the ending away.
- The year lines are white on water and vanish under the ice. A year that has not happened yet should not be visible.
- Scroll, slider and buttons share `show(year)`. Do not give any of them its own state.

## Motion

Nothing moves by itself. Scroll sets the year; the six year buttons travel there in 0.9 s; "Bring the ice back" runs the forty years in about ten seconds and any wheel or touch stops it. Reduced motion: the picture is one screen high, there is no scroll travel, and the slider and buttons change the year at once.

## Adapting

1. New photograph: choose one taken from low on a shore with a flat surface up to the subject. Export it at the same proportion and set the four constants until the 2026 line sits on the ice.
2. The metres are in `DIST`, one value a year, and again in the table. The blocks take their width from `--m`.
3. Notes are `.note` elements with `data-y`. Two short lines each: they sit on the sky.
4. Very wide windows move the headline right and lighten the sky. Check both if you change the picture.
5. Send the form with `fetch` in its submit handler.

| Token | Role |
|---|---|
| `--ice` | Returning ice, page ground |
| `--ink`, `--slate` | Text, year strip, second text |
| `--paint`, `--paint-2` | Survey orange, large and small |
| `--melt`, `--melt-0` | Largest and smallest yearly loss |
| `--water` | Behind the photograph, outline of the year labels |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/valley.webp` | Spencer Glacier, Alaska | Qwen Wan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/8655495@N07/4981154910) |
| `img/crevasse.webp` | Crevasse and moraine dust | Dave Lonsdale | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/davelonsdale/5577333978) |

The water was darkened and the sky lightened. The footer says that Spencer Glacier stands in for the invented Tarrant Glacier, which is set in the same mountains.

## Lineage


Art direction pass, December 2026. Later that month the station moved from New Zealand to Alaska, where its photograph was taken.
