---
title: Scrub the roast
section: features
subject: Tolva Roasters, a fictional specialty coffee roaster in Bristol, explaining what its £16-a-month two-coffee subscription includes to filter and espresso drinkers deciding whether it is worth it.
aesthetic: The green-coffee warehouse. A photograph of hessian fills the first screen with the lot number stencilled across it at the width of the window; the offer is a cotton label sewn over the ink; the box itself is laid out on a field of stencil blue.
mode: light
style: handmade
fonts:
  - Stick No Bills 700/800 (Google Fonts), stencil. The lot number at 800 and 46.6vw, the sack print and the closing at 700/800 in capitals, panel H3s at 700 in sentence case, one figure per panel at 800
  - Rethink Sans 400-600 variable (Google Fonts). Body 400, buttons, labels, index and readout keys 600, readout values 500 with tabular figures
js: Sprays the lot number in on six stepped strokes; on wide windows pins the box and slides its six panels on one scrubbed timeline that roasts batch 26-10-A along the roast log and lets go at the drop; on touch, narrow or short windows lets the page scroll, then the native snap row, roast it; then lets the reader scrub the log by pointer, drag, tap or keys while a bean sample, readouts and event ticks follow one time value; runs the box index with a sliding indicator, Previous/Next and counter, the copper sheen on the bags, the cupping hold, both dialogs and the validated subscription form. Without the CDN libraries everything except the motion still works.
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [coffee, subscription, roast-log, chart, scrubber, slider, stencil, pinned-track, snap-row, dialog, form]
use_when:
  - A product with a real process curve that customers find meaningful (a roast, a bake, a kiln firing, a brew, a ferment) next to a short list of what a box, kit or subscription contains.
  - You want one interactive data moment that is also content, with quieter supporting rows around it.
  - Six or fewer included items, each one or two sentences, some with a physical object worth drawing.
avoid_when:
  - There is no true time series behind the product. An invented curve turns the signature into decoration.
  - A dark or glossy brand. The idea depends on paper, stencil ink and a muted ground.
  - The features are a long comparison grid or pricing tiers. The section implies one box and one price.
  - A page that already has another scrubbed chart or slider near it.
---

## Why it works

**The bold idea: the page is the sack.** The first screen is one photograph of coarse hessian with this month's lot number, 26-10, stencilled across it from edge to edge. A coffee drinker reads "a sack of coffee, this one" before reading a word, and the number is the same one that heads the roast log further down.

- **One thing dominates.** The number is about 46% of the window width tall in type size; the next size down is a fifth of it, and everything else is label text. The ink is multiplied into the photograph, so the weave shows through it as it does on a real sack.
- **The offer is a sewn label.** Price, promise and both actions sit on one white cotton label with red running stitch, sewn slightly over the last figure. It is the only bright object on the sack, so the action is found at once.
- **Colour in three fields.** Hessian, stencil blue, hessian again. On the blue each panel carries one thing at sack scale: two kraft bags drawn with crimp, tin tie, valve and gussets, the lot card with the price paid, the brew card in stencilled quantities, or a single stencilled figure (Day 7–35, 7 Nov, £16). The red thread appears only on the labels and as the exhaust curve.
- **The roast log is the working part.** One batch, 10 minutes 40 seconds: bean temperature, exhaust, events and a bean that changes colour follow one time value. On a wide window the scroll slides the six panels and roasts the batch together; anywhere it can be dragged, tapped or driven with the arrow keys.
- **It closes on the bottom of the sack** with the only date that matters, and the order deadline on a second label.

## Do not touch

