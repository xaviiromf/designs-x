---
title: Immersion course questions, glossed
section: faq
subject: Questions and answers for Escuela Ascensor, a fictional Spanish immersion school with homestays on Cerro Concepción, Valparaíso, Chile.
aesthetic: "A white page, one photograph looking down a Valparaíso hillside lift, running off its top right corner, and a worried question in Gentium across the full width with its word-by-word meaning underneath. The only colour is the teal of the painted tin roofs in the picture."
mode: light
style: editorial
fonts:
  - Gentium Book Plus 400 and 400 italic (Google Fonts)
  - Andika 400 and 700 (Google Fonts)
js: Collapses the shipped-open answers into an accordion whose rows spread their Spanish words apart and unfold a word-by-word gloss, probes a Spanish word's gloss on hover or tap and every gloss carrying a grammatical term from the key, opens and closes all 14 rows, routes in-page links to the right row or heading with focus moved, checks the question form inline and swaps in an in-page confirmation, and runs the GSAP and Lenis choreography (load build, rotating phrase with a Pause button, scrubbed reverse build of the hero, heading reveals, edge-aware fills) with final states under reduced motion; nothing is sent anywhere.
libraries: ["GSAP 3.15 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [accordion, open-all, language-school, education, travel, interlinear-gloss, typography, rotating-phrase, pointer, form]
use_when:
  - An FAQ for anything taught or translated (language schools, translation services, interpreters, travel courses), where showing the second language is the product.
  - The section has one shared worry that can be put as a single sentence, and 8 to 20 real questions in 3 to 6 topics.
  - Readers compare answers side by side (prices and cancellation, levels and placement), so several rows must stay open and "Open all" earns its place.
  - A light, calm page for an anxious audience that still needs a memorable first screen.
avoid_when:
  - There is no second language, notation or code to gloss. Without it the ticks and glosses are decoration.
  - Answers are long documents with headings and tables; one 64ch column of short paragraphs is the scale this is built for.
  - The brand needs a dark or loud look, or the audience reads right-to-left (the word columns and Leipzig glosses assume a left-to-right gloss).
  - The page must show every answer in a print or static capture with no script. It does without JavaScript, but only open.
---

## Why it works

**The bold idea: the student's worry, taken apart word by word.** "¿Y si no le entiendo a nadie?" crosses the page in light Gentium and each word carries its own meaning below it, as a linguist would set it. The last phrase changes to the host family, the bus driver and the teacher.

- **The photograph is the situation.** You are at the top of the lift the school is named after, about to go down into the street where the question will come true. It could only be Valparaíso, and nobody can be recognised.
- **Two uneven halves.** A narrow column with the school's name at the top and the short answer at the bottom, a void between them, and the picture running off the window.
- **Quiet type with range.** The Spanish is about five times the reading size and still a regular weight. Andika speaks for the school, Gentium for every word of Spanish; both were drawn for people who work with languages.
- **One accent, sampled.** `--calamina` is the shaded side of the painted tin roofs in the photograph. It marks meanings, links and focus.
- **The questions repeat the idea small.** Each row has its Spanish version, which spreads apart to show its meaning when the row opens.

Contrast on white: teal 6.9:1, secondary 7.4:1. Ink on the button teal 10.2:1.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/ascensor.webp` | Hillside lift seen from its upper car, Valparaíso (cropped) | CucombreLibre | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Flickr](https://www.flickr.com/photos/33200530@N04/16059097281/) |

The credit is at the foot of the page.

## Do not touch

- The sentence stays on one line from about 1100px up; `--step-hero` is set by its longest ending.
- The opening ¿ hangs in the margin on wide screens.
- Do not add a second colour: `--aqua` and `--aqua-tint` are tints of the teal.
- The hero gloss is hidden from assistive technology and replaced by the plain sentence and its translation.
- The changing phrase has a pause button and does not run under reduced motion.

## Lineage

Art direction pass, December 2026.

## Motion

Everything runs inside one `gsap.matchMedia` (motion, reduce, fine, wide). Lenis runs on GSAP's ticker (`autoRaf: false`, `lagSmoothing(0)`) and feeds `ScrollTrigger.update`; the cleanup removes the tick, restores `lagSmoothing(500, 33)`, destroys Lenis, removes listeners, clears inline fills, hides the Pause button and hands anchors back to native scrolling. Hidden starting states exist only under `html.js:not(.played)` with motion allowed, and only for what the load timeline animates. There are no menus or dialogs; Lenis is stopped only during the 0.25s form crossfade, then resized and, if the shorter block's clamped scroll left it in a stuck native state, reset. Only transform, opacity and clip-path animate, plus the catalogue's `grid-template-rows` accordion and error reveals and the probe's colour change. There is no cursor follower and no magnetic button; the native cursor is never hidden. Technique ids refer to `research/motion-techniques.md`.

| Moment | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| School line and header link rise 8px and fade in | LD8 | Load, fonts ready (1.5s cap), 0s | 0.5s power2.out, stagger .08 | Static |
| **Hero words rise out of their own baselines** | TX1 (hand-built word masks, padded .14em for ¿ and descenders) | Load, 0.1s | 1.0s expo.out, stagger .06 | Visible |
| Ticks draw down from each word | SC16 | Load, 0.6s | 0.45s power3.out, stagger .05 | Static |
| Glosses rise under their ticks | TX1 | Load, 0.8s | 0.7s expo.out, stagger .05 | Visible |
| Free translation rises as one block | TX1 | Load, 1.25s | 0.9s expo.out | Visible |
| Lede, gloss key and Pause button fade in | LD8 | Load, 1.5s | 0.5s power2.out | Static, no Pause button |
| Topic links slide 12px in | LD8 | Load, 1.6s | 0.5s power3.out, stagger .04 | Static |
| **Last phrase turns over as a replay of the build** | TX6 | First turn at 3.2s, then every 4.0s | At t: Spanish out (0.45s power3.in), glosses out t+.1, ticks retract t+.15, translation out t+.2; next Spanish in t+.4 (1.0s expo.out), ticks draw t+.55, glosses rise t+.65, translation rises t+.8; turn ends t+1.6, hold 2.4s | Fixed on "a nadie / to nobody / anyone" |
| Phrase pauses once the hero starts to leave, under the pointer, while the hero is probed, and on Pause | TX6 with ScrollTrigger | Scroll, pointer, probe, button | Waits for the current turn to end; on scroll a turn in progress jumps to its end | n/a |
| Tab during the load | Keyboard guard | First Tab while the intro runs | Intro plays at 4x | n/a |
| **Reverse build as the hero leaves: Spanish sinks back into its masks word by word, ticks retract, glosses drop, the English translation stays** | TX1 reversed, scrubbed (y and clip-path, so it never fights the slot) | Hero top at 15% to hero bottom at 12% of the viewport | `scrub: .6`, stagger 0.06 per column | None |
| Topic and form headings rise line by line | TX1 (SplitText lines, mask) | Group top at 95% of the viewport, once | 0.7s expo.out, stagger .06, 0.08s behind the rule | Visible, not split |
| Topic rule draws from the left, leading its heading | SC16 | Same trigger | 0.7s expo.out | Static |
| Probe: the word and gloss turn ink over a 2px calamina underline drawn from the left, the tick thickens, the hero column lifts 0.05em, every other word and gloss on the page steps back to slate | HV7-style pairing | Pointer on a Spanish word (fine); tap a hero word (touch, holds until the next tap); hover, focus or press a key term | 0.25s power2.out | Instant colour change |
| Row opens: panel and gloss rows unfold | CD6 | Click, Enter, Space | Open 0.6s cubic-bezier(.625,.05,0,1), close 0.38s cubic-bezier(.4,0,.2,1) | Instant |
| Spanish words slide apart for their glosses (and back on close) | CD5-style FLIP, hand-rolled | Toggle | Open 0.6s expo.out, close 0.38s power3.out | Instant jump |
| Ticks draw, gloss words rise, then the answer rises (the row repeats the hero's order) | TX1, SC16 | Row opens | Ticks 0.35s, glosses 0.5s expo.out, stagger .035 from 0.12s; answer 8px and opacity, 0.45s, from 0.45s or after the last gloss starts | Instant |
| Plus turns to minus; icon grows on hover and focus | Icon morph | Toggle; hover, focus | 0.4s power3.inOut; scale 1.15 in 0.25s | Instant |
| Row fill enters from the nearest edge and leaves through the edge crossed | HV4 (clip-path) | Pointer enter and leave (fine); from the left on keyboard focus | 0.35s power3.out in, 0.3s power3.in out | Instant fill |
| Open all / Close all, Pause / Play labels swap in a masked slot | MI2 | Click | 0.4s | Instant |
| Pause icon morphs between bars and triangle | Clip-path morph | Click | 0.3s | Instant |
| Buttons fill from the entry edge (aqua; ink on Send, with the label turning whitewash) | HV4 | Pointer, keyboard focus, `:active` | 0.35s in, 0.3s out | Instant |
| Buttons press and release | MI1 | `:active` | 0.1s to scale .96 (.97 on Send), 0.4s release | No scale |
| Open all staggers the rows | CD6 | Click | 0.04s per row, refresh after 0.8s | All at once |
| Link underline sweeps in from the left and out to the right; topic links also nudge 4px | HV2 | Hover, focus, `:active` | 0.35s cubic-bezier(.35,0,0,1); nudge 0.3s power3.out | Instant, no nudge |
| Anchors glide, open the target row, move focus | NV6 | Any in-page link | Lenis 1.2s expo-out | Native jump, focus moved |
| Field underline thickens; focus underline draws from the left; label turns calamina | MI4 | Hover, focus | 0.2s, 0.4s | Instant |
| Error line unfolds in red pen; first invalid field focused | MI4 | Submit | 0.3s | Instant |
| Form fades, confirmation heading rises | Crossfade with TX1 | Valid submit; "Ask another question" reverses | 0.25s out, 0.8s expo.out heading, 0.4s body | Instant swap, focus moved |

Touch keeps native scrolling (Lenis `syncTouch` stays off). Every hover has a touch and keyboard equivalent: `:active` fills on buttons and rows, tap probing on hero words, the key terms for the probe, and fills from the left on keyboard focus.

**Retiming or removing.** CSS-driven timings are the `--dur-*` and `--ease-*` tokens. The GSAP timings live in the script: the load timeline (`intro`) positions, the slot constants in `T` (`hold`, `turn`, `slotStart`) and the offsets inside the slot loop, the reverse build inside `ctx.add('build')` (its start and end, or delete that timeline), and the row tweens in `env.onOpen` and `env.flip`. To drop the rotating phrase, delete the extra `.slot > .opt` options, the extra translation options in `.free .stack` and the Pause button; the slot code then has nothing to turn. To drop the FLIP, delete `env.flip` (rows then jump to their glossed spacing). To drop all GSAP motion, remove the four CDN tags: the plain-JS core keeps the accordion, probe, links and form working with CSS transitions.

## Adapting

Start with the tokens, then the copy.

1. **Another language pair.** Replace the hero sentence with the worry your students actually have, gloss it word by word in Leipzig style, and pick three to four slot phrases that are real people or situations. Write each row's Spanish line as how a student would ask it locally (Chilean *¿cuánto sale?*, not textbook *¿cuánto cuesta?*). Change `:lang(es)` and every `lang="es"` to the target language. If the script is not Latin, choose a family that covers it and keep a separate one for the school's voice.
2. **Gloss key.** List every abbreviation your glosses use, one `button.k` per term; the probe matches a term against the `<small>` parts of each gloss, split on periods, so `3SG.DAT` answers to both 3SG and DAT.
3. **Fonts.** Any pair of a text serif for the target language and a very legible sans works; keep them clearly distinct. Gentium and Andika were chosen because SIL made them for linguists and learners.
4. **Hero size.** `--step-hero` is 6.55vw, up to 6.4rem, so the longest ending still fits one line; phones break it over three lines. A longer sentence needs a lower cap, or accept the designed wrap (word columns keep their glosses).
5. **Rows.** Each row is `li.q > h4 > button` containing the question, the icon and an `il-row` line of `.w` columns (`.es` plus `.gw` holding `.tick` and `.gl`). Mark grammatical categories with `<small>`, and wrap an opening ¿ in `<span class="p">`. Answers sit in `.panel > .panel-in > .ans`, max 64ch.
6. **Topics and counts.** Update the five topic links, the "14 questions in 5 topics" line and the "Open all 14" labels together.
7. **Facts.** The visa rules, bus route, prices and refund terms are plausible for 2026 but fictional or approximate, and the school, director and address are invented. Verify before real use. The only contact is an email on the reserved `.example` domain; there is no phone or WhatsApp link, since Chile has no reserved fictional number range and an invented one could reach a real person.

| Token | Role |
|---|---|
| `--whitewash` | Page ground |
| `--ink` | Spanish, questions, answers |
| `--slate` | Secondary text, resting ticks |
| `--calamina` | Teal from the photograph: meanings, links, focus |
| `--aqua, --aqua-tint` | Button fill and row hover |
| `--red-pen` | Form errors |
| `--rule` | Separators |
| `--font-es, --font-en` | Gentium Book Plus, Andika |
| `--step-hero, --step-gloss` | The sentence and its meanings |
| `--step-3 to --step--1` | Topic heads 34 to 54px, 30, 26, 18 and 16px |
| `--space-1 to --space-10, --gutter, --page-max` | Spacing, side margin, 1560px frame |
| `--ease-*, --dur-*` | Motion |
