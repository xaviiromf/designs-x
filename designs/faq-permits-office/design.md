---
title: Permit card FAQ
section: faq
subject: The Permit Center of the City of Cedar Bend, a small US city's building and safety division, answering homeowners' and contractors' questions about what needs a permit, review times, fees, inspections and closing a permit out.
aesthetic: A municipal permit counter. Goldenrod permit cardstock printed in brown-black, the card you tape in a front window for the inspector, beside plain answers on municipal white with ruled questions and real fee and review-time tables. Barlow, a grotesk drawn from public road signs, throughout.
mode: light
style: professional
fonts:
  - Barlow (Google Fonts, 400, 500, 600, 700, 800 and italic 400), the only family. Its Google build has tabular figures (with `tabular-nums`, "1111" and "0000" measured the same width in Chromium), used for counts, stage numbers and fee columns. BUILDING PERMIT on the card at 800 in capitals, headings at 700, questions at 600, body at 400.
js: Live search across every question, answer and a list of synonyms per item (all typed words must match, case, accents and apostrophes ignored), with matches marked in place and a debounced status message. The permit card's stage rows narrow the list to one stage and show live counts for the current search. APG accordion (h4 > button with aria-expanded and aria-controls) that opens at once. Links between answers and #q- hashes clear whatever hides the target, open it and focus it. An empty state with the counter's phone and email.
libraries: []
tags: [government, civic, municipal, permits, building, construction, inspections, search, accordion, filter, table]
use_when:
  - A public service or regulated process with a real sequence of stages (apply, review, pay, inspect, close) and many repeat questions per stage.
  - The organisation issues a physical document that people recognise (a permit card, a licence, a ticket, a membership card) and the stages can be printed on it.
  - Visitors arrive with a specific project or word in mind and need search first, browsing second.
avoid_when:
  - Questions with no natural order or stages. The card's numbered rows would imply one.
  - Fewer than about eight questions. Search and stage counts are overkill; a plain list is better.
  - A brand that must feel playful or luxurious. This is counter-service plain on purpose.
---

## Why it works

**The bold idea is that the FAQ is filed on the permit card itself.** Every building permit comes with a bright card that has to be posted where the inspector can see it from the street. Here that goldenrod card sits beside the answers (sticky from 1000px), printed with the city's name, BUILDING PERMIT, the blank permit number and job address lines, and a ruled table of the five stages of a permit in order: Do I need a permit?, Applying and review, Fees, Inspections, Closing out, each with an Answers box. The rows are the FAQ's map and its filter: pick a stage and the list narrows to it with that row inked in; type in the search and each box shows how many answers in that stage match, so the card tells you where your word lives before you scroll. A homeowner already knows this card from the window of every renovation on their street.

- **Search first, because people come with a project.** The field is the first control on phones (above the card) and sits at the top of the answer column on desktop. It matches on the question, the answer and a hidden synonym list per item, so "refund", "cancel" and "money back" all reach the refund answer. Matches get a pale goldenrod mark, the card's colour diluted. When eight answers or fewer match, they open. Escape clears; Enter jumps to the first question. "Often asked" words under the field fill it in one tap.
- **Answers with the real numbers.** A table of common home projects and whether each needs a permit; first-review times in business days by project type; a worked fee example for a $14,000 deck that adds up ($237.25 permit fee, $154.21 plan review at 65%, the $4.50 state surcharge, $395.96 in all); reinspection, extension, reactivation and refund figures; the 180-day expiry rule; the owner-builder affidavit. Each answer is written from the homeowner's side and says what to do next.
- **Counter details where they are needed.** The counter's room, hours and phone sit under the lede; the inspection line and its 3:00 cut-off are printed at the foot of the card, the way a real card carries them. The empty state offers a shorter word, the phone and an email address with a one-business-day promise.
- **Plain and quick.** Accordions open instantly with a plus that loses its upright; stage filters, search and counts update on every keystroke with no animation. These are screens people return to through a project, so nothing waits.
- **Synonyms must be backed by the answer.** Every word in a `data-k` list either appears in that answer or is a plain synonym of something it says. The project table carries a row for each project word in its list (pool, patio, porch, basement, siding were added in review round 2), so a match never lands on an answer that is silent about it. When eight answers or fewer match, they open, so the marked words show why each one matched.
- **Review round 2, kept.** Below 1000px the card stays between the search field and the results, because its live counts are the map of where a word lives; to keep it short on phones its small print, blank fields and inspection-line footer are hidden there (the inspection line is repeated in the Inspections answer).
- **Defaults.** BUILDING PERMIT is the one run of capitals, because a permit card prints its title that way; it is a 32px title with 0.01em tracking, not a tracked eyebrow above a heading (default 5). The rules under group headings and between questions separate real items in an accordion; there are no dense newspaper columns (default 3). The two strips of tape at the card's top corners are the only ornament and are drawn in CSS.
- **No dead ends.** Stage rows are real links to each group (`#g-need` and so on), so without JavaScript they still jump to the right place; with it they also narrow the list and move focus to the group heading. Every phone number and the email are `tel:` and `mailto:` links with `target="_blank" rel="noopener"`. The search form cancels `submit`. The one cross-link in the answers (`#q-expire`) is handled in place.

