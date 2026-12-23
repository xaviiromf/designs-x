---
title: "About me page for a pinball technician, set on the lower half of a playfield"
section: about
subject: "The personal front end of Marisol Vega, a fictional pinball and arcade technician in Guadalajara who repairs electromechanical and early solid-state machines for collectors, bars and one museum, travels with a tool roll and a multimeter, and runs a monthly repair night for beginners."
aesthetic: "A 1970s playfield seen from above, edge to edge: two magentas in rays that meet at the drain, orange and yellow stripes, five pop bumpers cropped by the top of the window, slingshots, wire rails and red-rubbered flippers. The title is painted on the wood in a fat script and the copy sits on two instruction cards on the apron."
mode: dark
style: retro
fonts:
  - "Shrikhand (Google Fonts): the painted title, bumper figures, section headings and card names."
  - "Barlow (Google Fonts, 400 to 700): everything that is read, insert and bumper labels, buttons."
  - "Departure Mono (pinned jsDelivr package @proj-airi/font-departure-mono@0.17.0, SIL OFL): score displays only."
js: "Runs a fixed 30 fps pinball simulation the pointer leans and a click flips, rolls a ball along a fixed path through five drop targets as a pinned scene is scrolled, draws a lamp chart from DATA and contact links from CONTACT, drives a spinner toy, a lamp-matrix wordmark, bonus lamps, the enquiry form with its match-number confirmation and the tool-roll dialog; every flow also works with the libraries blocked."
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [personal, pinball, arcade, technician, canvas, simulation, pinned-scroll, chart, form, dialog, monospace, departure-mono, vivid]
use_when:
  - "A personal page for someone whose trade has its own machinery (repair, instruments, vehicles, print) and who can stand a loud, playful page that still answers who, what now, how they got here and how to reach them."
  - "The person has a handful of true figures and five clear chapters; the bumpers, the drop targets and the lamp chart each need real numbers to mean anything."
  - "The page is the whole site, with room for one long scroll and a visitor who will play with it for a minute."
avoid_when:
  - "Corporate or team pages; the table, the spinner and the match number are one person's voice."
  - "Brands that need a calm or light surface, or more than a few paragraphs of prose; the pixel monospace is tiring in long text."
  - "Pages that already carry a canvas game or a pinned scene nearby; two simulations on one screen fight for the same attention."
---

## Why it works

**The one bold idea: the first screen is the machine she repairs, from the flippers up.** Nothing is boxed. The field fills the window, the bumpers are cut by its top edge, the shooter lane runs down its right side and the apron holds two printed cards, which is where a real machine puts its instructions. Move to lean the table, click to flip; the ball is a steel ball at true proportion to the bumpers.

- **The bumper caps carry the facts.** 11 seasons, 459 machines, 38 places, 34 classes, 31 on show. A hit lights the cap and the display on the apron says the whole line.
- **The round inserts are the menu.** Five lamps in front of the flippers link to the five parts of the page.
- **Lettering of the period.** "Marisol fixes pinball" is Shrikhand with a heavy outline and a hard drop, painted under the ball. The same face heads every section.
- **One light surface.** Whatever is said in a sentence or two sits on card stock: the two apron cards, what she is doing now, the chapters, the facts, the contact details. Everything else is paint, rubber and wire.
- **Drawn once, moved cheaply.** The field is one SVG built per window size. While the ball rolls only three transforms and a class change; after 20 seconds without input the ball is parked and the loop is removed.
- **The page below is the same machine.** The dark apron carries on under the field and holds three bigger cards, each pinned by a bumper cap; it returns at the foot for the form. Headings are lettered like the title, outline and drop included. The spinner stands page-wide on the playfield's rays between two stripes, and six tools from the roll are drawn with the outline and shadow of the bumpers.
- **Its objects do things:** a story told by five drop targets, a chart where one lamp is one machine, a spinner that stops on a fact, the tool roll, the enquiry form and MARISOL in solid white lamps.

## Do not touch

