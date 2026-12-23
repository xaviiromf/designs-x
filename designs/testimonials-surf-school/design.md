---
title: Over the falls
section: testimonials
subject: Ola Mansa, a fictional surf school at La Puntilla in Pichilemu, Chile, and what nine people said on the sand after their lessons.
aesthetic: "One quote at a time in the pale sky of a photograph where a surfer vanishes into a wave with one leg in the air. Nine lycra numbers with first names, in yellow, pink and blue, run along the bottom as the navigation. The form below is one flat lycra with your own number on it, a third of the page wide."
mode: light
style: bold
fonts:
  - Corben 400/700 (Google Fonts), for quotes, numbers and headings
  - Rubik 400/600 (Google Fonts), for names, labels and text
js: Shows one quote per lycra number, opens the whole note in a dialog, validates the form and gives a new note the next free number.
libraries: []
tags: [testimonials, quotes, surf, photograph, tabs, sky, numbers, form, humour]
use_when:
  - A handful of real quotes that are worth reading one at a time.
  - You have one photograph with a calm third, and it can be funny.
  - Customers fall into two or three groups that a colour can name.
avoid_when:
  - You need to show volume. This shows one voice.
  - The quotes are longer than about 240 characters.
---

## Why it works

**The bold idea: show the fall.** Surf schools show someone standing up. This one shows a leg and an arm sticking out of the foam while the quote above says "fell straight off". It is funnier, more honest, and nobody is recognisable.

- **The sky is the page.** The ground colour is the average of the photograph's top rows, so the quote sits in real sky with no overlay and no box.
- **Lycra numbers are the menu.** Schools number their lycras so instructors can call people. Here you call them too. The question on the strip says so, each number carries a first name, and the chosen one steps forward (on phones the three colours become three rows and the chosen one turns dark).
- **The form gives you a number.** The next free lycra of the lesson you pick stands beside "How was it?" at 33vw, so writing a note means joining the strip above.
- **Three colours, three kinds of people.** Beginners are yellow, families pink, returning surfers blue. The whole note opens in that colour and the form changes to it when you pick your lesson.
- **A soft, wide, slightly 1970s serif** for people talking with wet hair. Not the condensed type of sport brands.

## Do not touch

- **`--sky` belongs to the photograph.** Change the photograph and you must sample it again.
- **Nothing sits on the surfer.** The quote stays above the horizon at common sizes.
- **Numbers keep their group's range,** so a colour and a number never disagree.
- **No auto-advance.** People read at their own speed.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| wipeout.webp | A surfer going over the falls ("Wipeout 6") | Eliya | CC BY 2.0 | https://www.flickr.com/photos/eliya/350277952 |

Enlarged to 1920 px from a 1024 px source, with light film grain so the enlargement does not look soft; cropped by CSS; the top edge fades into the page colour. The page says it was not taken at the school's beach.

## Motion

The chosen number rises in 0.3 s and the form changes colour in 0.25 s. Both stop with reduced motion.

## Adapting

1. **Quotes** are `article.say` with `data-num`, `data-lycra` and `data-who` (the first name on the strip). The buttons are made from them. Without JavaScript all of them show in full.
2. **Length:** 110 to 170 characters look best. Over 178 the type steps down by itself.
3. **Up to 12 numbers** fit along the bottom at 1440 px; phones add a row for every three.
4. **The form** adds the note to this page only. Send it for review in the `submit` handler before you publish anything.

## Lineage

- Art direction pass, December 2026. Tilted cards drifting on a grey ground became one quote over one photograph; GSAP and Lenis were removed. After review the numbers got names and a question, and the form got the visitor's own number.
