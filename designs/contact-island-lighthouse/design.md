---
title: Vey Island keeper's house
section: contact
subject: Asking to stay in a former lighthouse keeper's house on Vey, a small fictional island with a boat twice a week.
aesthetic: "A pixel island seen from the air, alone in open sea that fills the whole page. The sea, the grass, the weather and the light belong to the month in the question: bottle green and gold in September, navy and snow in January. One serif, Vollkorn, large and white on the water."
mode: light
style: pixel
fonts:
  - Vollkorn (Google Fonts, variable weight)
js: "One inline script, nothing imported. It puts pictures together on a 2D canvas: the sea is coloured from small number sheets twelve times a second, the lit island goes on top, then smoke, birds, rain, fog and the lamp. It also limits the nights to the boat days and shows the reply in the page. Without the script the form still reads as a sentence over the September picture."
libraries: []
tags: [form-as-sentence, seasons, sea, canvas-2d, aerial-view, booking-enquiry, weather, day-length]
use_when:
  - An enquiry where the date changes what the person will find (islands, huts, farms, field stations, festivals).
  - Two or three choices and one address are enough to start a conversation.
  - Honest caveats matter as much as the invitation.
avoid_when:
  - The form needs many fields, an exact calendar or a payment.
  - Real photographs of the place exist and people must judge it from them.
  - Nobody can render the scene again when the place changes; the pictures are made beforehand.
---

## Why it works

**The question changes the island.** The form is one sentence, "Stay in the keeper's house on Vey for 4 nights in September", and the two underlined words are controls. Choose January and the sun has already set at six, there is snow on the turf, the swell breaks white, the boat is hauled out and the lamp is turning. Choose June and thrift is in flower and washing is on the line. The visitor asks and gets a first honest answer before sending anything.

- **Always the same hour.** Every month is seen at six in the evening. That makes the length of the day visible without a chart, and the sunrise and sunset beside it were calculated for 57.5° north.
- **Nights follow the boats.** With boats on Tuesday and Saturday the stays are 3, 4, 7, 10 or 14 nights; in winter there is one boat, so 7 or 14. The crates on the jetty and the washing on the line count the nights; in winter the boat stands in a cradle by the landing.
- **Caveats in plain words, before the button.** How many boats are called off, how many spare days of food to bring, what the house does not have.
- **The tower holds the layout.** Seen from above there is no horizon and no empty sky. The lighthouse rises between the facts and the sentence and separates them, and the sea is the page ground.
- **The reply promises only what is true.** The question has gone, nothing is booked, and the answer comes after the next boat.

**The slop version we rejected:** a photo hero with a dark gradient, "Get in touch" in a thin serif at the left, a floating white card with name, email, date and message, and a row of icons for wifi, beds and sea view.

## Do not touch

- One hour for all months. If each month had its best light, the day length would stop meaning anything.
- The options in "nights" come from the boat days. Changing one means changing the other, and the reply (`OUT`).
- The sentence sits on the darker, quieter water beside the tower (`--tower`). Moving `--aim` moves both together. Washing, crates and boat stay in teal, ochre and oat, so nothing on the line reads as a flag.
- Small text never sits on the moving sea: it has a solid plate in the month's deepest sea tone.
- `--px` stays a whole number of device pixels, with `image-rendering: pixelated`.
- "Stop the sea" stays; the water moves all the time.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Sea: swell from the west, surf on the rocks, glitter under a low sun | signature | Canvas 2D: two waves per pixel read from a sheet, coloured with the month's seven tones | While the picture is on screen | 12 held steps a second; waves of 3.6s and 2.4s | One still frame |
| Month or nights change: the old picture leaves pixel by pixel in an ordered pattern | response | Ordered dissolve | Changing a select | Text at once; picture when decoded, then 0.45s | Instant |
| Smoke, rain, sea fog, seabirds | signature | Canvas 2D: sprite sheet for the smoke, drifting sprites for the rest | Depends on the month | Continuous | Still |
| Lamp and two beams turn | signature | Canvas 2D: dithered shapes in four steps | Months when the sun is low or down at six | 12s a turn | Still |
| Plate and page ground take the month's sea colour | response | MI1 | Changing the month | 0.4s | Instant |
| Reply replaces the question | response | none | Sending | Instant | Instant |

A change made while another is loading replaces it. Drawing stops off screen, in a hidden tab and with "Stop the sea". The first view loads about 490 KB, and another month 60 to 160 KB; the months on either side are fetched once the visitor has changed one. Until the sheets are in, and wherever they cannot be read, the month's still picture stands in.

## Lineage

Round 4 (December 2026), from the third set of source projects. The pictures were rendered with [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar, commit `8c77ab4`, MIT licence. The engine is a tool here: none of its code is in the page.

What we took: the engine's pixel layers with depth, its lighting and bloom, the soft volumes used for smoke and fog, and its method of looking at rendered frames in rounds. What is ours: the island as a height field with traced buildings and shadows, the water and the way it plays from sheets, the twelve months, the sun calculation, the form and the copy. No artwork from the project is used.

A second pass (December 2026) set the plate of facts in from the corner and made its text larger.

## Adapting

Words, boat days and weather lines are in the page: `YEAR`, `SUN`, `OUT` and the options. Sea colours and weather are in `MONTHS`; the sea can be recoloured there without rendering anything.

For another island, change the scene in `scene/lighthouse.js` (ground in `shore` and `ground`, buildings in `tower`, `house` and `jetty`, all in metres, the twelve rows in `M`) and render the pictures again with the steps in `scene/README.md`. For another latitude change `lat` there; for another hour change `H18` and the heading of the facts.

| Token | Role |
|---|---|
| `--sea`, `--deep` | Page ground and plate; the script sets both from the month |
| `--red`, `--red-deep` | The send button, from the band on the tower |
| `--paper`, `--ink` | Email field and reply |
| `--px` | CSS pixels per art pixel |
| `--aim` | Art column at the middle of the screen; the sentence follows the tower. Below 960 px the art pixel is smaller and the left edge is worked out, so tower, jetty and boat fit together |