- One time value and one `render()`. Separate tweens for the curve, the dot and the readouts drift apart.
- The pin's length is the track's real overflow times 1.4 (`end: '+=' + maxX() * 1.4`), with `scrub: .6`. It must let go exactly at the drop: the track's last position and `RESTS_T`'s last entry (640) are the same moment.
- `RESTS_T`, `tAt()` and `fAt()` map panel position to roast time and back. The track, the index, `goPanel()`, `seek()` and the native row all go through them; change one and the others follow.
- `free` and `seek()`: while pinned, clicks and keys on the plot scroll the page and hover only previews. Letting the pointer set the log during the pin makes the scroll and the readout fight.
- The focusin guard: keyboard focus on a control outside the row's visible box brings its panel in (through the pin scroll when pinned). Pinned panels must fit the row; `measureRow()` warns in the console if one overflows, and the short-window rules (`@media (max-height: 759px)`, bags sized from the window height, panel 1 with text beside the bags) exist for that.
- The curve reveal is `clip-path: inset()` on the live layer, not DrawSVG or `stroke-dashoffset`. The ghost curve always shows the rest of the roast behind the crosshair.
- The slider semantics: `role="slider"` on the plot with `aria-valuetext` ("8:50, bean 196 °C, brown"), readouts `aria-live="off"`, a visually hidden events table (inside a `.sr-only` wrapper, because a table ignores the 1px box and would widen the phone layout), and a polite live region that says only the event name when keyboard stepping lands on one. The help line is set per mode.
- `touch-action: pan-y` on the plot and the 6px horizontal threshold before a touch drags. Vertical swipes must stay page scrolls.
- `data-lenis-prevent-horizontal` on the row and the index scroller, so horizontal trackpad swipes scroll them natively while vertical wheels still go to Lenis.
- `aria-disabled` (not `disabled`) on Previous and Next at the ends, so focus is never dropped when a button reaches the end.
- Hidden starting states are set only by GSAP inside the motion branch (`gsap.set` before the intro timeline is built, so nothing shows and then blinks out). No CSS hides anything, so a blocked CDN leaves the full page.
- The stencil is live text in `mix-blend-mode: multiply` over the photograph, with no SVG filter. An earlier turbulence filter on type this large was slow to paint.
- Small text never sits on the hessian. Below 22 px it goes on a label, on paper, or on the blue.

## Motion

GSAP 3.15 (ScrollTrigger) on Lenis 1.3.26, all inside `gsap.matchMedia` with five conditions: `motion` (no-preference), `reduce`, `fine` ((hover: hover) and (pointer: fine)), `wide` ((min-width: 1080px) and (min-height: 640px)) and `coarse` ((pointer: coarse)). The stage pins when `wide && !coarse`; otherwise the row stays native. Lenis runs on `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`), stops while a dialog is open, and the cleanup removes the tick, restores lag smoothing, destroys Lenis and unpins. House easing is `expo.out` (`--ease`, cubic-bezier(.16,1,.3,1)) for every timed move and `none` for every scrub; hovers enter in 0.45s and leave in 0.3s; press 0.12s, release 0.4s. Reduced motion: no Lenis, no pin, nothing hidden, the log drawn and parked at the drop, every response instant.

