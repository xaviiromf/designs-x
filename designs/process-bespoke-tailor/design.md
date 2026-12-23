---
title: Fittings on a week tape
section: process
subject: Okafor & Lind (fictional), bespoke tailors at 14 Bernard Street, Leith, explaining to someone about to commission a first suit what happens between the first measure and collection, five visits over about ten weeks.
aesthetic: A coat front at more than life size. A photograph of navy broadcloth with brass buttons is the first screen; its navy is the ground of the whole page, with manila card, white basting thread and a yellow tape measure on top; the finished suit closes it as a second photograph.
mode: dark
style: handmade
fonts:
  - Sorts Mill Goudy 400 and 400 italic (Google Fonts), for everything except the tape
  - Fjalla One 400 (Google Fonts), only for what is printed on the tape, the needle reading and each panel's week line
js: Runs the load sequence (hook, headline lines, pattern pieces, name), pins the fittings and slides the week tape left under a fixed chalk needle that reads in half weeks (a vertical tape where there is no room or no motion), bastes each fitting's coat drawing as its week reaches the needle, draws the measure-book and dress-form chalk lines, opens the finished cloth from the tape's end to full bleed, sews on the woven label, moves a soft band of light across the finished cloth under the pointer or a dragged finger, jumps from the tape's week numerals to each visit, and runs the booking dialog with inline validation. Nothing is sent anywhere.
libraries: ["GSAP 3.15 (ScrollTrigger, SplitText, DrawSVGPlugin)", "Lenis 1.3.26"]
tags: [timeline, tailoring, tape-measure, craft, scroll-scrub, svg, pointer, dialog, form]
use_when:
  - A real process measured in time (weeks, days, months) where the gaps between steps matter as much as the steps, such as commissions, builds, fermentation or apprenticeships.
  - A craft or trade with a physical measuring tool that can become the timeline honestly (a rule, a tape, a gauge, a dipstick).
  - Four to six visits or stages, each with a short paragraph and one drawing that changes from stage to stage.
avoid_when:
  - The stages have no meaningful durations, or the whole process takes minutes. A scaled tape with nothing to scale is decoration.
  - More than about six stages, or a process longer than about fifteen units. The pin gets long, because one unit is a fixed fraction of the viewport width.
  - Light, airy brands. The design depends on a mid-grey cloth ground with warm paper objects on it.
---

## Why it works

**The bold idea: you stand as close to the cloth as the cutter does.** The first screen is one photograph of a navy wool coat front, cropped until the lapel, the hand-worked buttonholes and the brass buttons fill it, with three words set in the size of the garment: "Cut, unpicked, cut again". That is what bespoke means, and it is what the page then explains.

- **The tape is the timeline.** `#fittings` pins, and scrolling slides a yellow tape, graduated in ten weeks, under the cutter's needle at true scale. One coat is seen in its states above it: the pattern, the baste with one sleeve, the forward with collar and pockets, the final fitting.
- **Week ten is a real suit.** Over the last week a photograph opens from the end of the tape to the whole screen. After four drawings the finished thing is not a drawing.
- **Tape numerals are controls.** 1, 3, 6 and 9 are buttons that put that week on the needle; 0 and 10 link to the measure book and the collection.
- **Measurements are shown where they are taken.** Choosing a row in the measure book draws a chalk line on the dress form.
- **Materials as palette.** Navy comes from the photograph; manila appears only on card, yellow only on the tape, red only as the cutter's correction, brass only on real or printed brass.
- **One text face, by size alone.** Sorts Mill Goudy, a revival of the face of tailors' shop cards, from 19 px to a tenth of the window. Fjalla One is only what is printed on the tape.
- **It degrades.** With reduced motion, without the libraries or when a panel would not fit, the same tape hangs vertically down the page.

## Do not touch

