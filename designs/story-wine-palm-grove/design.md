---
title: A year in the palm grove
section: story
subject: Palmar Alto (fictional), a private Chilean wine palm reserve on the slopes above Ocoa, Hijuelas, next to Parque Nacional La Campana, telling one year in its woodland through six wild photographs and ending in a request for a Saturday walk.
aesthetic: "A field naturalist's year laid along a ruler. The ground is the pale grey of the low cloud that sits on the Ocoa ridge in June, the text the blue-black in the shade of a palm crown, the one strong colour the scarlet of a tupa flower; the ruler carries the season as a cloud-grey band for the rains and a straw band for the dry, both sampled from the photographs. Set in Labrada, a sturdy Latin American text serif."
mode: light
style: matorral
fonts:
  - "Labrada (Google Fonts, variable wght 300-700 with italic 400-600). The only family: title 44-84px weight 600, chapter heads 28-40px, dates in italic 24-32px, body 18px, captions 15px, month labels and credits 13px."
js: "On wide screens with motion, pins the year and turns the vertical scroll into a horizontal track from 1 June to 31 May: each photograph and season note is placed at its real day on a day-tick ruler (photographs that share a day are set side by side, the second one's leader running down into the season band and back along it to the tick), a needle reads the date as the year passes it, the caption of the latest photograph turns tupa red, and each photograph rises from the ruler once as it comes in. Focusing a link inside the track brings its part of the year to the screen. Elsewhere the year is a vertical list with day-proportional gaps, where photographs rise from the year line on scroll. Also runs the walk request form (live price, field checks, confirmation with a reference and a way back) and in-page links through Lenis."
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [scroll-story, horizontal-track, calendar, phenology, nature-reserve, photographs, chile, wine-palm, field-guide, booking-form]
use_when:
  - A place whose point is how it changes through the year (a reserve, a garden, a vineyard, a farm, a coast), with dated photographs to prove it.
  - You have a handful of real, dated pictures and want the gaps between them to say something, instead of a gallery that pretends the year is even.
  - "The story ends in one small ask: book a walk, a visit, a tour."
avoid_when:
  - The pictures have no dates, or are from many places; the ruler only works when each picture has a true day.
  - A product or service where time of year does not matter.
  - Pages that need the facts first (opening hours, maps, prices); this section spends a long scroll on mood.
---

## Why it works

**The one bold idea: the scroll is the calendar, and each photograph hangs on the day it was taken.** On a wide screen the section pins and the vertical scroll moves a year sideways past the reader, 1 June to 31 May, on a ruler with a tick for every day. Six wild photographs from the hills around Ocoa hang from it by leader lines to their exact day (29 June, 9 November, 12 December, 25 May), so the distance between two pictures is the real time between them: the busy spring is crowded, and the long dry is a long, almost empty stretch of ruler with one note. A needle stands on 29 June when the page opens, exactly under the leader of the first photograph, and reads the date as the year runs under it. Two pairs of photographs were taken on the same day; they stand side by side with both leaders running back to the one tick (the second drops into the season band and runs back along it), which is how a field notebook would draw it.

- **The year starts with the rain.** Central Chile gets almost all its rain between May and August, so the ruler starts in June, not January, and the season band above the ticks is cloud grey for the rains and straw for the dry (November to April, matching the "January to April" note at its heart). The story's one peak (spring and early summer: the giant hummingbird, the December palm and the tupa) falls just before the middle; the dry stretch after it is long on purpose, then the turca at its burrow on 25 May closes the year as the rains come back.
- **The photographs are evidence.** Each caption gives the real date (and year: they were taken in 2005, 2016 and 2019), the species with its scientific name, one or two sentences about what the picture shows, and the photographer, licence and source page. The lede says plainly that the year is built from different years.
- **Colour from the pictures, not from "nature".** The ground is a tint of the June cloud, the ink the shade inside a palm crown, the one accent the tupa's scarlet; the ruler's bands are the same cloud and the December straw. There is no sage, no beige and no green wash: the only greens on the page are the ones inside the photographs and the winter-scrub green of the rains' brackets.
- **The ask is always there.** "Plan a Saturday walk" is in the header (which stays over the pinned year) and on the first screen, and the year ends in a short request form with the walk's facts beside it.
- **The fallback keeps the idea.** On phones, under reduced motion and with no JavaScript, the year is a vertical line with each item set below the last by its distance in days, and every caption carries a small June-to-May bar with a dot on its day and the same season bands. On wide screens the title holds still (CSS sticky) while that year runs down beside it.

### Defaults, and why they are here

