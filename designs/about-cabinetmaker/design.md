---
title: About me page for a cabinetmaker, told across a marked glue-up
section: about
subject: "The personal front end of Maren Holt, a fictional cabinetmaker who works alone in a unit at an old cooperage in Frome, Somerset, making about twelve pieces of furniture a year to order in English hardwoods, and who wants new clients to commission a piece."
aesthetic: "A workshop wall the light grey-green of old cast-iron machines, with five planed boards (ash, oak, cherry, walnut, sycamore) glued into one panel and marked with a pencil cabinetmaker's triangle, chalk where the pencil would vanish on walnut. A soft-cornered slab serif like routed sign lettering, a quick pencil hand for marks only, and one shellac brown for actions."
mode: light
style: handmade
fonts:
  - "Aleo (Google Fonts, variable 300-800 with italics): headings, body, figures, the maker's stamp"
  - "Just Another Hand (Google Fonts, 400): only what is written in pencil or chalk on wood (years, timber names, job numbers, step numbers, the note under the triangle)"
js: "Draws the pencil triangle down the glued panel to the reading position and keeps what it has drawn, raises the headline's lines on load, slides the timber rack's boards into their slots once, runs a shellac-coat switch on the rack, validates the commission form and turns a valid enquiry into an in-page job ticket with a way back, and routes in-page links through Lenis with focus moved to the target. Without the libraries everything shows in its final state and the switch and form still work; nothing is sent anywhere."
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [personal, furniture, woodworking, craft, commission, timber, pencil-marks, svg, bar-chart, form]
use_when:
  - "A personal page for a maker whose trade has its own marking system (joiners, luthiers, boat builders, bookbinders, stonemasons) and whose life story has four to six chapters in a real order."
  - "The page has to turn interest into a commission or a booking, and the person can show true figures about their materials and their recent work."
  - "A warm, tactile page is wanted without falling into cream, serif and terracotta."
avoid_when:
  - "Studios or teams: the triangle, the job book and the stamp are one person's bench."
  - "Careers that are not a sequence, or have only two chapters: the triangle needs boards to cross."
  - "Dark pages or brands that need a crisp, digital surface; the wall, the wood and the pencil are the design."
---

## Why it works

**The one bold idea: the story is a glued-up panel, and the pencil triangle that keeps its boards in order is drawn across it as you read.** A cabinetmaker who glues boards edge to edge draws one large triangle across all of them first. If a board is later put back in the wrong place, or turned over, the lines no longer meet, so the triangle is how the order is kept. The page uses the device for what it is for: five boards, one chapter of Maren's working life on each, in the order they happened, each in the timber that chapter was about (ash, oak, cherry, walnut, sycamore). The triangle's apex sits on the first board, its sides cross all five, and its base lies on the last. Its draw follows the reading position: the lines reach down to about three quarters of the window, so the pencil is always just ahead of what you are reading, and the base is drawn, left to right, when you reach 2020. A pencil line is not rubbed out, so scrolling back up leaves it drawn. On the walnut board the triangle changes to chalk, because pencil disappears on walnut and that is what a maker would use there.

- **The panel is real joinery.** Each board has its own colour and grain, generated as a sawn log shows it: flat-sawn boards show cathedral arches (the plane of the cut crossing tapered growth rings), the sycamore is quarter-sawn and runs straight. Each board's end shows end grain, and a darker glue line separates the boards. The rows are equal (`grid-auto-rows: 1fr`), so each board is exactly a fifth of the panel and the triangle's viewBox (100 units a board) lines up with no script at all.
- **Text sits above the pencil.** The pencil layer is between the boards and their text, so the lines cross under the words, as they would if the text were printed on the board, and every chapter stays readable.
- **Two hands, two jobs.** Aleo is a soft-cornered slab serif, like lettering routed into a wooden sign: sturdy at 64px, calm at 18px, with lining figures for the data. Just Another Hand is quick narrow pencil writing and appears only where something is written on wood: the years and timber names on the boards, the job numbers, the step numbers, and the note under the triangle. Nothing else is handwritten.
- **Colour comes from the workshop.** The wall (`--wall`) is the grey-green of old cast-iron workshop machines lifted to a wall, cool so the timber is the only warm thing. Text is pencil graphite (`--graphite`), not a tinted black. The one action colour is button shellac (`--shellac`), a dark amber-brown, on the primary button, the focus line on fields and the switch. Timber tokens are only ever used for wood.
- **The rest of the page is made of the same workshop.** Now: three things on the bench and in the diary. The timber rack: a bar chart where every bar is a board cut to length in its own timber, the length the cubic feet used this year, with a switch that lays one coat of shellac over all six so you can see how each timber warms. The switch is kept deliberately small and quiet (a fade, no travel): it answers the question every client asks at the rack, what will it look like finished, and it is the only control in the section. The last six jobs: the job book, with pencilled job numbers, who each piece was for on a second line under its name (so nothing is dropped on phones), and a true count of what came back for mending. Tools: each tool shown by the mark it leaves on an offcut (a pencil line, a gauge line, a knife line with hatched waste, a chalk ring round a knot, a shellac coat, a story stick). Commission: four real steps and a form. Sign-off: the maker's stamp she strikes inside every piece.
- **Flows.** "Commission a piece" and every nav link scroll to their part (through Lenis, then focus moves to the part, so keyboard users land there too; from the keyboard the jump is instant). The form validates on submit with messages that say how to fix the problem, reserves a line for each error so nothing shifts, moves focus to the first bad field and clears an error as soon as it is fixed. A valid enquiry becomes a job ticket ("Job 87?") listing what was entered, with "Change something", which brings the form back with everything kept, and "Back to the top". Nothing is sent. The email, phone and map links open in a new tab.
- **Semantics.** One `section` labelled by the `h2` headline, parts as `section`s with `h3`s, chapters as an `ol` of boards with `h4` titles, Now as a `dl`, the rack as a list whose bars are hidden from assistive technology (the figure is text beside each bar), the job book as a real table, the steps as an `ol`. The switch is a checkbox with `role="switch"`. Every drawing is either `aria-hidden` (grain, the triangle, which the story note explains in words) or has a label (each offcut, the stamp).

