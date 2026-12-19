---
title: Night ferry cabin window
section: story
subject: The overnight car ferry of Skerry Line (fictional), Aberdeen to Lerwick, 19:00 to 07:00 every night, told as one mid-October crossing seen from a port-side cabin, ending in the booking form.
aesthetic: A steel cabin window at night. North Sea navy as the ground, salt-white text, a sky drawn in flat linear gradients that moves from dusk through full dark to the pink Belt of Venus and a grey Shetland morning; the only warm colour is the apricot of dawn, which also carries the booking ask. Set in Alegreya, a book serif with a calligraphic hand.
mode: dark
style: atmospheric
fonts:
  - "Alegreya (Google Fonts, weights 400, 500, 700 and italic 400). The only family. The title at 40-76px weight 700, chapter headings 30-48px, the chapter text at 22px on wide screens and 19px elsewhere (Alegreya runs small), the hours in tabular lining figures, sea-state lines in italic."
js: "Maps the scroll through six chapters to a clock of six hours and redraws one SVG scene from it: sky and sea layers crossfade, stars, the Milky Way and the land come and go, the quay and Aberdeen slide astern, Fair Isle, Sumburgh Head and Lerwick come up on the port side, the horizon rolls with the swell, and the two lighthouses flash their real characters while their chapter is on screen. Also runs the booking form (date check, live fare total, confirmation with a reference, change booking) and in-page jumps that move focus. With GSAP and Lenis: smooth scroll, the scene driven from ScrollTrigger, and the quay's sodium lamps warming up on load."
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [scroll-story, ferry, travel, night, sea, svg-scene, sticky-stage, booking-form, transport]
use_when:
  - A journey that happens at a time of day people will not see for themselves before they buy it (sleeper trains, night ferries, overnight crossings, night flights, dawn walks).
  - The product is the experience between two places, and a single fixed viewpoint (a window, a deck, a seat) can carry the whole story.
  - "There is one real conversion at the end: book, reserve, sign up. The story earns the ask."
avoid_when:
  - Services that need facts first (timetables, comparison of routes, accessibility details); put those on their own page and link from here.
  - Daytime or city-scale stories; the page depends on darkness, a few hard lights and a slow change of sky.
  - "Brands that need photography: the scene is drawn on purpose, and swapping in a photo loses the scrubbed night."
---

## Why it works

**The one bold idea: the whole night through one port-side cabin window.** The visitor never sees the ship. The left column is the crossing in six times of night (18:40, 19:00, 22:40, 02:40, 06:10, 07:00) and the right half of the screen is a single steel-framed window that holds still while everything outside it changes with the scroll: the granite city and the quay's orange sodium lamps at dusk, the lights going small astern, a trawler's green-over-white working through the dark, stars and then the Milky Way when the sky is blackest, the horizon starting to lean as the ship meets the swell in the Fair Isle gap, the lighthouse flashing four times, then the grey and the pink band above the blue shadow, Sumburgh Head, and the still water of Bressay Sound with Lerwick's houses at the waterline. It is a mood, not a diagram: there is no map, no route line, no ship icon and no figures in the story except the hours.