- **Default 1 (warm cream, high-contrast serif, terracotta).** Checked hardest, because the matorral style slides into it. The ground is a cool blue-grey cloud tint (#E7EBEF), not cream; Labrada is a sturdy, low-contrast serif; and the red is a real tupa flower sampled from the photograph (#B4432B), deeper and more scarlet than terracotta, used only for the ask, focus, the needle and the current date.
- **Default 8 (fade-and-slide-up on every section).** Photographs rise from the ruler (a clip-path from the bottom, no slide or fade) because they stand on it; text never animates.

## Do not touch

- **Days are positions.** `measure()` places every photograph at `x0 + day * d` (or after its neighbour, with a leader back to its day) and every note centred on its season's span. Change a date, not a pixel. The needle stands at day 28.5 at scroll 0 so it opens on the first photograph's tick. Leaders are painted above the ruler (`#leads` after `#ruler`), so a bent leader stays visible along the season band; the needle's date hangs to the left of the needle so it never covers the month label that starts just right of it.
- **The gaps are real.** Do not compress the dry season or spread the photographs evenly; the empty ruler is the content.
- **Captions decide the ruler's height.** `measure()` starts the ruler at 70% of the window height and raises it until the tallest caption (and its credit) ends 20px above the bottom of the window; the photographs shrink to fit above it, and the heading steps down if the intro would reach the season brackets. Each season note is measured too: it widens (up to 44% of the window, then at a smaller size if needed) until it ends 44px above the ruler, clear of its season bracket and the needle. Credits must stay on screen and focusable inside the pinned year at every height from 700px; below 700px tall the year is vertical (and its title holds still only from 700px tall). Checked over CDP: every link in the track focused at 992×700, 1280×720, 1280×800, 1366×768, 1440×900 and 1920×1080; every note, caption and the intro clear of the brackets and the window bottom at 992, 1024, 1100, 1200, 1280 and 1366 wide × 700, 701, 720, 740 and 760 tall, plus 1440×900, 1600×700 and 1920×1080. Frames are sized with individual style properties, never cssText, so re-measuring keeps the clip-path start state of the rise.
- **One ruler.** Day ticks, month ticks and labels, the two season bands, note brackets and leaders. Do not add a second scale or a progress bar.
- **Captions.** Date, species with scientific name, text, credit; the credit stays visible beside every photograph.
- **Keyboard.** The pin uses `overflow: clip`, so focus cannot scroll it sideways; `focusin` on the track scrolls the page to the focused item instead. Keep both.
- **Contrast.** Ink 13.7:1 on the fog, secondary 6.8:1, tupa-ink links 6.2:1, white on the tupa button 5.6:1.

## Motion

### Feeling curve

| Scroll through the year | Months | Feeling | What moves |
|---|---|---|---|
| 0-12% | June | Damp, quiet, waiting | The ruler draws from 1 June, the cloud photograph rises from it, the loica beside it |
| 12-35% | July to October | Green, then quickening | The rains' bracket and note, the spring note, ticks running under the needle |
| 35-55% | November to mid January | **Peak:** colour and life, crowded days | Giant hummingbird, then the December palm and the tupa on one tick, captions turning red as the needle passes |
| 55-90% | January to April | Long, hot, nearly empty | One note, the straw band and the ruler; the date keeps counting |
| 90-100% | May | Relief, the year closing | The turca at its burrow, "And then it rains", the needle reaches 31 May; the walk form follows |

Cold scroll-through: the 1440 scroll sheet from `scripts/motion.mjs` was read against this table. The crowded frames are wheels 4 and 5 (hummingbird, palm, tupa); wheel 8 is the emptiest frame, in April, which is the intended low before May.

### Motion plan

One ease family: `expo.out` for entrances, CSS `cubic-bezier(.16,1,.3,1)` for responses; the scrub is linear. Everything is built in `gsap.matchMedia`; Lenis runs on `gsap.ticker`. **Check the signature:** the other stories scrub sticky stages (SC3: night-ferry's window, solar-coop's roof, glacier-research's map, mechanical-watch's movement) or a canvas level (speedrun). None uses a horizontal track; cargo-sailing dropped one. Here the track is a calendar whose spacing is data, which is the point of the section.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The year passes the needle | signature | SC4 horizontal track, scrubbed by one ScrollTrigger on `#year` (pin by CSS sticky) | Scroll, wide screens (992px wide and 700px tall or more) | Follows the scroll through Lenis, linear; needle date and current caption update per day | Vertical year, native scroll, no pin |
| Ruler draws from 1 June | entrance | SC16 (clip-path on the ruler) | Load, only at the top of the page | 1.4s expo.out, readable at once | Static |
| First photograph rises from the ruler, leaders and needle appear | entrance | LD7-style clip-path window | Load, at the top | 0.8s from 0.25s; leaders and needle 0.4-0.5s from 0.6s | Visible |
| Each photograph rises from the ruler | entrance | Clip-path inset from the bottom, once | Its left edge reaches 94% of the viewport (wide); top 92% (vertical, ScrollTrigger.batch) | 0.8s expo.out, `overwrite: 'auto'` | Visible |
| Current date in the caption | response | Colour | Needle passes the photograph's day | 0.2s colour | Not applicable |
| Links | response | Colour change on a drawn underline | Hover, focus-visible | 0.2s | The same |
| Buttons | response | MI1 press | `:active` | scale .97 in 0.12s | No transition |
| In-page links | response | Lenis `scrollTo`, focus moves to the target | Click; Enter jumps at once (`detail === 0`) | About 1.1s for a pointer | Native jump |
| Request confirmation | response | Swap (hidden) | Submit | Instant, focus to the confirmation | The same |

Photographs are never hidden waiting for an image load: the clip-path start state is set by script only, the reveal is timed, and the frame shows the cloud grey until the file arrives.

## Photographs

All six were taken within a few kilometres of the Ocoa palm grove (Valparaíso region), in the coastal range of central Chile.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/palms-in-fog-june.webp` | Chilean wine palm (*Jubaea chilensis*), 29 June 2019 | Sandy Rae | CC BY 4.0 | https://www.inaturalist.org/photos/65147730 |
| `img/loica-june.webp` | Long-tailed meadowlark, loica (*Leistes loyca*), 29 June 2019 | Sandy Rae | CC BY 4.0 | https://www.inaturalist.org/photos/65149497 |
| `img/giant-hummingbird-november.webp` | Giant hummingbird (*Patagona gigas*), 9 November 2005 | Jean Jacques Godon | CC BY 4.0 | https://www.inaturalist.org/photos/69919503 |
| `img/palm-december.webp` | Chilean wine palm (*Jubaea chilensis*), 12 December 2019 | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/57883778 |
| `img/tupa-december.webp` | Tupa (*Lobelia excelsa*), 12 December 2019 | Matt Berger | CC BY 4.0 | https://www.inaturalist.org/photos/57874820 |
| `img/turca-may.webp` | Moustached turca (*Pteroptochos megapodius*), 25 May 2016 | Cesar Ormazabal | CC BY 4.0 | https://www.inaturalist.org/photos/275230860 |

Crops only (the loica, hummingbird and turca are cropped closer to the bird); no retouching. About 815 KB in all.

Palette sources (sampled with PIL, median-cut and saturated-pixel medians):

- `--fog`, `--fog-2`, `--fog-3`: the low cloud in `palms-in-fog-june` (sampled #BEC6CF, #CDD5DE, #B1B9C3); `--fog` is a tint of it.
- `--ink`: the shade inside the palm crown in `palm-december` (#191F25).
- `--frond`: the winter scrub under the cloud in `palms-in-fog-june` (median #4E5327).
- `--straw`, `--straw-pale`: the dry December grass in `palm-december` (median #87785A) and a tint of it.
- `--tupa`: the tupa flowers in `tupa-december` (median of the saturated reds, #B4432B); `--tupa-ink` is it shaded for text.

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style. The brief asked for a scroll story for a palm-grove reserve in the coastal range; the photographs' own dates and places suggested the calendar.

## Adapting

1. Collect dated photographs from one place, with their licences. Put each date in `data-day` (days from the start of your year) and set the ruler's start month in `MONTHS`/`LEN` (a year that starts with your place's own turning point: rain, thaw, harvest).
2. Write season notes with `data-day` and `data-end` spans; they centre on their span and draw a bracket.
3. Re-sample the palette from your photographs: the ground from the commonest light tone, the ink from a deep shadow, the accent from the one strong colour, the two bands from the two seasons. A port replaces the photographs and re-samples every colour token.
4. Keep captions in the order date, name, text, credit, and keep the gaps true.

| Token | Role |
|---|---|
| `--fog`, `--fog-2`, `--fog-3` | Page ground; photo frames and the rains band; ticks and the year line |
| `--ink`, `--ink-2` | Text (13.7:1) and secondary text (6.8:1) |
| `--frond` | Brackets and markers of the wet season |
| `--straw`, `--straw-pale` | Bracket and band of the dry season |
| `--tupa`, `--tupa-ink`, `--on-tupa` | Button, focus, needle; red text and current date; text on the button |
| `--error` | Form errors |
| `--font` | Labrada |
| `--t-xs` ... `--t-h1`, `--t-date` | Type scale 13, 15, 18, 21; dates 24-32; heads 28-40; title 44-84 |
| `--s-1` ... `--s-9`, `--gutter`, `--measure` | Spacing 4 to 96, side gutter, text measure |
| `--ease`, `--d-press`, `--d-quick` | Response curve and durations |
