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
- **Red means a rule**, plus the clock on Friday. Amber appears only as light falling on the top of the paper from the lamps.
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

## Lineage

Art direction pass, December 2026.

## Adapting

Start with the colour tokens and the nine tickets. A ticket is one `<li class="slot">` with its `--tail` (0, 1.5 or 3rem), a ball, and a button whose `.paper` holds the head (station and since), a glyph, the name, the role and the dish lines (black) with one modifier (`.t-mod`, red). Add the matching entry to `COOKS` in the same order (bio, two menu lines and the rule) and its shift row (`data-s`, `data-e` in minutes from midnight, with `--s` and `--e` as fractions of 07:00 to 01:00). Keep dish lines short: about 15 characters fit one printed line on the narrowest desktop ticket and 22 on the scroll row. Longer lines wrap with a hanging indent. Ticket names scale with `min(var(--t-xl), 16cqi)`, so a ten-letter surname always fits one line.

For a different count, change `repeat(5, ...)` on `.rail-wrap`, the number of `.channel` elements (one per row) and the `.slot:nth-child(n+6)` half-bay offset at the 1200px breakpoint. Drop the offset when the second row is full. For another subject, keep the object and the physics and change the vernacular: luggage tags on a carousel, bag tags on a coat rail, work orders on a garage board. A new glyph needs a `data-g` key and a `LOOPS` entry that starts and ends on its static drawing.

Retiming and removing motion:

- **Load:** offsets live in the `tl` built after fonts load (1.5s cap). Chrome is at 0.1, the h1 lines at 0.15 (0.45s each, 0.18 stagger), the channels at 0.45, the tickets from 0.8 with a 0.12 stagger, and the hint at 1.6. `printTicket()` holds the print, kick, settle and lamp. To drop the print, delete the `inX` sets, the `vis.forEach` and the `later` triggers. The tickets then hang in place and still swing.
- **Physics:** `0.004` (rail velocity to degrees, also the desktop drag), `0.0016` (page velocity), `0.006` (pointer velocity) and its 0.8-per-frame decay, `LEAN`, the 90ms stillness before settling, the ±2deg focus push and `1.2 * t.k` in `settle`. For a stiffer rail, lower the multipliers. To remove the swing, delete `gsap.ticker.add(sway)`.
- **Hover, press, sweep and lamp timings** are the `--d-*` and `--ease-*` tokens. Dialog, TR1 and form-swap timings are in the script next to each `fx` hook.
- **Clock range:** `start: 'top 70%', end: 'bottom 60%'` on `#shifts`. The 72 steps are 18 hours in 15-minute increments.
- **Reduced motion** is its own matchMedia branch: no Lenis, no print, no swing, no loops (poster frames only), the lamp pool brightening instantly on hover and focus, instant buttons and a dialog that appears and closes at once. The clock rests at 18:30, first ticket, and only the slider moves it.

| Token | Role |
|---|---|
| `--pass-steel` | Page ground: flat mid-tone stainless; also the plate above each channel and the sticky readout |
| `--docket` | Ticket paper, dialog, input fields, lit shifts, chosen chip, focus inner ring |
| `--ribbon-black` | All text, focus rings, button fills, the clock thumb, lit shift outlines, event marks, error marks |
| `--steel-deep` | Secondary text, hint, unlit shift outlines, chip and field borders at rest |
| `--ribbon-red` | Modifier lines and the dialog rule only |
| `--heat-lamp`, `--pool`, `--pool-0` | Light only: the clock line, and the radial lamp pool behind tickets and the dialog glyph (`--pool-0` is its transparent end) |
| `--track` | Unfilled slider track, #5A6166 (3:1 on steel) |
| `--channel-hi`, `--channel-mid`, `--channel-lo` | The grabber channel's lip, faces and slot (the only gradient) |
| `--ball`, `--ball-rim` | Steel balls |
| `--rule` | Hairlines between shift rows and under the header |
| `--veil` | Dialog backdrop (ink at 55%, with a 4px blur) |
| `--font-print`, `--pins`, `--pins-small` | Doto, with ROND 100 for display and ROND 45 for ticket sizes |
| `--font-voice` | Alegreya Sans: everything the restaurant says |
| `--t-xs` | 14px: hour axis, chip badge |
| `--t-s` | 16px: ticket head and role, secondary lines, hint, errors |
| `--t-m` | 18px: body, ticket dish lines (leading 1.35 on tickets, 1.55 in text) |
| `--t-l` | 24px: lede, readout event, dialog role and rule, result summary |
| `--t-xl` | 32px: ticket names (capped by 16cqi), h2 |
| `--t-2xl` | 42.7px: clock readout, dialog name at width |
| `--t-display` | 37 to 88px fluid: the h1 |
| `--s-1` to `--s-9` | Spacing: 4, 8, 12, 16, 24, 32, 48, 72, 112px |
| `--gutter` | Side padding, 16 to 48px |
| `--measure` | Bio line length in the dialog, 62ch |
| `--col-gap` | 12-column gap |
| `--ticket-w`, `--ticket-gap` | Scroll row: 78vw (max 18rem) with 1.5rem gaps below 768px, 16.5rem with 2rem gaps to 1199px; from 1200px tickets fill five columns with 1.5rem gaps |
| `--pool-x`, `--pool-y` | How far the lamp light spills past the paper (half a gap on the scroll row, 3rem and 4rem on the desktop rail) |
| `--channel-h`, `--ball-d`, `--rail-pt` | Channel height, ball size, headroom above the channel |
| `--tooth` | Torn-edge tooth width (depth is half) |
| `--thumb` | Slider thumb; also the inset that aligns bars and the clock line with it |
| `--header-h` | Sticky header height from 768px (0 below, where the header scrolls away) |
| `--r-btn` | 2px on buttons, chips and fields. Tickets and the dialog are square. The thumb and balls are round. |
| `--d-press`, `--d-quick`, `--d-lamp`, `--d-fill-out`, `--d-ui`, `--d-fill-in`, `--d-release`, `--d-sweep` | 0.12, 0.2, 0.3, 0.3, 0.35, 0.4, 0.45, 0.45s |
| `--ease-out`, `--ease-release`, `--ease-pop` | expo.out, power3.out, back.out(2) as cubic-beziers |
