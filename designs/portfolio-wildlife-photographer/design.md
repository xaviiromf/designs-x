---
title: Night wildlife photographer, eyes first
section: portfolio
subject: Personal portfolio of Rayén Aliaga, a fictional photographer of Chile's nocturnal mammals who works with camera traps and hides.
aesthetic: "A real infrared camera-trap frame at full bleed with the name set as large as the cat, then photographs edge to edge, then a ground of dusk lilac taken from one of them."
mode: dark
style: atmospheric
fonts:
  - Rosario 500/700 (Google Fonts, Omnibus-Type, Buenos Aires)
  - Faustina 400/600 with italic (Google Fonts, Omnibus-Type, Buenos Aires)
js: Fires the opening flash, draws the 296-trigger chart with a legend that isolates one cause, builds the gallery with a region filter and a field-note dialog, the expeditions table with an hour chart that works by pointer and arrow keys, a print hung on a wall at its real scale, and a form that drafts an email or WhatsApp message without sending anything.
libraries: []
tags: [photography, wildlife, full-bleed, camera-trap, chart, dialog, filter, form, big-type]
use_when:
  - A personal portfolio with one photograph strong enough to open on, and six to ten more that can each hold a full screen.
  - The numbers behind the work are part of the story (field researchers, photographers, surveyors).
  - You need a portfolio without animation libraries.
avoid_when:
  - The portfolio has dozens of images to browse. This gives each picture a screen or half of one.
  - The photographs are small, soft in the wrong places or need explaining before they work.
---

## Why it works

**The bold idea: eyes first.** The page opens black, with two points of light and a name. After a second and a bit the infrared flash fires and the güiña that owned the eyes is standing there, as large as the photographer's name. It is what a camera trap does, and it is a real frame: the eyes were that bright in the file.

- **The name and the cat are the same size.** Two lines of Rosario 700 at about a third of the screen height, beside the animal, never over it. Everything else on the first screen is one sentence and one link.
- **41 nights as a wall of tiny frames.** Each of the 296 triggers is a 4:3 rectangle, stacked by night, from edge to edge. One is lit. Under it, the three frames the camera took in two seconds.
- **Photographs butt together with no gutter.** Big, half, big, half, big: a rhythm of screens, with the species name set on the picture. The field note opens over it.
- **The ground turns from night to dusk.** The first half is the unlit corner of the infrared frame; the second half is the lilac sky behind the taruca. The one accent is the ear of Darwin's fox.
- **You hang the print before you ask for it.** The contact section is a wall 170 cm wide. Choosing a frame and a size changes the framed print at that scale, and the choice goes into the drafted message.
- **Triggers are not frames kept.** The table and the hour chart count every time a camera fired, whatever set it off; the güiña is one trigger of 296.
- **Only the animals carry colour.** The infrared frames are grey because infrared frames are grey.

## Do not touch

- **The eye mask.** `.shot .eyes` is the same photograph masked to two circles at 20.75% / 44.36% and 25.6% / 44.36%. A new opening photograph needs new coordinates, and eyes (or a light) bright enough to stand alone.
- **`.shot` keeps the picture's own ratio** and covers the hero by width, so the mask stays on the eyes at every size.
- **No type over an animal's face**, at any width.
- **The seed only spreads the triggers over the nights.** The totals are data. Replace `cols` with real per-night arrays when you have them.
- **Credits.** Every photograph is credited in its note and in the footer.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| guina-1.webp | Güiña (*Leopardus guigna*), Los Lagos | Ricardo Barrientos | CC0 1.0 | https://www.inaturalist.org/photos/676134033 |
| guina-2.webp | Güiña (*Leopardus guigna*), Los Lagos | Ricardo Barrientos | CC0 1.0 | https://www.inaturalist.org/photos/676134050 |
| guina-3.webp | Güiña (*Leopardus guigna*), Los Lagos | Ricardo Barrientos | CC0 1.0 | https://www.inaturalist.org/photos/676134052 |
| monito.webp | Monito del monte (*Dromiciops gliroides*), Los Lagos | Ricardo Barrientos | CC0 1.0 | https://www.inaturalist.org/photos/593351076 |
| zorro.webp | Darwin's fox (*Lycalopex fulvipes*), Chiloé | Frank Dietze | CC BY 4.0 | https://www.inaturalist.org/photos/64881157 |
| taruca.webp | Taruca (*Hippocamelus antisensis*), near Putre | Sebastián Saiter V. | CC BY 4.0 | https://www.inaturalist.org/photos/268339203 |
| puma.webp | Puma (*Puma concolor*), Torres del Paine area | Paul Hoekman | CC BY 4.0 | https://www.inaturalist.org/photos/222264148 |
| chungungo.webp | Marine otter (*Lontra felina*), Coquimbo coast | Ben Lyle Bedard | CC BY 4.0 | https://www.inaturalist.org/photos/133368271 |
| huemul.webp | Huemul (*Hippocamelus bisulcus*), Cerro Castillo area | nleiva | CC BY 4.0 | https://www.inaturalist.org/photos/450908607 |

Cropped and resized only, except the monito frame, which is cropped to the animal and printed darker because the flash had burnt out the trunk; the camera's data strip is cropped off the trap frames and its date, time and temperature set as text. The opening lowers the opacity of the whole frame, it does not alter it.

## Motion

| What | Trigger | Timing | Reduced motion |
|---|---|---|---|
| The flash: the frame goes from 3.5% to full opacity | 1.3 s after the photograph loads | .7 s, almost all of it in the first tenth | The full frame at once |
| Trigger columns grow night by night | Chart enters the view, once | .5 s each, 24 ms apart | Final |
| The framed print changes width | Choosing a size | .45 s | Instant |
| Photograph grows 1.5% inside its frame | Hover | .5 s | None |

## Adapting

1. **The opening photograph decides everything.** Choose it first; put the subject on the left third and quiet ground on the right. Then sample `--night` from its darkest corner and `--dusk` from the lightest flat area of another picture.
2. **Data.** One `DATA` entry per expedition feeds the gallery, the notes, the table and the hour chart. `w` is the gallery width in twelfths; keep rows adding up to 12.
3. **Name.** Two short words suit the hero. For a longer one, lower `--size` in `.title`.
4. **Contact.** Edit `CONTACT`. The form only drafts; connect `submit` to your endpoint if you want it to send.
5. **Below 860 px** the name moves above the cat, the gallery becomes one column and the table drops nights and frames.

| Token | Role |
|---|---|
| `--night`, `--ir`, `--ir-mid`, `--ir-low` | Infrared half: ground, text, axis, chart greys (güiña frames) |
| `--dusk`, `--dusk-lit`, `--ink`, `--ink-soft` | Dusk half: ground, fields, text (taruca) |
| `--rust`, `--eye` | Selected row and hour; the one kept trigger and focus at night (Darwin's fox) |
| `--h2`, `--species`, `--h3`, `--body`, `--small` | Type scale |
| `--hero-h` | Height of the opening, from which the name and the picture are sized |

## Lineage

- Art direction pass, December 2026. The drawn animals and the scroll-pinned chart were replaced by real photographs and the flash; GSAP and Lenis were removed. Second pass, same month: the wait starts on 26 March so that the count holds, the chart counts triggers, and the contact form gained the wall.