- **The scale is the content.** On the pinned tape each panel is centred on `--needle-x + --w * --week` and is `--pw` (1.95 weeks) wide, the tape is exactly `10 * --week` long from `--needle-x`, and the ticks are gradients on the same token. On the vertical tape the panels sit at `top: calc(var(--w) * var(--week))` in a ruler exactly `10 * --week` tall. Do not let panels push the tape or space them with margins. If you change `--week`, check the vertical fallback: each panel must be shorter than the gap to the next one (the tightest are weeks 9 to 10 and 1 to 3; the phone week is `max(48svh, 22rem)` and drawings float beside the heading so week 9 fits).
- **Layers on the pinned tape.** The handoff cloth sits above the track but under the tape and the panels (`z-index` 1 and 2), so the week-9 text stays readable while the cloth opens, and the needle (4) stays on top of everything.
- **The needle reading is geometry.** On the pinned tape it is the pin's progress times ten, because `x` runs linearly from 0 to `-10 * week`; tape jumps use the same map (`pin start + week * W`). On the vertical tape it is the sticky needle's position on the ruler. Either way it matches where the chalk mark visibly sits. The per-panel scrub ends with the week mark on the needle, so a tape jump always lands on a finished drawing. The needle is hidden when the script never ran (`html.run`).
- **The pin only runs when it fits.** After `html.trk` is set, every panel's week line must sit inside its panel and every coat must be at least 140px tall, or the class comes off and the vertical tape is used. Keep that check if you change copy length or `--tape-h`.
- **Stitches are dashed paths revealed by a mask.** A dashed path cannot be drawn with its own dash offset. Each stitch path has a twin solid path inside a `<mask>` (ids `m3`, `m6`), and DrawSVG animates the twin. Keep the two `d` attributes identical.
- **CSS-drawn marks use `pathLength="1"` with `stroke-dasharray: 1 2` and a hidden offset of `1.01`.** The long gap stops round caps from leaving a dot at the end of an undrawn line. Do not add `vector-effect: non-scaling-stroke` to these paths: it puts the dash pattern in screen units and breaks the draw.
- **Accessibility.** The tape is a labelled group with six real controls (two links, four buttons with explicit labels). The plain numerals and printed labels are `aria-hidden`. Measure rows are toggle buttons with a polite live caption. Every drawing is `aria-hidden` or `role="img"` with a text alternative (the hanging pattern, the woven label). Focus rings are tape yellow on cloth and black on card, and the dialog returns focus to its opener. Focus also comes back if the browser force-closes the dialog on a repeated Escape, and Lenis restarts.
- **Robustness.** If any library fails to load, `html.js` is removed and everything is visible and drawn. Anchors, tape jumps, the needle reading (a passive scroll listener), the measure book, the dialog and the form all still work in plain JS. Under reduced motion there is no Lenis and no hidden state, and the reading still updates.
- **No horizontal overflow** from 360 to 1600px, measured with nothing clipping the body (`scrollWidth` equals `innerWidth` with and without motion). The pinned track is wider than the screen, but it sits inside `#ruler`'s `overflow: clip`.

## Motion

Tier: detailed. Every time-based move uses `expo.out` (CSS `--ease-out: cubic-bezier(.16,1,.3,1)`), every scrub uses `ease: 'none'`, and drawn marks use `--ease-draw: cubic-bezier(.4,0,.2,1)` in and out. Everything is built inside one `gsap.matchMedia` with `motion`, `reduce`, `fine (hover: hover) and (pointer: fine)`, `wide (min-width: 992px)` and `tall (min-height: 560px)`. Lenis runs on `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`, anchors handled by the page), and `lenis.on('scroll', ScrollTrigger.update)`. Hidden first states exist only under `html.js` inside `@media (prefers-reduced-motion: no-preference)`.