Defaults, and why they are here:

- **Default 13 (an icon in a tile above every title)** is close in Tools: each tool has a small drawing. It is not an icon and not in a tile: it is the actual mark the tool leaves, on a sawn offcut of a named timber with out-of-square ends, set beside the text rather than above it. Remove the marks and the section loses its point (tools judged by what they do to the wood).
- **Default 1 (cream, serif, terracotta)** was the obvious trap for a woodworker. The ground is cool grey-green, the serif is a low-contrast slab, and the action colour is dark shellac, not terracotta. The pale woods (ash, sycamore) appear only as boards.
- **Default 3 (hairline rules)**: the rack, the job book and Now use 2px rules in a shade of the wall. They separate rows of real data and appear nowhere else.

## Do not touch

- **The order of the boards and the triangle.** The triangle is only honest if the chapters are in the order they happened. Adding or removing a board means changing the viewBox height (100 units a board), the walnut clip rectangles and the apex and base (`APEX`, `FOOT`, `H` in the script, and the paths).
- **Equal rows.** `grid-auto-rows: 1fr` on `.glueup` is what aligns the triangle with the boards. Do not give boards their own heights or margins; space inside a board is padding.
- **The pencil is lighter on phones.** Under 640px the triangle crosses every line of a chapter, so its graphite drops from 0.7 to 0.55 opacity there.
- **Pencil under the text.** `.tri` is `z-index: 1`, board text is `z-index: 2`, and boards are positioned but never form a stacking context. Do not animate, filter or set opacity on a board, or the text drops under the pencil.
- **Chalk on walnut only.** The chalk stroke is clipped to the walnut board, the graphite stroke to every other board. Move the walnut and you move both clip rectangles.
- **One hand for marks only.** Just Another Hand is never used for running text, buttons or labels.
- **Colour jobs.** `--shellac` only for actions, the field focus line and the switch; timber tokens only for wood; `--error` only for form errors. `--graphite-soft` is for secondary text on the wall and the lit wall only (6.3:1 and 7:1).
- **No hidden content without the libraries.** Hidden states (`.tri` clips, `.glued`, the rack's bars, the headline; the form and ticket use `[hidden]`, and `.form[hidden]` must keep `display: none` because `.form` is a grid) live under `html.js`, are undone under reduced motion, and the script removes `js` at once if GSAP, ScrollTrigger, SplitText or Lenis is missing.

## Motion

House curve: a plane stroke, fast in and settling (`expo.out` and `power2.out`, CSS `cubic-bezier(.22, 1, .36, 1)`); nothing eases in. Everything is built in `gsap.matchMedia` (motion, reduce). Lenis runs on `gsap.ticker` with `autoRaf: false` and `lagSmoothing(0)`; touch keeps native scrolling. Work that waits for fonts is added to the matchMedia context with `ctx.add`, so a switch to reduced motion reverts it. Only transform, opacity and clip-path change; the triangle is revealed with `clip-path: inset()`, not by tweening stroke dashes.

Feeling curve: the page opens with the pencil already moving (the first two boards get their lines in the opening stroke), stays even through the chapters with the pencil just ahead of the reader, peaks at about the panel's last fifth, when the base is drawn across 2020 and "in order, ready for glue" appears, and then settles into still parts (rack, jobs, tools, form) where only the rack's boards move once.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 | Load, after fonts (raced with 0.5 s, so the headline is never blank for long) | yPercent 105 to 0, 0.75 s `expo.out`, lines 0.09 s apart; the split is reverted after | Visible, no split |
| Lede, buttons, nav | entrance | LD8 (held still) | Load | Visible from first paint | The same |
| Opening pencil stroke | signature | SC16 adapted: clip-path reveal of a drawn mark | Load, 0.35 s after the headline starts | From nothing to the reading position, 0.9 s `power2.out` | Whole triangle drawn |
| Triangle follows the reader | signature | SC16 adapted, driven by a ScrollTrigger on the panel (top 75% to bottom 75%) | Scroll down; never undrawn | Each step 0.35 s `power2.out` catch-up, `overwrite: 'auto'`; sides take the first 86%, the base the last 14%, left to right | Whole triangle drawn |
| "in order, ready for glue" | signature | Opacity | The triangle complete | 0.4 s | Visible |
| Rack boards slide into their slots | entrance | SC16 (scaleX from the left edge) | Rack top at 80%, once | 0.7 s `expo.out`, stagger amount 0.3 s | Full length |
| Shellac coat | response | Opacity of a multiplied amber layer | Switch, pointer | 0.25 s ease-out; from the keyboard, instant | Instant |
| Switch knob | response | Transform | Switch | 0.2 s; from the keyboard, instant | Instant |
| Link, nav and wordmark underline | response | HV2 variant: a pencil stroke drawn from the left (a heavier one over the resting underline on body links; the only underline on nav links and the wordmark) | Hover (fine pointers); press on touch | CSS transition, scaleX 0 to 1 in 0.2 s, reversing from where it is on leave | Instant; focus shows it at once |
| Primary button | response | MI1 | `:active` | scale 0.97, 0.1 s; hover darkens in 0.2 s | Colour only |
| Field focus | response | A marking-gauge line scored under the field (scaleX) | Focus | 0.2 s | Instant |
| Job ticket appears | response | Opacity and y 8 px | Valid submit | 0.24 s `power2.out`, props cleared after | Instant |
| In-page links | response | NV6 (eased anchors) | Click | Lenis 0.75 s, focus moved after; Enter from the keyboard jumps at once | Native jump |

## Lineage

Round 2 (December 2026), built to fill the handmade about gap in research/style-gaps.md (about was retro only). Relatives: `process-timber-frame` cuts marriage marks into one oak post and stays still; here the marking system is the cabinetmaker's triangle across several boards, and the motion is the pencil following the reader. `process-bespoke-tailor` slides a tape under a needle; nothing slides here.

## Adapting

1. **Find the trade's own mark.** The triangle works because it is how makers keep an order. A luthier, bookbinder or stonemason has an equivalent (setting-out marks, sewing stations, banker marks); keep the reveal mechanism and redraw the paths in the `viewBox="0 0 100 500"` overlay.
2. **Replace the chapters.** Five boards of about 240 characters each. For four or six boards, change the viewBox height to 100 per board, the walnut clip rectangles, `APEX`, `FOOT` and `H` in the script, and regenerate the triangle paths. Each board's grain is a static path; swap the classes (`ash`, `oak`, `cherry`, `walnut`, `sycamore`) to change the timber.
3. **Map the colours.** Change `--wall` and derive `--wall-lit` and `--wall-deep` from it; recheck `--graphite-soft` on all three. Keep one action colour (`--shellac`) and keep timber tokens for wood. A dark board needs `--ink: var(--chalk)` and the chalk clip.
4. **Replace the data.** The rack's bar length is `--v / 41`: change 41 to your largest value. The job book is a plain table. The tools are six labelled SVG offcuts.
5. **Retime or remove.** The reading line is the ScrollTrigger's `start: 'top 75%'`; to draw closer to the top of the window, lower both percentages. To drop the opening stroke, call `follow` without the delay or not at all.
6. **In a framework,** render the markup statically, run the plain half of the script on mount, and return the `gsap.matchMedia` cleanup.

| Token | Role |
|---|---|
| `--wall`, `--wall-lit`, `--wall-deep` | Page ground; fields, chips and the ticket; rules, the switch track and empty slots |
| `--graphite` | Text, the pencil triangle and marks, focus ring (10.4:1 on the wall) |
| `--graphite-soft` | Secondary text, a shade of the wall (6.3:1) |
| `--shellac`, `--shellac-deep` | The primary action and its hover and press, the field focus line, the switch on |
| `--shellac-coat` | The coat multiplied over the rack boards and the shellac offcut |
| `--chalk` | Text and the triangle on walnut, text on the shellac button |
| `--error` | Form errors only (6.6:1 on the wall) |
| `--ash`, `--oak`, `--cherry`, `--walnut`, `--sycamore`, `--elm` | Timber colours, only on boards, rack bars, offcuts and the stamp |
| `--font`, `--hand` | Aleo for everything set; Just Another Hand for what is written on wood |
| `--t-xs` … `--t-h2`, `--t-hand`, `--t-hand-s`, `--t-stamp` | Type scale: 14, 16, 18 body, 19 to 21 lede, 22, 26 to 34, 38 to 64 headline; 36 to 48 and 26 for pencil |
| `--s1` … `--s9` | Spacing, 4 to 112px |
| `--gutter`, `--max` | Side gutter (16 to 48px) and content width (1320px) |
| `--radius` | 2px on buttons and fields: a planed arris, not a rounded card |
| `--pencil` | The triangle's stroke width |
| `--d-press`, `--d-quick`, `--ease` | Press (0.1 s), repeated responses (0.2 s), the house curve |
