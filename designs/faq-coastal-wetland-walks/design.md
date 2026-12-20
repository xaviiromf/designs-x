---
title: Questions from inside the bird hide
section: faq
subject: Humedal Las Totoras (fictional), guided walks round a coastal lagoon near Santo Domingo on the central Chilean coast, answering what visitors ask before they come (bookings, dogs, heat, what to bring, which birds), with a form to ask the guides or book places.
aesthetic: "The inside of a timber bird hide on a dark lagoon: an olive-black ground taken from the water under two coscoroba swans, text in the white of a black-necked swan's plumage, and actions in the gold of the sunlit reed heads in front of it. One long viewing slot of six wild bird photographs sits on a timber sill in the brown of a dry reed stem and stays at the top while you read. Set in Noticia Text, a sturdy serif made for reading on screens."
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

**The one bold idea: you read the questions from inside the hide.** The page is the hide's dark wall with one long viewing slot cut across it: six wild photographs of the lagoon's birds in a row at one height, each on a timber sill with its common and scientific name and its credit. The slot stays at the top of the screen while the questions scroll beneath it, the way the lagoon stays in front of you while the guide talks. When an answer names a bird ("black-necked swans", "red-gartered coots", "Chilean flamingos"), the name is a link: pressing it pans the slot along to that bird and outlines its frame, and the readout above the slot says what you are looking at. Nobody has to leave the answer to see the bird.

- **Real questions, honest answers.** Permits (a booking, not a permit: it is private land), length and terrain, dogs (no, and why), children, what to bring, start times, heat on a coast that starts grey, rain, toilets, getting there without a car, which birds, flamingos (sometimes; ask first), photography and staying on the track. The bird answer says plainly that no bird is promised.
- **The facts people check first are up top.** Start times, length, group size, price and meeting point sit beside the heading on wide screens and right under the slot on phones.
- **Native disclosure.** Each question is a `details` element: it opens with no animation, works without JavaScript and is found by the browser's find-in-page.
- **The ask panel closes the slot.** The form section sits above the hide in the stacking order, so as you reach it the panel slides up over the slot like a shutter; the form is the end of the visit to the hide.
- **Colour from the pictures.** Ground from the dark water under the coscorobas, text from the swan's white, actions from the reed heads, the sill from the blackbird's dry stem. The birds' own reds (swan bills) are left in the photographs; the only red in the interface is the error text, lightened from the coscoroba bill.

### Defaults, and why they are here

- **Default 2 (near-black with a single accent).** The page is dark with one action colour, so it was checked: the ground is a warm olive-black sampled from lagoon water (#24221A), not a neutral near-black, and the accent is the dull straw gold of reeds (#C3B370), not acid green or vermilion. The photographs carry the colour.
- **Default 12 (cyan on a dark ground).** Avoided on purpose: the lagoon's blue appears only inside the photographs; no blue was taken into the interface.
- **Signature check.** Mechanically the slot is a horizontal scroll strip, as in many carousels. What makes it this design's idea is that it is fixed in view like a window and driven by the answers' text, never by a timer: it never moves on its own.

## Do not touch

- **One height in the slot.** Every photograph is shown at `--shot-h` with its natural width, so the slot reads as one window onto one lagoon; never crop the frames to equal widths. Every pane is at least `--frame-min` wide (narrow photographs sit centred in it) so each caption is two or three short lines; the sill grows with the longest caption and is never clipped, because it carries the credits. The photographs' dates are in the Photographs table below, not on the sill, to keep it low.
- **The slot never moves by itself.** Only the reader moves it: by scrolling, the arrow buttons or a bird link. No autoplay, no snapping (snapping fought the programmatic pans and was removed).
- **Bird links point to frames.** `href="#f-..."` must match a frame's `id`, so they still work without JavaScript.
- **Credits stay on the sill under each photograph,** with the licence deed and the source.
- **A third of the window, no more.** The slot is low and long (`--shot-h` 17vh, 16vh on phones) and the hide sticks only when the window is at least 660px tall; measured over CDP the stuck hide is 29% of the window at 1440×900, 34% at 1366×680, 33% at 1280×720, 32% at 390×844, 34% at 360×740 and 27% at 1920×1080. Below 660px it scrolls with the page and the bird links bring it into view with a "Back to the answer" button. Do not make the photographs taller without measuring this again.
- **Contrast.** Text 13.3:1 on the ground; secondary 7.9:1; reed links 7.6:1 on the ground and 6.8:1 on the wall; dark text on reed buttons 7.6:1; sill text 6.4:1 and white on the sill 10.0:1; on the outlined (called) frame the whole caption turns swan white, 6.8:1 on its reed-tinted sill; error 6.6:1 on the ground and 5.9:1 on the wall.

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

## Lineage

Round 3 (December 2026), one of the first designs in the matorral style, and its only dark one in that round: the central Chilean coast's wetlands, rather than its scrub, seen from a hide.

## Adapting

1. Replace the six frames: photograph, `id`, `data-name`, name, scientific name and credit (dates go in the Photographs table). A port replaces every photograph and re-samples the palette from the new ones.
2. Rewrite the questions for the new place, and link every named species or sight to its frame with `class="bird" href="#f-..."`.
3. Keep the facts list to five lines, and keep the form's two purposes (ask, book) if the place takes bookings.

| Token | Role |
|---|---|
| `--water`, `--wall`, `--rule` | Page ground; hide wall and ask panel; lines |
| `--plume`, `--plume-2` | Text and secondary text |
| `--reed`, `--reed-2`, `--on-reed` | Links, buttons, focus, the outlined frame; hover; text on reed |
| `--sill`, `--sill-edge`, `--sill-ink` | Timber sill and posts between frames; its lit edge; caption text |
| `--error` | Form errors |
| `--font` | Noticia Text |
| `--t-xs` ... `--t-h1` | Type scale 13, 15, 18; questions 19-21; group headings 24-30; heading 34-60 |
| `--s-1` ... `--s-9`, `--gutter`, `--measure` | Spacing 4 to 112, side gutter, answer column width |
| `--shot-h`, `--cap-h`, `--frame-min`, `--bar-h`, `--post`, `--hide-h` | Slot photograph height, minimum sill height, minimum pane width, readout bar, post width, total hide height (measured by the script; used for scroll padding) |
| `--radius`, `--ease` | Small corner on controls; response curve |
