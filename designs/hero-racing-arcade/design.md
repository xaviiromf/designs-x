---
title: Racing arcade league-night hero
section: hero
subject: "Late Apex, a racing arcade in Turin with eight linked sit-down cabinets, asking visitors to book a seat for Thursday league night (heats of eight every 20 minutes from 19:00 to 23:00, EUR 6 a heat) and letting them see last week's standings."
aesthetic: "A wet Turin avenue at seven in the evening, seen from behind a small red car: lit arcades on both sides, their light broken in the road, rain across all of it. The words stand in the corners, like the readings on the cabinet. Below it the room itself, eight cabinets from behind, and the tram passing with the address on its flank."
mode: dark
style: retro
fonts:
  - "Press Start 2P (Google Fonts): title, lap record, speed and heat times, the lettering of arcade screens."
  - "Sofia Sans (Google Fonts, 400 to 800): copy, form, table."
js: "Draws the street in 32 colours on a canvas of about 360 by 225 pixels, thirty times a second while the car moves and the street is on screen (about 2 ms a picture); the button that stops the car; eight cabinets and a tram drawn once on small canvases; the booking form, where the heat decides which cabinets are free (nothing is sent), and the standings dialog. No libraries."
libraries: []
tags:
  - "hero"
  - "racing"
  - "arcade"
  - "pixel-art"
  - "rain"
  - "night"
  - "canvas"
  - "steering"
  - "booking"
use_when:
  - "A venue or event about driving or arcade games that wants the picture to do the talking."
  - "One short title, one line of facts, one action."
  - "A place with a street of its own; the walls, tram and skyline can be redrawn."
avoid_when:
  - "Heroes that carry a paragraph or a product shot."
  - "Pages where movement behind words is not wanted."
  - "Racing brands that need real cars or real circuits."
---

## Why it works

**The one bold idea: the race runs through the city the arcade is in.** Dusk, rain, porticoes, an orange tram coming the other way and a dome at the end of the avenue.

- **Light does the composition.** Everything is slate and petrol except the arches, and the arches come back upside down in the road. The red car is the only other colour.
- **Words are instruments.** Title, lap record, speed and the action take one corner each, in modest sizes; the middle of the window belongs to the street.
- **Every pixel is one of 32 colours,** and the road is not drawn: it is the picture above it, mirrored through a second list of colours and broken by the slabs.
- **You steer.** The street shifts with the pointer; the button stops the car, and the rain with it.
- **You book by sitting down.** Twelve heats run across the top; under them stand the eight cabinets, seen from behind with the same street on their screens. A taken seat has a driver in it, a free one shows its red back, yours lights up.
- **The page leaves by tram.** The one from the street comes back from the side, edge to edge, with address, price and links on its cream flank.

## Do not touch

- **`facade` is the architecture:** it answers what colour a wall has at a height and a place along the bay. Change it and the city changes.
- **Walls go from far to near,** one column at a time, so bends hide what they should.
- **`WET` is the rain:** for each colour, what it looks like in the road.
- **The loop stops** when the car stands, the street leaves the window, the tab is hidden or the standings are open.
- **Lettering has a hard outline** of the ink colour so it holds over lit windows and the tram.
- **Cabinets are radio buttons.** Taken ones are disabled and say so in words, never by colour alone. The `TAKEN` table is the room's state for each heat.
- **The canvas is hidden from assistive technology;** the lap record is text, the speed is decoration.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| The street | Walls, slabs, lamps and tram pass; the avenue bends slowly; rain falls | Load; stops with "Stop the car", off screen, behind the dialog | Continuous, 30 pictures a second | One still picture, no button |
| Steering | The view and the car shift sideways, with a slight lean | Pointer over the picture; left and right arrows on the button | Eases over about 0.6 s | Not offered |
| Speed | The number follows the car | Driving, stopping | With the car | 0 |
| Cabinets | Drivers sit down or leave, the chosen one lights up | Choosing a heat or a cabinet | Instant | Same |
| Buttons, heats, links | Colour swap | Hover, focus | Instant | Same |

## Adapting

1. **Copy.** Two short lines for the title, one line of facts, one record.
2. **City.** `facade` for the walls, `sky` for the skyline, `tram` for the traffic; `BAY`, `ROOF` and `WALL` are the proportions in centimetres.
3. **Weather and hour.** Edit `PAL`, and `WET` with it: each entry names the colour seen in the road.
4. **Car.** Rectangles in `car`, 84 by 52 pixels.
5. **Speed and bends.** The target speed is 1500 units a second; the two sines in `frame` are the bends.
6. **Form.** Rules are in `RULES`; heats and cabinets are radio buttons; `cabinet` draws one cabinet, 40 by 84 pixels, as free, taken or yours.

| Token | Role |
|---|---|
| `--wet`, `--ink` | Ground and dialog; text on cream and yellow, outline of the lettering |
| `--text`, `--amber` | Text on the picture; the action, the record, focus |
| `--cream`, `--wet-2`, `--alert` | Flank of the tram, hover on the heats, errors on the dark |
| `--px`, `--cp` | One pixel of the street; one pixel of the room and the tram |
| `--t-*`, `--gut`, `--tap`, `--max-w` | Type scale, side gutter, control height, content width |
## Lineage

Art direction pass, December 2026: the striped sun, purple night and empty highway became a wet avenue in Turin with arcades, tram and reflections; the pinned scroll, start lights, pit board drop and pixel-corner buttons were removed, and GSAP, ScrollTrigger and Lenis with them; Handjet and Host Grotesk replaced by Press Start 2P and Sofia Sans. Second pass, same month: the cream form and the list of facts became the room with its eight cabinets and the side of the tram.
