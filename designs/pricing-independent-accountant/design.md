---
title: Fixed fees on a year planner
section: pricing
subject: Tamsin Kerr, an independent chartered certified accountant in Bristol who works on fixed monthly fees for sole traders and small limited companies (tax returns, Making Tax Digital updates, bookkeeping, VAT and payroll).
aesthetic: The laminated year planner on an accountant's office wall. A white planner sheet on cool wall grey, graphite type, your deadlines ringed in pencil and hers marked with orange wall-planner sticker dots, with a ruled fee list beside it and the bill footed like a sum.
mode: light
style: professional
fonts:
  - Golos Text (Google Fonts, variable wght 400-800), the only family. H2 at 700, job names and option names at 650, body at 400. Its Google build has tabular figures (with `tabular-nums`, set on the body, "1111" and "0000" measured the same width in Chromium), so dates, prices and the bill line up.
js: Rewrites the planner and the bill when the visitor picks a business type, an income band and a fee. Rows the chosen fee covers turn to sticker dots and name Tamsin in the Who column; the Making Tax Digital row shows only the update dates that apply to the income band; a sentence counts which jobs move and which stay; advice lines flag when a cheaper fee or no fee is enough. A native dialog takes a request for an engagement letter (name, email, note), validates it in place and confirms with a way back.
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

**The bold idea is that every fee is shown as the deadlines it takes off your hands.** Beside the price list sits the client's own 2027 on a wall planner: one row per job (bookkeeping, quarterly updates, the tax return, paying HMRC; or, for a company, accounts, CT600, confirmation statement, VAT, payroll), with each due date on its month. Dates that stay with you are ringed in pencil; dates the accountant takes on get an orange sticker dot, the way people mark a laminated year planner. Picking a fee re-stickers the rows it covers, the Who column changes from "You" to "Tamsin", and a sentence under the planner says it in words ("I take on 2 of your 4 jobs, the quarterly updates and the tax return. You keep the bookkeeping and paying HMRC."). The price stops being an abstract tier and becomes a picture of a quieter year.

