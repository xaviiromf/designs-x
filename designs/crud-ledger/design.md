---
title: Analysis pad general journal
section: crud
subject: The general journal that Hollis & Pryce, a two-partner UK accounting practice, keeps for its client Fenwick Joinery Ltd while closing the September 2026 books.
aesthetic: "A double-entry spread on blue-tinted account paper: debits on the left page, credits on the right, and the amount that doesn't balance standing over the credit column in red, the largest thing on the page."
mode: light
style: professional
fonts:
  - "Besley (Google Fonts, 400/500): the difference, the title and every amount, a Clarendon at book weight"
  - "IBM Plex Sans Condensed (Google Fonts, 400/600): accounts, descriptions, labels"
js: Runs a journal-line CRUD with typed fields (integer entry no., date, chart-of-accounts choice, text, debit and credit parsed into integer pence, VAT choice, reconciled boolean), validation, a details view, edit and cancel, delete with a native confirm dialog and untimed undo, sorting, search, period and account filters, a running balance, and footing totals that stay in view and draw the double rule only when the period balances. Data lives in sessionStorage with an in-memory fallback, a reset and an empty journal action, and runSelfTest() runs at #selftest.
libraries: []
tags: [accounting, bookkeeping, journal, table, form, double-entry, money, vat, ledger]
use_when:
  - Professionals post many typed records in a row and one derived total decides whether the work is right (debits and credits, stock in and out, timesheets against a budget).
  - The domain has a paper form or pad that users already trust, and the screen can borrow its ruling and footing.
  - Money must be exact, and you need a worked example of integer-pence parsing, half-up VAT and en-GB formatting.
avoid_when:
  - The records have no meaningful total, or the user mostly browses rather than enters. The footing would be decoration.
  - A dark, glanceable monitoring view (the pad is daytime desk work, made to print or screen-share).
  - The product needs a multi-page admin with navigation. This is one section with one table and one slip.
---

## Why it works

**The one bold idea: the mistake is the headline.** A bookkeeper opens a journal to find out whether it balances. So the answer is the largest thing here: 200.00, in red, right-aligned over the credit column it is missing from. Post the credit and it becomes 0.00 in ink with the double rule a clerk draws under a finished column.

- **The two sides face each other.** Each entry is one row across a fold, debits left, credits right, so a balanced entry looks balanced before you read it.
- **A missing line is a hole.** Where entry 52 lacks its credit there is a solid red space with the amount in it. It is also the button that fills it.
- **Red is spent once.** The figure, the hole and form errors. Everything else is blue-black on pale blue with feint blue rules.
- **Large, not loud.** The figure is a Clarendon at its lightest weight; size and colour do the work. The rest of the page is quiet and dense.
- **Totals never leave.** Both columns' sums stay at the foot of the window while you scroll, under the columns they add.
- **A line is written on a slip** that slides over the credit page. The missing side and amount are already filled in.

## Do not touch

- **Nothing else in red**, and nothing larger than the difference.
- **Money is whole pence**, parsed from digit strings; run `#selftest` after touching it.
- **The double rule means proved.** Only show it when the period balances.
- **Alignment.** The figure, the credit amounts and the credit total share one right edge.

## Motion

When the month comes into balance the double rule is drawn under 0.00 in 0.45 s. Reduced motion shows it drawn. Nothing else moves.

## Lineage

Round 1, restyled in Round 2 (December 2026), from hand-kept journals and analysis paper.

Art direction pass, December 2026: a narrow journal with a side form became the full-width spread, and the out-of-balance note became the page.

## Adapting

1. **Chart of accounts, VAT rates, sample lines**: `ACCOUNTS`, `VAT`, `SEED`.
2. **Any two sides that must agree** suit the spread: stock out and in, hours planned and worked. Change the column labels in `COLS` and the words in `sideHTML`.
3. **Long differences** step the figure down (`is-long`, `is-longer`); check yours at 1100px and 390px.
4. **Paper**: keep the tint pale enough for `--red` at 4.5:1.
5. **Below 1000px** each entry becomes a small voucher, credits indented, totals still at the foot.

| Token | Role |
|---|---|
| `--paper`, `--paper-2`, `--slip` | Account paper, hover, the white slip |
| `--ink`, `--ink-2` | Entries; dates, descriptions, labels |
| `--rule`, `--rule-2` | Feint lines; cash columns and fold |
| `--red` | What does not balance |
| `--display`, `--font` | Figures; words |
| `--fs-gap` | Size of the difference |
