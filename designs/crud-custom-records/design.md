---
title: Hire book
section: crud
subject: A general records manager where the person first defines their own columns and types, then logs records against them, shown with the hire book of Hartwell Tool Hire, a fictional tool-hire counter, and meant for any small business (clinics, workshops, schools, rentals).
aesthetic: "A tool-hire counter's duplicate book: a canary-yellow copy page ruled in full width inside a dark green binder, the title running up the spine, a tab over every column and the day's takings on the last line."
mode: light
style: professional
fonts:
  - "Zilla Slab (Google Fonts, 400/500/600): the title on the spine, tool names, every number and date"
  - "Schibsted Grotesk (Google Fonts, 400/600/700): column names, tabs, people, forms"
js: Builds the form, table, totals and phone list from an editable column schema; validates and parses typed values (text, whole number, decimal, date, yes or no, choice), converts values when a column changes type, keeps records and a 10-step undo stack in sessionStorage with an in-memory fallback, and runs an assert self-test when the URL hash is selftest.
libraries: []
tags: [records, schema-editor, table, form, validation, undo, session-storage, green-bar, ledger, tool-hire, dialog]
use_when:
  - Small businesses whose records do not fit a fixed form (a hire counter, a stockroom, a staff register), and the person needs to add, rename or retype columns themselves (a clinic's appointments, a school's loan register, a rental fleet, a workshop job book).
  - A records tool that should feel like the counter's own paperwork rather than an admin template.
  - Up to a few hundred records and about 4 to 10 columns.
avoid_when:
  - Fixed-schema products, where a hand-built form with domain-specific layout and validation will serve better.
  - Datasets of thousands of rows. There is no pagination or virtualisation, and undo snapshots copy the whole state.
  - Multi-user editing, relations between record types, or file attachments.
---

## Why it works

**The one bold idea: the whole window is the open book.** On a computer nothing scrolls but the page itself. The green binder holds the title, the tools of the trade and the totals; the yellow sheet runs out of the window on the right, as wide as the columns you invent.

- **The name of the thing comes first.** A tool is found by its name, so names are set in semibold slab at 25px, half as large again as anything else on the line. Money is the same size but light. The asset number, the hirer and the date step down from there.
- **Tabs do the unusual job.** Each column wears a tab that says what may be written under it: text, a whole number, two decimals, a date, a tick, a choice. Press it to change the column. The tab is part of the object, so the schema editor needs no settings screen.
- **A box is a box.** Yes-or-no columns print an empty square and a pen tick instead of the words, so unpaid deposits show from across the counter.
- **The last line stays in sight.** Totals sit on the binder at the foot, in the largest figures on the page, and follow the search: what the tools out on hire earn in a day, how many are late, which comes back next.
- **Slips come from the right.** A record or a column opens as the white top copy, full height, with the book still visible beside it.

## Do not touch

- **Yellow is the paper, green is the binder, red is the printed margin.** Red is otherwise only for late returns, errors and deleting.
- **Two weights of one slab** carry the hierarchy: semibold for names, regular for numbers. Don't add a bold number.
- **Tabular figures** in number columns, old-style figures inside names.
- **The arithmetic.** Totals are summed as scaled integers; run `#selftest` after changing it.

## Motion

A new or retyped column is marked in a stronger yellow for under a second. Reduced motion holds the mark for two seconds without a fade. Nothing else moves.

## Lineage

Round 1, restyled in Round 2 (December 2026), from the carbonless duplicate books on hire-shop counters.

Art direction pass, December 2026: green-bar computer paper and typewriter text became the yellow copy in its binder; the page now fits the window. A date column can mark what is late, and the sample due dates are counted from today.

## Adapting

1. **Another trade**: edit `SEED_FIELDS` and `SEED_ROWS`. The first column is always the name and gets the large type.
2. **The title** should be one or two short words; it is set at 14.5% of the window's height.
3. **Colour**: change `--canary` and `--binder` as a pair (pink and burgundy, blue and navy) and keep 4.5:1 between them, and for `--ink-2` and `--margin` on the paper.
4. **Below 1100px** the binder moves to the top and the page scrolls normally; below 700px each record is an entry with its labels.

| Token | Role |
|---|---|
| `--binder`, `--binder-2` | Cover and totals; tabs and fields on it |
| `--canary`, `--canary-2` | Page; row under the pointer or just saved |
| `--ink`, `--ink-2` | Entries; column names and quiet text |
| `--feint`, `--margin` | Ruled lines; red margin, errors, delete |
| `--slip` | The white sheet for records and columns |
| `--display`, `--font` | Slab and grotesque |
| `--fs-name`, `--fs-l`, `--fs-title` | Names and money, totals, spine |
| `--row`, `--spine` | Height of a line, width of the spine |
