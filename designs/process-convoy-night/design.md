---
title: A guild's night explained as one route across a star chart
section: process
subject: "Halfway Station, a fictional flight club of about sixty pilots who fly a cargo convoy every Friday in the space-trading simulator Longhaul; the night has five steps (Muster, Plot, Jump, Dock, Debrief) and a sign-up."
aesthetic: "A flat, printed star chart in petrol green: a coral ringed planet in the middle, a moon off the corner, twin suns, a wheel station and a cargo dock, joined by one thick cream route. Title and labels are drawn in single strokes like a plotter's."
mode: dark
style: retro
fonts:
  - "A stroke alphabet drawn in the page (a 4 by 6 grid, angled corners): the title, the five step names and their times, the sign-up heading and the callsign on the hull."
  - "Chakra Petch (Google Fonts, 400 to 700): everything that is read, 17 to 24px."
js: "Builds the chart as SVG for the size of the window, moves nine ships along the route when a step is chosen, picks out one wing, draws the ship you sign up for with your callsign on it, opens the rules and runs the form (nothing is sent). No library."
libraries: []
tags: [process, steps, route, star-chart, space, convoy, guild, illustration, svg, tabs, form, dialog]
use_when:
  - "Four to six steps that happen in order at set times or places."
  - "Clubs, tours, deliveries or services whose process really is a journey."
  - "The same few roles do something different at each step."
avoid_when:
  - "Steps that must be read side by side; only one is open at a time."
  - "Processes with no order, or more than six stops. The chart gets crowded."
  - "Sober subjects. The planets are cheerful."
---

## Why it works

**The one bold idea: the process is a line you can fly.** The five steps are five places on one chart, and one line passes through all of them: up from the station, past the suns, behind the ringed planet, out to the dock and up to the moon. Choose a stop and nine ships fly there along the line; the part already flown turns solid.

- **One thing dominates.** The planet is twice as large as anything else and sits at the step the whole night is about, the jump at 21:00.
- **Every place is drawn,** with its own colour and shape, so the steps are told apart before their names are read.
- **The route goes behind things.** It passes under the rings and the planet, which gives a flat drawing its depth.
- **The strip below stays calm:** what happens on the left, what each of the three wings does on the right. The wing names are buttons that pick out their three ships.
- **The sign-up is the next sheet of the same chart.** Your ship fills it, seen from the side, with the edge of the ringed planet under it. The hull carries the callsign as you type it, in the page's own stroke alphabet; choosing a wing changes the ship; a smaller one marked MENTOR flies ahead on the route. The form is one yellow strip below, in the place of the dark strip above.

## Do not touch

- **`P`, `B` and `L` in `draw()`** (stops, bodies, labels), in fractions of the chart, once for wide windows and once for phones. Move a stop and check its body and label too.
- **On phones the route zigzags** and the labels follow its order from top to bottom, so Muster is always read first.
- **Drawing order:** sky, route, bodies, lettering, stops, ships.
- **Flat colour only.** Shadows are shapes. No glow and no gradient.
- **Labels carry a wide edge of the sky colour** so that lines never cut a letter.

## Adapting

Edit `STEPS` (name, time, heading, text and one line per wing) and `WINGS`. The alphabet has A to Z, the digits, hyphen, full stop, underscore and apostrophe; a callsign with any other character is set in Chakra Petch. `HULL` holds the three large ships, about 1000 units long, each with the box its name must fit. To change the journey, redraw the five bodies: each is one line of SVG around its own centre, about 200 units across.

## Motion

| What | Values |
|---|---|
| Ships fly to the chosen stop | once per choice, 0.7s plus a little for distance, ease in and out |
| The large ship pulls forward | once when another wing is chosen, 0.6s |

Nothing moves otherwise. With reduced motion the ships are simply there.

## Tokens

| Token | Role |
|---|---|
| `--night`, `--band`, `--grid`, `--deck` | Sky, far stars, chart lines, text strip |
| `--star`, `--soft` | Text, route and light parts; quiet text and shade |
| `--coral`, `--rust`, `--peach` | The planet and station parts |
| `--mint`, `--lamp`, `--pink` | Scouts, haulers, escorts; also dock, suns and times |
| `--ink`, `--error` | Outlines and text on yellow; form errors |

## Lineage

Art direction pass, December 2026: a pixel viewport beside a numbered list became one illustrated chart across the window; the shared family faces gave way to a drawn stroke alphabet and Chakra Petch; the canvas, GSAP and Lenis were removed. Later the same month the plain yellow sign-up became a second sheet with the ship and its name.