| Moment | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Lot number sprayed through the stencil | One clip-path wipe left to right on `steps(6)` | Load, after fonts (2.5s cap) | t=0, 0.7s | Static |
| Lede and both actions settle | LD8: the lede rises from y 8 and opacity 0.4; the buttons only rise from y 8, so a call to action never looks disabled | Load | t=0.45s and 0.53s, 0.5s, stagger 0.08 | None |
| Index rule draws, indicator slides under the current item | SC16 + NV4 | Index at top 92%, once (0.6s delay when part of the load) | 0.8s; indicator 0.45s | Static |
| **Signature, pinned: the panels slide and the batch roasts** | Pinned stage; one scrubbed timeline moves the track linearly and drives `render(tAt(progress × 5))` | Stage top at top, length = track overflow × 1.4; releases at the drop | `scrub: .6`, ease none; panels rest on 0:00, 1:24, 4:30, 6:50, 8:50, 10:40 | No pin; parked at the drop |
| Hover preview while pinned | Faint line and tab with minute and °C; cursor pointer; title "Click to scroll to m:ss" | Fine pointer over the plot | Fade 0.45s in, 0.3s out | Not shown (no pin) |
| **Signature, native row: the batch roasts** | Page scroll drives `render()` until the row is scrolled sideways; then the row position drives `render(tAt(panel))` | Log card clamp(top 85%) to clamp(bottom 60%); then row scroll | Scroll-linked | Parked at the drop |
| Event ticks pop | Class toggle from `render()` | Crossing each event, either direction | scale 0.6 to 1, 0.35s | Instant |
| Bean colour, swell and crack | Five stacked fills crossfaded by BT; scale 1 to 1.48, most of it from 8:50 to 9:30; crease clip-path opens | From `render()` | Follows the time value; crease 0.45s | Final state |
| Closing H3 opens | Clip-path wipe left to right on `steps(6)`, like the lot number; the clip is cleared at the end so it never shaves a letter | clamp(top 85%), once | 0.5s | Static |
| Index indicator rides the slide or swipe | NV4, scroll-linked | Pin progress or row scroll | Every frame | Same, no tween on hover |
| Crosshair follows a fine pointer | Data crosshair (I6), after the pin lets go or when unpinned | Pointer over the plot | Tween on the time value, 0.25s | Instant |
| Touch drag and tap | Same; while pinned a tap scrolls to that minute | Horizontal drag past 6px; tap | Drag direct; tap 0.35s | Instant |
| Arrow, Page, Home, End keys | Same; while pinned they scroll the page to the minute | Plot focused | 0.35s per step (1s page scroll when pinned); live region names events | Instant |
| Start a subscription (x3), Start my subscription, Back to the page, Hold a place | HV4 fill from the entry edge + MI1 | Hover, focus-visible, press | Ink fill 0.45s in, 0.3s out by the exit side; press 0.97 in 0.12s, release 0.4s | Colour change only |
| Previous, Next, Close, Close lot card | HV4 outline variant + MI1 | Same | Blue fill, label to paper | Colour change only |
| Text links and link-buttons | HV2 directional underline | Hover, focus-visible | 0.4s in from the left, out to the right; quiet underline always shown, full on touch | Static |
| Index items | NV4 | Hover, focus-visible, click | Ink to blue, indicator 0.45s; click scrolls the pin (0.8s) or the row, then focuses the panel H3 | Jump |
| Bags | HV12 copper sheen inside the label, quickTo 0.4s; MI1 | Fine pointer move; focus-visible centres it | Fade 0.3s | Static, no tracking |
| Cupping hold | MI2 masked swap | Hold a place, Release my place | 0.35s, focus follows | Instant |
| Subscribe and lot-card dialogs | CD7 | Open, Escape, Close, backdrop | y 12 to 0, scale 0.98 to 1, 0.45s; close 0.3s; Lenis stopped; focus returns to the opener | Fade 0.2s |
| Lot-card mini curve | Clip-path reveal on open (`@starting-style`) | Dialog opens | 0.9s, 0.1s delay | Drawn |
| Inputs | MI4 + SC16 idea | Focus, hover, invalid submit | Blue rule draws 0.3s, label turns blue; error line uncovered by clip-path 0.25s; focus to the first invalid field | Instant |
| Grind and first-box cards | MI3 | Check, hover | Badge "Chosen" scale 0.6 to 1, 0.25s; border blue 0.2s | No pop |
| Form to confirmation | Crossfade | Valid submit, Change details | 0.15s out, 0.35s in; values kept | Instant |

## Adapting

