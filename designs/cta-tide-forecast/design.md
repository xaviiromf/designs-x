---
title: Water at the slip
section: cta
subject: Free-trial call to action for Neap, a fictional tide and swell forecast app for small-boat sailors who launch from a slipway.
aesthetic: "The printed chart as a poster. Chart yellow for the day, one hill of deep blue water, magenta for the hours that matter, and the two times set across the full width so the waterline cuts through the figures."
mode: light
style: bold
fonts:
  - Big Shoulders Display 800 (Google Fonts)
  - Spectral, italic 400/500 and upright 400/600 (Google Fonts)
js: Computes a harmonic tide curve for a fictional slipway and draws one day of it, sunrise to sunset, across the whole section. A range input on the right edge sets the depth your boat needs; the next daylight window with enough water and little enough swell is set across the page. Three buttons change the day. The trial button opens a native dialog with an email form handled in JS (nothing is submitted).
libraries: []
tags: [free-trial, interactive, data-viz, svg, tide, sailing, marine, chart, poster, big-type]
use_when:
  - The product answers one concrete question with data, and a live sample answer is the best argument for signing up (forecasts, availability, schedules, conditions).
  - The answer is short enough to be the picture (two times, a price, a temperature) and one threshold decides it.
  - The page can give the call to action a whole screen.
avoid_when:
  - The product has no single numeric question to answer, or the data would have to be faked to look impressive.
  - The answer is a list or a comparison. Only one result can be set this large.
  - You cannot accept a script on the page. Without JS it falls back to two plain sentences.
---

## Why it works

**The bold idea: the waterline cuts through the answer.** "08:45–14:35" runs from margin to margin, and one day's tide stands behind it as a solid hill of water. The figures are dark above the surface, yellow below it, and cream inside the window you can launch in. On phones and tablets they stand whole above the crest, so the time reads at once. The product's whole job (when can I go, and when must I be back?) is read from across the room.

- **The section is one day.** The left edge of the screen is sunrise and the right edge is sunset, so nothing needs shading or a legend to say "daylight only". Hours are ticked along chart datum.
- **The control sits on the thing it controls.** The dark plate on the right edge is a gauge board. Drag it, or use the arrow keys, and your line moves through the water; the magenta hours shrink and the times change. It is a native vertical `range`, so its travel is the metres of the drawing.
- **The figures stand on your line,** like the numbers on a hull, on windows of 1000 px and up. When the line rises past the room above it, they hang below the plate.
- **"Too rough" and "Too shallow" get the same size as a time.** A no is as useful to a sailor as a yes. Friday has the water but 1.3 m of swell: the window is outlined and stays blue.
- **Colour from the printed chart:** yellow land, blue water, magenta for what matters. Magenta is used for the launch window and the trial button, nothing else.
- **A real curve.** Chart datum plus four harmonic constituents (M2, S2, M4, K1), so the flood is quicker than the ebb. The thin lines that follow the surface down come from the waterlining on engraved charts.
- **Honest rounding.** Window starts are rounded up and ends down to 5 minutes, and windows under 90 minutes are dropped.

## Do not touch

- **The three settings of the figures.** One text, drawn three times and clipped by the water and by the window. Drop one and part of the time becomes unreadable.
- **Full width.** The figures are measured and fitted to the margins. Under 1000 px they are sized once for the widest possible time (stacked on phones), so the hill and the gauge never shift while you drag. Set smaller, this becomes a dashboard.
- **Magenta means go.** No hover, link or highlight reuses it.
- **The sentence behind the figures.** The `<h2>` holds the full answer for screen readers and for no JS; the visible line is `aria-hidden`. If you change the model or the default depth, regenerate the static sentence from `headline(1.2)`: a `console.assert` tells you when they differ.
- **The slider announces itself once it rests** (600 ms), through a separate `role="status"` line.
- **The trial button never leaves the page.** It opens a `<dialog>`; Escape, the back button or the backdrop close it and return focus.

## Adapting

1. **Tokens.** `--sky`, `--water`, `--deep` and `--ink` are the picture; keep sky and ink far apart (about 10:1) and water dark enough for sky-coloured text. `--go` must carry `--on-go` at 4.5:1.
2. **Another product.** In the model block change `SITE`, `SUN`, `SWELL`, `MAX_SWELL`, `Z0`, `HW` and `CONSTITUENTS`. The same structure suits any curve with a threshold: river level for a put-in, snow depth at a pass, a tariff through the day.
3. **The display face** needs a heavy, narrow figure set. Eleven characters fill the width at 1440 px.
4. **Copy.** One heading line (day and place), one paragraph, one button. Keep the verdict words to two.
5. **Layout.** Under 1000 px the hill is too narrow to cross the figures legibly, so they stand clear above its crest, in one colour (`clear` in `draw()`). One CSS breakpoint at 760 px: below it the two times stack, the second with the dash in front of it, the plate narrows and the button takes the full width. The section is 100svh, between 650 and 1080 px.
6. **Context.** It starts at an `<h2>`, to sit under the page's `<h1>`.

## Motion

None of its own. The drawing answers the slider and the day buttons at once, one redraw per frame at most, and nothing runs when nobody touches it.

## Lineage

- Art direction pass, December 2026.
