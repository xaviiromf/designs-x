---
title: Vaccination centre FAQ with an eligibility chart
section: faq
subject: The questions page of the Corn Exchange Vaccination Centre (fictional), a community vaccination centre in a market hall in Calderbridge, England, for flu, COVID-19, shingles, RSV, pneumococcal and children's vaccines.
aesthetic: "The wall of a public hall on clinic day: a warm pink field, aubergine lettering you can read from the door, and a chart filled in with round stickers in five colours."
mode: light
style: clean
fonts:
  - "Lexend (Google Fonts, variable 300-800): the only family; 800 for the question and part titles, 600 for lines and questions, 400 for answers"
js: "Lights the eligibility chart: the ticked rows turn white, the stickers that apply stay full, here and in the large list below, and one live sentence says what to book, what to ask about and how. Without JavaScript the chart is a plain readable table and every answer is already open."
libraries: []
tags: [health, vaccination, public-service, eligibility, table, accessibility]
use_when:
  - A public service whose most asked question is "am I eligible?", with eligibility that depends on a few overlapping groups (age bands, conditions, roles).
  - People arrive anxious or in a hurry and need plain answers in the order they will meet them on the day.
  - The page must read well for older visitors and on a phone, with large targets and no motion.
avoid_when:
  - Eligibility is a single yes or no, or depends on a long questionnaire; a chart of one column is not worth the space.
  - There are dozens of long answers. Everything here is open on the page, which only works while each answer is two or three sentences.
  - The answers change per person so much that they need a form and a back end, not a page.
---

## Why it works

**The one bold idea: the page asks first.** "Who are you booking for?" runs across the window at about 200px, and the chart under it is the way to answer. Most questions to a vaccination centre are really this one, so everything else waits below.

- **A chart filled in with stickers.** Each vaccine is a column with its own colour of sticker, each group of people a row. You can read your row from across a room, and the empty cells are as useful as the full ones.
- **A ring means "some of you".** Real rules depend on age and diagnosis, so a solid sticker is a plain yes and a ring is "for some people in this line". The answer bar keeps the two apart: "Book flu and COVID-19. Ask us about shingles."
- **The answer follows you.** Tick a line and it turns white, the other rows fade, and the dark bar sticks to the foot of the window with what to book and which number to call. Before the first tick it waits under the chart, so it never covers a row.
- **The same stickers, close up.** Below the chart each vaccine gets one sticker as wide as a quarter of the window, cut off by its edge, with the exact rule beside it. After a tick only yours stay at full colour.
- **Nothing to unfold.** Answers are short and already open. The visit is three circles whose areas are their minutes; the last part is two telephone numbers, 999 at 360px.
- **Colour with a job.** Pink is the hall, aubergine is the lettering (9:1 on the pink), and the five sticker colours appear only as stickers. Column headings and a sentence carry the same facts, so colour is never the only signal.
- **One typeface at two volumes.** Lexend was drawn to make reading easier; at 800 and this size it has the weight of painted signage.

## Do not touch

- **The question's size and its place above the chart.** At heading size this becomes a table with an introduction.
- **Four lines on a phone, two on a desktop.** The breaks are set by hand in the heading's spans.
- **The sticky result, only after a tick.** On a phone the chart is longer than the screen; without the bar people do not see the answer change.
- **Real table, real checkboxes.** Row and column headers and the hidden "offered" text let the chart be read without seeing it.
- **Medical copy.** It is written for England, winter 2026 to 2027, from UKHSA and NHS England pages found by search in December 2026 (sources below). The rules change every season: have a clinician check every group, age, interval and the 999 and 111 advice before real use.

## Motion

None on load. Stickers fade in 0.15 s when rows are ticked; reduced motion makes it instant.

## Lineage

Round 2 (December 2026), from the eligibility posters and floor signs of public vaccination centres.

Art direction pass, December 2026: a grey page with a small table beside an introduction became one question, a full-width chart and an answer bar. A second pass corrected the eligibility (RSV and shingles changes of 2026) and replaced the accordion below with giant stickers, a timed visit and the two numbers to call.

## Adapting

1. **Write the question.** It must be the one that sorts your visitors: "What are you applying for?", "Where are you flying?". Keep it under about 25 characters and set the breaks.
2. **Rows and columns.** Each row lists its solid stickers in `data-v` and its rings in `data-some`; up to five columns fit at 760px. Names for the sentence live in `NAMES` in the script.
3. **Colours.** Change `--hall` and `--ink` together and keep 7:1. Sticker colours only need to differ from each other and from the wall.

| Token | Role |
|---|---|
| `--hall`, `--ink`, `--paper` | The field, all lettering and the answer bar, ticked rows and the plain parts |
| `--ink-2` | The closing note |
| `--flu`, `--covid`, `--shingles`, `--rsv`, `--pneumo` | Sticker colours, by column |
| `--fs-h2`, `--fs-h3`, `--fs-q`, `--fs-m`, `--fs-s` | Question, part titles, lines and questions, answers, notes |
| `--dot` | Sticker size (46px, 34px on phones) |
| `--s-1` to `--s-9`, `--gutter` | Spacing and side margin |

## Sources for the eligibility

- [Flu programme letter 2026 to 2027](https://www.gov.uk/government/publications/national-flu-immunisation-programme-plan-2026-to-2027/national-flu-immunisation-programme-2026-to-2027-letter) and [who's eligible for the autumn 2026 flu vaccine](https://ukhsa.blog.gov.uk/2026/08/27/your-guide-to-whos-eligible-for-the-autumn-2026-flu-vaccine/)
- [COVID-19, autumn 2026](https://www.gov.uk/government/news/advice-accepted-on-autumn-2026-covid-19-vaccination-programme)
- [RSV for older adults](https://www.gov.uk/government/publications/respiratory-syncytial-virus-rsv-programme-information-for-healthcare-professionals/rsv-vaccination-of-older-adults-information-for-healthcare-practioners) and [the extension to ages 65 to 74](https://www.gov.uk/government/publications/rsv-vaccination-expansion-of-eligibility-to-older-adults-in-certain-clinical-risk-groups/expansion-of-eligibility-to-adults-aged-65-to-74-years-in-certain-clinical-at-risk-groups-letter)
- [Shingles vaccine, NHS](https://www.nhs.uk/vaccinations/shingles-vaccine/)
- [Green Book, pneumococcal chapter](https://assets.publishing.service.gov.uk/media/684b1fbc1c8d5c94e201abae/Green_Book__Chapter_25_pneumococcal_12_6_25.pdf)
