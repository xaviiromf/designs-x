---
title: The platform wall
section: hero
subject: Calder Metro, the transit authority of a fictional mid-size city, announcing that its new Line 5 opens on Saturday 28 November 2026 with eleven stations.
aesthetic: A station wall as long as the line. White glazed tile, a magenta band as thick as an arm with the station names on it, a tiled mural for every stop, a yellow tactile strip and the dark platform floor.
mode: light
style: playful
fonts:
  - Overpass 400/600/800 (Google Fonts), drawn from the American highway sign alphabet. The only family
js: Lets the wall be dragged or stepped station by station, opens the trip planner from any station name and fills the timetable from the same list.
libraries: []
tags: [transit, wayfinding, horizontal-scroll, pattern, tile, public-sector, launch, accessibility, dialog]
use_when:
  - Announcing a route, trail or any ordered sequence of six to fourteen real places.
  - Civic launches that should feel cheerful and still answer "does it stop near me?".
avoid_when:
  - The items are not places in an order. Sideways travel would be a gimmick.
  - The hero must show everything without interaction. Only the first two stations and a slice of the third are visible at the start.
---

## Why it works

**The one bold idea: the line is as long as the line.** The first screen is a piece of platform wall. The magenta band runs through it and off the right edge, carrying the station names at sign size, and the wall continues for the whole 24 minutes: one minute of travel is always the same width.

- **Every stop has its own wall.** Central's interlaced tracks in the colours of Lines 1 and 2, market awnings, hides for Tannery Lane, sparks for Foundry Yard, mill water, park leaves, rush crosses for St Brigid's, copper discs, ash trunks, open books, a kestrel's barring. Real metros use tiled murals so that passengers know their stop without reading, and here they make people want to see the next one.
- **One grid.** Murals are 120 px repeats on 60 px tiles, with the grout drawn over the pattern. Eleven different pictures look like one contract.
- **Calm where you read.** The announcement stands on plain white tile above Central Station. Central's mural takes only the rows of tile left free under it: none on a wide laptop screen, three on a phone, five on a tablet. Everything you can press is on the dark floor or is a station name.
- **The names are the controls.** Pressing a name opens the planner with the journey time from Central already worked out.

## Do not touch

- `--min` is the width of one minute. Stations are placed by it, so gaps of three minutes look longer than gaps of two.
- The band is flat colour with nothing over it but names and stops. Rings are interchanges or ends of the line.
- The wall is a native scroll area with keyboard focus. The vertical wheel is left alone.
- Name size follows the shortest gap: the longest name in a two-minute gap has to fit.

## Adapting

- Stations are list items with `--w` (minutes to the next stop) and `data-min` (minutes from the first). The planner and timetable read them.
- Draw a 120 by 120 pattern per place, two to four flat colours, from something people there would recognise.
- Change `--line` to the real line colour; white on it needs 4.5:1.

| Token | Role |
|---|---|
| `--line`, `--line-deep` | The band, and the band under the pointer |
| `--tile`, `--grout` | Plain wall and its joints |
| `--tactile` | Platform edge, focus on dark and hover on the main button |
| `--ink` | Text and the platform floor |
| `--l1`, `--l2` | Interchange lines |
| `--intro` | Height kept free for the announcement above the Central mural |
| `--min`, `--band`, `--floor` | Width of a minute, thickness of the line, height of the floor |
| `--t-*`, `--s-*`, `--gutter` | Type, spacing, margin |

## Motion

The wall moves only when someone moves it: drag, trackpad, keys or the two arrow buttons (native smooth scroll, immediate under reduced motion). Stops swell slightly under the pointer.

## Lineage

Art direction pass, December 2026: the strip map with slanted labels became the platform wall. Later that month: a narrower minute, so that a third station's wall shows at the start, and a mural for Central on phones and tablets.
