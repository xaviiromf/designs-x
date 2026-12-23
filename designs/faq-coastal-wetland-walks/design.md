---
title: Questions from inside the bird hide
section: faq
subject: Humedal Las Totoras (fictional), guided walks round a coastal lagoon near Santo Domingo on the central Chilean coast, answering what visitors ask before they come (bookings, dogs, heat, what to bring, which birds), with a form to ask the guides or book places.
aesthetic: "The inside of a timber bird hide: near-darkness with one long slot of daylight across it, and in the slot a wild bird, very close. Quiet type on the dark boards, then the questions outside in reed yellow at reading distance."
mode: dark
style: matorral
fonts:
  - "Noticia Text (Google Fonts, 400 and 700 with italics). The only family: heading 34-60px at 700, group headings 24-30px, questions 19-21px at 700, body 18px, captions and credits 13-15px, scientific names and bird links in italic."
js: "A short plain script: the slot's previous/next buttons pan it a frame at a time and a readout names the bird in view; each bird named in an answer is a link that pans the slot to that photograph and outlines it (instant from the keyboard or with reduced motion), and when the slot is off screen (short windows) it brings the slot into view and offers a way back to the answer; the form switches between a question and a booking request, checks the fields and swaps to a confirmation with a reference and a way back. Without JavaScript the slot scrolls natively and the bird links are plain anchors to the photographs."
libraries: []
tags: [accordion, details, bird-hide, wetland, birdwatching, guided-walks, photographs, chile, sticky, horizontal-scroll, booking-form]
use_when:
  - Questions about visiting a place whose draw is what you see there (birds, wildlife, gardens, a view), where the answers keep naming things a visitor will want to picture.
  - Organisations with a small set of real photographs of their subject and credits to show.
  - Short FAQs, ten to twenty questions in a few groups, read on phones before a trip.
avoid_when:
  - FAQs about accounts, billing or software, where there is nothing to look at.
  - Long knowledge bases that need search; the sticky slot keeps about a third of the screen.
  - Brands without photographs of their own subject.
---

## Why it works

**The one bold idea: the first screen is the slot of the hide.** Dark boards above and below, one band of light from edge to edge, and a black-necked swan cropped by it the way a real slot crops a real bird. Nothing else on the screen is bright, and the headline is deliberately quiet: this is a place where people whisper.

- **The slot moves like a head at a window.** One bird fills it at a time; arrows, swipe or the arrow keys pass along six photographs. Names and credits sit on the sill, where the light falls.
- **Answers point back through it.** Where an answer names a bird, the name pans the slot to that photograph and offers the way back to the answer.
- **The questions are the largest text after the headline,** up to 40 px in a regular weight, in the visitor's words. The answers open at 19 px, and the first of each group is open from the start.
- **The lagoon keeps showing through.** Each of the three groups has its own tall opening cut into the left edge of the page (coots, blackbird, coscoroba) that stays while its questions pass; the name under it leads back to the slot. In the form section the egret crosses the water the form stands on.
- **From dark to daylight.** The ground changes from the shaded timber to the yellow of the blurred reeds in front of the swan, and the form stands on the water behind it. Three grounds, all from the photographs.
- **Noticia Text** has the sturdy, open shapes of a printed field guide; at large sizes its regular weight is enough.

## Do not touch

- One bright thing on the first screen. Keep the boards dark and the headline in the regular weight.
- The slot spans the whole window. A slot with side margins is a picture in a box.
- `--p` on each photograph is set by hand so the bird's head stays in the slot when it gets short.
- Credits stay on the sill under each photograph.
- The questions stay native `details`; every one can be open at once and nothing depends on the script.

## Photographs

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/black-necked-swan.webp` | Black-necked swan (*Cygnus melancoryphus*) | Jan Ebr & Ivana Ebrová | CC BY 4.0 | https://www.inaturalist.org/photos/117507893 |
| `img/coscoroba-swans.webp` | Coscoroba swan (*Coscoroba coscoroba*) | desertnaturalist | CC BY 4.0 | https://www.inaturalist.org/photos/59430587 |
| `img/red-gartered-coots.webp` | Red-gartered coot (*Fulica armillata*) | desertnaturalist | CC BY 4.0 | https://www.inaturalist.org/photos/59430499 |
| `img/yellow-winged-blackbird.webp` | Yellow-winged blackbird (*Agelasticus thilius*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/145520570 |
| `img/snowy-egret.webp` | Snowy egret (*Egretta thula*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/145520661 |
| `img/chilean-flamingos.webp` | Chilean flamingo (*Phoenicopterus chilensis*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/145726978 |

All wild observations on the central coast of Chile (Valparaíso region, about 33.5° to 33.8° S). Dates: black-necked swan 20 Nov 2017; coscoroba swans and red-gartered coots 5 Jan 2020; yellow-winged blackbird and snowy egret 25 Mar 2018; Chilean flamingos 14 Jul 2018. Cropped and resized only (the blackbird, egret and flamingo photographs are cropped closer to the birds); about 216 KB in all. The fictional reserve borrows its setting from where these photographs were taken; they were not taken at it.

Palette sources (PIL median-cut and medians of saturated pixels):

- `--water`, `--wall`, `--rule`: the dark water under the birds in `coscoroba-swans` (clusters #24221A, #2E2A20, #676661, the last darkened for lines).
- `--plume`: the black-necked swan's white in `black-necked-swan` (#EFEAE5); `--plume-2`: coscoroba plumage in shade (#C0C0BE, warmed to #B9B6AC).
- `--reed`, `--reed-2`: the blurred reed heads in front of the swan in `black-necked-swan` (#C3B370; saturated median #B4A368).
- `--sill`, `--sill-edge`, `--sill-ink`: the dry stem under the bird in `yellow-winged-blackbird` (saturated median #947853, shaded for the sill).
- `--error`: the coscoroba's bill (#812430), lightened to read on the dark.

Since the art direction pass the files are cut again, larger, from the originals, and the palette is: `--timber` and `--sill` from the shaded stems and dry heads around the swan (#39342E, #9C8D6F), `--reed` from the blurred yellow reed in front of it (#C6BA7B, brightened), `--water` from the water behind it, `--white` from its back, `--beak` from its bill knob. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style, and its only dark one in that round: the central Chilean coast's wetlands, rather than its scrub, seen from a hide.

Art direction pass, December 2026.

Second look, December 2026: photographs beside the question groups, one answer open in each, and the egret behind the form, whose water fades into the section's ground.

## Adapting

1. Use photographs where the subject is large and off centre, and set `--p` for each. Six is a comfortable number.
2. `--slot-h` sets the band; below about 45% of the window the picture stops being the subject.
3. Write the questions as people say them, short enough for two lines at `--t-q`.
4. In answers, link names to photographs with `class="bird"` and the frame's id.

| Token | Role |
|---|---|
| `--timber`, `--sill` | First screen and footer; the sill under the slot |
| `--reed`, `--reed-2` | Questions ground and buttons; hovered question |
| `--water`, `--white`, `--dim`, `--beak` | Form ground; text on dark; secondary text on dark; error mark |
| `--t-h1`, `--t-q`, `--t-base`, `--t-sm` | Type scale |
| `--slot-h`, `--gutter`, `--d-quick` | Slot height, margin, response duration |