- **The facts are true to the route.** Northbound, the port side faces west, so it is the side that sees Fair Isle, Sumburgh Head and Lerwick; the booking form says so under the port-side cabin. Fair Isle South's light flashes four times every 30 seconds and Sumburgh Head's three times every 30 seconds, and the page uses those characters. Before sunrise the western sky shows a pink band above a dark blue one (the Belt of Venus over the earth's shadow), which is what a west-facing window really sees at 06:10 in October. A trawler at work shows green over white. The 02:40 chapter quotes the shipping forecast for the Fair Isle sea area.
- **Copy always wins.** Chapter text is sticky and fully opaque; nothing fades or slides the words. Each chapter's scene time starts when its copy is up and readable (30% down the viewport), so what the window shows is what the paragraph is describing.
- **The page ends in the ask the story earns.** "Book a cabin" is on the first screen; the story ends at the booking form, whose ticket sums the fare as you choose (two passengers, a port-side cabin and a car is £364 by default) and confirms with a booking reference. There is no payment step: the copy says so.
- **Colour from the crossing.** The ground is a chosen North Sea navy (#0F1A2B), the cabin wall a lifted navy, the frame painted steel left unlit. Text is salt white. The scene has its own small palette of real lights: sodium orange, lit windows, white lighthouse flashes, a green navigation light. Apricot (#EFB58E), the colour of the dawn the story arrives at, is the only interface colour: the primary button, focus, the current hour and the clock line.
- **A book serif for a story.** Alegreya was designed for literature and has a calligraphic warmth that suits a night told in the first person plural of travellers. Body text is set larger than usual (19-22px) because the family runs small.

### Defaults, and why they are here

- **Default 2 (near-black with a single bright accent).** The ground is a navy you can name as the sea at night, not a tinted black, and the accent is the pale apricot of the dawn sky the story ends in, not an acid colour; it is used only for the ask, focus and the current hour.
- **Default 11 (glows and gradients).** The skies are linear gradients because a clear sky is one: dusk, full night, pre-dawn grey, the Belt of Venus and day are separate layers that crossfade. There are no radial glows, halos or blurs: lamps, windows and lighthouse flashes are hard points.
- **Default 14 (fake liveness).** The only loops are the two lighthouses, which flash their real characters (Fl(4) 30s, Fl(3) 30s), only while their chapter's scene is on screen, and not at all under reduced motion.
- **Default 12 (purple-to-blue, or cyan on dark).** The night is navy and black with no cyan; the pinks and mauves in the dawn layers are the real colours of the western sky before sunrise and last for one chapter.

## Do not touch

- **One window, one viewpoint.** Never show the ship from outside, a map or a progress diagram. The clock under the window is the only wayfinding, and it is a list of hours.
- **The time model.** `measure()` turns chapter positions into stops (each shifted 30% of the viewport up, so the scene follows the copy), `Tat()` maps scroll to T in 0-6, and `render(T)` is a pure function of T. Sky, land and light timings are written as `sm(a, b, T)` ranges in hours of the story; change a chapter's length in `--len`, not the timings.
- **Copy visibility (SC3).** Chapter copy is sticky, opaque and never animated. On phones the window is a 42svh band at the top and the copy sticks below it; keep the copy's top padding so a paragraph is never under the window.
- **The peak is single.** Deepest sky, Milky Way, maximum roll (3.4 degrees, about a point low in the window) and the Fair Isle light all land in the 02:40 chapter. Do not add a second peak (a storm, lightning, a dramatic dawn sun) anywhere else.
- **Port-side facts.** If the route changes, re-check which side the landmarks are on and the lighthouses' characters before changing copy.
- **Load never blocks the ask.** The title, text and Book a cabin are visible from the first paint; the load only warms the lamps inside the scene, and only when the page opens at the top.
- **Contrast.** Salt 14.7:1 and secondary salt 8.9:1 on the night (8.0:1 on the cabin wall); error text 8.5:1; apricot ink on apricot 9.9:1; apricot as a focus ring 9.7:1 on the night.

## Motion

### Feeling curve

One peak, in the middle of the night, then a long settle.

| Scroll | Chapter | Feeling | What the window does |
|---|---|---|---|
| 0-13% | 18:40 Jamieson's Quay | Busy, lit, expectant | Granite city, crane, supply ship; sodium lamps warm up; still water |
| 13-29% | 19:00 Lines off | Letting go | Quay slides astern, the city shrinks to a line of lights on the horizon, dusk drains |
| 29-42% | 22:40 The bar shuts | Settling, quiet | Full dark, first stars, one trawler, the slightest movement |
| 42-63% | 02:40 The Fair Isle gap | **Peak:** awe and unease, alone at sea | Blackest sky, the Milky Way, the horizon rolling up to 3.4 degrees, Fair Isle low on the horizon with its light flashing four times |
| 63-79% | 06:10 First light | Relief, slow wonder | Pre-dawn grey, the pink band above the blue shadow, Sumburgh Head with its light; the roll eases |
| 79-100% | 07:00 Bressay Sound | Calm, arrival | Flat water, daylight grey, Lerwick's houses at the waterline; then the booking form |

Cold scroll-through: the motion audit's scroll sheets at 1440x900 and 390x844 were read against this curve. Before the timing shift each chapter's copy arrived while the window still showed the previous hour (First light over a night sky); stops now start 30% of a viewport early and the sheets match the table above. The peak is the only frame with the Milky Way and the tilted horizon.

### Motion plan

House easing is `power2.out` for the one load tween and the CSS `--ease-out` curve for responses. Everything is built inside `gsap.matchMedia`; Lenis runs on `gsap.ticker`. The signature is the scrubbed window (SC3), driven from one ScrollTrigger on the voyage section. **Check the signature:** SC3 is also behind solar-coop's and part of mechanical-watch's, and glacier-research scrubs a sticky stage too. What differs here is the frame and what moves: the stage is one fixed cabin window that never moves or zooms, and only the world outside it changes (sky, roll of the horizon, real lighthouse characters), so the scroll reads as clock time on one voyage rather than as steps through a product or a place.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The night through the window | signature | SC3 sticky stage, scrubbed | Scroll through `#voyage` | Follows the scroll through Lenis; sky layers crossfade, land and lights translate, the horizon rolls `amp * sin(T * 2π * 2.2)` with amp 0.15 to 3.4 degrees | The window holds one still picture per chapter (`KEY`), no roll, swapped when the chapter's copy is up |
| Quay lamps warm up | entrance | LD8-style, inside the scene | Load, only at the top | Fill from red to sodium orange and opacity .35 to 1, .8s power2.out, .6s total stagger from the nearest | Lit |
| Lighthouse characters | ambient | CSS keyframes on opacity | While Fair Isle (02:40) or Sumburgh (06:10) is in view | Fl(4) and Fl(3) every 30s, linear | No flashing; the light shows steady |
| The clock | response | Class on the current hour, scaled line | Scroll | Colour .2s; the line follows the scroll | The same |
| Links | response | HV2, apricot underline drawn | Hover, focus-visible | .2s scaleX | Static |
| Buttons | response | MI1 | `:active` | scale .965 in .12s | The same |
| Fare choices | response | MI3 (dot) and border | Change | .12s scale; ticket lines update at once | Instant |
| Booking confirmation | response | MI4 | Submit | Settles 8px in .3s; focus moves to its heading | Instant |

Property notes: the scene moves with SVG `transform` and `opacity` only; the lamp warm-up tweens `fill` on five small circles, which is paint-only. Copy never animates. The scrub is driven by scroll, so it stops when the scroll stops, and a keyboard jump lands on the right picture at once.

## Lineage

Round 2 (December 2026), built to fill the atmospheric gap in research/style-gaps.md: story was technical in 4 of 5 designs, and this is a mood-led story with no diagram.

## Adapting

1. Pick the one viewpoint (a cabin window, a sleeper berth, a plane window, a lighthouse lamp room) and keep it fixed. Write six chapters as times, not stages, with one sea- or weather-state line each.
2. Write the feeling curve first, with one peak, then set each chapter's `--len` (in svh) to how long that feeling should last; the peak and the arrival get the longest.
3. Redraw the scene groups in the SVG and retime `render(T)`: keep each layer as a `sm(a, b, T)` range in story hours, and keep `KEY` (one still per chapter) for reduced motion.
4. Check every landmark against the real route and side of the vessel, and use real light characters, real forecast areas and real sky colours for the hour.
5. Replace the booking form's options and fares; keep the live ticket and a confirmation that says what happens next.

| Token | Role |
|---|---|
| `--night` | Page ground: the sea at night |
| `--bulkhead` | The cabin wall around the window, raised panels |
| `--frame`, `--frame-lip` | Painted steel window frame and its lip and bolts |
| `--salt`, `--salt-2` | Text and secondary text (14.7:1, 8.9:1) |
| `--rule`, `--field` | Rules and borders at rest; form fields |
| `--apricot`, `--apricot-ink` | Dawn: primary button, focus, current hour, clock line; text on apricot |
| `--error` | Error text (8.5:1) |
| `--sodium`, `--sodium-cold`, `--window-lit`, `--light-white`, `--nav-green` | Scene lights: sodium lamps (and their cold red start), lit windows, lighthouse and masthead white, a trawler's green |
| `--land-dusk`, `--land-far`, `--land-dawn`, `--land-day`, `--house`, `--hull`, `--hull-band`, `--quay`, `--quay-face` | Scene silhouettes by hour, houses, the supply ship and the quay |
| `--font` | Alegreya |
| `--t-xs` ... `--t-h1`, `--t-time` | Type scale: 14, 16, 19, 22; hours 20-28; h2 30-48; title 40-76 |
| `--s-1` ... `--s-9`, `--gutter`, `--measure`, `--radius`, `--stage-h` | Spacing 4 to 112, side gutter, text measure, corner radius, sticky window height (100svh, 42svh on phones) |
| `--ease-out`, `--d-press`, `--d-quick` | CSS curve and durations for press and quick responses |
