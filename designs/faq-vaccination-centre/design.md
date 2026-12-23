---
title: Vaccination centre FAQ with an eligibility chart
section: faq
subject: The questions page of the Corn Exchange Vaccination Centre (fictional), a community vaccination centre in a market hall in Calderbridge, England, for flu, COVID-19, shingles, RSV, pneumococcal and children's vaccines.
aesthetic: "The wall of a public hall on clinic day: a warm pink field, aubergine lettering you can read from the door, and a chart filled in with round stickers in five colours."
mode: light
style: clean
fonts:
  - "Lexend (Google Fonts, variable 300-800): the only family; 800 for the question and part titles, 600 for lines and questions, 400 for answers"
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

**The one bold idea: the page asks first.** "Who are you booking for?" runs across the window at about 200px, and the chart under it is the way to answer. Most questions to a vaccination centre are really this one, so everything else waits below.

- **A chart filled in with stickers.** Each vaccine is a column with its own colour of sticker, each group of people a row. You can read your row from across a room, and the empty cells are as useful as the full ones.
- **The answer follows you.** Tick a line and it turns white, the other rows fade, and the dark bar at the foot of the window says what to book, on which number, and whether you can walk in. It stays there while the chart is on screen.
- **Colour with a job.** Pink is the hall, aubergine is the lettering (9:1 on the pink), and the five sticker colours appear only as stickers. Column headings and a sentence carry the same facts, so colour is never the only signal.
- **One typeface at two volumes.** Lexend was drawn to make reading easier; at 800 and this size it has the weight of painted signage. Type jumps from 200px to 26px with little between.
- **Then the questions, in the order of the visit.** Before you come, on the day, afterwards, children: large titles on the left, native `details` on the right, short answers at 19px.

## Do not touch

- **The question's size and its place above the chart.** At heading size this becomes a table with an introduction.
- **Four lines on a phone, two on a desktop.** The breaks are set by hand in the heading's spans.
- **`position: sticky` on the result.** On a phone the chart is longer than the screen; without the bar people do not see the answer change.
- **Real table, real checkboxes.** Row and column headers and the hidden "offered" text let the chart be read without seeing it.
- **Medical copy.** Groups, ages and when to call 999 or 111 must be checked by a clinician for your country and season.

## Motion

None on load. Stickers fade in 0.15 s when rows are ticked; reduced motion makes it instant.

## Lineage

Round 2 (December 2026), from the eligibility posters and floor signs of public vaccination centres.

Art direction pass, December 2026: a grey page with a small table beside an introduction became one question, a full-width chart and an answer bar.

## Adapting

1. **Write the question.** It must be the one that sorts your visitors: "What are you applying for?", "Where are you flying?". Keep it under about 25 characters and set the breaks.
2. **Rows and columns.** Each row lists its columns in `data-v`; up to five columns fit at 760px. Names for the sentence live in `NAMES` in the script.
3. **Colours.** Change `--hall` and `--ink` together and keep 7:1. Sticker colours only need to differ from each other and from the wall.

| Token | Role |
|---|---|
| `--hall`, `--ink`, `--paper` | The field, all lettering and the answer bar, ticked rows and the lower half |
| `--ink-2` | The closing note |
| `--flu`, `--covid`, `--shingles`, `--rsv`, `--pneumo` | Sticker colours, by column |
| `--fs-h2`, `--fs-h3`, `--fs-q`, `--fs-m`, `--fs-s` | Question, part titles, lines and questions, answers, notes |
| `--dot` | Sticker size (46px, 34px on phones) |
| `--s-1` to `--s-9`, `--gutter` | Spacing and side margin |
