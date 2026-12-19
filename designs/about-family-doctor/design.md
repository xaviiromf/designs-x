---
title: About me page for a family doctor who translates the jargon
section: about
subject: "The personal front end of Dr Esther Mwangi, a fictional GP partner at Brook Row Surgery in Settle, North Yorkshire, who writes short plain-language health notes, and whose page has to explain how she works, answer common questions and get new patients registered."
aesthetic: "A clinic letter after the patient has read it: white paper, blue-black pen ink and one highlighter yellow, used only behind the plain-English meaning of medical words. One wayfinding humanist sans, set large, with generous spacing and no decoration."
mode: light
style: clean
fonts:
  - "Signika (Google Fonts, variable 300-700): the only family, at 600 for headings and plain answers and 400 for text"
js: "Plain JavaScript for two small tools: a lookup that finds the plain meaning of thirty words and abbreviations from clinic letters as you type, and a postcode check that says whether you live in the practice area, with a next step either way and a button to check another. The health notes open with native details and need no script; nothing is sent anywhere."
libraries: []
tags: [personal, health, doctor, plain-language, glossary, accessibility, registration, postcode-check, details, highlighter]
use_when:
  - "A personal page for someone in a profession with its own jargon (medicine, law, finance, social work, pharmacy) whose value to the reader is explaining it."
  - "Readers who may be anxious, older, reading in a second language or on a poor screen: the page favours large type, short answers first and plain controls."
  - "The page has one practical job (register, book, enrol) that has to work without any library."
avoid_when:
  - "Brands that need a strong visual or a sense of drama; this page is calm on purpose."
  - "Content with no words to translate: the highlighted answers are the design, and without them it is a plain list."
  - "Teams or clinics as a whole; the voice is one doctor's."
---

## Why it works

**The one bold idea: the first thing you see is the doctor translating.** Beside the introduction, six words that turn up on hospital letters and test results ("Unremarkable", "Benign", "Chronic", "Idiopathic", "Hypertension", "PRN") are set small and quiet, and under each its plain meaning is set large and bold with a highlighter stroke behind it: "Normal. Nothing to worry about." "Not cancer." "Long-lasting. It doesn't mean severe." It is what a worried patient does to a letter, and what this doctor does all week, so the page shows her work instead of describing it. The highlighter appears nowhere else on the page except the focus state, so it reads as one mark with one meaning: this is the part you need.

- **The idea is also a tool.** Under the six pairs, "Look up a word from your letter" searches thirty words and abbreviations (BD, TDS, NAD, eGFR, HbA1c, 2/52...) as you type, exact matches first, and says plainly when a word isn't there yet and what to do instead. Its answers get the same static highlighter stroke (no sweep), because they are the same translation, made usable. The field is `type="text"` inside a `role="search"` form, so no browser draws an off-palette clear button in it.
- **The answer comes first everywhere.** Each health note is a `details` element whose summary is the question and its one-sentence answer, so a reader who opens nothing still gets every answer. The full note, with when to be seen and when to call 999, opens below. The steps to register come before the form, and the urgent-care box says 111 and 999 in plain words.
- **Accessible above all, without announcing it.** Body text is 19px with 1.6 leading and a measure under 65 characters; plain answers are 24 to 34px. Every button, field and nav link is at least 44px high. Focus is a 3px ink outline, and on links the highlighter fills behind the text with an ink underline, which is unmissable on any screen. Every text colour passes AA by a wide margin (ink 14.2:1, secondary ink 7.2:1). Errors say how to fix the problem, sit in reserved space, and move focus back to the field.
- **Type chosen for reading, not for character.** Signika was drawn for wayfinding signage: low contrast, a large x-height and open shapes that hold up at a distance and on a poor screen, the qualities health signage asks of its type. One family; hierarchy comes from size and weight only.
- **Colour from the letter.** Paper (`--paper`) is a neutral white, not cream. Text is blue-black pen ink (`--ink`), not a tinted black. The highlighter (`--highlight`) is the only colour. The primary button is ink.
- **One column below the opening, on purpose.** How I work, How I got here and the notes keep a reading measure of 36 to 52rem and leave the right of a wide screen empty. For readers who may be anxious or reading slowly, one column with nothing beside it is easier to follow than a two-column composition; the register section goes back to two columns only because its postcode check sits beside the steps it belongs to.
- **Structure is information.** Rules separate rows of the translation table, the career list and the notes, because each row is one item. The register steps are numbered because they are a sequence. Nothing else is numbered, labelled or ruled.
- **Flows.** "How to register with us" and every nav link are anchors to their part. The lookup answers on every keystroke and on submit. The postcode check accepts a full postcode or its first half, explains a bad entry, and shows one of three results (in the area, partly in it, outside it), each with a next step and a link to the NHS website where that helps, plus "Check another postcode", which brings the form back with the value selected. Links to the NHS website, NHS 111 online and the phone number open in a new tab. Nothing is sent.
- **Semantics.** One `section` labelled by the `h2`, parts as `section`s with `h3`s, notes and steps with `h4`s. The translation pairs are a list; the lookup is a `form` with `role="search"` and a polite live region; "This year" is a `dl`; the career path is an `ol`; the address is an `address`.

