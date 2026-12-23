---
title: "Contact page for a hackerspace, laid on the harbour chart that leads to its door"
section: contact
subject: Molo 4, a member-run hackerspace in the former pilot station at the end of Pier 4 in Trieste, open to visitors every Tuesday from 19:00 and hard to find. People come here to find the door, to see how to reach the members (email, Matrix, Mastodon, a phone that is sometimes answered) and to write ahead about what they are bringing.
aesthetic: "A pixel sea chart of a harbour at night in oxblood red, edge to edge: shoal water in two tones, three piers with moored ships, a city of small roofs with courtyards, dotted range rings from one green door. Copy lies in plain blocks on the open water; one amber light does the pinging."
mode: dark
style: retro
fonts:
  - "Sixtyfour (Google Fonts): the name, the north mark and the numbers of the five directions. The double-width character set of an early home computer, scan lines included."
  - "Overpass (Google Fonts, 400 to 800): everything that is read, and every label on the chart."
js: Draws three low-resolution charts of one harbour from a single set of coordinates in metres, sends stepped ping rings from the pointer, a tap, a focused blip or the door, switches the chart's range as the copy scrolls, uncovers the chart with the first ping at load, validates the message form and puts the visitor on the chart as a blip (nothing is sent).
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [hackerspace, map, radar, canvas, pixel, directions, form, dialog, sticky, scroll]
use_when:
  - A place that is hard to find, where the way to the door matters as much as the address and can be told at two or three scales (the town, the block, the last 100 metres).
  - A contact section with several real channels that are answered at different times, plus a short message form, for a club, studio, workshop or venue.
  - A brand that can carry a low-resolution instrument (a radar, a sonar, a plotter, a scanner) as its one illustration, and has places or things to put on it.
avoid_when:
  - A business with no physical place, or one that people find by typing the name into a map app. Then the radar is decoration and should go.
  - Many locations. The chart is centred on one door and every distance is measured from it.
  - Light, warm or corporate brands. The oxblood ground and the pixel instrument are loud by design.
---

## Why it works

**The one bold idea: the page is the chart, and the chart stays.** It fills the window from its graduated border to the last roof, sticks there, and the rest of the page (four ways to write, a message form, the way to the door) slides over its open water on the left. Each part sets the range: 2 km for reaching them, 500 m for the visit, 100 m for the door.

- **The picture leads, the type is small.** The name is 75px on a 1440px sheet. The door is the brightest thing on it and stands right of the middle, with sea to the left of it because the door faces the sea.
- **A place, drawn.** Houses in three roof tones with courtyards and shaded sides, sheds down the piers, ships alongside, boats at their moorings, a tram line on the waterfront. It is all computed from one harbour in metres, so the three ranges agree with each other.
- **Pings do real work.** Move or click and a ring crosses the harbour; what it touches lights and says its name and distance, and the readout gives the nearest place and its bearing.
- **On a phone the chart comes back.** The big chart scrolls away, so each part opens with its own band of it at the matching range: 2 km, 500 m, 100 m. Still pictures from the same drawing code.
- **You end up on it.** Send the message and a pink mark with your name appears at the foot of the pier.
- **A chart's own furniture.** Graduated margin, north mark, range labels down the south line, a control plate in the corner of the land.

## Do not touch

- **The harbour is in metres from the door** (`COAST`, `PIERS`, `ROUTE`, `BLIPS`). Never draw in pixels what the ranges share.
- **Whole pixels.** `fit()` picks 2 to 6 screen pixels per chart pixel on desktop and builds the three drawings once per window size. Nothing is redrawn unless a ring moves a step.
- **Colours have one job each:** green for the door and the way to it, cyan for tram and ferry, violet for wheels, pink for the visitor, amber for the radar and the main action.
- **Copy sits on solid blocks,** never straight on the rings.
- **The loop sleeps** when no ring is travelling and no mark is lit, and whenever the chart is off screen.

## Motion

