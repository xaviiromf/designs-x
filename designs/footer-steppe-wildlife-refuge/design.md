---
title: The refuge in one view
section: footer
subject: Refugio Coirón (fictional), a private wildlife refuge of steppe and lenga forest on former sheep land east of Torres del Paine, Magallanes, with day trails from the river flats to a condor lookout.
aesthetic: One wide photograph of a steppe valley under high cloud, a guanaco on its rock, with the refuge's name in the sky and its habitats named in the cloud, each with a line down to where it lies, as on the panorama board at a lookout. Under it the ground goes dark, the colour of the scrub's own shade, for walks, hours and contact.
mode: dark
style: patagonian
fonts:
  - Forum (Google Fonts, 400) for the refuge, the habitats and headings
  - Lora (Google Fonts, 400, 600 and italic) for everything read
js: "Newsletter form only: checks the email, swaps the form for a confirmation that names the address, and offers a different one. The names on the picture are plain links."
libraries: []
tags: [nature-reserve, wildlife, trails, transect, altitude, steppe, forest, photographs, newsletter, chile]
use_when:
  - A park, reserve, ski area or estate whose land changes with height or distance (steppe to forest, valley to summit, shore to headland) and whose trails belong to those zones.
  - You have one strong photograph for each zone and want the footer to be the place visitors get their bearings.
  - A dark footer under a photographic page.
avoid_when:
  - The organisation's land has no meaningful gradient; a made-up profile would be decoration.
  - You need many footer link columns (more than four) or a sitemap; the zones take the top half.
  - Photographs you cannot credit visibly under each picture.
---

## Why it works

**The one bold idea: the land is the index.** One photograph holds almost every habitat the refuge talks about: scrub in front, a reed bed with open water, bare hills of steppe, the rocky ridge with a guanaco on it. The names stand in one row in the cloud with their altitudes; a thin line drops from each to a ring on its own piece of ground, and each is a link to the walk that goes there.

- **One picture instead of five.** It runs edge to edge at its full height with nothing over it but names.
- **Forum in the sky.** An inscriptional face with open, wide letters needs no weight, and does not shout at the guanaco.
- **The missing habitat is said to be missing.** Lenga forest is not in the picture, so it is not labelled; the list says it is behind the ridge.
- **The walks run downhill**, ridge to river, in the order your eye comes down the slope.
- **The picture ends in its own shade.** The foreground scrub is almost as dark as the ground below it.

## Do not touch

- `--x` and `--y` place each ring in percent of the picture; `--sky` is how far down its line the sky ends, where the line turns from ink to white. Reset all three if the picture or its crop changes.
- The refuge name and the blurb stay in the cloud, in dark ink (9:1 or better).
- On phones and small tablets the picture is a closer crop (178vw wide, nothing scrolls) that still shows the guanaco and all four grounds. The lines have their own `--x`, `--y` and `--top` there, and Coirón steppe hangs from a row above the others, to the left of its line.
- The caption says where the photograph was really taken. Do not claim it was taken in the refuge.
- `[hidden] { display: none !important; }` keeps the form from showing under its confirmation.

## Photographs

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/refuge-panorama-guanaco.webp` | Guanaco (*Lama guanicoe*), near Torres del Paine, 3 November 2018 | Philipp Pavelka | CC BY 4.0 | https://www.inaturalist.org/photos/29613829 |

Cropped by 7% at the top, not recoloured. Colours sampled from it: `--ink` from the foreground scrub, `--reed` from the reed bed, lifted, `--cloud` from the sky, `--guanaco` from the animal's sunlit flank. The five smaller photographs of the first version were removed.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style.

Art direction pass, December 2026: names first set large on the land itself, then moved to the sky with lines, because they read as stray words.

## Adapting

1. Find one photograph that holds most of the places you need to name. It must be wide, sharp to the edges and calm at the top.
2. Name only what can be seen, on the spot where it is. List the rest honestly below.
3. Keep the names in one row in the calmest band of sky and let only the lines differ in length.
4. Take the page ground from the darkest corner of the picture's lower edge.
5. For a town, a vineyard or a campus, name streets, plots or buildings the same way.

| Token | Role |
|---|---|
| `--ink` | Ground, text on the sky |
| `--text`, `--reed` | Text; headings and button |
| `--guanaco` | Focus, chosen walk |
| `--cloud` | Behind the picture |
| `--display`, `--font` | Forum, Lora |
| `--t-place`, `--t-l`, `--t-b`, `--t-s` | Type scale |
