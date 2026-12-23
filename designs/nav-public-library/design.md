---
title: "A public library's menu as a shelf of books"
section: nav
subject: The site header of Linden Falls Public Library (fictional), a Minnesota city system of four branches, a small branch and a bookmobile, with catalog search, branches and hours, weekly events, and borrow and renew for a signed-in card.
aesthetic: "Six cloth-bound volumes standing on a birch shelf, filling the window: gilt and ink titles stamped down the spines in a high-contrast Bodoni, paper labels at the foot, cream pages when one is opened."
mode: light
style: clean
fonts:
  - "Libre Bodoni (Google Fonts, variable 400-700 with italic): spines, titles, names"
  - "Public Sans (Google Fonts, variable 400-700): labels, hours, text, controls"
js: "Plain JavaScript turns the six spines into buttons that open one book at a time, draws each branch's hours for the next seven days in the city's own time zone, renews loans, places holds and searches a twelve-title sample catalog. State stays in this browser tab. Without it the spines are links to the sections below."
libraries: []
tags: [library, public-service, opening-hours, catalogue-search, mega-menu, civic, timeline]
use_when:
  - "A library, archive, bookshop or publisher with four to seven main destinations, where the menu can be the first screen."
  - "Navigation that holds real tools (hours, renewals, search), not only links."
avoid_when:
  - "Every page of a large site: this is a home page menu. Inner pages need a slim bar."
  - "More than seven items or long labels; the spines need room for their type."
---

## Why it works

**The one bold idea: the menu is the shelf.** The first screen has no header and no hero. Six books stand on a birch board, each one a destination, and their titles run down the spines at up to 180px. Pick one and it opens: the others close up beside it and its pages take the rest of the shelf.

- **Real books, not coloured bars.** Heights and thicknesses differ, one title is set small on a thin volume, two run on two lines, and one is bound in bone cloth instead of dark. Rounded shading, two stamped rules at the head and a fine weave make each spine an object.
- **The label at the foot does a label's work.** Where a library sticks the call number, each spine carries the one fact you might not need to open it for: Central is open until 8 pm, you have 3 on loan, a card is free.
- **What opens is useful at once.** Branches and Hours shows every branch on one ruler with a red line at the current time; pick another day or set your branch. Borrow and Renew lists loans with a button each, or says why not. Search takes the page's largest field and results replace nothing else.
- **Turned on its side for a phone.** Below 1000px the same books lie in a pile with their titles upright, and a book opens under itself.
- **Colour comes from binding cloth**: black, oxblood, mustard, bottle green, bone and navy, with gilt stamping. The page below uses the same six cloths and nothing else.
- **The bookcase goes on.** Under the menu, the six branches stand face out on two more shelves as cloth covers of uneven height, each with its week pasted on as a paper label. The events are set by day on the mustard cloth of the Events book. The loan periods are a pile of books, each as thick as its loan is long: three weeks, one week, two weeks, seven days.

## Do not touch

- **Covers stand on their board.** They align at the foot and differ at the head (`--t`). Do not equalise them.
- **Uneven heights and widths.** `--w`, `--h` and `--v` on each spine are set by hand so every title fills its book. Equal books become a bar chart.
- **Titles read top to bottom**, the American convention. For a French or Spanish library, turn them the other way.
- **One book open at a time,** its spine left standing beside its pages. That is what tells you where you are.
- **Buttons with `aria-expanded`,** panels right after their spine in the source, Escape to close with focus back on the spine, arrow keys along the shelf.
- **Hours in the city's time zone,** including holidays (`HOLIDAYS`). `?at=2026-12-19T14:40` pins the clock for tests.

## Motion

Opening a book changes the flex sizes of the six spines over 0.32 s while the pages fade in (0.3 s); a spine lifts 10px under the pointer. Reduced motion makes all of it instant. There is no scrolling library and nothing runs at rest except a clock check every 20 seconds.

## Lineage

Round 2 (December 2026), as a site header with today's hours on a ruler. The ruler is still here, inside the second book.

Art direction pass, December 2026: the header bar became a full-height shelf; GSAP and Lenis were removed. Later that month the page below the menu, once three text grids on cream, became shelves of covers, a mustard week and a pile.

## Adapting

1. **Titles.** One or two words per spine. After changing one, tune `--v` (height of type in vh), `--w` (share of the shelf) and `--m` (type on phones, in vw) until it fills its book above the label.
2. **Cloth.** Colours are paired per volume in `.v1` to `.v6` as `--cloth` and `--stamp`; keep 4.5:1 between them and make at least two books light.
3. **Data.** `BRANCHES`, `HOLIDAYS`, `LOANS` and `CATALOGUE` at the top of the script are samples for a real service.
4. **Other shelves**: record sleeves, case files, seed drawers. Keep the label at the foot for the fact.

| Token | Role |
|---|---|
| `--dark`, `--board` | Back of the case, shelf board |
| `--paper`, `--ink`, `--ink-2`, `--rule` | Open pages, text, rules |
| `--black`, `--oxblood`, `--mustard`, `--green`, `--bone`, `--navy`, `--gilt` | Cloths and stamping |
| `--alert` | Current time on the ruler |
| `--display`, `--font` | Bodoni and text face |
| `--fs-s` to `--fs-xxl`, `--s-1` to `--s-9`, `--gutter` | Type and spacing scales |
| `--shut` | Width of a spine while another book is open |
| `--label-w` | Name column beside the hours |
