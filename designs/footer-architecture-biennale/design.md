---
title: Architecture biennale footer drawn as a section through street level
section: footer
subject: The footer of Below Grade, the 6th Trieste Biennale of Architecture (fictional), an exhibition about foundations, soil, water and the infrastructure under cities, held from 22 May to 21 November 2027 in five venues in the old port, two of them underground. The footer shows how deep each venue is, takes a ticket reservation and gives press a contact to copy.
aesthetic: One architect's section across the whole page. White sky, the red earth of the Karst, dark harbour water, black poché for everything the cut goes through, and yellow for the room whose lights are on.
mode: light
style: technical
fonts:
  - Titillium Web (Google Fonts, 400/600/700/900)
js: "Load sequence, the venue tabs (the buildings themselves) with their detail text, a drawing that is pulled sideways on phones, ticket selection with a live total, date validation that names closed venues, the visitor stepper, an in-place reservation, copy-to-clipboard, eased anchors, the access dialog and the scrubbed wordmark. Nothing is sent anywhere."
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [architecture, exhibition, biennale, section-drawing, wordmark, tickets, tablist, illustration, press, scroll]
use_when:
  - An event, museum or building project spread over several sites, where depth, level or height is part of the story (underground venues, floors, terraces, a dig).
  - A footer that has to carry real jobs (where to go, how to book, who to call) and end the page with one strong brand moment.
  - Architecture, engineering, geology, infrastructure or heritage subjects whose own drawings can supply the visual language.
avoid_when:
  - Brands with no spatial story. Without real levels, the datum line and the level marks are decoration.
  - Pages that already end on a large cropped wordmark (cta-indie-game) or that run another scroll-scrubbed type effect nearby.
  - Dark or saturated brands. The quiet stone palette relies on one ink, one clay and one water colour.
---

## Why it works

**The one bold idea: the venues stand where they are, on one cut through the port.** The first screen is a section at 20 pixels to the metre. Street level crosses the page as a single black line. The pier shed is 1.80 m above it, the cistern's floor 6.40 m below, the tunnel runs off the right edge at 14.20 m. Each building is a tab, so the drawing is also the menu, and each floor level is set as the biggest type on the page, at its own depth.

- **Drawn the way a section is drawn.** What the cut passes through is solid black: walls, slabs, trusses, vault springings, footings. What stands beyond is a thin line. People 1.7 m tall give the scale. Timber piles go down under the warehouse and the pier.
- **Four colours, each a place.** White is air, red is terra rossa (the darker red is the flysch under it), blue-green is the harbour. Yellow is a lit room: the chosen venue, the chosen ticket, the button.
- **The tickets are printed with the section.** Four large stubs cross the whole page in the dark rock. Each carries the profile of the five floor levels once per visit: one cut for a day, two for two days, the whole season stacked, hatched for the reduced price. The chosen one is punched, and the reservation comes back as one big yellow ticket.
- **The page goes down with the drawing.** Tickets, press and the footer links all sit in the rock below the section. The last band comes back up to white sky, and the name "Below Grade" rises half out of a second ground line.
- **One face.** Titillium Web, drawn by students of the Academy in Urbino, carries figures, names and reading text; only size and weight change.

## Do not touch

- The scale. `--k` scales the drawing and every depth together: a text block sits at `--d` metres (`--d: 14.7` is the tunnel's floor plus its slab). Do not move one without the other.
- Street level is `y = 300` in each 288 x 780 drawing and `--street` on the page.
- `.room` is the only shape that changes colour with hover and selection.
- The last drawing runs past its box to x = 1300, so the tunnel always leaves the page.
- Phones keep the scale and pull the drawing sideways. The five levels stand above it as a line of steps, 3 px to the metre, so all five are seen at once; a step or a building brings that venue to the middle. The earth is cut just below the venues in view (`--cut`, set by `dig()`) and deepens as the cistern and the tunnel come in.
- The confirmed copy rules in the script (closed days, plurals, totals). `#selftest` checks them.
- The profile on the tickets uses the real levels, 6 units to the metre with street level at y = 30. If the venues change, redraw it.
- The rising wordmark fills the measure between the page margins and ends exactly at the page end; `fit()` recomputes its cut.

## Motion

GSAP 3.15 and Lenis 1.3.26. Load: the title rises, street level is laid from the pier to the right edge (1.1 s), the five levels and names follow left to right, 0.09 s apart. The drawing itself is there from the first paint. Response: a room lights in 0.25 s; the detail text swaps in 0.25 s; totals roll in 0.3 s; the ticket is punched in 0.35 s. Scroll: ticket perforations draw once, and the closing wordmark rises through its ground line with the scroll. Reduced motion: native scroll, everything in place.

## Adapting

1. Set the four places: `--stone` (sky), `--below` and `--deep` (earth), `--sea`, and `--lit`. White text must keep 4.5:1 on the earth.
2. Redraw the buildings in the 288 x 780 boxes: `.cutw` for what is cut, `.room` for the space inside, `.seen` and `.fine` for what stands beyond. Three to six fit.
3. Put each venue's real level in the text and in `--d`. If all your floors are at the same level, use another design.
4. Without water, delete `.water` and give the first column the plain `.at` position.
5. Edit `PRICE`, `NOUN`, `OPEN`, `FIRST` and `LAST` in the script, then run `#selftest`.
6. Send the reservation with `fetch` in the submit handler.

| Token | Role |
|---|---|
| `--stone` | Sky, rooms at rest |
| `--below`, `--deep` | Earth, and the rock that carries tickets and press |
| `--sea`, `--groundwater` | Harbour, water table on the closing band |
| `--lit` | Chosen venue and ticket, main button, focus ring on the drawing |
| `--flysch`, `--marl` | Ink and secondary ink (redefined as white inside `.lower`) |
| `--k`, `--top`, `--street` | Drawing scale, strip of sky for the title, street level |
| `--fs-*`, `--s1` to `--s10`, `--d-*`, `--ease-*` | Type, space and timing scales |

## Lineage


Art direction pass, December 2026.