- **Brand.** Change the colour tokens first. Keep one ground the paper clearly lifts off (1.5:1 here), ink at 10:1 on it, one blue that reaches 4.5:1 on the ground for links and buttons, and a second data colour that is only used as text on paper. Recheck every pair; the current ones are in the table below.
- **Data.** Replace `#bt` and `#et` (`viewBox 0 0 640 200`, one point per 2 s, y = 240 minus °C) with your own log, then update `END`, `FC`, `EVENTS`, `RESTS_T` (one roast moment per panel, first 0, last `END`), the `.ev` elements (`data-t`, `--t`, `--v`), the x-axis spans, the events table and `runSelfTest`. The bean thresholds are the `data-from` and `data-span` attributes on the four upper layers, in °C; the swell is the `--bs` line in `render()`; the "Probe" label switches at the turning point in `render()`.
- **Other processes.** A kiln firing or a bread bake fits the same structure: keep one curve that matters to the customer, three to five named events, and a drawn sample that changes with it.
- **Retiming.** The pin's length is the `end` of the pin ScrollTrigger (`maxX() * 1.4`) and its smoothing `scrub: .6`; the pin threshold is the `wide` condition. The unpinned pass is the `start` and `end` of the log ScrollTrigger in the `else` branch. Link arrival is the `1.6` in the anchor handler; pointer follow and key steps are `.25` and `.35` in the plot handlers; `seek()` scrolls in 1s. The spray is `WIPE_FROM`, `WIPE_TO`, `0.7`, `steps(6)` and the 0.2s plate offset in the `intro` timeline; the closing wipe is the `.5` in its `onEnter`. Durations and the ease also live in `--dur-in`, `--dur-out`, `--dur-press`, `--dur-release` and `--ease`.
- **Removing effects.** Without the pin, delete the `if (wide && !coarse)` branch and the `.stage.is-pinned` rules; the native-row branch then runs everywhere. Without the sheen, delete the `fine` block and `.bag-label::before`. Without the spray pass, delete the `gsap.set` on `.title, .plate-ink` and the `intro` timeline. Without the closing wipe, delete its `ScrollTrigger.create`. The rest of the page does not depend on any of them.
- **Copy.** Panels hold a stencil H3 of up to about six words and one to three sentences of up to 38 characters a line (46 on short pinned windows). Longer copy can overflow a pinned panel on a 640px-tall window; watch for the `measureRow()` console warning. More than six panels make the index scroll on desktop too, and need one more entry in `RESTS_T`.

| Token | Role |
|---|---|
| `--sack-ink`, `--red-thread` | Stencil ink on the hessian (4.6:1 on its mean tone, large type only); label stitching, label buttons and links (7:1 on paper) |
| `--paper` | Bag labels, lot card, brew card, log card, dialogs (ink 15.3:1, blue 8.2:1, red 5.6:1, `--roast-2` 7.7:1) |
| `--roast` | Ink, button hover fill, bag labels (paper text on it 15.3:1) |
| `--roast-2` | Secondary text, axis labels, readout keys |
| `--stencil-blue` | The field behind the box (paper on it 8.2:1); on paper objects, links, BT curve and crosshair. On the field it is overridden to paper |
| `--exhaust-red` | ET curve, first-crack tick and label, form errors; text only on paper |
| `--foil` | Copper pointer sheen on the bag labels; never text |
| `--jute` | Fallback under the photograph, sampled from it |
| `--bean-green` to `--bean-city` | The five bean drawings |
| `--chaff`, `--crease` | The bean's crease line and the chaff that opens along it at first crack |
| `--rule`, `--rule-strong`, `--grid` | Panel dividers, field and card rules, plot grid |
| `--font-stencil`, `--font-text` | Stick No Bills and Rethink Sans |
| `--step--1` to `--step-3`, `--step-stamp`, `--step-closing` | Perfect-fourth scale from 17px; the panel figures and the closing sit outside it |
| `--space-1` to `--space-9`, `--gutter`, `--max`, `--panel-w` | Spacing, page edge, panel width (55vw desktop, 62vw tablet, 86vw phone). On phones the pouches, figures and cards fill that width, so all six panels end near the same line |
| `--r-btn`, `--r-paper`, `--r-plate`, `--r-dialog`, `--shadow-paper` | Radius per kind of object; one hard shadow for paper |
| `--ease`, `--dur-in`, `--dur-out`, `--dur-press`, `--dur-release` | Motion |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/hessian.webp` | Coarse hessian cloth, close | Daniel Mee | CC BY 2.0 | https://www.flickr.com/photos/danielmee/15038914903 |

## Lineage

Art direction pass, December 2026: the drawn sack tag became the whole first screen; the panels below took the same stencil scale and the bags were redrawn.