- **Doing it yourself is the first option.** "On your own, £0, your own time" sits at the top of the list with an honest description, and the planner shows every date ringed. Advice lines go further: under £30,000 the page says quarterly updates are not required in 2027 and that the plain tax return fee is probably enough; for a company going it alone it states the real first-day penalties.
- **The dates are real.** Self Assessment and the balancing payment on 31 January, the second payment on account on 31 July, Making Tax Digital quarterly updates on 7 August, 7 November, 7 February and 7 May (required over £50,000 from April 2026 and over £30,000 from April 2027, so the row changes with the income band), VAT a month and seven days after each quarter, P60s by 31 May, P11Ds by 6 July, accounts nine months and the CT600 twelve months after a 31 March year end.
- **Paying HMRC never moves.** Every option leaves that row with you, because an accountant never pays the client's tax. Showing a row that no price can buy is part of the honesty.
- **The bill shows VAT.** Each option shows the fee and the price with VAT, and the bill under the planner foots the sum: fee, VAT at 20%, a two-pixel rule, the total and the year. The fine print says why: a sole trader who is not VAT registered cannot claim it back.
- **Fine print that answers the real fears.** Fees fixed for 12 months, a warning before any change, "If I file late, I pay the penalty", and what is not included, each with its bold lead-in.
- **One sheet, one accent.** The planner is the only raised surface (one shadow). The fee list is plain ruled rows on the wall; only the chosen row is lifted onto the sheet with a graphite outline. Orange (`--sticker`) appears only on her dots, their row wash and the key, so it always means "Tamsin does this".
- **Quick and calm.** Changing the type, the income band or the fee recolours the planner at once, with a 120 ms colour transition. No layout moves.
- **Review round 2, not changed.** The setup controls (I'm a, Income) stay top right beside the lede at 1000px and up rather than moving above the fee list: they set the context for both the list and the planner, and above the list they would push the planner's first row below the fold at 1440×900. The orange dots also echo faq-vaccination-centre's orange marks; that is a different section, and wall-planner sticker dots are the subject's own vernacular, so the colour stays.
- **Defaults.** None of the "Defaults we avoid" appear. The options are ruled rows, not a row of identical cards (default 4). There are no eyebrows or monospace labels (default 5); the line above the heading is the accountant's name and qualification, which the reader needs.
- **No dead ends.** The setup controls and fee radios act in place; the setup form cancels `submit`. "Ask for an engagement letter" (or "Ask me a question first" when no fee is picked) opens a native `<dialog>`; the form validates in place and confirms with what happens next and "Back to the fees". The phone number is a `tel:` link with `target="_blank" rel="noopener"`.

## Do not touch

- Two marks, two meanings: a pencil ring (`--pencil` border, no fill) is yours, a sticker dot (`--sticker` fill) is hers. Keep the shape difference as well as the colour, and keep the Who column text, so the planner reads without colour.
- The "On your own" option and the Paying HMRC row. Removing either turns the comparison into a sales grid.
- The planner is a real table: a caption, column headers for the months (with `abbr` full names), row headers for the jobs, and a visually hidden full date inside each mark. The monthly marks are `aria-hidden` and the row's sub-line says "every month".
- Below 1240px the planner scrolls sideways inside `.scroller`, with the job column sticky. The script makes it a labelled, focusable `role="region"` and shows the line "Swipe the planner sideways for the rest of 2027." only while it actually overflows (a ResizeObserver checks), so at 1240px and up there is no empty tab stop. While there is more year to the right, the scroller's right edge fades (a mask, removed at the end). `.scroller` is `position: relative` so the hidden date text stays inside it; without that the page scrolls sideways on phones.
- Below 480px the Who column folds into the job cell ("Tamsin does it", "You do it"), which with narrower months shows January to May at 390px. The column is hidden only under `html.js`, because the script writes the folded copy.
- The summary and bill are `aria-live="polite"`, so a change of fee is announced in words.
- Without JavaScript both fee lists and both planners are shown (the hiding is scoped to `html.js`).
- `--sticker` is for her marks only. `--error` is for form errors only.

## Motion

Simple tier. Responses only, no ambient motion.

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Marks and row wash recolour | response | Changing type, income or fee (pointer or keyboard) | 0.12s colour, ease-out | The same: a colour change only |
| Buttons and segmented control darken | response | Hover, press | 0.12s colour | The same |

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md (no professional pricing; no accountant in the collection). Albert Sans was tried first and dropped: its Google build has no tabular figures.

## Adapting

1. **Jobs and dates.** The planner rows are static HTML so they show without JavaScript; they were written from a small table of job id, label, sub-line and marks. Each row is `tr[data-row]` with a `.mk` in the month cells; dated marks carry `data-m` (month index) when the script must turn them on and off. Add a phrase for each row id in `PHRASE`.
2. **Fees.** `OPTIONS` holds each option's name, fee, period (`month`, `year` or none) and the row ids it covers. Keep the visible prices in the radio labels in step with it.
3. **Rules that depend on the customer.** `MTD` maps the income band to the update months and the sub-line; the advice lines in `render()` are where honest "you don't need this" notes go. Every trade has one: a boiler service plan that is pointless for a new boiler under warranty, an inspection package for a building that is exempt.
4. **Tokens.** Swap `--sticker` for the colour of the dots on your trade's wall planner (keep it at 4.5:1 or better behind `--ink` text), `--wall` for an office neutral and `--ink` for the brand's dark. Keep `--pencil` a mid grey at 4.5:1 or better.
5. **Layout.** From 1240px the ruled fee list (368px) sits left of the planner. Below that the list runs two across from 720px, then one, and the planner scrolls sideways under it. The summary sentence and the bill sit side by side from 720px.

| Token | Role |
|---|---|
| `--wall` | Page: the office wall |
| `--sheet` | The planner, the chosen fee row, the bill, the dialog |
| `--ink` | Text, buttons, the chosen fee outline, the planner's header rule and the bill's rule |
| `--ink-soft` | Secondary text |
| `--pencil` | Your rings |
| `--grid`, `--grid-strong` | Planner cell rules, quarter and fee-list rules (decorative) |
| `--sticker`, `--sticker-edge`, `--sticker-wash` | Her dots, their edge, the rows she takes on |
| `--edge` | Control borders (3:1 or better) |
| `--error` | Form errors only |
| `--f` | Golos Text, all text |
| `--t-2xs` … `--t-xl`, `--t-h2` | 12, 13, 15, 17, 21, 28px and a fluid 30 to 46px heading |
| `--s-1` … `--s-9` | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| `--gutter`, `--max`, `--opts-w`, `--dot`, `--radius` | Side gutter, 1328px container, 368px fee list, 26px mark, 6px radius |
