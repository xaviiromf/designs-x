---
title: Brigade on thermal tickets
section: team
subject: The nine-person kitchen brigade of Sotobosque, a fictional seasonal restaurant in Valdivia, Chile.
aesthetic: The pass of a working kitchen, close up. Long thermal tickets with curled, torn ends hang from aluminium grabber rails over brushed steel, printed in coarse blue-black dots with one red line each and warmed by heat lamps.
mode: light
style: handmade
fonts: ['Doto 900, square dots (Google Fonts). Everything the ticket printer prints', 'Alegreya Sans 400, 500 and 700 (Google Fonts). Everything a person says or fills in']
js: Swings a ticket once on hover or arrow keys, opens a cook in a full-window dialog with Previous and Next, moves a Friday clock over the shift chart, and validates a stage request that becomes an email. No libraries.
libraries: []
tags: ['team', 'kitchen', 'restaurant', 'tickets', 'thermal-print', 'paper', 'dialog', 'form', 'shifts']
use_when: ['A team whose work leaves a physical trace people recognise, such as tickets, dockets, tags or labels', 'About six to twelve people, each with one thing they own and one rule']
avoid_when: ['Portraits are the point, or people expect headshots', 'More than about fifteen people']
---

## Why it works

**The idea: the pass at the start of service, seen from where the cook stands.** Three aluminium grabber rails run across brushed steel, and the page hangs from them as thermal tickets. The headline is not above the tickets, it is the first ticket. Each of the nine cooks is one ticket. The last ticket, the wide one, is the form for whoever comes next. Friday's shifts are printed along a length of the same roll laid across the counter.

- **Few facts, large.** A ticket holds four things: station, name, one order, one rule in red. Role, years and the short biography wait until the ticket is taken down.
- **Real thermal paper.** The stock is white with the shine off, buckled along its length, curled at the torn end, creased where a thumb pinched it, with an oil spot, sauce flecks and the dark scratches a fingernail leaves. The ends are cut on a toothed bar and one corner always pulls.
- **It prints like a thermal printer.** One face, three tricks, the same three the machine has: double height, white on black, and bold made by printing twice half a dot apart. There is no grey, so an ended shift is a checkerboard. One element in the print head is dead and leaves the same thin white line down every ticket.
- **Red means a rule**, plus the clock on Friday and the pen that ticks a box on the last ticket. Amber appears only as light falling on the top of the paper from the lamps.
- **Hanging, not floating.** A ticket pivots at the rail when the pointer brushes it or arrow keys reach it, then stops. Nothing runs in between, and there is no library.
- **The house voice is separate.** Alegreya Sans, drawn in Argentina, sets everything a person says or fills in. Doto sets only what the machine prints.

## Tokens

`--steel` #A9B0B2, `--paper` #F4F3EE, `--print` #1E1F27 (7.4:1 on steel), `--red` #B02A20 (5.9:1 on paper, 4.7:1 in the lamp light), `--lamp` 255 168 84. `--u` is one unit of a 1440 page (390 on a phone, 640 on a tablet). `--tail` on a ticket is how much blank paper hangs under the print.

## Paper

`img/paper-1.webp` to `paper-3.webp` are cut-outs with a transparent torn end, anchored to the bottom of the ticket at full width, so a ticket can be up to three times as tall as it is wide. `img/steel.webp` and `img/roll.webp` repeat. All five were generated for this design and weigh about 55 KB together. There are no photographs.

## Behaviour

- Tickets are buttons. Left and Right move along the rail. Opening one fills the window with that ticket and the cook's biography; Previous, Next and the arrow keys change cook; Escape or "Hang it back" returns focus to the ticket.
- On phones and tablets the nine tickets are one native sideways row under their own rail.
- The Friday slider moves in 15 minute steps and says the time, how many are in, and what happens next.
- The stage form checks on submit, then as you type, and ends in a prepared email. It says that nothing is sent until you email it.
- With reduced motion the paper does not swing.

## Adapting

- **A cook** is one `<li class="slot">` in the page (station, name, one order, one red rule, and `--tail` for the blank paper below), the matching entry in `CARDS` in the same order (role, since, biography, two menu lines, rule) and one shift row.
- **A shift row** has `data-s` and `data-e` in minutes from midnight, and `--s` and `--e` as fractions of 07:00 to 01:00.
- **Another number of cooks:** the board is a grid of 36 columns; give each slot its row and columns in `.s1` to `.s9` and add a `.grab` rail for each row. The form is the widest ticket and ends the last rail.
- **Names:** eleven letters fit the narrowest ticket. Longer ones need a smaller `--sq` (the horizontal squeeze) on `.nm`.
- **The form's options** are printed boxes that take a red pen cross when chosen. Keep the box and the cross together: colour alone is not enough.
- **For another subject,** keep the rail and the paper and change the vernacular: luggage tags, laundry tags, work orders on a garage board.

## Motion

| What | Values |
|---|---|
| A ticket swings at the rail | once per hover or arrow key, 1.3 degrees dying out over 1.3s |

## Lineage

Art direction pass, December 2026. Later the same month the form's choices became printed tick boxes and the Friday roster grew to reading size.
