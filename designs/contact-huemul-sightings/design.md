---
title: Huemul sighting report on the Carretera Austral
section: contact
subject: Registro Huemul Aysén (fictional), a citizen-science programme run from a ranger station in Cochrane that collects sightings of the endangered huemul deer along the Carretera Austral in Aysén, Chile.
aesthetic: A schematic strip map of the Carretera Austral spaced by true latitude, from Coyhaique to Villa O'Higgins, with the two protected areas where huemul hold on (P.N. Cerro Castillo, and Tamango in P.N. Patagonia) shaded in the pale coat of a doe and four real huemul photographs pinned to the latitudes where they were taken. Snow-grey ground from a buck photographed in falling snow, scrub green-black ink, and huemul coat brown for the pin and the send button. One grotesque with an optical-size axis.
mode: light
style: patagonian
fonts:
  - DM Sans, variable opsz 9-40 and wght 400-700, italic 400 (Google Fonts), the only family
js: "The road strip's pin is a slider (drag it, click or tap the road, or use the arrow, Page and Home/End keys); it names the nearest town, gives the latitude, rings the nearest earlier photographed record and fills a hidden field. The form validates four required fields inline, then swaps for a confirmation with a reference, a summary and the first of the four next steps marked, with Report another sighting to start again. GSAP draws the road south on load and brings in each place and record as the road reaches its latitude; Lenis smooths scrolling. Pin and form work without the CDN; without any script the map, the record photographs and the form remain and only the pin is hidden."
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [wildlife, sightings, citizen-science, map, route, latitude, form, conservation, photographs, chile]
use_when:
  - A report or enquiry form where the first question is where, and the places lie along one route (a road, a river, a rail line, a coast path, a ski lift line).
  - You have earlier records (photos, incidents, finds) with positions on the same route, and seeing them beside the new report helps the person answer.
  - A conservation, wildlife, road-safety or utilities programme that needs good location data from the public without asking them for coordinates.
avoid_when:
  - The places are spread over an area, not along one line; use a real map instead.
  - The form is short (a name and a message); the strip would outweigh it.
  - The exact location must be captured precisely; the pin gives a latitude to two decimals and the text field does the rest.
---

## Why it works

**The one bold idea: the report starts on the road.** A vertical strip map of the Carretera Austral runs down the left of the form, drawn as a straight route line and spaced by true latitude (45.4° to 48.6° S, with dashed graticule lines at 46°, 47° and 48° S). Towns sit at their latitudes, the Cerro Castillo and Tamango national parks, both huemul strongholds, are shaded bands along the road, and four real huemul photographs from iNaturalist hang beside it, each joined by a leader to the latitude where it was taken. The person reporting drags a coat-brown pin down the road to where they saw the deer. People in Aysén describe places by the road ("past Cerro Castillo, before Río Tranquilo"), so the map asks the question the way they already think about it, and the earlier records show them that sightings like theirs are what the programme runs on.

- **The pin answers back.** As it moves, the panel at the top of the form says where it is in words ("Near Cochrane, 47.25° S") and how far it is from the nearest earlier record, and that record's card gets a ring and a "Nearest to your pin" tag. The hidden `lat` field carries the value. The place is never required from the pin: the text field ("Describe the spot") is the required part, so nobody is stuck if the road is not where they were.
- **Photographs as evidence, not decoration.** The four photos are research-grade observations made in Aysén (south-east of Coyhaique, east of Villa Cerro Castillo, near and south of Cochrane), two from 2024 and two scanned from 1986 slides. Each card gives the date, place, what the animals are doing and the credit with licence and record links. Below 720px the same list of cards, in the HTML and styled by CSS alone, follows the map as a 2 by 2 grid, and the road shows their dates instead of leaders.
- **What happens next is in view before sending.** Four numbered steps (a real sequence) say who reads the report, how photos are matched, that the shared map shows only a 5 km square, and what the person hears back. After sending, step 1 is marked "Yours is here".
- **Palette from the photographs.** Snow-grey ground from the buck in falling snow, ink from the scrub under the doe on the slope, coat brown for the pin, button and selection, the doe's pale coat for the protected areas. The error red is functional and not sampled. Nothing is cream, and nothing is glacier blue: the style's cyan risk (default 12) does not arise on a light page with no blue.
- **One family.** DM Sans has an optical-size axis: the headline is set at opsz 40 and weight 650 with tight tracking, the labels and captions at small optical sizes where the letters open up. Tabular figures in the latitude readout.

