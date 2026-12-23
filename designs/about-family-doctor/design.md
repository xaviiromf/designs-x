---
title: About me page for a family doctor who translates the jargon
section: about
subject: "The personal front end of Dr Esther Mwangi, a fictional GP partner at Brook Row Surgery in Settle, North Yorkshire, who writes short plain-language health notes, and whose page has to explain how she works, answer common questions and get new patients registered."
aesthetic: "A two-page dictionary the size of the screen: the hospital's word in a thin textbook serif on white paper, the doctor's words in a heavy wayfinding sans on a full field of highlighter yellow, meeting at the fold."
mode: light
style: clean
fonts:
  - "Old Standard TT (Google Fonts, 400): the words from the letter, years and step numbers"
  - "Signika (Google Fonts, variable 300-700): everything the doctor says"
js: "Plain JavaScript for two small tools: the word on the left page and its meaning on the right change when you pick a word or type one of thirty terms, and a postcode check says whether you live in the practice area. The health notes open with native details; nothing is sent anywhere."
libraries: []
tags: [personal, health, doctor, plain-language, glossary, accessibility, registration, postcode-check, details, highlighter]
use_when:
  - "A personal page for someone in a profession with its own jargon (medicine, law, finance, social work, pharmacy) whose value to the reader is explaining it."
  - "Readers who may be anxious, older, reading in a second language or on a poor screen: the page favours large type, short answers first and plain controls."
  - "The page has one practical job (register, book, enrol) that has to work without any library."
avoid_when:
  - "Subjects with no jargon to translate: the facing words are the design."
  - "Teams or clinics as a whole; the voice is one doctor's."
  - "Text-heavy openings: the first screen holds one word and one sentence."
---

## Why it works

**The one bold idea: a dictionary spread as large as the window.** On the left, "Unremarkable", as the letter prints it. On the right, "Normal. Nothing to worry about.", as the doctor says it. The word ends at the fold and the meaning starts there, on the same first baseline. Nothing on the first screen introduces the doctor beyond a name and a town, because the translation already does.

- **The tool and the headline are the same thing.** Pick one of six common words, or type one from your letter ("HbA1c", "BD", "2/52"), and the two pages change. The field answers as you type.
- **Two voices, two typefaces.** Old Standard is the face of old medical textbooks: thin, exact, a little cold. Signika was drawn for signs people read in a hurry. You can tell who is speaking before you read a word.
- **Yellow is a field, not an accent.** Half the first screen is highlighter. It returns behind the short answers and the chosen word, and as a full page once more, where the reader does the answering (register).
- **The fold runs down the whole page.** Every part keeps it: the question or term sits on the left page and the answer on the right. Two photographs each take a whole page and run off the edge: a row of waiting-room chairs facing the introduction, two Dales sheep facing the career.
- **Answers first.** Each health note opens with a two- or three-word answer at display size, gone over with the marker, then one or two sentences; "Read the note" adds the reasons, when to be seen and when to call 999.
- **Reading size.** Text is 20px, note answers 24px, nothing below 17px. Controls are at least 44px high.

## Do not touch

- **The size of the pair.** Each word fills its half: `--len` (width in average letters) and `--fit` (from the length of the meaning) set the size. Do not cap them at a tidy heading size.
- **The shared baseline.** The two halves are subgrids of one grid, so the first lines align. Keep `align-self: baseline` on both.
- **Serif for jargon, sans for plain words.** Never swap or merge them.
- **Safety copy.** The 999 and 111 guidance must stay accurate for the country you adapt to; have a clinician check it.
- **Notes work without a script.** Question as a heading, answer inside the summary.

## Motion

One response: when the word changes, the yellow is drawn across the right page like a marker stroke (0.42 s, transform only) and the new meaning appears in it. Nothing moves on load. With reduced motion the words simply change.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/waiting-chairs.webp` | Four red chairs in a waiting room | jojo nicdao | CC BY 2.0 | https://www.flickr.com/photos/jonicdao/22030183868 |
| `img/dales-sheep.webp` | Two sheep near Richmond, Yorkshire Dales | J (12452432@N03) | CC BY 2.0 | https://www.flickr.com/photos/12452432@N03/5565616024 |

Cropped by the layout, not retouched.

## Lineage

Round 2 (December 2026). The translation pairs come from the plain-language glossaries that GP practices and patient charities publish.

Art direction pass, December 2026: a boxed list of six highlighted answers beside an introduction became the facing dictionary pages; the lower page gained the two photographs and the marked answers.

## Adapting

1. **Change the words first.** `WORDS` in the script holds every term and meaning; the six buttons must exist in it, and the first pair is also in the HTML. Keep meanings under about 75 characters.
2. **Recolour.** `--marker` carries the page: it needs ink on it at 7:1 or better and enough saturation to read as a field.
3. **Notes.** Four to six, each a question, a short answer that fits one line (about 18 characters), one or two sentences and a body.
4. **Below 900px** the meaning sits under the word and the index, still at full width.

| Token | Role |
|---|---|
| `--paper` / `--marker` | The two pages: the letter, the doctor |
| `--ink`, `--ink-soft` | Text and rules; unchosen words |
| `--error` | Form messages only |
| `--jargon` / `--font` | The letter's serif / the doctor's sans |
| `--t-h3`, `--t-lede`, `--t-h4`, `--t-body`, `--t-s` | Part titles, introduction, row heads, text, notes |
| `--edge` | Page edge and fold margin |
| `--sweep` | Length of the marker stroke |
