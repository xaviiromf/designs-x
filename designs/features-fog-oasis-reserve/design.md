---
title: Fog oasis, 720 metres to the sea
section: features
subject: Reserva Camanchaca, a fictional small private reserve on the coastal cliff between Paposo and Taltal, where the coastal fog (camanchaca) keeps cactus, lizards and spring flowers alive on a coast with almost no rain; the section shows what the guided walk passes and what a visit includes.
aesthetic: A real photograph of cactus standing in the camanchaca above Paposo, with the word itself set huge in the fog beside the cactus; below it the page is the slope, drawn at true height, fog grey above 300 metres and red coastal soil below, each stop a very large photograph and a very large altitude.
mode: light
style: atacama
fonts:
  - Tenor Sans (Google Fonts, 400), the name, altitudes and headings
  - Manrope (Google Fonts, variable wght 400-800), running text, facts and credits
js: none
libraries: []
tags: [nature-reserve, guided-walk, fog-oasis, coastal-desert, altitude, full-bleed-photograph, photographs, conservation, chile]
use_when:
  - A place whose features are arranged by height or depth (a climb, a dive, a mine, a tower), where the reader should feel how far apart they are.
  - A walk, trail or visit with a handful of stops, each with one strong photograph and a short reason to stop.
  - A subject that has one great atmospheric photograph with empty sky to set a name in.
avoid_when:
  - Features with no physical position; the distances on the page would mean nothing.
  - More than about six stops, or a page that must be short.
  - A page that needs a booking form or prices by date; this section ends with an email link.
---

## Why it works

**The one bold idea: the page is the hill.** On wide screens one metre of slope is a fixed length of page (`--m`, about 6 px), so 720, 520, 250, 60 and 0 metres sit exactly as far apart as they are on the walk. The empty stretch between the nets and the cactus is empty because the climb is.

- **The first screen is the fog.** A copao cactus photographed in thick camanchaca near Paposo fills the window. The word is set in two lines at about 290 px in a fog-shadow grey and blended with `darken`, so the far cactus stand in front of its feet and the big one touches the last letter without covering it. The photograph is a tenth wider than the window to make that room. No filter, no retouching.
- **The ground changes where the fog ends.** Fog grey down to about 300 metres, then the red-brown soil under the cactus in the first photograph, then the sea.
- **Scale does the talking.** Altitudes are up to 25rem, photographs bleed off alternate edges, text is 18 px and short.
- **The nets stay a drawing** because they are the reserve's own equipment; a photograph would show someone else's. They fill the width of the page and come right up to the reader, drawn with posts, sagging cables, guys, gutter and pipe, the second one half lost in fog.
- **The visit opens with its hour,** 08:00 at the gate, then six facts and one email link.

## Do not touch

- `--at` on each stop and the `800 - var(--at)` calculation: that is the true scale.
- `mix-blend-mode: darken` with a word colour lighter than the cactus and darker than the fog. Outside that range either the cactus stops standing in front of the letters or the word loses contrast. Keep every letter of the name readable: the big cactus may touch the n, not cross it.
- One warm colour, the terciopelo petal, on the button and on hovered links only.
- The visible credit for every photograph.

## Motion

Simple tier, CSS only. The name clears out of the fog once on load (opacity, 2.4s). Under `prefers-reduced-motion` it is simply there and anchors jump instead of scrolling.

## Photographs

All are iNaturalist observations of wild species on the Antofagasta and Atacama coast, CC BY 4.0, cropped and resized only.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/taltal-cactus-fog.webp` | *Eulychnia taltalensis*, near Paposo, 8 December 2019 | Joey Santore | CC BY 4.0 | https://www.inaturalist.org/photos/57683391 |
| `img/terciopelo-fog-belt.webp` | Terciopelo (*Argylia radiata*) | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/57717794 |
| `img/copiapoa-cinerea-slope.webp` | Copiapoa (*Copiapoa cinerea*) | Pablo Silva | CC BY 4.0 | https://www.inaturalist.org/photos/430526232 |
| `img/lava-lizard-boulder.webp` | Atacama lava lizard (*Microlophus atacamensis*) | Jonas Kraft | CC BY 4.0 | https://www.inaturalist.org/photos/222996667 |
| `img/peruvian-pelicans-shore.webp` | Peruvian pelican (*Pelecanus thagus*) | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/61094147 |

Palette: `--fog`, `--fog-deep` and `--word` from the sky of `taltal-cactus-fog` (#D3DAE4 to #A9AEB6, the word shaded further), `--ink` from its cactus (#29251F, cooled), `--soil` from its ground (#564B3D, shaded), `--petal` from `terciopelo-fog-belt`, `--sea` from the water in `peruvian-pelicans-shore`, darkened.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `hero-flowering-desert-tours` and `gallery-altiplano-lagoon-count` from the same regional pool, with no shared photographs. The cross-section follows the tradition of the geological section and the vegetation-zone profile (Humboldt's drawings of plants by altitude), turned into a feature list.

Art direction pass, December 2026.

## Adapting

1. Replace the first photograph with one whose upper half is empty and lighter than its subject, sample `--word` between the two, and break the name by hand.
2. Set `--at` for each stop, and the top of the hill (800 here, in `.hill` and `.st`). Keep `--m` large enough that the closest two stops do not collide.
3. Move the ground change in `.hill` to where the real boundary is.
4. Below 900 px the scale is dropped and the stops simply follow each other; keep it that way.

| Token | Role |
|---|---|
| `--fog`, `--fog-deep`, `--soil`, `--sea` | The grounds, top to bottom |
| `--ink`, `--chalk`, `--chalk-2` | Text on fog, text and credits on soil |
| `--word` | The name in the fog |
| `--petal` | The button, hovered links, selection |
| `--display`, `--font` | Tenor Sans, Manrope |
| `--t-word`, `--t-alt`, `--t-h3`, `--t-lede`, `--t-base`, `--t-sm` | Type scale, 15 px to 400 px |
| `--m`, `--gutter` | Page length of one metre, side margin |
