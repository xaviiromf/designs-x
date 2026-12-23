---
title: Portfolio of a chiptune composer, one song at full size
section: portfolio
subject: "The portfolio of Mirela Dvořák, a fictional composer in Brno who writes as bitlark: soundtracks, jingles and sound effect packs for indie games on two pulse channels, a triangle and a noise channel."
aesthetic: "A music tracker opened to the edges of the window: the song's name across the whole width in pixel blackletter, and under it the pattern itself, every note a solid block of its channel's colour, on aubergine."
mode: dark
style: retro
fonts:
  - "Jacquard 24 (Google Fonts, 400): song titles and headings. A blackletter drawn on a pixel grid, the title screen of an old adventure game."
  - "VT323 (Google Fonts, 400): the pattern, the song list, channel names, figures and the large buttons."
  - "Anek Latin (Google Fonts, variable 400 to 600): everything that is read, 18 to 21px."
js: "Parses six patterns written as text, draws them as blocks and plays them with Web Audio after a press on Play, steps and sounds rows from the keyboard or a click, fits the title to the window, draws each pattern again as a strip in the list of songs, opens a sheet per song, filters the minutes per year, and runs the enquiry form (nothing is sent). No library."
libraries: []
tags: [portfolio, music, chiptune, tracker, web-audio, pattern, blackletter, pixel-type, chart, dialog, form, contact]
use_when:
  - "A composer, sound designer or label whose work can be shown as notation and heard in the page."
  - "There are between three and ten pieces with names worth setting large."
  - "The visitor should hear something within one press."
avoid_when:
  - "The work is recorded sound that needs a waveform player or a streaming embed."
  - "Long titles in many languages; blackletter is hard to read past three or four words."
  - "A brand that needs a neutral, quiet page."
---

## Why it works

**The one bold idea: the score is the picture.** The first screen is a tracker with the panels removed. Each note is a block: its colour is the channel, its height is how long it sounds, its width is its volume. A quiet hi-hat is a short bar, a loud bass note nearly fills its column, and six songs make six different walls of colour.

- **The song's name takes the full width,** fitted to the window, in a blackletter made of pixels. It belongs to lanterns, knights and purses, and it is the opposite of the plain code face under it.
- **It plays.** Play is the largest control on the page. The pattern runs under a fixed row, one hard step per sixteenth note, twice through, and stops.
- **Every channel can be silenced** from its own heading; its blocks go dark but stay in place.
- **The rest uses the same blocks.** Minutes per year are bars in the three colours of the three kinds of work. The six songs each carry their own pattern lying down, four channels by 32 steps, with a play key; the step being heard runs along it. The commission form is a pattern on the pink of the first channel: numbered rows, the same four columns, and the row in use gets the frame and arrow of the play row.

## Do not touch

- **Sound only after a press.** The audio context is created in `wake()`, called by Play and by a chosen row. The master gain is 0.13.
- **Blocks come from the data.** Length is worked out in `parse()` (until the next note, four rows at most). Change the pattern text, never the drawing.
- **The rows are drawn twice** so the second half can run on under the play row; the copy is hidden from assistive technology, and the row being played is announced only when the arrow keys move it.
- **Hard steps.** The pattern jumps a whole row at a time. Do not ease it.
- **No title or heading starts a word with T, O or R.** In Jacquard 24 those capitals read as V, V and K. Figures in a heading are set in VT323, because the blackletter 5 reads as a z.
- **Dark text on every channel colour.** Volume never changes the colour, only the width, so contrast holds.

## Adapting

Edit `CONTACT` and `DATA`. A song needs a title, a pattern of four lines with 32 entries, a tempo and the text for its sheet. The channel colours are `--c0` to `--c3`; keep all four light enough for `--ink`.

## Motion

| Animation | Trigger | Timing | Reduced motion |
|---|---|---|---|
| The pattern steps up one row | Play, arrow keys, a click on a row | One step per sixteenth note (89 to 156ms), no easing | The same; it only runs when asked |
| The frame steps along a song's strip | Play in the list of songs | With the pattern | The same; it only runs when asked |
| Bars change length | Choosing a kind of work | 0.2s in five steps | Instant |

The pattern stops when the tab is hidden.

## Tokens

| Token | Role |
|---|---|
| `--ground`, `--deep`, `--line`, `--line-2`, `--soft`, `--pale` | Page, song bar, rules, quiet text, text |
| `--c0` to `--c3`, `--ink` | The four channels and the text on them |
| `--row`, `--num`, `--pad` | Height of a row, width of the row numbers, side margin |
| `--t-h2`, `--t-body`, `--s2` to `--s5` | Type and spacing |

## Lineage

Art direction pass, December 2026: a small grid beside panels became a full-screen pattern of coloured blocks under a full-width title; sound now starts from Play; Jacquard 24, VT323 and Anek Latin replaced the family's shared faces; GSAP and Lenis were removed. Second pass, same month: titles with ambiguous capitals were renamed, the song list gained play keys and strips, and the form became rows of the tracker.