- **The proportions.** Cap, skirt, ball and flipper are scaled together from the window (`--u` in CSS, `k` in the script). If one changes, change both.
- **The geometry belongs to `fit()`.** Rails, slingshots, apron, inserts and flipper pivots are placed from the window's size and the card height (206px from the foot on desktop). Check 1440x900, 1366x650, 768 and 390 after any change.
- **The title stays under the ball and above the art,** clear of the side bumpers.
- **Score digits are the only pixel type,** always amber on a well.
- **Lamp hues keep their jobs:** five for bumpers and chapters, three for fault kinds in the chart, yellow for the primary action and focus.
- **The ball never plays alone for long.** `--idle` parks it. Keep the sleep.

## Motion

House rule: hard cuts on a clock. Nothing eases. GSAP is used for timing (`timeline().set()` and `.call()` at fixed times, `steps(6)` for the reels), ScrollTrigger for the scene's progress and the wordmark's first view, and Lenis for wheel smoothing on `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`, `lenis.on('scroll', ScrollTrigger.update)`; touch keeps native scrolling). The load sequence waits for `document.fonts.load('16px "Departure Mono"')` raced with 1.5 s, and for a visible page. Only transform, opacity, visibility, clip and canvas pixels change over time; colours switch in one cut. Everything is built inside `gsap.matchMedia` (motion, reduce, fine pointer, pinnable window) and its cleanup removes listeners, tickers, delayed calls, ScrollTriggers and Lenis, and restores the stills.

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Leaning the table (pointer) | The lean is `floor(clientX / innerWidth x 5) - 2`, five steps, added to gravity as 0.02 px per frame squared per step; a five-pip tilt bob shows it | `pointermove` over the top (fine pointers) | Instant | Off |
| Leaning (touch, keyboard) | Touch: the left, middle or right third of the table. Keyboard: Left and Right arrows with the table focused, Up or Down to level | `touchstart`, `keydown` | Instant | Off |
| Copy cuts in | `visibility` set on the name line, lede, buttons and hint, one after another | After the last reel | 0.08 s apart (`--d-cut`) | Visible |
| First ball | The ball is served from the plunger | 0.1 s after the last cut | Launch at 5.15 to 5.55 px per frame | None |
| The story so far | CSS `position: sticky` frame, 100svh, for 3.2 window heights (`--pin-len`); one ScrollTrigger maps progress to a point on the path (2px steps) and redraws the lane | Scroll, when the window is at least 1024 by 560 or, narrower, 610 tall | Scrubbed; reversible | Not pinned: the ball is home, every target is down, all five cards are listed |
| Drop targets | A target the ball has just passed shows its half-down frame, then its empty slot; its card and index lamp cut in. Scrolling back stands it up again | Progress crossing 0.10, 0.28, 0.46, 0.64, 0.82 | Half-down for 0.07 s (`--d-drop`) | All down |
| Bonus lamps | Class toggles from a `scroll` listener: lamps lit = parts whose top is above 60% of the window; the plate shows `floor(scrollY / max x 3) + 1` | Scroll, resize | Instant | The same |
| Chart pick | Canvas redraw: the pick's marker, a hollow outline round the last pick's column and its level as a dotted line; the five digits change in one cut | Click or tap on a column or year button; Left, Right, Home, End on the years | Instant | The same |
| Spinner | A GSAP timeline of `set()` calls: each flip is four frames (scaleY 0.5, 0.08 with the face changing, 0.5, 1); one mark fills per flip; the fact cuts in at the end | Flick (flips = 3 + speed in px per ms x 6, 3 to 12), tap or Enter (6 flips) | First flip 0.1 s (`--d-flip`), each next one 1.2 times longer (`--flip-slow`) | Instant: the marks fill, the face and the fact change |
| Spinner drag | The plate's scaleY steps 1, 0.8, 0.6, 0.4 with the drag distance (14px per step) | `pointermove` while pressed | Instant | The same |
| Start button, hover | CSS: the lit ring layer's opacity runs off, on, off, on in `steps(1)` and stays on | Hover, `:focus-visible` | 4 x 0.09 s (`--d-blink`) | Lit at once |
| Start button, press | The face moves down 3px onto its skirt; the bat shows its level frame, then its raised frame, held | `pointerdown`, Space or Enter; held at least 0.16 s (`--d-press`) | 0.06 s per bat frame (`--d-kick`) | Face down, bat raised, at once |
| Rollover button, hover | The wire moves 11px down into the face and loses its legs; the lane lamp fills white; the border turns white | Hover, `:focus-visible` | Instant | The same |
| Rollover button, press | The lamp cuts to yellow and the face inverts (white ground, magenta label) | `pointerdown`, Space or Enter; held at least 0.16 s | Instant | The same |
| Text link, the wireform | CSS keyframes on `::after`: a 4px ball crosses the wire in whole 4px steps (`steps(var(--n))`, the script sets `--n` and `--tx` from the link's width), passes the end, drops 4 and 8px and is gone; the wire turns white | Hover, `:focus-visible`; on touch a 0.5 s `.is-tap` class | 0.3 s roll (`--d-roll`) plus 0.08 s fall (`--d-fall`) | The wire turns white; no ball |
| Text field, credits | The two-digit display is rewritten on every `input` (00 to 99, or two dashes when invalid); the coin-slot lamp fills yellow on `:focus-within` | Typing, focus | Instant | The same |
| Rotary selector | The pointer (a stepped wedge) is shown on the checked position, which becomes a well | `change` | Instant | The same |
| Rocker switch | The pressed half swaps and the lamp fills | `change` | Instant | The same |
| Dialog, drop targets | Five plates start at `yPercent` 100; each goes to 50, then 0, left to right; the copy cuts in (opacity 0 to 1 in one set) on the full bank. Closing runs right to left and then closes the dialog | Open buttons; Close, Escape, backdrop | 0.05 s per step (`--d-plate`), 0.55 s in all | Instant |
| Success, the match | The two digits cut through three other values and stop on the reference's last two; the knocker block jumps 22px and lands; the reply cuts in | Valid submit | 0.16 s per value (`--d-match`), knocker up 0.1 s (`--d-knock`) | Final number and reply at once |
| Wordmark, pointer | Canvas: lamps of the name within three cells of the pointer are set to lit in their column's chapter hue; every third 35 ms step they go one step out, then back to white | `pointermove` (fine), `touchstart` and `touchmove` (drag) | 35 ms steps (`--d-sweep`), one step out per 105 ms | The name is lit and still |
| Wordmark, attract | One diagonal of lamps takes its chapter's colour per step, left to right, and goes back to white behind itself | First view (top at 80% of the window), and the "Attract mode" button | 49 steps of 35 ms | The button switches all the lamps on or off |
| The ball | Position from gravity, circles and segments in 60 fixed steps a second; one transform on the ball, one on each flipper | Load, pointer over the field, click, tap, Space or Enter | Sleeps 20s after the last input | A still: each press lights the next bumper and shows its figure |
| The title | Each line is switched on after the lamp test, no travel | Load | 0.3s and 0.55s | Visible |

## Lineage

| Effect | Descends from | What changed |
|---|---|---|
| Pointer engine, the playfield | Capsule pile settling (`testimonials-capsule-club`); road steered by the pointer (`hero-racing-arcade`); radar blips that light when crossed (`contact-hackerspace`) | A simulation with one ball: gravity, bounces, kicking bumpers and flippers. The pointer does not steer or light anything; it leans the table, and lamps light only when the ball hits them |
| Headline, score reels | Key roll (`features-cyberdeck-kit`); headline lines landing like slabs (`portfolio-isometric-artist`) | Whole lines roll down through a one-line window in six thirds of a line, from two lines above, one line after another. No letter or key moves alone and nothing lands from below |
| Load, lamp test | LED self-test (`features-cyberdeck-kit`); blocks read in order (`crud-memory-card`) | The test runs on the playfield's own five bumpers, one by one and then all together twice, and ends by serving a ball |
| Pinned scene, one long shot | Scroll plays a side-scrolling run with gantries (`story-speedrun-marathon`, `hero-racing-arcade`); block assembly (`features-cyberdeck-kit`) | Top-down, on a fixed path with an arch, a loop and a ramp. Nothing is assembled: targets drop as the ball passes and stand up again when scroll reverses |
| Scroll marker, bonus lamps | Block gauge that docks (`crud-memory-card`); you-are-here strip (`nav-game-museum`) | Lamps that accumulate, one per part reached, with a plate that counts thirds of the page. Nothing docks and no marker travels |
| Chart, lamp columns | Stacked stepped bars (`portfolio-disk-archivist`); damage-ghost health bars (`team-fighting-game`) | One lamp per machine, two to a row; the total is on a five-digit display that changes in one cut; the ghost is the last pick, not lost health |
| Toy, the spinner | Crank with four detents (`testimonials-capsule-club`); tally marks (`crud-cartridge-stall`) | A free spin with no detents: 3 to 12 flips set by the flick's speed, each slower than the last, one slot filled per flip |
| Text link, the wireform | Read head that travels and parks (`portfolio-disk-archivist`); specks flying off (`footer-cartridge-publisher`) | One ball rolls the whole wire in 4px steps, passes its end and falls. It never parks and nothing flies off |
| Start button | The double ring (`faq-hint-hotline`); LED chase (`features-cyberdeck-kit`) | A lamp ring that blinks twice and stays lit, a face that sinks onto its skirt and a flipper bat beside the button that kicks up for the press |
| Rollover button | Hook switches (`faq-hint-hotline`); return flap (`testimonials-capsule-club`) | One wire across the top edge that is pressed flat on hover, with a lane lamp above it that cuts to yellow on press |
| Text field, credits | Checksum pips (`portfolio-disk-archivist`); write-protect tab (`crud-memory-card`) | A two-digit count of what has been typed, and a coin-slot lamp for focus. Nothing is computed from the text and nothing slides |
| Choice controls | Slide switch and DIP switch (`features-cyberdeck-kit`); channel buttons | A rail with four detents and a pointer that jumps; a rocker with a lamp |
| Dialog, drop targets | Four channel strips (`portfolio-chiptune-composer`); ribbon unfold (`features-cyberdeck-kit`) | Five plates that rise from the bottom edge in two steps each, left to right, and drop in reverse; the copy waits for the full bank |
| Success, the match | Parity pip settling (`portfolio-disk-archivist`); handshake (`portfolio-security-researcher`) | A two-digit number that cuts through three values and stops on the reference's last digits, and a knocker that jumps once |
| Wordmark, MARISOL in lamps | Dust wordmark blown by the pointer (`footer-cartridge-publisher`); lamps coming on in zones (`crud-cartridge-stall`) | A fixed lamp matrix: nothing is displaced. Lamps near the pointer light in their column's chapter hue and go out in three steps; one diagonal sweep is the attract mode |

Art direction pass, December 2026: the boxed pixel table became the whole first screen, drawn at hand scale, with the copy on apron cards; Shrikhand and Barlow replaced the pixel monospace. The parts below were then redrawn to match: card stock, outlined lettering, the page-wide spinner and six drawn tools.

## Adapting

1. **Title.** Two lines, the first up to about 13 letters. Check it against the side bumpers.
2. **Figures.** Edit the five `.bump` elements and `FACTS` together: a short number and one word on the cap, the full line on the display.
3. **Bumpers.** `SPOTS` holds their places in percent for wide, tablet and phone.
4. **Colours.** `--ground` is the paint, `#8C0C5D` in `fit()` its second ray, `--pit` the apron and every outline. Recheck white on the two magentas.
5. **Cards.** One paragraph of about 25 words and a hint; a name, a place and two actions.
6. **Dates.** "Now" names a repair night (first Thursday of the month) and a road week; keep both ahead of today.
7. **Data.** `CONTACT`, `FACTS`, `SPIN` and `DATA` in the script.
8. **Remove the game.** Delete the motion branch's table block; the field stays as a still with lit bumpers.
