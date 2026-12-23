---
title: One word set wider than the page
section: footer
subject: The footer of Smalt Type, a fictional type foundry in Porto, with an editable specimen of its newest family above the index.
aesthetic: "Smalt blue and paper white, split across the page. On the blue, one word of a grotesque set so large that it runs off both sides and its descender sinks into the paper below. On the paper, a plain, well-spaced index in a text serif."
mode: dark
style: bold
fonts: 
  - "Anybody 100 to 900, width 50 to 150 (Google Fonts, variable), standing in for the family on sale: the specimen, column heads and slider labels."
  - Newsreader 300 to 500 (Google Fonts, variable, optical size), everything that is read.
js: "Fits the edited word to the window at any width and weight, runs the two sliders, and opens every index link, the shop and the trial form in one dialog."
libraries: []
tags: [footer, type-foundry, typography, specimen, variable-font, blue, editable, slider, dialog, newsletter, grotesque, serif]
use_when: 
  - The thing on sale is a typeface, or a voice that can be shown in one word.
  - The footer should be a last strong page, not a strip.
  - There is an index of about twenty links to keep in order.
avoid_when: 
  - The site already ends with a large image or a call to action.
  - The typeface has no width axis and only long words to show.
  - The footer must stay under half a screen on every page.
---

## Why it works

**The bold idea: the specimen always fills the page.** The word is set a little wider than the window, whatever is typed and wherever the sliders stand. Make the letters narrower and they grow taller; make them wide and they lie down. The width axis is explained by using it.

- **It is a specimen, so size is the subject.** At 1440px the letters are about 600px. You see how the bowl of the a joins its stem, which nobody can see at 40px.
- **The crop is planned.** The first and last letters run off the sides, and the tail of the g goes behind the sheet of paper that holds the index.
- **Two fields, two jobs.** Blue is for trying the typeface, paper is for finding things. Nothing in the index competes with the word.
- **Controls sit above the word,** so they stay under the hand while the word changes height below them.
- **The columns share one grid** and one line height; the newsletter is a fifth, wider column.

Contrast: paper on smalt 8.7:1, pale on smalt 6.3:1, ink on paper 11:1.

## Motion

None beyond the word answering the sliders and the keyboard. No transitions, so dragging feels direct.

## Do not touch

- The word touches both sides of the window at every setting. Never put it in a container with padding.
- One word or a few. Under 56px the line wraps and stops being a specimen.
- Two colours. No tints in the index, no lines except the one above the imprint.
- Every link does something: nothing in the index is a dead end.

## Adapting

1. Set `--release` to your typeface and change the ranges of `#wdth` and `#wght` to its axes. The `font` shorthand in `.sample` holds the values for the first paint, together with `--fill` on the two sliders.
2. Choose a word with a descender near one end, and adjust the first-paint size (`42.5vw`) until nothing jumps when the script runs.
3. `BLEED` is how much wider than the window the word is set.
4. The text of every sheet is in `pages`. The order goes out by email; the newsletter and the trial form answer in the page. Send them to your own endpoint and keep the replies.

| Token | Role |
|---|---|
| `--smalt`, `--smalt-2` | Specimen ground, empty part of the slider track |
| `--smalt-ink` | Text and buttons on paper |
| `--paper`, `--pale` | Paper and the word; secondary text on smalt |
| `--rule` | The line above the imprint, rows in sheets |
| `--t-1`, `--t-0`, `--t-s` | 24, 19, 17px |

## Lineage

Art direction pass, December 2026.


