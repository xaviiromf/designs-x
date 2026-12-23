---
title: Allotment waiting list drawn as land
section: crud
subject: The plot waiting list of the Hollins Brook Allotment Association (fictional), a 64-plot site on Tanyard Lane in an English town, kept by the association's secretary.
aesthetic: "An allotment site seen from above, edge to edge: grass green, dug soil and rows of vegetables drawn to scale, with white painted plot boards and a sturdy slab for names and numbers. Under it, a plain white list that is quick to work in."
mode: light
style: clean
fonts:
  - "Suez One (Google Fonts): title, plot numbers, form heading"
  - "Nunito Sans (Google Fonts, variable opsz and 400-800): everything else"
js: "A session-only waiting list (sessionStorage with an in-memory fallback) that adds, edits and removes typed records (name, plot size, date joined, years on the list, deposit in pounds and pence, wants a shed) with per-field validation, keeps them in queue order, draws each person as the plot they asked for on a to-scale plan with a line for every year of plots coming free, links plan and list on hover, focus and click, filters by size and name, removes through a confirm in the row with an untimed undo, restores the sample list with undo, and runs an assert self-test at #selftest; nothing is sent anywhere."
libraries: []
tags: [allotments, waiting-list, community, gardening, records, queue, plan, to-scale, inline-confirm, undo, session-storage]
use_when:
  - A queue for a physical thing that comes in a few sizes and frees up at a known rate (allotment plots, moorings, garages, lock-ups, market pitches, studio spaces).
  - A volunteer or small office keeps tens of records and is asked "when will I get one?" more than anything else.
  - You want a CRUD screen with one plain drawing that carries the answer, and quiet, well-behaved forms around it.
avoid_when:
  - The order is not a queue, or there is no physical size to draw. The plan would be decoration.
  - Hundreds of records or paging. At that length the plan stops being readable; use a plain table with a computed wait column.
  - The organisation cannot stand behind any estimate of waiting time; the year lines are the point.
---

## Why it works

**The one bold idea: the waiting list is ground.** Every person is drawn as the plot they asked for, at true size, in list order. A band is 100 m by 10 m, which is what came free last year, so each band is one year's wait. Plots due within a year are already in crop, the next year's are dug, and the rest is rough grass. You can see how far away someone is before you read a date.

- **It fills the screen because the land does.** The site runs edge to edge; the title is painted on the grass at 110px and the plots start directly below it. There is no card, key or legend: the bands carry their own labels.
- **The drawing is specific.** Cabbages, leeks, squash, beetroot and lettuce are drawn from above with one light from the north-west, in rows, on ridged soil. A person who wants a shed gets a shed roof.
- **Plan and list point at each other.** Hover or focus a row and its plot is outlined in yellow, with the facts beside the title; click a plot and its row takes focus.
- **Under the plan, a tool.** 17 to 19px type, queue numbers in the display face, one rule per row, actions always visible. The form stays beside the list from 1200px, and follows it down to the last row, and its size choices are three plots in proportion.
- **Honest rules.** Order is years on the list, then joining date. Likely offers come from last year's area. Removing asks in the row and can be undone.

## Do not touch

- **The scale.** `--m` is one metre of ground. A band is 100 metres of `--m` wide; `FREED` in the script (1,000 m²) and that width describe the same thing. Change both or neither.
- **What the ground means.** Crop, dug, grass stand for within a year, the next year, later. Do not hand crops out for decoration.
- **White boards.** Names sit on a white board, never on the crop, so they keep full contrast.
- **The plan is a second view.** It is `aria-hidden`; the table holds every fact for a screen reader and the keyboard.

## Motion

None, beyond 0.12 to 0.15 s colour changes and a smooth scroll from a plot to its row. Reduced motion makes both instant.

## Lineage

Round 2 (December 2026), from the way allotment associations keep plot plans and waiting lists.

Art direction pass, December 2026: a small tinted diagram of outlined boxes became the site itself, drawn from above and full width.

## Adapting

1. **Other queues with a size**: beach huts, moorings, studio space, garages. Redraw `--cabbage` and its neighbours (small SVG tiles in `:root`) as whatever stands on the ground, and set the sizes in `SIZES`.
2. **Colour.** `--grass` is the page's field; keep white on it at 7:1. `--sun` is only for the thing being pointed at.
3. **Below 760px** a band folds into 50 m lines, still to scale, and every board carries only its number; the names are in the list.

| Token | Role |
|---|---|
| `--grass`, `--rough`, `--soil`, `--furrow` | The ground |
| `--board`, `--ink`, `--ink-2`, `--rule`, `--field` | Boards and page, text, rules, field outlines |
| `--sun` | Plot being pointed at, notices |
| `--moss`, `--moss-dark`, `--moss-wash`, `--alarm` | Actions, hover, active row, errors and removal |
| `--display`, `--font` | Slab and text face |
| `--fs-xs` to `--fs-xl` | Type scale, 15px to 128px |
| `--m`, `--path` | One metre; the grass path between plots |
| `--cabbage`, `--beet`, `--lettuce`, `--leek`, `--squash`, `--tufts` | What grows, as SVG tiles |