## Do not touch

- The card is the only goldenrod surface. `--card` must not be used for buttons, backgrounds or highlights other than the diluted `--mark` behind search matches and `::selection`.
- The stage order and numbering match the real sequence of a permit, and match the group order and numbers in the list. Keep the two in step.
- Accessibility: `form[role=search]` named "Permit questions" with a visible label and a hint linked by `aria-describedby`; a visually hidden `role=status` node repeats the tally 400ms after typing stops; each question is `h4 > button[aria-expanded][aria-controls]`; group h3s take focus (`tabindex="-1"`) when a stage is picked; stage links carry `aria-current="true"` on the active row, and each count has hidden "questions" text. Tables have captions and row headers.
- Without JavaScript the search is not rendered (it is shown only under `html.js`), every answer is open, and the stage rows still work as links.
- The `.ans` tables scroll inside `.tablewrap` on narrow screens, never the page.
- Focus is a 2px ink ring; on the card it is the card's own ink, inset, so it stays inside the row.

## Motion

Simple tier. No ambient motion, and no animated responses: the accordion, filters and search change at once. Hover adds an underline or a light tint (0.12s colour) and nothing moves.

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md (no professional FAQ; no public service in the collection).

## Adapting

1. **Stages.** Rename the five rows on the card and the five groups to the stages of your process, keeping `data-stage` on each row, each `.group`, and the `NAMES` object in step. Up to six stages fit the card at 340px.
2. **Questions.** Each item is `.qa` with a `data-k` list of synonyms (the words people actually type), an `h4 > button` with a unique id (`q-…`) and an `.ans` panel. Counts on the card and in the tally are computed, but the static numbers in the HTML are what shows without JavaScript, so update them too.
3. **The document.** If your organisation's recognisable paper is a licence, a pass or a ticket, keep the rule: its printed header, one or two blank fields, a ruled list of stages with a count column, and its own colour as `--card`, with print ink at 7:1 or better on it.
4. **Tokens.** `--card`, `--card-ink`, `--card-soft` and `--card-rule` are the card; `--mark` is a pale version of `--card` for matches; everything else is municipal neutrals.
5. **Layout.** From 1000px the card (340px) is sticky on the left and the heading, search and answers run on the right. Below that the order is heading, search, card, answers, so search stays near the top on phones and the card's counts sit right above the results.

| Token | Role |
|---|---|
| `--page`, `--paper` | Page ground; answer tables, search field, empty state |
| `--ink`, `--ink-soft` | Text and rules; secondary text |
| `--rule` | Rules between questions and table rows (decorative) |
| `--edge` | Control borders (3:1 or better) |
| `--card`, `--card-ink`, `--card-soft`, `--card-rule` | The permit card: stock, print, small print, printed rules |
| `--mark` | Search matches |
| `--yes` | "Yes" in the project table |
| `--f` | Barlow |
| `--t-xs` … `--t-xl`, `--t-card`, `--t-h2` | 13, 15, 17, 19, 24px, the 32px card title and a fluid 32 to 50px heading |
| `--s-1` … `--s-9` | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| `--gutter`, `--max`, `--card-w`, `--radius` | Side gutter, 1280px container, 340px card, 4px control radius |
