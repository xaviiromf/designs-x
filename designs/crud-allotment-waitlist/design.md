---
title: Allotment waiting list drawn as land
section: crud
subject: The plot waiting list of the Hollins Brook Allotment Association (fictional), a 64-plot site on Tanyard Lane in an English town, kept by the association's secretary.
aesthetic: Quiet and plain. Off-white paper, one humanist sans, ink, a single moss green for actions and for the plots likely to be offered within a year, and a plan of the site drawn to scale on the pale grey-green of the grass paths.
mode: light
style: clean
fonts:
  - Nunito Sans, variable wght 400-800 (Google Fonts), the only family. 800 for headings, 700 for names, buttons and plot numbers, 650 for totals and errors, 400 for everything else. Its figures are tabular by default (measured in Chromium), so years and deposits line up in a right-aligned column.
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

**The bold idea: the waiting list drawn as the land it is waiting for.** Above the list, every person is a plot rectangle on a plan of the site, to scale and in queue order from the top left: a full plot is 25 by 10 metres, a half is 12.5 by 10, a quarter 6.25 by 10, and a shed is a 2 by 2.5 metre ink square in the corner of the plots of people who want one. Wherever the plots asked for add up to last year's freed ground (1,000 m², four full plots' worth), a dashed line marks one more year, and the plots before the first line are tinted moss. So the question every allotment secretary gets, "how long will I wait?", is answered by looking: seven people are likely within a year, the full-plot people take up more of the line, and a new name lands at its place, not at the end. The table says the same thing in words in a "Likely offer" column ("Within a year", "In 1 to 2 years"), and the lede says it is a guide, not a promise.

- **Plan and list are one thing.** Pointing at a plot highlights its row and writes a sentence under the plan ("1. Hannah Kowalczyk, quarter plot, 13 years on the list, likely offered within a year"); pointing at or tabbing into a row lights its plot. Clicking a plot scrolls to its row and focuses its Edit button. Filtering by size or name dims the other plots instead of removing them, so positions on the plan stay true.
- **The typed fields mean something.** Years on the list sets the place, and it is an integer of its own because councils carry years over from other sites' lists; it can never be fewer than the whole years since the date joined ("Joined 14 Apr 2019, so at least 7 years."). Choosing a date fills in that minimum if the field is empty. The deposit is parsed to pence (no floating point), capped at £50.00, and the hint gives the real rates (£25 since April 2024, £12.50 concession, £10 before). Plot size is a choice with rods and square metres. "Wants a plot with a shed" is a boolean shown on the plan, not just in the row.
- **Every action has an outcome and a way back.** An invalid save marks each field with its own message, focuses the first one and says "2 fields need attention: Years on the list, Deposit". Adding says where the person landed ("Added Sam Okafor, 5th on the list, likely offered within a year") and leaves the form ready for the next. Saving an edit says their new place and returns focus to their row. Remove asks in the row ("Remove Kofi Mensah? Remove / Keep", Keep focused, Escape keeps), then reminds the secretary to refund the deposit, with an Undo that has no timer. Restoring the sample list can be undone too.
- **Totals are computed, never typed.** "21 people are waiting for 3,000 m² of plots, about 3 years at last year's rate. Deposits held: £287.50." All from the records.
- **Clean, with one idea.** Off-white paper, ink, one moss green and a pale path colour for the plan's ground; red only for errors and Remove. One family. The rest is spacing and a strict grid: the plan spans the page, the list and form share a 1fr / 360px grid from 1100px. The form stays in view beside the list (sticky) only where the window is at least 960px tall, so its button is never cut off with errors showing; there, the "Add someone" button is dropped because the form is always beside it.
- **Phones keep everything.** The plan shrinks its metre (3px on phones, 4.5px from 560px, 7px from 1100px) and stays to scale; rows become short paragraphs ("Half plot, joined 8 Mar 2014, 12 years on the list, deposit £10.00"); the form follows the list, and Edit and Add focus its first field.
- **Accessible by construction.** The plan is `aria-hidden`: the table carries everything it shows, and the sentence under the plan summarises the year bands. A real table with row headers, a visually hidden caption that says how many are shown, one polite live region for saves, removals and filter counts, a fieldset for the size radios, `aria-describedby` hints and errors, `aria-invalid` on bad fields. Focus is a 3px moss ring.

