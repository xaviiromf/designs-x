---
title: A year in the palm grove
section: story
subject: Palmar Alto (fictional), a private Chilean wine palm reserve on the slopes above Ocoa, Hijuelas, next to Parque Nacional La Campana, telling one year in its woodland through six wild photographs and ending in a request for a Saturday walk.
aesthetic: "A year that moves sideways. Six photographs at three quarters of the window's height, edge to edge, and between them flat fields as wide as the days that passed: scrub green for the rains, the hummingbird's sky for spring, a long stretch of straw for the dry. Under them one large date that runs on as you scroll."
mode: light
style: matorral
fonts:
  - Labrada (Google Fonts, variable 300-700 with italic), the only family; title, season names and the date in the regular weight
js: On wide screens with motion, pins the year and turns the vertical scroll into a sideways track; the date at the foot counts the days in the ground between photographs and stands still under each one; each caption waits beside the date. The walk form checks itself, totals the price and confirms in place. Without the libraries, on phones and under reduced motion the year runs down the page.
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

**The one bold idea: the space between two photographs is the time between them.** On a wide screen the year passes sideways in one continuous band, 77% of the window high. A photograph holds its date while it passes; then the ground opens and the large date underneath starts counting, one day for every 0.92% of the window. The dry season is a screen and a half of bare straw, because it was 164 days.

- **The year starts with the rain.** Central Chile gets almost all its rain between May and August, so the track starts in June.
- **One date, large.** A single line of Labrada at 8.3% of the window replaces a ruler, ticks, brackets, leaders and a needle. It is the only instrument on the page.
- **Whole pictures.** The palms in fog fill the first screen; the loica, the hummingbird, the old palm, the tupa and the turca each stand at the full height of the band.
- **Season fields come from the photographs.** June scrub, the hummingbird's sky, December grass. No pattern, no texture: they are ground to cross.
- **Honest dates.** The pictures are from 2005, 2016 and 2019 and each caption gives its year, species, photographer and licence.
- **The ask stays in one place**, at the end of the date line, until the form at the end of the year.
- **On a phone the year runs down the page** in the same order: whole photographs, large dates, and season fields whose height follows their days.

## Do not touch

- `--day` (0.92vw, and `vw * .0092` in the script) is the one scale for all gaps. Do not even them out, and do not fill the long dry.
- A photograph's `data-day` and a gap's `data-from` and `data-to` count from 1 June. Change the date, not a width.
- Captions show only while their photograph is at the date; the script keeps each one inside its photograph's width.
- The pin uses `overflow: clip`, so focus cannot scroll it sideways; `focusin` on the track brings the focused photograph to the date instead. Keep both.
- The title and the lede sit in the fog bank of the first photograph, above the palm crowns and off the dark ridge. Check both if the picture changes.
- Contrast: ink 13:1 on the cloud, 8:1 on the straw, 7.6:1 on the sky; pale text 9:1 on the scrub; white on the tupa button 6.4:1.

## Motion

| Moment | What moves | How |
|---|---|---|
| Scroll through the year (wide, motion allowed) | The track, sideways | `translate3d` from ScrollTrigger progress, smoothed by Lenis; no work when the page is still |
| Between photographs | The date | Text changes once per day crossed |
| Under a photograph | Its caption | Holds beside the date, then fades in 0.25 s as the next takes over |
| In-page links | The page | Lenis `scrollTo`, 1.1 s; instant from the keyboard |

There is no entrance animation. With reduced motion, below 992 px, or without the libraries there is no pin and no Lenis: the year is a normal page.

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

In the art direction pass the loica, hummingbird, palm, tupa and turca files were exported again from the same originals, uncropped and larger. Nothing was recoloured. The palette is now `--cloud`, `--ink`, `--ink-2`, `--scrub`, `--sky`, `--straw` and `--tupa`, all sampled from these six pictures; earlier token names above no longer apply.

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style. The brief asked for a scroll story for a palm-grove reserve in the coastal range; the photographs' own dates and places suggested the calendar.

Art direction pass, December 2026.

## Adapting

1. List your dated pictures in order and give each a `data-day` counted from the first day of your year.
2. Between them put `.note` items with `data-from`, `data-to` and `--n` (days, for the phone height); an empty `.gap` works too.
3. Colour each season from a picture beside it, and check text on it.
4. Change `--day` if the year is too long; change it in the script as well.
5. The first photograph needs a calm upper third for the title.

| Token | Role |
|---|---|
| `--cloud` | Page, date line |
| `--ink`, `--ink-2` | Text; credits |
| `--scrub`, `--on-scrub`, `--sky`, `--straw` | The rains, spring, the dry |
| `--tupa`, `--tupa-2` | Button and focus; pressed and errors |
| `--t-date`, `--t-h1`, `--t-h2`, `--t-l`, `--t-b`, `--t-s` | Type scale |
| `--band`, `--day`, `--gutter` | Picture height, one day, margin |
