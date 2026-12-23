---
title: Immersion course questions down a painted hillside
section: faq
subject: Questions and answers for Escuela Ascensor, a fictional Spanish immersion school with homestays on Cerro Concepción, Valparaíso, Chile.
aesthetic: "A ride down a Valparaíso hill. Each topic is a house in one full coat of paint, cobalt, vermilion, green, pink, orange, with the Spanish questions lettered on the wall like shop signs and the meaning of every word under it. A lift car runs down its rails beside them, from a photograph at the top to the lower station, where the form is."
mode: light
style: illustrative
fonts:
  - Sansita 800 (Google Fonts)
  - Gentium Book Plus 400 and 400 italic (Google Fonts)
  - Andika 400 and 700 (Google Fonts)
js: "Collapses the shipped-open answers into an accordion, probes a word's gloss on hover or tap and every gloss carrying a grammatical term from the key, opens and closes all 14 rows, routes in-page links to the right row or heading with focus moved, checks the question form inline and swaps in an in-page confirmation, and runs the GSAP and Lenis motion (load build, rotating phrase with a Pause button, roofs and headings that arrive, the second lift car climbing as you go down) with final states under reduced motion. Nothing is sent anywhere."
libraries: ["GSAP 3.15 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [accordion, open-all, language-school, education, travel, interlinear-gloss, typography, illustration, colour-blocking, rotating-phrase, pointer, form]
use_when:
  - An FAQ for anything taught or translated (language schools, translation services, interpreters, travel courses), where showing the second language is the product.
  - The section has one shared worry that can be put as a single sentence, and 8 to 20 real questions in 3 to 6 topics.
  - Readers compare answers side by side (prices and cancellation, levels and placement), so several rows must stay open and "Open all" earns its place.
  - The place itself is part of what is sold, and its own buildings can carry the content.
avoid_when:
  - There is no second language, notation or code to gloss. Without it the ticks and glosses are decoration.
  - Answers are long documents with headings and tables; one 64ch column of short paragraphs is the scale this is built for.
  - The brand needs a quiet or neutral look, or the audience reads right-to-left (the word columns and Leipzig glosses assume a left-to-right gloss).
  - The page must show every answer in a print or static capture with no script. It does without JavaScript, but only open.
---

## Why it works

**The bold idea: the page is the hill, and you ride down it.** You start at the upper station with the student's worry, "¿Y si no le entiendo a nadie?", three lines tall. The five topics are five painted houses on the way down, and the form is the lower station, by the sea.

- **The picture becomes the page.** The photograph looks down the rails of a real Valparaíso lift. Where it ends, drawn rails carry on in the same column to the bottom. The red car with the green roof, copied from the picture, stays in the middle of the window while the hill goes by; the green car on the other end of the cable climbs past it half-way.
- **One coat of paint each.** Every wall is a single saturated colour with corrugated iron or boards, under a tin roof that overhangs its neighbour. The topic links are the same five colours as a flight of steps.
- **Spanish at sign-painter size, always with its meaning.** Each word has a tick and its literal meaning below, on the opening line and on all 14 questions. The English question is under it in plain type.
- **The window is the button.** Four panes make a plus. When the answer opens the light goes on and one bar goes, which makes a minus.

White on cobalt is 8.6:1, on vermilion 6.0:1, on green 6.2:1, on the sea 6.6:1. Ink on pink is 6:1 and on orange 7.5:1.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/ascensor.webp` | Hillside lift seen from its upper car, Valparaíso (cropped) | CucombreLibre | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/33200530@N04/16059097281/) |

The credit is at the foot of the page.

## Do not touch

- The photograph and the drawn track share one column, `--rail`. Change both or neither.
- `--step-hero` is set by the longest ending, "a mi familia?".
- No pale tints: a wall is a full colour or it is not there. Ink on pink and orange, white on the rest.
- The hero gloss is hidden from assistive technology and replaced by the plain sentence and its translation; each row's button is named by its English question, and its Spanish line is repeated as text with `lang="es"`.
- The changing phrase has a pause button and does not run under reduced motion.

## Lineage

Art direction pass, December 2026.

## Motion

Everything runs inside one `gsap.matchMedia`. Lenis runs on GSAP's ticker and the cleanup destroys it, removes the listeners and hides the Pause button. Hidden starting states exist only under `html.js:not(.played)` with motion allowed.

| Moment | Trigger | Timing | Reduced motion |
|---|---|---|---|
| Hero words rise, ticks draw, meanings rise, then the translation | Load, fonts ready (1.5s cap) | 1s expo.out, stagger .06; done by 2.2s. Tab plays it at 4x | In place |
| Last phrase turns over: nobody, my family, the driver, the teacher | Every 4s while the opening is in view; waits under the pointer, while probed and on Pause | 1.6s a turn | Fixed on the first |
| The red car rides down | CSS `position: sticky`, no script | With the scroll | The same |
| The green car climbs past it | Scroll, `scrub: true` | From the bottom of the hill to the top | Stands half-way |
| Roof slides over the house from the left, topic name rises | House top at 95% of the window, once | 0.7s expo.out | In place |
| Window lights, answer unfolds and rises | Click, Enter, Space | 0.6s open, 0.38s close | Instant |
| Probe: a word's meaning is underlined and the rest of its sentence steps back | Hover, tap on hero words, key terms | 0.25s | Instant |
| Row and button fills enter from the edge the pointer crossed | Pointer; from the left on keyboard focus | 0.35s in, 0.3s out | Instant |
| Form fades, confirmation rises | Valid submit | 0.25s out, 0.8s in | Instant, focus moved |

## Adapting

Start with the tokens, then the copy.

1. **Another language pair.** Replace the hero sentence with the worry your students actually have, gloss it word by word in Leipzig style, and pick three to four slot phrases that are real people or situations. Write each row's Spanish line as how a student would ask it locally (Chilean *¿cuánto sale?*, not textbook *¿cuánto cuesta?*). Change `:lang(es)` and every `lang="es"` to the target language. If the script is not Latin, choose a family that covers it and keep a separate one for the school's voice.
2. **Gloss key.** List every abbreviation your glosses use, one `button.k` per term; the probe matches a term against the `<small>` parts of each gloss, split on periods, so `3SG.DAT` answers to both 3SG and DAT.
3. **Fonts.** Any pair of a text serif for the target language and a very legible sans works; keep them clearly distinct. Gentium and Andika were chosen because SIL made them for linguists and learners.
4. **Hero size.** `--step-hero` is 11.1vw, held to 19.4vh, so three lines and their meanings fit one screen. The lines are broken by hand with `.br`; a longer sentence needs a lower size.
5. **Rows.** Each row is `li.q > h4 > button` containing the English question, the window (`.icon`) and an `il-row` line of `.w` columns (`.es`, `.tick`, `.gl`). Mark grammatical categories with `<small>`, and wrap an opening ¿ in `<span class="p">`. Answers sit in `.panel > .panel-in > .ans`.
6. **Topics and counts.** A wall sets `--wall`, `--on` (text), `--mean` (meanings), `--shade` (floor bands and lettering shade) and `--hov`. Update the five topic steps, the "14 questions in 5 topics" line and the "Open all 14" labels together.
7. **Facts.** The visa rules, bus route, prices and refund terms are plausible for 2026 but fictional or approximate, and the school, director and address are invented. Verify before real use. The only contact is an email on the reserved `.example` domain; there is no phone or WhatsApp link, since Chile has no reserved fictional number range and an invented one could reach a real person.

| Token | Role |
|---|---|
| `--sol` | Opening wall, main button |
| `--cobalto, --bermellon, --verde, --rosa, --naranja` | The five houses |
| `--mar` | Lower station: the form |
| `--cerro, --riel, --sleeper` | Hillside, rails, sleepers |
| `--ink, --white` | Text; the last strip is ink |
| `--glass, --lit` | Windows, closed and open |
| `--font-sign, --font-es, --font-en` | Sansita, Gentium Book Plus, Andika |
| `--step-hero, --step-sign` | The worry, a question on a wall (43 to 96px) |
| `--step-gloss, --step-gloss-row` | Meanings, 18 to 30px |
| `--rail` | Width of the lift: 30vw, 22vw on tablets, 50px on phones |
| `--ease-*, --dur-*` | Motion |
