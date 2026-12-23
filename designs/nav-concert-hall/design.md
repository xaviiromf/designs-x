---
title: Twenty names in red
section: nav
subject: Sala Nabrzeże (fictional), a 1,480-seat concert hall on the Gdynia waterfront that opened in 1926, in its hundredth season (September 2026 to June 2027). The season index is the navigation, with the hall, visiting information and a box office built on the same lines below.
aesthetic: A letterpress season sheet. White paper, one red ink, twenty composers set line by line in Poland's own 1918 revival typeface, and a red programme note that the chosen month opens into.
mode: light
style: editorial
fonts:
  - Brygada 1918 400-600 with italics (Google Fonts, variable). Composers, works, headings, prices
  - Afacad 400-700 (Google Fonts, variable). Months, times, navigation, text and form
js: Opens one month at a time beside the index (pointer, click or arrow keys; an accordion under 1000 px), carries a chosen concert into the reservation form, marks the chosen seats in the drawing of the hall, prices them and shows a confirmation.
libraries: []
tags: [navigation, index, season, concert-hall, music, venue, accordion, booking, form, typography]
use_when:
  - A programme of about eight to twelve periods, each with two or three names people recognise (seasons, festivals, lecture series, exhibitions, reading lists).
  - The names are the reason to come, and are worth more than pictures of the venue.
avoid_when:
  - Entries need images to be chosen, or their names mean nothing alone.
  - There are more than about twelve lines. The whole index has to be seen at once.
---

## Why it works

**The one bold idea: the season is the menu.** Ten months, one line each, two composers to a line, all visible at once at reading distance for a poster. There is no "What's on" to open. The chosen month turns into a red bar that runs into a red column, like the tab of a file, and the column holds its two concerts.

- **One ink.** Red on white, white on red. Dark brown-black is kept for text that must be read small. Nothing else has a colour, so the selection cannot be missed.
- **The typeface is the picture.** Brygada 1918 was revived for the centenary of Polish independence. Its Polish letters (ł, ó, ę, ż) are drawn as well as the rest, and at 65 px in regular weight they show it. No bold, no capitals.
- **Uneven lines are the texture.** Szymanowski and Lutosławski nearly fill the measure; Bach and Handel take half. Nothing is adjusted to look even.
- **The lines share the window's height.** Each line is a tenth of the space under the header, so the last night of the season is always on the first screen.
- **One photograph, very close.** Below the index a pair of cellos bleeds off the left edge, next to a line about the sound. No faces, no empty auditorium.
- **The box office is the season again.** Stalls, Circle and Choir are three lines with a price where the month was, and the chosen one runs into a red column that holds the form. Visiting information keeps the same type.
- **The room is a drawing.** The hall is cut from end to end in the one ink, walls and floors solid. The seats you choose fill up.

## Do not touch

- All ten months stay visible. Do not page, scroll or collapse the index on a wide screen.
- The bar and the column are the same red with no line between them.
- Names keep one size and regular weight. Emphasis comes from the bar only.
- On a phone the notes open under their month, never in a separate view.

## Adapting

- Change `--red` to the house colour; it needs 4.5:1 with white both ways.
- Each month is one `li.month` with a button and a `.notes` block. A single name on a line is fine, three names need a shorter `--line`.
- The drawing is one inline SVG with a group each for `stalls`, `circle` and `choir`; `data-area` on the section says which is filled. Redraw the walls for your own room.
- Options in the select carry `data-chorus` when the choir seats are taken.

| Token | Role |
|---|---|
| `--red`, `--red-deep`, `--red-tint` | The ink and the notes column / declared for a darker press state / hover |
| `--paper`, `--ink`, `--ink-soft` | Page, small text, secondary text (7:1) |
| `--line` | Height of one month, a tenth of the space under the header; the name size follows it |
| `--notes`, `--bar`, `--gutter` | Notes column, header height, page margin |
| `--font-display`, `--font-text`, `--t-*`, `--s-*` | Type and spacing scales |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/cello.webp` | Two cellos being played, close view | Amit Chattopadhyay | CC BY 2.0 | https://www.flickr.com/photos/amitchat/3977394832 |

## Motion

None beyond colour changes on buttons (0.15 s). The month changes at once, because people run up and down the list.

## Lineage

Art direction pass, December 2026: the platform plan and mega-menus were replaced by the index; GSAP and Lenis removed. Full-page pass, same month: visiting lines set at the size of the season, the box office rebuilt as three lines and a red column, the hall drawn in section.