| # | What | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| L2 | H1 lines rise a little and appear, one after another | TX1 | load, after `document.fonts.ready` (capped at 1.2 s) | .9 s, stagger .1 | plain text, no split |
| L4 | Lead and both actions settle (they stay clickable throughout) | LD8 | load, t = .55 s | y 8 to 0 and opacity, .6 s, stagger .06 | visible from first paint |
| S1 | Dress-form outline draws; measure-book rules scale in from the left; the chosen chalk line follows | SC16 + DrawSVG | scroll, figure at `top 75%`, once | 1.2 s outline, .8 s rules stagger .04, chalk line at .55 s | static |
| S2 | **Signature.** `#ruler` pins and the track (tape, panels, cloth) slides left by `10 * week`; the needle reading is `progress * 10`, snapped to half weeks and written only when it changes. Per panel: the coat goes from ghosted (.3) to present and the tacking stitches draw (DrawSVG on a solid mask path over the dashed stitch path; week 1 draws the pencil pattern, week 9 the chalked buttonholes and sleeve length), then the thread is pulled tight | SC4 + DrawSVG | pin `top top` to `+= 10 * week`, `scrub: true` (not .6, so the reading never runs ahead of the tape); per panel `containerAnimation`, `start: 'left 85%'`, `end: 'center <needle x>px'` | scrubbed, `ease: 'none'` | vertical tape, no pin; everything drawn; reading still updates |
| S2v | Vertical fallback when panels do not fit: the reading follows the sticky needle (`(needle.top - ruler.top) / week`); per panel the pin pushes in and the same basting scrubs | custom + DrawSVG | per panel `start: 'top 75%'`, `end` = the needle line | scrubbed | same |
| S3 | Over the last week the framed cloth opens from `inset(12% 22% 12% <needle x> round 4px)` to the whole screen, the cloth settling from 1.2, so the pin releases onto `#collection`'s identical cloth; wide screens then raise the H2 | MD2 inside the track (`containerAnimation`) + TX1 | last week of the pin; H2 once at `top 40%` | scrubbed; H2 1.0 s | full frame, static text |
| S3v | Without the pin: the cloth unrolls down from the tape's end | clip-path `inset(0 0 100% 0)` to `inset(0)` | scrub `top bottom` to `top 30%` | scrubbed | full frame |
| S4 | The woven label is sewn on: its two woven borders run out from opposite ends, then the lettering appears in place | CSS transitions on `.sewn` | once at `top 85%` | borders .7 s, text .5 s after .35 s, no y offset | shown |
| I1 | Buttons: the fill sweeps in from the side the pointer entered and leaves the way it goes; label flips colour; press 0.97 | HV4 + MI1 | hover, `:focus-visible` (fills from the left), press | in .45 s, out .3 s, press .12 s, release .45 s `power3.out` | colour change only, no scale |
| I2 | Every text link: a hand-drawn chalk underline draws over a faint resting rule | HV11 | hover, `:focus-visible` | .4 s in, .2 s out | shown instantly; static on touch |
| I3 | Measure rows: a pencil tick previews at 35% and the matching chalk line draws on the form; the previous preview erases; click, Enter or tap chooses it (`aria-pressed`), and the caption updates | HV11 tick + DrawSVG-style dash draw (CSS) | hover, keyboard focus, click | line .5 s `power3.out`, erase .2 s, tick .35 s | instant |
| I4 | Pointer over the dress form: the nearest of the ten chalk lines (sampled once, within 16 drawing units) previews; a click or tap chooses it. The native cursor is kept and becomes a pointer near a line | pointer proximity (CU-family, native cursor kept) | mouse move on fine pointers; tap anywhere | same as I3 | same, instant |
| I5 | Tape numerals: black fills the cell from the entry edge, the numeral turns tape yellow, the week tick lengthens 1.6x; press 0.94 | HV4 (vertical) + MI1 | hover, `:focus-visible`, press | .25 s | colour flip only |
| I6 | Tape numeral jump: the week mark lands on the needle, then the H3 takes focus; keyboard focus on a numeral also slides its week to the needle | NV6 | click, Enter, Tab | `min(1.3, .65 + distance / 4000)` s via `lenis.scrollTo` | instant jump |
| I7 | "See the fittings", "Skip the fittings timeline", tape 0 and 10, "Back to the top": eased anchors plus focus on the target heading | NV6 | click | same rule as I6 | instant jump |
| I8 | Dialog: panel y 12 and scale .98 to rest; full-screen sheet from below under 600px; backdrop fades; Lenis stops. Coarse pointers start focus on the dialog heading (no soft keyboard before the form is read); mouse and keyboard start in the name field | CD7 | open, Close, Escape, backdrop click | in .45 s (sheet .5 s), out .3 s `power2.in`, backdrop .3 s | .15 s fade |
| I9 | Fields: a black rule draws from the left on focus; hover thickens the resting rule to 2px; errors open with `grid-template-rows` and focus moves to the first invalid field. Labels stay above the fields | MI4 without floating labels | focus, hover, submit | .35 s, .2 s, .25 s | instant |
| I10 | "What would you like made": a pencil ellipse is drawn round the chosen option; hover previews it at 35% | HV11 | change, hover, `:focus-visible` | .45 s in, .2 s out | instant |
| I11 | Success: a pencil tick draws, then the two message lines rise | DrawSVG + TX1 | valid submit | .5 s; lines .6 s, stagger .06 | static |