House stepping: nothing eases. Every change is a hard cut on a clock: ping rings every 70 ms, the first ping every 100 ms, echoes 60 ms apart, Morse elements 40 ms apart, dialog steps 40 ms apart, light steps 500 ms apart. Only canvas pixels, `visibility` and `clip-path` change over time; colour changes are instant. The motion layer is built inside `gsap.matchMedia` (motion, reduce, fine pointer). Lenis runs on `gsap.ticker` with `autoRaf: false` and `lagSmoothing(0)`, and `lenis.on('scroll', ScrollTrigger.update)`; touch keeps native scrolling. The first ping waits for the fonts (`document.fonts.ready` plus a Handjet load, raced against 1.5 s) and for a visible page.

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| First ping: the chart is uncovered from the door | A ring from the door; the picture and blips are drawn only inside a pixel disc of the ring's radius (7, 13, 20 ... 80 chart px) | Load (fonts ready, page visible, scroll within 40 px of the top) | 12 steps of 0.1 s, 1.2 s in all | Chart fully drawn, no ring |
| Headline lines | The h2 is split into words to find its lines; each line's words switch from hidden to visible | The first ping's steps 4, 8 and 12 (one third, two thirds, full range) | Hard cuts at about 0.3, 0.7 and 1.1 s; the plain text is put back at the end | Visible |
| Rest of the page | `[data-rv]` elements switch from hidden to visible | End of the first ping | One hard cut at 1.2 s | Visible |
| Ping ring | Outline of a midpoint-algorithm disc, 2 screen px thick, on the ink canvas, clipped to the scope; at most three alive | Pointer move over the scope (fine pointers, at most one every 0.7 s), click or tap on the scope (at once), keyboard focus or press on a blip button or a legend button, a range change, a sent message | 12 steps of 0.07 s, 0.84 s; redrawn only when a step changes | No ring; see instant highlight |
| Blip answers | The blip (and each route or tram-line dot) is redrawn in its hue mixed toward the water at 1, 0.78, 0.62, then 0.46 at rest; a DOM chip shows its name and its distance from the ping | The ring's radius reaches the blip | Three light steps of 0.5 s; the chip stays 1.5 s | Instant highlight |
| Instant highlight | Everything within range of the ping lights at full strength with its chip, then returns to rest | Any ping without the motion layer (reduced motion, CDN blocked) | Held 1.5 s by one timer; no loop | This is the reduced form |
| Keyboard focus on a blip | An amber square, 2 screen px thick, round the blip on the ink canvas; a ping from the blip; the range changes if this one cannot show it | `:focus-visible` on a button of the hidden blip list | Instant; the ping as above | Square and instant highlight |
| Range steps | The chart cuts to another drawing; the four ring labels, the scale note and `aria-pressed` change; one ping from the door | ScrollTrigger on the second and third part (`top 60%`), in both directions; or a range button | Hard cut, then the 0.84 s ping | Hard cut, instant highlight |
| Button echo | Two rectangles 3 px (2 px line) and 6 px (1 px line) outside the tile switch to visible, the second by a delayed `visibility` transition | Hover (hover-capable pointers), `:focus-visible` | 0 and 0.06 s; they stay while hovered or focused | Both at once |
| Button contact | The echoes collapse inward (outer after 0.045 s, inner after 0.09 s, by a `steps(1, end)` keyframe on `visibility`) and the face inverts (amber to deep with amber ink; outline to bone with deep ink) | `pointerdown`, Enter or Space; on touch the echoes show for the collapse only | Held for the press, at least 0.16 s from `pointerdown` | Inverted face, echoes off at once |
| Range and legend buttons | Hover: bone rim and land fill (range), land fill (legend). Press: bone face, deep ink | Hover, `:focus-visible`, `pointerdown`, Enter or Space | Instant; the press is held at least 0.16 s | Same |
| Morse underline | The solid dust rule is replaced by a bone pattern: the Morse code of the link's first letter or figure (2 px dots, 6 px dashes, 2 px gaps, 6 px between repeats) as a repeating background; `clip-path` uncovers the first group one element at a time, then the whole width | Hover, `:focus-visible`; on touch `pointerdown`, held at least 0.2 s | 0.04 s per element of the first group, the rest at once | Whole pattern at once |
| Field waterline settles | A 6 px stepped wave under each field, one regular 24 px tile in 4 px columns; it cuts to a lower wave, then to a flat 2 px line | The field's value becomes valid (`input` or `change`); back to the wave when it is empty or invalid | Two cuts 0.09 s apart | Straight to the flat line |
| Field focus and error | Amber 2 px outline on focus; on an error the strip turns the fault tone and the message fills the reserved line; focus moves to the first bad field | `:focus`; submit; cleared on `input` when the value becomes valid | Instant | Same |
| Dialog opens | `clip-path` polygon on `.dlg-wipe`, a wedge from twelve o'clock that grows clockwise through the panel's corners and edge middles | Either directions button, the Door legend button or the Door blip button | 8 steps of 0.04 s, 0.32 s; the backdrop cuts in at once | Instant |
| Dialog closes | The same wedge shrinks counter-clockwise, then focus returns to the opener | Close, Escape, a press that starts and ends on the backdrop | 6 steps of 0.04 s, 0.24 s; a forced second Escape closes at once and `settle()` clears the state | Instant |
| You are on the chart | A pink blip with the visitor's name is added at chart pixel 150, 105 (the landward edge at every range); the door pings; the ring reaches the blip on its last step and lights it; the readout names the day | A valid message | The 0.84 s ping, then the blip's three light steps; the name chip stays | Blip, chip and readout at once |

Touch and keyboard equivalents: a tap on the scope pings from that point (no hover pings on touch); Tab reaches every blip and every legend button, focus pings from it and Enter on Door opens the directions; buttons show the echo collapse and the inverted face on tap and on Enter or Space, held at least 0.16 s; links show their Morse on tap, held at least 0.2 s, and on focus.

## Adapting

1. **The place.** Set `COAST` (northing, shore), `PIERS`, `CANAL`, `BREAKWATER`, `STATION` and `ROUTE` in metres from the door, with the door at 0, 0. Water should lie on the copy's side.
2. **The marks.** `BLIPS`: name, kind, position, the ranges that show it, and the side its label opens on at each range.
3. **Ranges.** `RANGES` holds three distances and their ring names. Each `.part` names its range in `data-range` order.
4. **Colour.** Change `--watch`, then `--deep`, `--land` and `--block` as darker and lighter steps of it; the shoals and roofs are mixed from those.
5. **Copy.** A name of up to eight characters, one paragraph of about 30 words.
6. **The form.** Rules and messages are in `F`; nothing is sent.
## Lineage

Art direction pass, December 2026: the round scope beside the copy became a full-window chart with a redrawn harbour; Handjet and Host Grotesk replaced by Sixtyfour and Overpass.
