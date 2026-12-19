# Motion probes: first run (December 2026)

`scripts/motion.mjs` now has five probes on top of its contact sheets. This note records what they found on five detailed designs, the false positives met while building them, and what the probes cannot see. No design was changed.

## The probes

Run one with its flag, or all with `--audit`. Results go to `report.json` under `probes`; the console prints a summary. The exit code is 1 when a probe fails, unless `--report-only` is given.

| Flag | What it does | Fails on |
| --- | --- | --- |
| `--reduced` | Loads with `prefers-reduced-motion: reduce`, waits 3 s, checks every text element. Writes `reduced-load.png` and `reduced-scroll.png` next to the normal sheets. | Text left at opacity 0, clipped, scaled to zero or `visibility: hidden` by an inline style, an `html.js` rule or a plain rule; Lenis classes on `<html>` or a live Lenis instance; console errors. Looping tweens and CSS animations are warnings. |
| `--interrupt` | Finds toggles (`[aria-expanded]`, `button[aria-controls]`, `[aria-haspopup=dialog]`, `summary`). Opens each once to measure it, then opens again and reverses at 30% of the measured time (click, or Escape for dialogs), then presses a third time. | A jump of more than 0.35 of the open/close distance in one frame, a snap to closed, finishing the open first, not ending closed, focus not returning to a dialog's opener, a third press that does not open, a closing panel that still catches clicks over its toggle. |
| `--cls` | A `layout-shift` observer installed before load; then hovers and presses up to 24 interactive elements with a fine pointer (clicks blocked so nothing navigates). | Load CLS above 0.1; any shift while hovering (or leaving) an element. Press shifts are warnings. |
| `--dead-scroll` | Wheels down in steps of 0.35 viewport; compares a 288 px wide copy of each frame with the last. | Two or more steps where scrollY moves but under 0.1% of the frame changes, spanning a viewport or more. Shorter runs are warnings (they may be a caption's reading plateau). |
| `--contrast` | At about ten scroll positions: hides all text (colour transparent, SVG fill transparent, halos kept), screenshots, samples the pixels under each line box and compares them with the text's ink. Keeps the worst position. | Under 4.5:1 (3:1 for large text) against the worst background that covers at least 15% of the line boxes. Text not at full opacity at a position is not judged there. |

`node scripts/motion.mjs --self-test` runs the audit on `scripts/fixtures/motion-bad` (every probe must fail for the planted reason) and `scripts/fixtures/motion-good` (every probe must pass). A full audit takes about two minutes per design and width.

## Designs audited

Five detailed designs with GSAP and Lenis, chosen to avoid the five Agent A was editing at the same time: `nav-concert-hall` (nav), `crud-vet-clinic` (CRUD), `story-glacier-research` (story, pinned map), `about-pinball-technician` (about, sticky story frame) and `features-ebike` (scrubbed drawing). All at 1440×900; `nav-concert-hall` and `crud-vet-clinic` also at 390×844. During this round Agent A also added matchMedia cleanup to features-ebike and story-glacier-research; the final run came after those edits, which only touch the media-query flip.

| Design | Reduced | Interrupt | Layout shift | Dead scroll | Contrast |
| --- | --- | --- | --- | --- | --- |
| nav-concert-hall 1440 | pass (1 state warning) | pass: 2 panels | load 0.014 | pass | pass, lowest 5.5:1 |
| nav-concert-hall 390 | pass | pass, slow start noted | load 0 (0.009 total) | pass | pass |
| crud-vet-clinic 1440 | pass (1 state warning) | pass, slow start noted | load 0.007 | pass | pass, lowest 6.6:1 |
| crud-vet-clinic 390 | pass | pass, slow start noted | load 0.046 | pass | pass, lowest 5.3:1 |
| story-glacier-research | pass (1 state warning) | 1 details, instant | load 0.035 | pass | pass, lowest 4.9:1 |
| about-pinball-technician | pass | 6 toggles, instant or stepped | 0 | pass | pass, lowest 4.7:1 |
| features-ebike | pass | no toggles found | load 0.067 | pass | pass, lowest 4.6:1 |

No hover moved a neighbour in any design, no design left Lenis or a tween running under reduced motion, and every toggle that animates reversed from where it was.

## Findings worth a look (proposal, not fixed)

1. **nav-concert-hall, phone menu (NV1).** The sheet wipes for 0.7 s on `expo.inOut` and the rows rise from 0.42 s; the probe measured about 740 ms to settle. At 30% of the time it had moved 5% of the way. A nav menu is a repeated response: under the new rules it should stay near 250 ms and should not start slow. It does reverse cleanly when interrupted (closing runs at 1.4×).
2. **crud-vet-clinic, delete confirm.** The swap between the two action rows is a 0.35 s transform on `cubic-bezier(.87, 0, .13, 1)`, a strong in-out, in both directions. Same reading: 5% of the way at 30% of the time. It answers a press, so the ease-in start and the length both conflict with the frequency and easing rules.
3. **about-pinball-technician, load sequence.** In the load sheet the hero buttons ("Ask about a repair", "See my tool roll") appear between 0.8 and 1.6 s after load. The choreography rule says the load sequence never blocks a button. In nav-concert-hall the hero "Reserve seats" appears between 300 and 800 ms (the header copy of the same button is there from the start), which is minor.
4. **Load shifts under 0.1.** features-ebike 0.067 (`div.runway`), crud-vet-clinic at 390 0.046 (`#scale`, `#hist`, `#facts`), story-glacier-research 0.035 (the pinned stage and the nav), nav-concert-hall 0.014 (the hero heading). None fails, but each is a layout change after first paint that a reserved size could remove.
5. **story-glacier-research, caption crossfade.** Around y=4780 the scroll sheet shows two captions at once (2016 and 2026), both part-way through a fade. Worth checking against the pinned-stage copy rule in SC3: each cue should have a plateau at full opacity.
6. **story-glacier-research, map labels.** Stake labels (S2, S5) and the "Tarrant River" label pass on their main background but contour lines run through their boxes (lowest pixels 2.5:1 and 1.8:1). The year labels already have a halo (`paint-order: stroke`); the stake and water labels do not.

## False positives met, and how the probes handle them

- **Visually-hidden text** (`.sr`, `.vh`: a 1 px absolute box with a clip) read as clipped. Now skipped.
- **Closed menus, dialogs and details** read as hidden. Text inside a region named by `aria-controls` on a control that is not expanded, a closed `dialog` or `details`, `[hidden]`, `[inert]`, `[aria-hidden=true]` or a closed popover is excused and counted under `excused`.
- **State labels** such as a menu button's hidden "Close" are excused when the toggle shows other text.
- **States waiting for an event.** nav-concert-hall's success panel (`.done`, clipped and `visibility: hidden` until a booking), crud-vet-clinic's bar title (`.bar.has-spy:not(.is-stuck) .bar__tt`, shown when the bar sticks) and story-glacier-research's hover previews (`.pv`, shown by `.pv.on`) all read as stuck text at first. The probe now looks at where the hiding comes from: an inline style (what a GSAP `set` or `from()` leaves) or an `html.js` rule fails; a rule keyed to a state, a default that another rule on the same class reverses, or a region hidden whole with `visibility: hidden` is a warning.
- **SVG labels.** Their ink is `fill`, not `color`, and `color: transparent` does not hide them; both are handled. Labels painted stroke-first keep their halo in the background capture, since the halo is what readers see behind the glyphs.
- **Lines crossing a label.** Taking the single worst pixel flagged every map label crossed by a contour line. The verdict now uses the worst background that covers at least 15% of the line boxes; the single worst pixel is kept as `min` in the report.
- **Dead scroll by mean difference.** A mean grey-level difference diluted a caption swap in a pinned frame, so story-glacier-research's first reading plateau and the pinball story read as dead. The probe now counts the share of the frame that changes visibly, and only runs of a viewport or more fail.
- **Dialogs that close after a pause.** about-pinball-technician's tool roll keeps its outer box still for the first frames of closing; waiting for "nothing changes" ended too early and reported "does not close". Waits now also require the open or closed state the action asked for.

## Limits

- **Toggle discovery is ARIA-only.** A dialog opener without `aria-controls` or `aria-haspopup="dialog"` is not found (features-ebike's test-ride dialog), nor are `aria-pressed` toggles. Hover-opened menus are not exercised; nor is the rule that keyboard-triggered changes are instant.
- **What the interrupt probe samples.** It follows the target, its first child, its two largest descendants and its first text element (box, opacity, clip-path). A stagger on many small children or motion outside the target can read as "no gradual change". Stepped motion, such as the pinball dialog's drop targets, reads the same way and is not judged; it is reported as a note.
- **30% is in time, not distance.** With an ease-out the target is already well past 30% of the way (0.42 and 0.67 in nav-concert-hall). The "slow start" note is a hint of an ease-in or a delay, not proof.
- **Layout shift.** The hover window includes leaving the previous element, so a shift is attributed to the pair. Clicks are blocked, so what a click opens is not measured; `pointerdown` handlers still run. Shifts caused by ScrollTrigger pin spacers count as load shifts, which is correct but can surprise.
- **Dead scroll.** The wheel goes to the centre of the viewport; a `data-lenis-prevent` or horizontal scroller there can swallow it. A slow scrub (`scrub: 1` or more) can still be catching up after the 550 ms wait. Ambient loops (grain, a ticking clock) can hide a dead stretch; a reading plateau shorter than a viewport only warns. In the pinball story a step where only the ball moves changed 0.13% of the frame, just above the 0.1% threshold.
- **Contrast.** Hiding text also hides anything drawn in `currentColor` (borders, icons), which then counts as background. Outlined text (transparent fill, coloured stroke) and gradient text are skipped. About ten positions and up to 60 text elements per position are sampled, in document order. Text over video or canvas is measured at one frame. Large text is decided from CSS pixels (24 px, or 18.66 px bold).
- **Reduced motion is checked once,** 3 s after load, before any scrolling. Content revealed only after a scroll trigger would also show here, because reduced motion should already be in its final state.
- **A possible sixth probe:** "the load sequence never blocks a button" could be checked directly, by reading the opacity and clip of every visible button and link at about 300 ms. Finding 3 came from reading the load sheet by eye.
