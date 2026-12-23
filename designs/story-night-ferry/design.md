---
title: The night boat to Lerwick
section: story
subject: The overnight crossing from Aberdeen to Lerwick with Skerry Line, a fictional ferry company, told hour by hour and ending in a cabin booking.
aesthetic: "Five real photographs of sea and sky at full bleed, in the order of the night, with the text set quietly on them like entries in a log, and a booking page the colour of the morning."
mode: dark
style: atmospheric
fonts:
  - Alegreya 400/500/700 with italic (Google Fonts)
js: Moves the reading position to an hour when its link is used, prices the crossing as the form changes, checks the date and shows a booking confirmation in place.
libraries: []
tags: [scroll-story, ferry, travel, night, sea, photography, full-bleed, timeline, booking-form]
use_when:
  - A journey that happens at a time of day people will not see for themselves before they buy it (sleeper trains, night ferries, overnight flights, dawn walks).
  - You have one strong photograph per stage and very little to say about each.
  - The story should end in a booking on the same page.
avoid_when:
  - The photographs are of people or interiors. The layout needs sky or water to set type on.
  - The trip has more than six stages.
---

## Why it works

**The bold idea: the page opens on the hour you will sleep through.** 02:40, a wave going over a light in the dark. "You will be asleep." Then the night is told from the start.

- **The picture is the headline.** The title is a quiet 96 px of Alegreya in the empty sky; nothing else competes with the water.
- **The night to scale.** The line across the foot of the first screen is the crossing, 19:00 to 07:00, with each stop at its true distance in time. Each is a link.
- **One thing moves.** In the Fair Isle gap a lighthouse stands on a black rock. Its beam runs along the horizon in the real character of Fair Isle South, four flashes every thirty seconds; between them the lamp only glows.
- **The light changes once.** Three dark screens, then dawn, and the booking form stays on the colour of that sky. You book in the morning.
- **The form is a log too.** Cabins and vehicles are ruled lines with the price at the end, not boxes.

## Do not touch

- **Text only on sky.** Each block sits where its photograph is flat. The arrival is set below the picture because the horizon is too dark for text.
- **The light's timing.** `fairisle` is a 30 s loop with four flashes. It is the one thing on the page that moves.
- **The positions on the hour line** are fractions of twelve hours (`--t`). Work them out again if the times change.
- **Say that the photographs are of other seas.** They are, and the footer says so.
- **The lamp sits in the same box as the picture** (`.isle`), placed in per cent, so it stays on the tower at every width.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| wave.webp | A wave breaking beside a harbour light, at night | Nam Nguyen | CC BY 2.0 | https://www.flickr.com/photos/burningimage/2966645054 |
| quay.webp | Dockside cranes at dusk, Genoa | Kate Hopkins | CC BY 2.0 | https://www.flickr.com/photos/accidentalhedonist/5206480883 |
| moon.webp | Thin moon behind cloud | Carl Milner | CC BY 2.0 | https://www.flickr.com/photos/62766743@N07/11620413786 |
| isle.webp | A lighthouse on a rock island off Santander, by day | Víctor González | CC BY 2.0 | https://www.flickr.com/photos/uveic/5919995039 |
| dawn.webp | First light over flat water | Justin Kerr Sheckler | CC BY 2.0 | https://www.flickr.com/photos/jaykayess/6709518981 |

Cropped only, except isle.webp: levelled, cropped and darkened from day to night, in the navy of wave.webp. `--night` and `--salt` come from wave.webp, `--dusk` from quay.webp, `--dawn` and `--ink` from dawn.webp.

## Motion

| What | Trigger | Timing | Reduced motion |
|---|---|---|---|
| The beam at Fair Isle | Always, opacity only | Four flashes in 30 s | Steady |
| Scroll to an hour | Link | Browser smooth scroll | Jump |

## Adapting

1. **Order the photographs by light** and take the ground of the last block from the last one.
2. **Copy.** Time and place, a title of two to four words, two sentences, one line of weather in italics. Leave the weather out if you have no real one.
3. **Prices** live in `FARE`, `SLEEP` and `VEH`. The form sends nothing: replace the body of the `submit` handler to book for real.
4. **Below 760 px** the hour line keeps only the times, and the quay picture sits under its text.

## Lineage

- Art direction pass, December 2026. A drawn cabin window scrubbed by scroll became full-bleed photographs; GSAP and Lenis were removed.
- Second pass, December 2026. An empty navy screen with a 7 px dot became the island and its beam; the two morning texts now describe what their picture shows.
