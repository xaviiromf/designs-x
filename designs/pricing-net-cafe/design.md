---
title: Pricing for a 24-hour PC room, written on the front of the building
section: pricing
subject: "Afterimage, a fictional 24-hour net cafe (PC bang) with 96 seats on two floors near Seomyeon in Busan, selling time by the hour, by the night and on a 30-hour card."
aesthetic: "The street front at night in pixel art: brick lit in steps by its own signs, two floors of windows with players at their screens, and the prices as the light boxes a Korean street really has, in red, cobalt, pink and yellow."
mode: dark
style: retro
fonts:
  - "Black Han Sans (Google Fonts, 400): the signs, prices and headings. A Korean signboard face, so the Latin, the figures and the Hangul on the front share one hand."
  - "Gothic A1 (Google Fonts, 400 to 700): everything that is read, 17 to 20px."
js: "Draws the wall once on a low-resolution canvas around the real positions of the signs, draws the six rule objects, changes the three prices with the booth type, and runs the seat form with a numbered slip (nothing is sent). No library."
libraries: []
tags: [pricing, plans, net-cafe, pc-bang, korea, night, signage, facade, pixel-art, canvas, booking, dialog]
use_when:
  - "A place that sells time or entry (net cafe, arcade, karaoke, sauna, laundromat) with two to four prices and a street front."
  - "The prices are simple enough to paint on a sign."
  - "One choice, such as the type of seat, changes all the prices."
avoid_when:
  - "Plans that differ by long feature lists; a sign has room for one line."
  - "A product with no physical place."
  - "A calm brand. Four saturated signs compete on purpose, as they do in the street."
---

## Why it works

**The one bold idea: the building is the price list.** In a Korean shopping street the front of the building is covered with light boxes that say what is upstairs and what it costs. So the name is a white signboard across the whole width, and the three prices are three signs of different shape, colour and size.

- **Not three equal cards.** The hour is a long cobalt box because most people come for an hour or two. The night is a tall pink blade with 야간, "night", on it. The 30-hour card is a square yellow box.
- **You can see what you are paying for.** Between the name and the prices are two floors of seats with people playing.
- **The signs light the wall.** Bricks near a sign take its colour in three hard steps, worked out from where the sign really is.
- **The street is the footing:** a snack stall, two vending machines, a delivery scooter and the lit staircase, then the counter: booth type, what it includes, and the button.
- **Then you go up the lit stairs.** The rules sit on the yellow of the doorway, and each is a thing on a shelf: an ID card with the 19 badge, a clock at 08:00 on the night blanket, the kiosk, the cards, two seats in one booth, a bowl of ramyeon.
- **Every sign is a button** that opens the seat form with that price chosen.

## Do not touch

- **Signs are HTML, the wall is a canvas.** `draw()` reads the signs' rectangles, so sizes may change freely; it runs again when the window changes.
- **One art pixel is three CSS pixels,** two on phones. No blur, no glow: light is a tint on whole bricks.
- **No line on a sign longer than it takes to walk past.** Conditions belong in "Before you sit down".
- **The window rows give no count.** The number of free seats is in the text at the counter.

## Adapting

Edit `PRICE` and `BOOTH`, the text on the signs and their three colours. The Hangul is decoration with a meaning; check it with a reader of the language before changing it. The rule objects are in `THING`, 44 by 34 art pixels each. On phones the signs keep their places: two boxes beside the night blade. For another street, redraw `stall`, `vend`, `ped`, `door` and `shutter`.

## Motion

None beyond a 3px press on the signs. The windows do not flicker.

## Tokens

| Token | Role |
|---|---|
| `--brick`, `--road`, `--bar` | Wall behind the canvas, page, counter |
| `--white`, `--red`, `--blue`, `--pink`, `--yellow`, `--ink` | Signs and their lettering |
| `--paper`, `--soft` | Text and quiet text on dark |
| `--t-h`, `--t-body`, `--pad`, `--s2` to `--s5` | Type and spacing |

## Lineage

Art direction pass, December 2026: a headline over three price cards became the lit front of the building; Black Han Sans and Gothic A1 replaced the family's shared faces; GSAP and Lenis were removed. Second pass, same month: the text rules became objects on shelves, and the phone layout became a front with signs again.
