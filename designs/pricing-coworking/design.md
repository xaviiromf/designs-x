---
title: The whole ropewalk, and what you open of it
section: pricing
subject: Membership plans (hot desk, fixed desk, studios for 2, 4 and 6) and hourly meeting rooms at Ropewalk Works, a fictional coworking space in a converted 1790s ropewalk, 96 m long.
aesthetic: A 96 m building drawn as one long plan from edge to edge of the page. Tar navy walls, white rooms with their furniture, a yellow rope down the middle, clear sky blue around it, and three very large prices underneath.
mode: light
style: technical
fonts: 
  - Hepta Slab (Google Fonts, 800), headings, prices and names
  - Chivo (Google Fonts, 400, 500, 700), body, controls, plan labels and forms
js: "Prices by headcount and billing, three levels of membership that open rooms on the plan, a studio size choice, a booking dialog for four meeting rooms and a free-day form. No library. Nothing is sent anywhere."
libraries: []
tags: [coworking, floor-plan, membership, headcount, billing-toggle, slab-serif, drawing, dialog, booking, form]
use_when:
  - A place sells access to physical spaces (coworking, makerspace, studios, members' club, storage, gym zones) and plans differ by which rooms and hours they unlock.
  - Price depends on headcount or seats, and some plans stop fitting as the team grows.
  - "There is a real floor plan to draw: rooms off a corridor or along one axis."
  - The page can afford a scripted, choreographed section (detailed tier).
avoid_when:
  - Plans differ by features, quotas or seats in software, with nothing spatial to show. Use a comparison table.
  - The building is a tangle of floors and wings that does not reduce to one simple plan.
  - You need a single static pricing card or a page that must work without JavaScript beyond basic reading.
  - Brands that need several accent colours; this design spends its only colour on 'open'.
---

## Why it works

**The one bold idea: the building is the spine of the page.** The ropewalk is 96 m long and 13 m deep, and it is drawn at that proportion across the full width, 15 pixels to the metre on a laptop. Desks, chairs, bicycles and booths are at the same scale. The rope that was made there runs down the middle and off both edges.

- **You buy rooms, so rooms switch.** What your fob opens is white with its furniture showing. What you book is pale blue. What stays shut is solid wall. Choose another price and the building changes above it.
- **Three levels, not five cards.** Hot desk, fixed desk, studio. The studio carries its own size choice. Each price is as tall as a room, and the chosen one is a full block of rope yellow with the only button in it.
- **The meeting rooms are the same drawing, closer.** Four rooms at one common scale: the table for fourteen really is longer than the table for four.
- **Hepta Slab, very heavy.** Thick slabs for a timber building; Chivo for everything you read.

## Do not touch

- The scale: 10 units are 1 m, one grid column is 4 m, the plan is 960 by 134. Room labels sit on it by percentage.
- White, pale blue and solid mean open, bookable and locked, everywhere on the page.
- Yellow is the rope, the chosen level and the hover of a room you can book. Nothing else.
- `--len` keeps a long price (£742.50) inside its column. Leave it on the two desk levels.
- Below 1240 px the plan keeps its size and is pulled sideways; the rope under it shows how much of the building is in view, its two arrows pull it along, and choosing a level brings its room to the middle.
- The free day is booked on the plan too: a stretch of the Walk at full size with twenty desks to choose from (ten on phones). The desks are radio buttons, so the arrow keys work.

## Motion

CSS only. Rooms open in 0.45 s, in order from the front door (up to 0.5 s later at the far end). On load the twist of the rope hauls along once. The dialog rises in 0.35 s. Reduced motion: every state is instant.

## Adapting

1. Draw your own building: walls in one solid shape, then one `g.rm` for each room with `data-room`, a floor, a door and furniture. Give each a label with the same `data-room`.
2. Put prices in `PLANS` in pence: `per` for a price per desk, `price` for a whole room, `adds` for the rooms it opens.
3. Three levels is the limit of the layout. Sizes of one thing go inside a level, as in the studio.
4. A square building does not suit this. The page needs something long.
5. Send both forms with `fetch` in their submit handlers.

| Token | Role |
|---|---|
| `--sky` | Page ground, dialog |
| `--tar` | Walls, text, buttons |
| `--open`, `--book` | Rooms that open, rooms you book |
| `--rope`, `--rope-2` | Rope and its twist, chosen level |
| `--shut` | Names of locked rooms on the wall colour |
| `--fs-*`, `--g` | Type sizes, page margin |

## Lineage


Art direction pass, December 2026. After review the plan got a rope to pull it on phones and the free-day form got its desks.
