---
title: Permit card FAQ
section: faq
subject: The Permit Center of the City of Cedar Bend, a small US city's building and safety division, answering homeowners' and contractors' questions about what needs a permit, review times, fees, inspections and closing a permit out.
aesthetic: "A fluorescent-orange building permit, wall size, fills the left of the window from top to bottom. You write what you are building on it, and the answers run past on white in one plain American gothic."
mode: light
style: professional
fonts:
  - "Libre Franklin (Google Fonts, 400/600/700/800): everything, from the 124px heading of the permit to the fee table; the revival of the gothic American job printers set permits in"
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

**The one bold idea: the permit is the page.** Everyone who comes here wants the orange card in the front window. So it stands in the left third at the size of a poster, bleeding off three edges, and it does the work: it holds the search, the five stages and the counts.

- **You fill it in.** The search field is the line "What are you building?". Type fence and the word appears on the permit in bold, the counts beside each stage change and the answers open.
- **Yes and no come first.** In the big table of projects each answer starts with a large Yes on an orange chip or a plain No, then the condition. You can find your project without reading a sentence.
- **Loud left, quiet right.** The title on the card is extra bold; the page heading beside it is the same family in regular weight. Questions are large enough to scan, answers are ordinary reading size, and there are no boxes around anything.
- **One family, one colour.** Orange is the city's paper and nothing else: the card, Yes, and the words you searched for.

## Do not touch

- **The card keeps its place** while the answers scroll. It is the navigation.
- **Orange never decorates.** It means "permit".
- **The rules of the form.** 3px frame, 1.5px cells, square corners. No shadow, tape or tilt.
- **Exact numbers.** Fees, days and limits agree across the answers; change them everywhere.

## Motion

None. Answers open at once.

## Lineage

Round 1, restyled in Round 2 (December 2026), from the permit cards American cities make builders post at the front of the house.

Art direction pass, December 2026: a small taped card beside a list became a wall-size permit; the search moved onto it.

## Adapting

1. **Any office that issues a card**: parking, events, licences, fishing. Change `.p-title`, keep it to two short words, one per line.
2. **Stages** are `.stage` links with a matching `.group`; the counts are worked out from what is in the page.
3. **Questions** are `.qa` blocks; `data-k` holds words people type that aren't in the text.
4. **Card colour**: cities use yellow, green or pink too. Set `--card`, make `--card-2` a lighter version and keep `--ink` at 7:1.
5. **Below 960px** the permit comes first at full width and scrolls away. Its stages become one ruled row that slides sideways, and the counter's address moves under the questions, so the first question is on the first screen.

| Token | Role |
|---|---|
| `--card`, `--card-2` | The permit; hover, active field, search matches |
| `--ink`, `--ink-2` | Print and text; conditions and hours |
| `--paper`, `--line` | Page, thin rules |
| `--fs-permit` | Title of the card, limited by width and height |
| `--fs-h`, `--fs-q` | Page heading, questions |
| `--row` | Height of a stage |
