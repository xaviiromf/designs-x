---
title: Speedrun story told under a timer as wide as the screen
section: story
subject: "Softlock Week, a fictional week of charity speedruns in Gothenburg, telling one run (Lanternfall any% by mossgiant, 11:31.2) in five short chapters, with a form to submit a run for 2027."
aesthetic: "A pixel platform level edge to edge in plum, brick and moss with yellow lanterns; behind it, filling the cave, a seven-segment timer that turns red, gold or green. Text runs below on warm cream. The form at the end is another run: four rows like splits, an estimate typed into a second giant timer, and the same ground to stand on."
mode: dark
style: retro
fonts:
  - "DSEG7 Classic Bold (dseg 0.46.0 from jsDelivr): the timer and the estimate on the receipt. A real seven-segment display face, with unlit segments drawn from the same font."
  - "Sora (Google Fonts, 400 to 800): headings and text."
js: "Draws the level once, then on scroll moves it, the runner, the ghost and the timer; opens the schedule; formats the estimate and runs the form (nothing is sent). No library."
libraries: []
tags: [story, scroll, speedrun, marathon, charity, timer, pixel-art, platformer, canvas, sticky, form, schedule]
use_when:
  - "A story with a clock in it: a run, a race, a launch, a shift."
  - "Three to six short chapters that happen in one direction."
  - "One number that changes as the reader goes on, and matters."
avoid_when:
  - "Long reading. Each chapter has about sixty words beside the stage."
  - "Stories without a sequence."
  - "Pages that already hold another sticky scene."
---

## Why it works

**The one bold idea: the timer is the sky.** The run time fills the cave from wall to wall behind the level, so the runner jumps in front of the digits. Scrolling runs the level: the place in the story sets the place in the game, and that sets the time.

- **The colour of the timer tells the story.** Red while the run is behind the personal best, gold through the best segment, green from the bell stair on. The chapter on splits says so once.
- **The level does what the text says.** The skip goes through the wall, and in the last room the screen goes dark except for a circle around the runner.
- **The ghost is real data.** It leads or trails by the difference in the splits table.
- **Text gets its own ground.** Cream, two columns, one heading. Nothing is written over the game. The stage takes 54svh so the splits table is seen whole beside it.
- **The form is a run.** Its fields are rows like splits and the estimate fills a five-digit timer from the right. The page ends on the level's own bricks.

## Do not touch

- **`SPLITS` drives everything:** position, time, difference and colour. Change the table in the page with it.
- **The clock is two layers of the same font,** unlit under lit; `!` is an empty place of the right width.
- **The level is one small canvas moved by a transform.** Keep it that way: nothing is redrawn on scroll except a runner of 16 by 18 pixels.
- **Whole pixels only.** The scale is a whole number worked out from the height of the stage.

## Adapting

Rewrite the chapters, then set `STOP`, the place of the runner as each one arrives. `PATH` holds the jumps as x, height and arc. Colours are tokens and the level reads them. For another clock, change the text in `fmt()`.

## Motion

Only what the reader scrolls. There is no loop, no smooth scrolling and no entrance. With reduced motion nothing changes, since the level is a position and not an animation.

## Tokens

| Token | Role |
|---|---|
| `--cave`, `--unlit`, `--far` | Cave, unlit segments, ruins behind the timer |
| `--stone`, `--stone2`, `--moss`, `--moss2`, `--water`, `--lamp` | The level; moss is also the colour of what you type |
| `--cloak`, `--shade`, `--scarf`, `--ghost` | Runner and personal best |
| `--ahead`, `--gold`, `--behind` | Timer states |
| `--paper`, `--ink`, `--rule`, `--error` | Text area |

## Lineage

Art direction pass, December 2026: a framed stage with panels beside it became a level across the window under a timer five times larger; DSEG7 and Sora replaced the shared family faces; the input display, GSAP and Lenis were removed. After review the stage was made lower and the two-column form became splits and a timer on the pixel ground.