Cut on purpose: the site header, nav, menu sheet and section spy (this is a section, not a page; the tape and "Skip the fittings timeline" are its navigation); every pendulum swing of the pattern pieces, on load, pointer or scroll (one settle, then they hang still); a hairline or ghost-needle reader on the tape (process-brewery's device); floating labels; the reverse-edge numerals; and seven of the nine planned chalk glyphs (only the link underline and the radio ellipse remain). The last accessories removed were chalked workroom notes between visits ("Coat unpicked and recut") and an hours-of-handwork counter under the needle reading. Both filled the empty stretches of tape, and the empty stretches are the point: three weeks with nothing to do is what waiting for a bespoke coat looks like.

## Adapting

Change the `:root` tokens first, then the scale, then the copy.

- **Another process on a tape.** Keep the ruler and change the unit. Set the tape length (the `10` in `grid-template-rows: calc(10 * var(--week))`, in the `html.trk` track and tape widths, in `setWeek`'s clamp, in `readNeedle`, and in the track tween's `-10 * W`), the marks (`style="--w:N"`), and each panel's `--w`. Use any unit that fits in about ten to fifteen steps: days for a sourdough course, months for a timber frame. Rename the reading prefix ("Week") in the `.rw` span.
- **Retiming or removing motion.** CSS durations live in `--t-in`, `--t-out`, `--t-press`, `--t-release`, `--t-draw-in`, `--t-draw-out`, `--t-chalk`, `--t-ring`, `--t-field`, `--t-rule`, `--t-err` and `--t-mark`. GSAP timings are literals in the matchMedia callback: the load timeline offsets (.1, .35, .55, 1.0 s), the S1 timeline (1.2 s, .8 s, .55 s), and the per-panel scrub (`start: 'left 85%'` pinned, `'top 75%'` vertical). To drop the basting scrub, delete the `$$('.panel').forEach(baste)` line and the drawings show finished. To drop the pin, delete the `if (motion && tall)` fit check and the `if (trk)` block; the vertical tape then runs with motion too. To drop the cloth handoff, delete the second timeline in `if (trk)` and the `.handoff` element. To drop the cloth nap, delete the "Cloth nap" block and its `unNap()` call, and the `.nap` element; retime it with the two `quickTo` durations (.6 s) and the fade tweens (.4 s in, .6 s out). To drop the load sequence, delete the first `gsap.timeline()` and the `fontsReady.then` SplitText block, and remove the matching `html.js` hidden states in CSS. Never remove the reduced-motion branch.
- **Copy.** Panel paragraphs are about 35 to 50 words. Longer text needs a larger `--week` on phones. Week lines are full sentences ("Week 6. About 30 minutes."), not meta strings. Keep the visit count consistent across the H1, the lead and the H2.
- **Headings.** The intro uses an `h1` because the section opens the page. Inside a larger page, demote it to `h2` and the section H2s and the dialog title to `h3`, and keep the order.
- **Layout.** At 992px and wider, the hero text spans 7 columns and the pattern 5. The measure intro and dress form take columns 1 to 5 and the book 7 to 12. On the pinned tape the needle is at 38vw (50vw below 992px), the tape is `--tape-h` tall along the bottom, and each panel puts the coat (`--coat-w`, capped by the screen height) beside its text, stacked under the text on phones. In the collection section the cloth is always full bleed once you reach it (the handoff or the unroll has already opened it), so the text never straddles a frame edge; the woven label moves beside the text from 992px. On the vertical fallback the tape sits in column 2 with the reading in column 1 and the panels in columns 3 to 12; below 992px the tape is a 44px strip and the reading is printed on the tape between two blue needle lines.

| Token | Role |
|---|---|
| `--flannel` | Page ground: the suit cloth |
| `--thread` | Text and every mark on cloth: basting thread, white chalk, the needle reading |
| `--chalk-blue` | Tailor's blue chalk: the needle line and wedge only, never text |
| `--brass` | The tape's end clips |
| `--tape` | The tape measure; also the focus ring on cloth |
| `--card` | Manila pattern card: pattern pieces, measure book, week-1 card, dialog |
| `--black` | Ink on card and tape; the button hover fill on cloth |
| `--red-pencil` | Alteration mark on the forepart and form error marks (never text) |
| `--thread-muted`, `--thread-faint` | Secondary text on cloth (5.1:1); drawn outlines and resting underlines |
| `--ink-muted`, `--ink-rule` | Secondary text on card (6.0:1); ruled lines on card |
| `--shade`, `--cloth-shade` | Cloth in shadow (dress form, coats); the finished, pressed cloth in collection |
| `--tape-sheen` | The coated tape's texture |
| `--focus` | Focus ring on cloth (tape yellow); card surfaces override it with `--black` |
| `--shadow-card`, `--hole`, `--tape-edge`, `--weave`, `--backdrop`, `--field-tint` | Edge under hanging pieces; punched holes and rivets; tape edges; woven-label borders; dialog backdrop; focused field on card |
| `--mask-on` | SVG mask paint for the basting reveal (white = shown) |
| `--stitch-w` | Tacking stitch width in drawing units (3; dash 12 7) |
| `--font-text`, `--font-tape` | Sorts Mill Goudy, one weight, for everything; Fjalla One only for what is printed on the tape |
| `--step--1` to `--step-4` | Perfect-fourth type scale from 1.125rem; H1 is a clamp |
| `--s-1` to `--s-10`, `--gutter`, `--gap`, `--measure` | 4px-based spacing, page gutter, grid gap, 34em text measure |
| `--week` | Length of one week on the tape, the scale of the whole timeline (vertical: `max(44svh, 19rem)`, phones `max(48svh, 22rem)`; pinned: 32vw, 48vw below 992px, 72vw below 600px) |
| `--needle-at` | Where the sticky needle sits on the vertical tape (45% of the viewport) |
| `--needle-x`, `--tape-h`, `--pw`, `--coat-w`, `--open-from` | Pinned tape only (`html.trk`): the needle's x, the tape's height, a panel's width, the coat's width, the handoff cloth's starting frame |
| `--tape-w`, `--pin-len` | Tape width (4.25rem, 44px on phones); length of the drawn pin to each panel |
| `--r-card`, `--r-btn` | 2px radii for card objects and buttons |
| `--t-*`, `--ease-*` | Durations and curves for every CSS transition |

## Lineage

Art direction pass, December 2026: photographs of a coat front and a finished suit replaced the grey flannel pattern and the drawn stripe cloth; the hanging pattern moved to the booking block; the pointer light on the cloth was removed.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/tailcoat.webp` | Tailcoat of a suit, wool, British, 1829 (detail) | The Metropolitan Museum of Art | CC0 | https://www.metmuseum.org/art/collection/search/79838 |
| `img/suit.webp` | Suit, wool, silk and cotton, British, 1865–70 (cropped) | The Metropolitan Museum of Art | CC0 | https://www.metmuseum.org/art/collection/search/83181 |

`--flannel` (page ground) and `--shade` (the drawn coats) are sampled from `tailcoat.webp`.
