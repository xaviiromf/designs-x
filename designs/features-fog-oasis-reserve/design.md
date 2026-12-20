---
title: Fog oasis cross-section features
section: features
subject: Reserva Camanchaca, a fictional small private reserve on the coastal cliff between Paposo and Taltal, where the coastal fog (camanchaca) keeps cactus, lizards and spring flowers alive on a coast with almost no rain; the section shows what the guided walk passes and what a visit includes.
aesthetic: A geologist's cross-section of the coastal cliff, drawn in the sea-fog grey, wave-washed granite and lava-lizard slate sampled from the photographs, with the fog bank lying across it and terciopelo yellow only on the five numbered stations; set in one clear grotesque.
mode: light
style: atacama
fonts:
  - Manrope (Google Fonts, variable wght 400-800), the only family, for heading, text, drawing labels and credits
js: none
libraries: []
tags: [nature-reserve, guided-walk, fog-oasis, coastal-desert, cross-section, diagram, photographs, conservation, chile]
use_when:
  - A place whose features are arranged by height or depth (a climb, a dive, a mine, a tower), where the reader should see where each one sits.
  - A walk, trail or visit with a handful of stops, each with one photograph and a short reason to stop.
  - An explanation of one physical process (fog, tide, snowline, water table) that the visitor can stand inside.
avoid_when:
  - Features with no physical position; the stations would be decoration.
  - More than about six stations; the columns get too narrow to line up under the drawing.
  - A page that needs a booking form or prices by date; this section ends with an email link.
---

## Why it works

**The one bold idea: the feature list is a cross-section of the slope, and the fog is drawn where it really sits.** Across the full width of the section runs a profile of the coastal cliff, from the Pacific to 720 metres, with altitude guides every 200 m and a distance scale in kilometres. The camanchaca lies across it as a pale, soft-edged bank between about 300 and 800 m, and inside the bank the land and the ridge line are fogged out, the way the slope looks from the shore on a winter morning. Five numbered stations stand on the ground line at their heights: the shore, the boulder terrace, the cactus slope, the fog-catcher nets and the fog belt. Under the drawing, the five feature columns sit exactly under their stations on wide screens, so reading left to right is walking uphill.

- **The idea explains the subject.** The headline says it: everything here drinks the fog. The drawing shows why the life is where it is (the pelicans by the cold sea that makes the fog, cactus just under the bank, the nets and flowers inside it) without a paragraph of science. The caption is honest about it: the height is exaggerated, and some mornings the fog is lower or never comes.
- **The drawing and the list answer each other.** Each station disc on the drawing is a link to its column. Pointing at a column, or tabbing to its credit link, lights the station disc with a ring (CSS `:has()`), and a column that is the link target takes the hover tint. No script.
- **The photographs are evidence.** Four wild species from this coast, each with its real place in the caption (near Chañaral, Pan de Azúcar, near Taltal, Paposo) and a named iNaturalist photographer. The fourth station has no photograph; it gets a drawing of a fog-catcher, because the nets are the reserve's own equipment and an outside photograph would be someone else's nets.
- **The palette is the fog's.** The ground is not a neutral grey chosen for calm: it is the breaking foam behind the pelicans, lifted, the colour of the camanchaca itself. The land is the wave-washed granite under the same birds, the sea is the Pacific behind them, the ink is the lava lizard's back, and the one warm colour, on the station discs, is the terciopelo petal. Sources in Photographs.
- **What a visit includes is a plain list.** Start time and why (the fog is still on the slope), length and climb, group size, water from the net tank, what to bring and the entry price, then one email link. It is the questions a visitor asks, in their order.
- **Defaults reasoned.** Every station heading carries a numbered disc (close to default 13), but it is not an icon: it is the same disc as on the drawing, the key that ties each column to a height. There is no eyebrow in capitals and no middle-dot meta string (default 5); the location line above the heading is a sentence. The photographs sit in plain columns with one small radius, no shadow and no card chrome (default 4). The atacama style slides into default 1; this design has no cream and no terracotta, the ground is a cool foam grey and the only warm colour is a flower.

## Do not touch

- The cross-section's geometry: stations on the ground line at their heights, the fog bank between the 300 and 800 m levels, altitude guides and distance scale. The station discs are HTML positioned by percentage on the same `viewBox` (`y = 400 - metres × 0.45`), so moving one without the other breaks the link between them.
- The five columns under the five stations at 960px and up. The columns are equal fifths of the drawing's width, and the stations are at 10, 30, 50, 70 and 90 per cent so each disc sits over the middle of its column.
- The fog drawn over the land, not behind it. That is the point of the picture.
- The `:has()` link between columns and discs, and the disc links to the columns.
- Terciopelo yellow on the station discs only (plus selection and the gutter in the net drawing). One warm colour.
- The visible credit under each photograph, and the drawn net at station 4 instead of a borrowed photograph.