Defaults checked: no eyebrows, no middle-dot meta strings, no arrows on links (5); no icon tiles (13); no coloured side stripe on callouts (9): the place readout is a paper panel with a full 1.5px outline, grey while empty and coat brown once the pin is placed, like the checked chips; the shaded reserve bands and graticule are map structure, not decoration. The numbered marks follow a real sequence: where (1a on the road, 1b in words), when, what, you; and the four next steps.

## Do not touch

- **The latitude mapping.** Strip units run 0 to 880 down the strip; `y = 40 + (degrees south - 45.4) / 3.2 * 800`. Towns, bands, record dots, the graticule (`--y` on each), the leader SVG (`viewBox 0 0 100 880`, `preserveAspectRatio="none"`) and the script's `unitOf()` all use it. Change the range and recompute them together.
- **Card slots and leaders.** The map is a grid of the strip and one list of cards (`.map`). From 720px the four cards fill the strip height in four equal rows; leader ends sit at each row's middle (110, 330, 550, 770). Keep the cards in north-to-south order.
- **The pin is a real slider.** `role="slider"`, `aria-valuemin/max/now`, `aria-valuetext` in words. Keys move it at once (0.05° per arrow, 0.25° per Page key, Home/End for the ends of the road). With GSAP, key moves call the same `quickTo` setters with start equal to end (`M.pinTo.pin(y, y)`), so they jump without killing the setters a later drag needs. Never `killTweensOf` the pin. Its tag wraps within the strip (`max-width` to the strip's edge) so it never covers the record photographs. Only the pin itself captures touch (`touch-action: none` on the pin alone), so a finger can still scroll the page over the map; a tap on the road places the pin.
- **The form works without the CDN.** Pin, validation and the sent swap are plain JavaScript; only the motion needs GSAP. Without any script the pin is hidden (`.strip:not(.ready)`), and the map, photos and form remain at every width; the hint and readout say "describe the place" until the script adds the drag instructions. The drop shape is drawn on `.pin::before` (rotated there), so the pin element itself carries only its vertical move, from GSAP or from plain `transform`.
- **Hidden states.** `html.js [data-rv]` and `[data-split]` start at opacity 0 only while the script runs with the libraries, and reduced motion sets them to 1. `[hidden] { display: none !important; }` keeps the form from showing under its confirmation.
- **Honest records.** Captions state the observation date and the area. Do not move a record to a park it was not in.

## Motion

Signature check: no other contact design uses a route strip; the other contact signatures are a diary wipe, an ice chart, a radar ping, a compression joint, a tape transport, a construction sheet and a seasonal flower panel.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The road draws south | signature | SC16-style draw, `scaleY` from the top | Load | 1.5s from 0.25s, `power1.out` | Drawn |
| Towns, park bands and record dots arrive as the road reaches them | signature (support) | LD stagger by latitude | Load | 0.35s `expo.out`, timed from each `--y` | Visible |
| Record cards slide in from the right, leaders fade in | entrance | MD1 | Load, as the road reaches each latitude | 0.6s `expo.out`, 720px and wider | Visible |
| Headline lines rise, lede follows | entrance | TX1 | Load, when the font is in or after 600ms, whichever is first | 0.8s lines 0.08s apart; lede 0.6s | Visible |
| Pin and its tag appear | entrance | opacity | Load, with the road's start | 0.25s at 0.25s | Visible |
| Pin grows on hover and focus | response | `scale` on `::before` | Hover, keyboard focus | 0.15s | The same |
| Pin follows a drag | response | `quickTo` | Pointer drag on the strip or pin | 0.2s `power3.out` | Instant |
| Pin moved from the keyboard | response | `gsap.set` | Arrow, Page, Home, End | Instant | Instant |
| Nearest record ring and tag | response | opacity | Pin moves | 0.15s | The same |
| Form swaps for the confirmation, and back | response | opacity and y | Submit, Report another sighting | 0.35s `expo.out`; instant when submitted or reset from the keyboard | Instant |
| Next steps arrive | entrance | batch | Scroll, once | 0.5s, 0.2s total stagger | Visible |
| Buttons, chips, fields | response | colour | Hover, focus, check | 0.15s | The same |

The send button and every field are visible and usable from first paint; the load sequence never covers them. Lenis runs on `gsap.ticker`, only with motion allowed; reduced motion uses native scroll.

## Photographs

All observed in Aysén. Palette tokens are medians of named regions read with PIL, then lifted or deepened for contrast.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/huemul-pair-scrub.webp` | Huemul (*Hippocamelus bisulcus*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/421951823 |
| `img/huemul-buck-snowfall.webp` | Huemul (*Hippocamelus bisulcus*) | nleiva | CC BY 4.0 | https://www.inaturalist.org/photos/450908607 |
| `img/huemul-young-resting.webp` | Huemul (*Hippocamelus bisulcus*) | Cesar Ormazabal | CC BY 4.0 | https://www.inaturalist.org/photos/489518122 |
| `img/huemul-doe-slope.webp` | Huemul (*Hippocamelus bisulcus*) | Cesar Ormazabal | CC BY 4.0 | https://www.inaturalist.org/photos/489518889 |

- `--snow` from the snow in `huemul-buck-snowfall.webp` (#B6B7B9), lifted to #EBECEC; `--frost`, `--rule` and `--paper` are steps of it.
- `--ink` from the scrub under the deer in `huemul-doe-slope.webp` (#2D3127), deepened to #1E231C (13.5:1).
- `--coat` from the deer's coat in `huemul-doe-slope.webp` (#5A4035), lifted to #6A4836 (white text 8.1:1).
- `--tan` from the pale coat of the facing deer in `huemul-pair-scrub.webp` (#B2987E), lifted.
- `--grass` from the dry winter grass in `huemul-pair-scrub.webp` (#8E7C69), shaded.

Lead photograph: `huemul-buck-snowfall.webp`. The young huemul photograph was cropped at the left edge to remove part of a hand.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style.

## Adapting

Replace the route: list the towns along it with their positions, pick the range, and redraw. A route that runs east-west can use the same code with the strip turned horizontal (swap `top` for `left`). A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Keep the required fields few; the pin stays optional.

| Token | Role |
|---|---|
| `--snow` | Page ground |
| `--paper` | Fields, chips, the confirmation |
| `--frost` | Graticule, hovered ghost button, file button hover |
| `--rule` | Rules, resting field and chip borders |
| `--ink` | Text, the road, step numbers, focus ring |
| `--ink-2` | Secondary text and credits |
| `--coat` | Pin, send button, checked chips, nearest-record ring, selection |
| `--coat-dark` | Send button hover |
| `--tan` | Protected-area bands |
| `--grass` | Record dots and leaders |
| `--on-coat` | Text on coat |
| `--error` | Field errors only |
| `--f-text` | DM Sans and fallbacks |
| `--t-xs` ... `--t-xxl` | Type scale, 13px captions to the fluid headline |
| `--s-1` ... `--s-9` | Spacing scale, 4 to 104px |
| `--strip-h` | Height of the road strip (640, 780, 880px) |
| `--road-x` | Where the road runs across the strip |
| `--ease` | The expo.out curve for CSS responses |
