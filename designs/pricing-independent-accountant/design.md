---
title: Fixed fees on a year planner
section: pricing
subject: Tamsin Kerr, an independent chartered certified accountant in Bristol who works on fixed monthly fees for sole traders and small limited companies (tax returns, Making Tax Digital updates, bookkeeping, VAT and payroll).
aesthetic: "An office wall planner for 2027, printed in one blue on white: twelve rows, thirty-seven columns, weekends screened. The accountant's jobs are orange labels from a sticker sheet; yours are ringed in pencil."
mode: light
style: professional
fonts:
  - "Archivo (Google Fonts, variable wdth 100-125, wght 400-800): the printed planner, prices and text; the wide cut for the title, months and prices"
  - "Nanum Pen Script (Google Fonts): only the dates you do yourself, written in pencil"
js: "Plain JavaScript draws the 2027 planner, moves each deadline between pencil and sticker when you change what you are, your income or the fee, and works out the bill. A dialog asks for an engagement letter; nothing is sent anywhere."
libraries: []
tags: [accounting, accountant, tax, fixed-fee, sole-trader, limited-company, making-tax-digital, planner, calendar, uk, small-business]
use_when:
  - A service whose packages differ by which recurring obligations they take on (filings, inspections, renewals, maintenance visits), so each price can be shown as dates moving from the customer to the provider.
  - The buyer is anxious about deadlines and penalties more than features, and wants to see their own year.
  - You want an honest comparison that includes doing it yourself and that says when a cheaper option is enough.
avoid_when:
  - The packages differ by capacity or features (seats, storage, speed) rather than by work done on dates. The planner would be empty.
  - More than about eight recurring jobs, or more than four price points. The planner and the ruled list stop fitting side by side.
  - A product that cannot state its prices in public.
---

## Why it works

**The one bold idea: the price list is a year planner.** What an accountant sells is dates you no longer have to remember, so the whole of 2027 is on the wall and each fee changes who is written on it. Pick a dearer fee and another pencil ring turns into an orange label.

- **A real planner, not a diagram of one.** A month per row, Monday first, 37 columns, the right weekday for every date, weekends and the bank holidays of England and Wales screened in a tint. It is dense, exact and quiet: one ink on white paper.
- **Two hands.** What Tamsin does is printed on a label with the date in a white square. What stays with you is ringed in pencil with a note beside it. Shape, lettering and colour all say it, so it works in greyscale.
- **Monthly jobs run down the margin.** Bookkeeping, payroll and monthly payments are not dates, so they are a strip of tape, or a pencil line, beside all twelve months.
- **The fees sit under the year they change.** Four columns, no cards: name, price, what is included. The chosen one is the same orange as the labels it puts on the wall. Orange appears nowhere else.
- **Then it is said in words.** One large sentence counts the jobs and names what stays with you; the bill adds VAT; one button asks for the letter.

## Do not touch

- **Orange means Tamsin does it.** Never use it for a button, a link or decoration.
- **True dates.** The grid is computed from `YEAR`; deadlines are in `DATES`, bank holidays in `HOLIDAYS`. Check all three before reusing it.
- **The tables stay.** The drawn planner is `aria-hidden`; a table with the same jobs, dates and owners is there for screen readers and is what the fee choices update first.
- **Weight.** The title is wide and medium, not black. The planner should look printed, not shouted.

## Motion

When a job changes hands its mark is pressed on: 0.18 s of scale and opacity. Marks that did not change stay still. Reduced motion shows the result at once.

## Lineage

Round 2 (December 2026), from the promotional wall planners that suppliers post to small firms every December.

Art direction pass, December 2026: a twelve-column chart in a card became the wall planner, and the fee cards moved under it.

## Adapting

1. **Any service sold as "we remember it for you"**: property management, vehicle fleets, garden care, compliance. Replace `DATES`, `MONTHLY` and the matching table rows.
2. **Fees** live in `OPTIONS` (which jobs each covers) and in the radio labels.
3. **Ink.** Change `--print`, then set `--tint`, `--line` and `--day` as lighter screens of it, keeping `--day` at 4.5:1. Pick a sticker colour far from the ink.
4. **Below 1100px** the year becomes a list of twelve months with only the marked dates.

| Token | Role |
|---|---|
| `--print`, `--tint`, `--line`, `--day` | One ink: rules and controls, weekends, cell lines, day numbers |
| `--sticker` | The accountant's labels and the chosen fee |
| `--pencil` | What you do yourself |
| `--ink`, `--paper`, `--error` | Text, paper, form errors |
| `--font`, `--hand` | Printed and pencilled lettering |
| `--fs-s` to `--fs-h` | Type scale |
| `--row`, `--strip` | Height of a month, width of a margin strip |
