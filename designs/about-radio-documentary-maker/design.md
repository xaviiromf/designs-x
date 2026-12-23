---
title: A transcript struck in china marker
section: about
subject: The one-page site of Orla Fennick, a fictional radio documentary maker in Bristol, opening with her own introduction being edited.
aesthetic: "A printed transcript set large and dense across the page, with thick red china-marker strikes through the ums; under it the same forty seconds as a full-width strip of brown quarter-inch tape. Slab type, paper, grease red, oxide brown."
mode: light
style: editorial
fonts: 
  - Aleo 400 to 700, roman and italic (Google Fonts, variable), the only family. A soft slab with typewriter ancestry; 500 at 27 to 64px for the transcript, 700 for section titles.
js: "Draws the take as an SVG strip of tape; one button removes the struck words and closes up the tape; the contact form is validated and answered in the page."
libraries: []
tags: [about, portfolio, radio, podcast, audio, waveform, transcript, editing, slab-serif, paper, red, form, svg]
use_when: 
  - "Someone whose work is cutting, choosing or correcting: editors, translators, producers."
  - The introduction can be shown being made, not only read.
  - There is no audio to play, or it should not start the page.
avoid_when: 
  - The subject has strong photographs or a player that should lead.
  - The introduction is longer than about 90 words.
  - A second language with much longer words would push the tape below the first screen.
---

## Why it works

**The bold idea: you watch the edit.** The first screen is a raw transcript, ums included, large enough to fill the page. Red grease pencil goes through six passages. Press "Make the cut" and the words are gone, the text closes up, and so does the tape below, seven seconds shorter, with red leader at its end.

- **Text and sound are the same thing twice.** The strikes in the transcript and the red on the waveform sit on the same seconds.
- **The marker has the weight of a marker.** The strokes are thick, broken at the edges and drawn from a wax texture. The words stay readable under them, as an editor would leave them.
- **It is a page of text.** One size, one block, no cards and no portrait. Her name is small because the voice is large.
- **Tape is the measure everywhere.** Each documentary has a strip as long as it runs. Sixty-one hours of recording cross the page as one waveform with nine thin red marks: that is what was used.
- **Three materials.** Paper, grease red, oxide brown.

Contrast: ink on paper 15.3:1, secondary 6.3:1, small red text 6.3:1, paper on tape 10.7:1. Struck words are 3.5:1 on the wax, at 27px and more.

## Files

`img/wax-1.webp` and `img/wax-2.webp` are two china-marker strokes with transparency, generated for this design. No photographs.

## Motion

On load the strikes are drawn one after another, 0.42s each. The cut removes the words at once and slides the tape together in 0.7s. Reduced motion shows the strikes in place and moves the tape without travel.

## Do not touch

- One text block, ragged right, across the full measure.
- Red is only the marker and the leader tape, plus the darker red for small text.
- The struck words remain real text, each introduced to screen readers as a cut.
- The tape touches both sides of the window.

## Adapting

1. Write the introduction in `.take`, with each cut in an `<s style="--i: n">` numbered in reading order. Check that it still reads well with the cuts removed.
2. `TAPE` lists stretches as `[start, end, cut]` in seconds and `BREATHS` where sentences begin. Change `RAW` and the SVG `viewBox` width (ten units per second) with them, and the two times in the button handler.
3. Each documentary takes its length in minutes in `--min`; 100 fills the page.
4. The form ends in the page. Send it from the `submit` handler to your own endpoint and keep the confirmation.

| Token | Role |
|---|---|
| `--paper`, `--ink`, `--ink-2` | Ground, text, secondary text |
| `--wax`, `--wax-ink` | Marker and leader; the same red for small text and the footer |
| `--tape`, `--tape-2` | Oxide side of the tape and its edges |
| `--field`, `--rule` | Form fields and open transcripts, thin rules |
| `--t-take` | The transcript, 27 to 64px, also tied to the window height |
| `--t-h2`, `--t-h3`, `--t-1`, `--t-0`, `--t-s` | 40 to 86, 27 to 38, 22, 19, 17px |

## Lineage

Art direction pass, December 2026; a second pass corrected the bell-ringing facts and drew the 61 hours as a waveform.


