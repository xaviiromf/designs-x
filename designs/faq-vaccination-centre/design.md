---
title: Vaccination centre FAQ with an eligibility chart
section: faq
subject: The questions page of the Corn Exchange Vaccination Centre (fictional), a community vaccination centre in a market hall in Calderbridge, England, for flu, COVID-19, shingles, RSV, pneumococcal and children's vaccines.
aesthetic: A quiet clinic wall in cool white and blue-black, one rounded humanist sans made for easy reading, and a single vial-cap orange used only for the dots on the season's eligibility chart and for focus.
mode: light
style: clean
fonts:
  - Lexend, variable wght 300-700 (Google Fonts), the only family. 600 for the headline, chart and group headings, 500 for questions, column heads and the result line, 400 for answers and notes, tabular lining figures for phone numbers and times.
js: Lights the eligibility chart (the ticked rows decide which vaccine columns are underlined and which dots stay full, and one live sentence says what you can book and how), shows an Open all or Close all answers button that stays in step with the questions, and opens the question named in the URL hash with focus on it. Without JavaScript the chart is a plain readable table and every question opens on its own.
libraries: []
tags: [health, vaccination, public-service, eligibility, accordion, table, accessibility]
use_when:
  - A public service whose most asked question is "am I eligible?", with eligibility that depends on a few overlapping groups (age bands, conditions, roles).
  - People arrive anxious or in a hurry and need plain answers in the order they will meet them on the day.
  - The page must read well for older visitors and on a phone, with large targets and no motion.
avoid_when:
  - Eligibility is a single yes or no, or depends on a long questionnaire; a chart of one column is not worth the space.
  - The brand wants an expressive or illustrated FAQ; this one is deliberately clinical and calm.
  - The answers change per person so much that they need a form and a back end, not a page.
---

## Why it works

**The bold idea: "Who can book?" is answered by the season's eligibility chart, and you tick yourself into it.** Vaccination programmes are published as exactly this grid: groups of people down the side, vaccines across the top, a mark where they meet. The section opens with that chart for winter 2026 to 2027, set as a strict table with orange dots on a white wall. Each row label is a checkbox. Tick "75 to 79" and "A carer" and the columns you can book get an orange underline, the dots in the other columns fade, your rows turn white, and a sentence under the chart says it in words: "You can book flu, COVID-19, RSV and pneumococcal. Call 01632 960 412, or walk in on a Saturday morning for flu and COVID-19." It answers the hardest question in the subject's own document form, and it works for several people at once (book for yourself and your mum in one call).

- **The rest follows the visit.** After the chart, the questions are grouped as the day goes: Booking and what to bring (booking for someone else, walking in, what to bring and wear, having a cold), On the day (how long, step-free access and a quiet room, two vaccines at once), Afterwards (why the 15-minute wait, what's normal, when to get help), and Children (nasal spray, consent, the red book).
- **Answers a nurse would give.** Specific places and times ("Wheelchairs are by the desk", "Saturday queues are longest between 10 and 11"), the real reasons behind the rules ("Serious allergic reactions are very rare, and when they happen it's almost always within minutes"), and the two numbers that matter when something feels wrong, 999 and 111, with their thresholds.
- **One accent, one meaning.** Orange is the vaccine mark on the chart, the underline on a column you can book, and the focus ring. Buttons and text are blue-black; the wall is a cool clinic white, not cream.
- **Phones get the same chart, not a scrolling table.** Under 640px each row becomes a block: the checkbox and who it describes, then the vaccines offered as dots with their names ("Flu nasal spray"). Nothing scrolls sideways.
- **Native and accessible.** The chart is a real `<table>` with a caption, column and row headers; each dot carries hidden text ("offered"); the result sentence is a polite live region. Questions are native `<details>`, so they open with Enter or Space and work without script. The +/− marker changes at once, with no travel.
- **Simple tier, no ambient motion.** Nothing on the page moves by itself. Every change (ticking a row, opening an answer) is instant, which suits a page people use while anxious and often re-read.

**Defaults, reasoned.** The chart's heavy rule under the column heads and hairlines between rows (close to default 3) are the conventions of a printed eligibility table and mark real rows; the rest of the page has no dense columns, and controls keep a 4px radius.

## Do not touch

- Each row's `data-v` lists the vaccines it is offered, in the same words the script's `NAMES` uses, and the dots in that row must match it. Edit both together.
- The result sentence stays in words and in the live region. Never let the colour change carry the answer alone.
- Orange (`--sign`) is only the chart's marks, the chosen-column underline and focus. Do not use it on buttons or text.
- The phone layout of the chart (rows as blocks, empty cells hidden, column names from `data-label`) keeps the page free of sideways scroll; keep `data-label` on every cell.
- Questions stay native `<details>` with the question as the whole `<summary>`, and the marker `aria-hidden`.
- The fictional-service note at the end. If you reuse the chart for real, replace it with the programme's source and the date it was checked.

## Lineage

Round 2 (December 2026), built to fill the clean gap in research/style-gaps.md (no clean FAQ existed). A first version grouped the questions under numbered floor-sign tiles; it read as a generic step list (and as default 13, icons in tiles above headings), so the bold idea moved to the eligibility chart.

## Adapting

1. **Your programme.** Rows are groups of people, columns are what they can book. Change the `<thead>` columns and `NAMES` / `ORDER` in the script together, then each row's `data-v`, its dots and the cell `data-label`s. Keep the small line under each group for the detail that decides eligibility ("RSV from 28 weeks").
2. **Your contact.** The phone number appears in the intro, the call button and the result sentence in the script.
3. **Questions.** Keep the visit order: before, on the day, afterwards, then any audience with its own rules (here, children). Keep each answer under about 60 words, and put the one thing to do first.
4. **Long column names** wrap in two lines at the top; use a soft hyphen (`&shy;`) or a non-breaking hyphen (`&#8209;`) as in Pneumo-coccal and COVID-19.
5. **Layout.** From 1024px the intro is a column of four and the chart and questions take eight; below, everything stacks. The intro stays in view (sticky) only where the window is tall enough to show all of it (880px from 1280px wide, 1000px below), so "Open all answers" is never cut off on a laptop.

| Token | Role |
|---|---|
| `--wall` | Page background, cool clinic white |
| `--panel` | Ticked rows and the open marker's minus |
| `--ink` | Text, heavy table rule, call button, checkbox colour |
| `--ink-2` | Secondary text: lede, group notes, small print (7:1 on the wall) |
| `--rule` | Hairlines between rows and questions |
| `--rule-strong` | Marker ring and the Open all button border |
| `--sign` | Vial-cap orange: chart dots, chosen-column underline, focus ring |
| `--on-sign`, `--sign-tint` | Text on orange, text selection |
| `--font` | Lexend with system fallbacks |
| `--fs-xs` … `--fs-h2` | 13px notes, 15px meta and table, 17px answers, 18px questions, fluid group and section headings |
| `--s-1` … `--s-9` | Spacing scale, 4px to 96px |
| `--gutter`, `--max` | Page gutter (20px, 40px from 768px) and content width (1280px) |
| `--radius` | Corner radius of buttons (4px) |