Defaults: none of 1 to 14 appear. The highlighter is not an accent on a headline word (default 7): it sits only behind the plain answers, which are the content, never in a heading. The urgent box has a full border, not a stripe (default 9). The motion is one sweep on load, not a reveal on every section (default 8).

## Do not touch

- **The highlighter has one job.** It is behind plain-English answers and behind focused links, nowhere else. Do not use it for buttons, headings, badges or decoration, or it stops meaning "this is the part you need".
- **Term small, meaning large.** The jargon is 17px in secondary ink in curly quotes; the meaning is 24 to 34px at 600. Reversing or equalising them loses the point.
- **Answers first.** Every note's question is an `h4` just before its `details` (so it stays in heading navigation), and the summary holds the full one-sentence answer and "Read the note", described by the question. Never put the answer only inside the collapsed part.
- **Sizes and targets.** Body text stays at 19px or more, controls at 44px or more (`--tap` is 48px), and the measure under about 65 characters.
- **Safety copy.** The 999 and 111 guidance in the notes and the urgent box must stay accurate for the country you adapt to; have a clinician check it.
- **No script needed for reading.** The notes use native `details`; only the lookup and the postcode check need JavaScript, and everything else reads with it off.

## Motion

Simple tier: one ambient motion, the highlighter strokes on the six plain answers sweep in from the left once on load (`background-size` 0 to 100% on each answer, 0.45 s, answers 0.12 s apart starting at 0.35 s, an ease-out curve). It is paint only on six short spans, runs once, and draws the eye to the one thing that matters. With `prefers-reduced-motion: reduce` the strokes are simply there. If the animation never runs, the final state is the resting style, so nothing is hidden. Everything else changes at once or in 0.15 s (button colour on hover); notes open instantly; lookup results and the postcode result replace their content without travel.

## Lineage

Round 2 (December 2026), built to fill the clean about gap in research/style-gaps.md (about was retro only). The translation pairs come from the plain-language glossaries that GP practices and patient charities publish for clinic letters; the answer-first notes follow how public health information is written in the UK.

## Adapting

1. **Find the jargon.** Replace the six pairs with the six words your person translates most, each meaning under about 40 characters. Replace `WORDS` in the script (term, meaning) for the lookup; keep the meanings to one or two short sentences.
2. **Replace the area.** `AREA` maps an outward code to `null` (all of it) or a list of sector digits. Rewrite the three result messages and the links for your country's registration service.
3. **Replace the notes.** Four to six notes, each a question, a one-sentence answer, and a short body with "when to see us". Keep the date line.
4. **Map the colours.** Change `--paper`, `--ink` and `--highlight`; recheck ink on highlight (keep at least 7:1) and `--ink-soft` on `--paper` and `--panel`. Keep one highlight colour.
5. **Layout.** At 1040px and above the introduction and "This year" sit left and the translation table right; below that the table comes straight after the introduction. Longer meanings wrap and the stroke is cloned onto each line.

| Token | Role |
|---|---|
| `--paper` | Page ground and field backgrounds |
| `--panel` | The lookup and postcode panels |
| `--line` | Rules between rows |
| `--ink` | Text, buttons, focus outline, step numbers |
| `--ink-soft` | Secondary text: jargon terms, labels, hints, dates (7.2:1 on paper) |
| `--highlight` | The highlighter behind plain answers and focused links |
| `--error` | Form messages only |
| `--font` | Signika, with humanist sans fallbacks |
| `--t-s` … `--t-h2`, `--t-term`, `--t-plain` | Type scale: 16, 19 body, 20 to 23 lede, 17 term, 24 to 34 plain answer, 21, 28 to 38, 36 to 56 headline |
| `--s1` … `--s9` | Spacing, 4 to 112px |
| `--gutter`, `--max`, `--measure` | Side gutter (18 to 48px), content width (1240px), prose width (36rem) |
| `--radius` | 6px on buttons, fields and panels |
| `--tap` | Minimum control height (48px) |
| `--sweep` | Duration of each highlighter stroke on load |