## Motion

Simple tier, CSS only, one ambient moment. On load the fog bank drifts in from the sea and settles (translate 22% to 0 and opacity, 3.2s `cubic-bezier(.16, 1, .3, 1)`, once), and its name fades in after it. Both run only under `prefers-reduced-motion: no-preference`; with reduced motion the fog is simply there. Hover and focus responses are transitions (disc scale and ring, column tint, 0.18s), so they reverse cleanly.

## Photographs

All four are research-grade iNaturalist observations of wild species on the coast of the Antofagasta and Atacama regions, CC BY 4.0, cropped to one shared 840 × 689 frame and resized only.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/peruvian-pelicans-shore.webp` | Peruvian pelican (*Pelecanus thagus*) | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/61094147 |
| `img/lava-lizard-boulder.webp` | Atacama lava lizard (*Microlophus atacamensis*) | Jonas Kraft | CC BY 4.0 | https://www.inaturalist.org/photos/222996667 |
| `img/copiapoa-cinerea-slope.webp` | Copiapoa (*Copiapoa cinerea*) | Pablo Silva | CC BY 4.0 | https://www.inaturalist.org/photos/430526232 |
| `img/terciopelo-fog-belt.webp` | Terciopelo (*Argylia radiata*) | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/57717794 |

Palette sampling (PIL medians of named regions of the 840 × 689 files, then shaded for contrast where text sits on them):

- `--fog` #E3E6EA, `--fog-2` #D1D6DF, `--fog-bank` #F6F7F9: the breaking foam at the top left of `peruvian-pelicans-shore` (median #C7CDD9), lifted in three steps.
- `--sea` #A4ADBC: the Pacific at the top right of the same photograph, as sampled.
- `--granite` #C2BEB6: the wave-washed granite at the bottom of the same photograph, as sampled. `--granite-dark` #837D74: the same rock in shadow around the standing pelicans, as sampled.
- `--ink` #26272C: the lava lizard's back in `lava-lizard-boulder` (median #39393D), darkened to 11.9:1 on the ground. `--ink-soft` #4B4D55: the same back, lifted toward the sea grey, 6.7:1 on `--fog` and 5.8:1 on `--fog-2`.
- `--terciopelo` #DEA00E: the terciopelo petal in `terciopelo-fog-belt` (median #DEA00E), as sampled; dark numbers on it are 6.5:1.

The cactus photograph gives no token; its grey is close to the granite already on the page.

## Lineage

Round 3 (December 2026), one of the first designs in the atacama style. Built with `hero-flowering-desert-tours` and `gallery-altiplano-lagoon-count` from the same regional pool, with no shared photographs. The cross-section follows the tradition of the geological section and the vegetation-zone profile (Humboldt's drawings of plants by altitude), turned into a feature list.

## Adapting

A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Then:

1. Redraw the profile for the real place: pick a `viewBox` scale (here `y = 400 - metres × 0.45`), put the ground points in, and move the altitude guides, the distance labels and the phenomenon band (fog, snowline, tide) to their real values.
2. Place each station disc at `--x` and `--y` as percentages of the `viewBox` on the ground line. Keep the stations at equal steps along x (here 10 to 90 per cent) if the columns are to line up under them; otherwise drop the five-column grid.
3. Keep one warm colour, sampled from a photograph, for the discs only.
4. A station with no honest photograph gets a drawing, not a stock image.

| Token | Role |
|---|---|
| `--fog`, `--fog-2`, `--fog-bank` | Page ground and sky; hovered or targeted column; the fog bank and the net panel |
| `--ink`, `--ink-soft` | Text, ridge line, disc numbers and button; secondary text and credits |
| `--sea`, `--granite`, `--granite-dark` | Sea, altitude guides and droplets; land; net posts |
| `--terciopelo` | Station discs, selection, the net gutter |
| `--ink-hover`, `--ink-press`, `--line` | Button hover and press; hairlines |
| `--font` | Manrope and fallbacks |
| `--t-xs` … `--t-h2` | Type scale: 13, 15, 17, 18, lede 17-20, H2 34-56 |
| `--s-1` … `--s-9`, `--gutter` | Spacing 4 to 96, side gutter |
| `--disc` | Station disc size on the drawing (30px, 26px on phones) |
| `--ease-out`, `--d-quick` | The response curve and duration (0.18s) |
