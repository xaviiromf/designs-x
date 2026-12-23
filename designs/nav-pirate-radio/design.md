---
title: Radio station navigation on a lit tuning dial
section: nav
subject: "The site navigation of Static Harbour 87.9, a fictional community radio station in Marseille that began in 1987 as an unlicensed transmitter in a trawler's wheelhouse."
aesthetic: "A 1970s receiver at the size of the window: a sheet of amber glass lit from behind with the frequency across it in wide black numerals, a red needle, and under it a panel in red-lead hull paint with one big tuning knob cropped by the corner."
mode: dark
style: retro
fonts:
  - "Michroma (Google Fonts, 400): the frequency, the scale, the station names and the headings. A wide square-round face of the kind printed on hi-fi panels."
  - "Barlow Semi Condensed (Google Fonts, 400 to 600): everything that is read, 18 to 22px."
js: "Draws the FM scale in SVG for the window's width, tunes from pointer, drag, arrow keys, scroll position or the knob, shows what is on now from the day's schedule in Marseille time, and runs the listen and request dialog (nothing is sent). No library."
libraries: []
tags: [header, menu, radio, tuner, dial, knob, frequency, sticky, schedule, live-status, dialog, form, svg]
use_when:
  - "A radio station, podcast network, label or venue with four to seven sections and one name or number worth setting enormous."
  - "The sections can sit on one honest scale (a frequency, a year, a distance) and people will move along it."
  - "The menu should stay on screen as one slim, familiar object after the first screen."
avoid_when:
  - "Sections need submenus, or there are more than seven of them."
  - "The product has no link with radio or tuning; the dial would be costume."
  - "A quiet page. The amber field and the 370px numerals are loud on purpose."
---

## Why it works

**The one bold idea: the dial is the header, at the size of a wall.** The top two thirds of the first screen are one sheet of lit glass. The frequency you are tuned to runs across it in numerals almost 300px tall, the FM scale runs from edge to edge below, and the six sections are printed on it as stations at real FM frequencies.

- **One needle, four hands.** Pointing along the scale, dragging it, the arrow keys and the knob all move the same red needle, and the numerals change with it. Between stations they go pale, as a weak signal would. Leaving the scale returns the needle to the section you are reading.
- **The same dial becomes the slim bar.** The header is sticky with a negative offset, so scrolling hides the numerals and leaves the 132px scale with its stations at the top of the window. No second menu, no layout change.
- **The knob is the picture.** Black bakelite with a scalloped grip and a turned aluminium cap, cropped by the corner of the window. It really tunes.
- **The sections below keep to the receiver.** The day is a second sheet of glass with 24 hours along its edge and the hours of music, talk and tapes in print; the archive is a shelf of cassette spines in order of date; the membership price and the studio phone are set like frequencies.
- **Three colours in real proportions.** Amber glass, red lead, and black print. The current programme in the schedule and the membership section are lit in the same amber as the dial.

## Do not touch

- **The scale must stay the last row of the header,** `--slim` tall; the sticky offset is `--slim` minus `--h`.
- **The needle stops under the station's name** (`--top`), so it crosses the numerals but never the words.
- **`tune()` is the only writer** of the needle, the numerals, the knob and `aria-current`.
- **On phones the six stations are evenly spaced** and the scale is stretched between them (`pts()`), so every name has a target 65px wide.
- **Dark print on amber, cream on red lead.** Both pass AA at reading size; cream on amber does not.

## Adapting

The lit hours are drawn from `DAY`; the spines come from a short loop and are decorative. The phone number is from the range the French regulator keeps for fiction and the addresses end in `.example`. Change `data-f` and the names in the station list, the matching sections, and `DAY` for the schedule; the line at the top, "next", the highlighted row and the request message all follow. For another period of receiver, change `--glass`, `--hot`, `--edge` and `--hull` together.

## Motion

| Animation | Trigger | Timing | Reduced motion |
|---|---|---|---|
| Needle and knob move to a station | Section change, focus, leaving the scale | 0.22s ease-out, interruptible | Instant |
| Needle, numerals and knob follow the hand | Pointer on the scale, drag on the knob | Instant | The same |

## Tokens

| Token | Role |
|---|---|
| `--glass`, `--hot`, `--edge`, `--print` | Lit glass, its bright and dim parts, the printing |
| `--hull`, `--hull-2`, `--shade`, `--cream` | Panel paint, its darker coat, edges, text |
| `--t-f`, `--t-h2`, `--t-body` | Frequency, headings, text |
| `--slim`, `--pad`, `--s1` to `--s5` | Height of the scale, side margin, spacing |

## Lineage

Art direction pass, December 2026: a small pixel dial over an empty page became a full-width lit dial with giant numerals and a working knob; Michroma replaced the family's pixel face; GSAP and Lenis were removed. After review the lower sections, which were text columns, got the day in lit hours, the tape shelf, the giant 4 and the giant phone number.