**Defaults, reasoned.** The list uses hairline rules between rows (default 3) because it is a table of records; it sits in a white sheet with a radius, and the columns are not dense. The list sheet and the form are the only two white surfaces, both 10px with a hairline border and no shadow; plots are square-cornered because they are land. The just-saved row is marked with a wash and its plot turns moss, not with a side stripe.

Contrast (WCAG 2): ink on paper 14.7:1 and on the year-one tint 12.0:1; secondary ink 7.0:1 on paper, 7.6:1 on white, 6.1:1 on the path green; moss 6.5:1 on white and white on moss 6.5:1; red 7.0:1 on white; field and plot outlines 3.8:1 on white and 3.0:1 on the path green.

## Do not touch

- Scale. Every plot is `--len` metres long and 10 metres deep, times `--m`, and the shed is 2 by 2.5 metres. Change `--m` per breakpoint, never the lengths.
- Queue order: years on the list, then date joined, then order entered. The plan, the position numbers and the "Likely offer" column all come from `queue()`; a year band is the freed area (`FREED`) divided into the ground asked for before each person.
- The years rule (never fewer than whole years since joining) and deposits in integer pence.
- Dimming, not hiding, plots when filtering.
- The remove flow: confirm in the row with Keep focused, Escape keeps, untimed Undo, refund reminder.
- Responses stay at 120 to 150ms colour changes; nothing on the page moves by itself.

## Lineage

Round 2 (December 2026), built to fill the clean gap in research/style-gaps.md (no clean CRUD section existed). The first version used a 6px metre and a single-column heading; at 1440 by 900 the plan wrapped into a third row and the list sat below the fold, so the heading went to two columns and the metre to 7px.

Its nearest relative is `crud-cartridge-stall`, which also draws each record as a tile sized by its kind above the table. The difference is what the drawing measures. The stall packs flat tiles into a crate's fixed compartments to show what is in stock now; here every rectangle is real ground at true scale in queue order, and the dashed year lines turn its length into time, so the drawing answers "when", not "what is there". There is no container to fill and no packing: the plan grows as long as the list.

A review asked for three things, all fixed. Without JavaScript the table showed "Loading the list." forever; it now says where the list appears, with a `<noscript>` line. The sticky form was taller than a 1366 by 768 window. The just-saved highlight lingered as a second highlighted row; it now gives way when you point at someone else.

## Adapting

1. **Your rate.** `FREED` is last year's freed area in m². Use a three-year average if turnover is lumpy, and say so in the lede.
2. **Your sizes.** `SIZES` holds each size's label, rods, area and length. Mooring berths or garages work the same way: a length and a fixed depth, so the plan stays to scale.
3. **Your rules.** `validate()` holds every message. If places are set by date alone, drop the years field and sort by `joined`.
4. **Real storage.** Replace `load()` and `save()` with calls to your service; keep `okRecord()` as the check on what comes back.
5. **Names on plots.** From 1100px half and full plots show the surname; quarter plots show only the number. Keep it to one word.

| Token | Role |
|---|---|
| `--paper` | Page |
| `--sheet` | List, form, plots |
| `--ink` | Text, shed squares, year lines, chosen filter |
| `--ink-2` | Secondary text and hints |
| `--rule` | Hairlines between rows |
| `--field` | Field and plot outlines |
| `--path` | The plan's ground |
| `--moss`, `--moss-dark` | Actions, links, focus, highlighted plot; hover |
| `--moss-tint` | Plots likely offered within a year |
| `--moss-wash` | Highlighted and just-saved rows, chosen size in the form |
| `--alarm` | Errors and Remove |
| `--font` | Nunito Sans with system fallbacks |
| `--fs-xs` … `--fs-xl` | 13px legend and plot labels, 15px table and forms, 17px body, 22px form heading, fluid page heading |
| `--s-1` … `--s-8` | Spacing scale, 4px to 64px |
| `--gutter`, `--max` | Page gutter (20, 32, 48px) and content width (1320px) |
| `--radius` | Fields, buttons, filter control, plan ground (6px) |
| `--m` | One metre of ground in pixels on the plan (3, 4.5, 7px) |
