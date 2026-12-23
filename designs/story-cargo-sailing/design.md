---
title: Sailing west, off the edge of the page
section: story
subject: A scroll story for Halyard & Hold (fictional), a sail cargo line, following Voyage 14 of its 72-metre schooner Alizé from Le Havre to Santa Marta (6 to 30 March) through the loading, a sticky chart of the Atlantic that the ship sails across as the reader scrolls, eight noon reports, the arrival, and a request for space on Voyage 15.
aesthetic: A photograph of a schooner with dark red sails crosses the whole first screen, heading left because left is west. The page then stands on her own colours, one per chapter. Sail red for loading, deep sea for the crossing, Q-flag yellow for arrival, hull white for booking.
mode: light
style: technical
fonts: 
  - Goblin One (Google Fonts, 400), title, chapter heads and the large figures
  - Special Gothic (Google Fonts, variable width), everything you read
js: "A stowage plan that lights up the lot you pick, a chart where scrolling sails the ship through eight noon reports, 24 daily runs as links, a phone menu, a booking form and a second hold plan that fills with the pallets you ask for. GSAP ScrollTrigger and Lenis drive the crossing. Nothing is sent anywhere."
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [shipping, sailing, story, scrolling-chart, photograph, slab-serif, red, floor-plan, log, form]
use_when:
  - A journey with a real route on a map and four to ten dated reports along it, told as one continuous scroll.
  - The facts already live in documents the subject keeps (a log, a manifest, a plan), and the page can show them as they are.
  - The section ends with a concrete request people can make without leaving the page.
avoid_when:
  - The route doubles back east and west. The sailed line is revealed by longitude, so the route has to keep heading one way across the chart.
  - There is no geography worth showing, or the reports carry the story without a map.
  - "The brand cannot take a long pinned chapter: the crossing is about five screens of scroll on desktop."
---

## Why it works

**The one bold idea: she sails west and the page is her sea.** The photograph runs from edge to edge with the title in the water under the keel. Under that, 24 bars hang from the waterline, one for each day's run, and they read from right to left because Le Havre is on the right and Santa Marta is on the left. The chart further down agrees.

- **Four grounds, all taken from the ship.** Red sails, dark sea, the yellow flag that asks the port for clearance, the white hull. No tints, no cards.
- **The hold is the hull.** The stowage plan is a white hull as wide as the page on sail red, bow to the left like the photograph. Every square is four pallets, and the colours in it are the keys of the list below.
- **You book into the same ship.** The last chapter shows her again in sea blue, loaded for Voyage 15: 350 pallets taken, 226 open, one cell each. The pallets you ask for turn yellow, by the stepper or by pressing a cell.
- **On a phone the ship is cut at the bulkhead.** Both hold plans show hold 1 above hold 2, each as wide as the screen. They are the same drawing, reused with `<use>`, so a lit lot or a pallet of yours changes in both.
- **The land is red on the chart.** It ties the chart to the sails, and it leaves yellow free for the route already sailed.
- **2.4 t against 13 t.** The two bars are to scale across the page, with the figures as tall as the bars.
- **Goblin One** is wide, fat and a little old, like a name painted on a transom.

## Do not touch

- Left is west everywhere: photograph, bars, plan and chart. If you change the picture, use a ship that sails to the left, or mirror nothing and change the route.
- `--water` and `--pw`: together they keep the keel just above the title at every size. Short windows crop the top of the sails, never the hull.
- The figures. 24 runs add up to 5,068 miles and the script checks this, as well as the squares, tonnes and the straight distance between noons.
- Yellow means now: the route sailed, the current report, the chosen lot. The arrival chapter is the only ground in yellow.

## Motion

On load the ship slides 3.5% to the left over 2.6 s and settles; she moves a little further as you scroll. The daily bars drop from the waterline once, first day first. In the crossing the chart holds still while scroll moves the marker, its wake and the wind mark; each report arrives at its noon, and on phones the next one slides over it, so it is never cut by the day buttons. Reduced motion: the whole route is drawn, the reports are a grid, and nothing moves.

## Adapting

1. The photograph is `img/ship.webp`, cropped so the keel sits 8.5% of its width above the lower edge. Match that and the title keeps its place.
2. Runs, route, winds and lots live in `DATA`. The bars take their length from `--n` in miles.
3. Shorter voyage: change the number of columns in `.sound` and keep the last day on the left.
4. Other cargo: each lot has one colour, set by `data-lot`, used in the plan and in the list.
5. Next voyage: `voyage15Open` and the three cell paths in `.plan-15` (taken, open in loading order, yours) go together; the script checks the count.
6. Send the form with `fetch` in its submit handler.

| Token | Role |
|---|---|
| `--atlantic` | Sea, bar, crossing |
| `--sail` | Loading ground, land, the ship's own bar |
| `--qflag` | Arrival ground, everything current |
| `--fog`, `--spray` | White ground, white text |
| `--ink`, `--slate` | Text and muted text on light grounds |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/ship.webp` | The schooner Margaret Todd under sail | Brian Snelson | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/exfordy/4005478541) |

Cropped, water and shore darkened. The credit is in the booking chapter.

## Lineage

Whole-page pass, December 2026: hold by hold plans on phones, the Voyage 15 hold plan, and phone reports that cover each other.
Art direction pass, December 2026.
