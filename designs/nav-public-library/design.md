---
title: Library header with today's hours ruler
section: nav
subject: The site header of Linden Falls Public Library (fictional), a Minnesota city system of four branches, a small branch and a bookmobile, with catalog search, branches and hours, weekly events, and borrow and renew for a signed-in card.
aesthetic: A quiet civic header on cool reading-room grey and white, one plain American public-service sans, slate ink and a single buckram red taken from library binding cloth, used only for open hours, focus and what is current.
mode: light
style: clean
fonts:
  - Public Sans, variable wght 400-700 (Google Fonts), the only family. 650 for the wordmark, headings and branch names, 550 to 600 for nav, buttons and the now time, 400 for everything else, tabular lining figures in every time, date and call number.
js: Draws each branch's hours for the chosen day on one shared 8 am to 9 pm ruler from a weekly table plus holiday overrides, in the library's own time zone (America/Chicago, or a pinned `?at=` time), and keeps the now tick and the open-until wording current every minute. Runs the header panels (branches and hours with a day picker and a make-this-my-branch control, weekly events, loans with renewals, catalog results with holds), the narrow-screen Menu and Search toggles, Escape and outside-click closing with focus return, and in-page anchors. Your branch, holds and renewals live in sessionStorage with an in-memory fallback. GSAP adds the load draw, panel clips and the rules drawing in on scroll; Lenis smooths the page and stops while a panel is open.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [library, public-service, opening-hours, catalogue-search, mega-menu, civic, timeline]
use_when:
  - A service with several locations and opening hours that people check before every visit (libraries, pools, clinics, recycling centres, council offices, museums with branches).
  - A header used many times in one visit, where search must stay in view and every panel has to open fast.
  - The brand is public or civic and should look calm, plain and trustworthy rather than marketed.
avoid_when:
  - One location with fixed hours. The ruler would be a single bar that never changes.
  - Services open around the clock, or whose hours are by appointment only.
  - A brand that wants a loud or image-led header; this one is deliberately quiet so the hours carry it.
---

## Why it works

**The bold idea: the header's bottom row is a ruler of today's opening hours.** Under the menu, across the full width, one row shows your branch's day on a shared 8 am to 9 pm scale: a grey closed line with an hour mark per hour, the open hours as a buckram-red bar labelled "9 am–6 pm", and a black tick at the city's real time with the time under it. "Open until 6 pm" sits beside the branch name. The most asked question a library gets, "are you open now and until when?", is answered on every page without a click. Opening "Branches and hours" extends the same ruler downwards: the other five rows line up on exactly the same columns, so the header row reads as the first row of the panel, and the now tick runs from the header straight down through every branch. You see at a glance who is open now, who opens later and where the bookmobile is parked.

- **One grid, two forms.** The header row and the panel rows share `.rrow`: a label column (`--label-w`) and a track. Positions are percentages of the same 13-hour axis, so nothing is measured in script and the rows stay aligned at every width. The panel's track carries a faint line per hour and an axis at the bottom (every two hours on wide screens, every four on phones). The header row has short hour marks instead, so the scale is readable without labels.
- **The bar is the information, the words are the answer.** Bars are `aria-hidden`; every row's text says the same thing in words ("Open until 5 pm", "Closed now. Opens tomorrow at 10 am", "Next stop Tue at 3 pm, Cedar Commons"), plus a visually hidden list of the day's hours. Split days (Maple Park closes 1 to 2 pm) draw as two bars, and the bookmobile's bars carry the stop name.
- **Real time, honestly.** The ruler uses the library's time zone through `Intl.DateTimeFormat`, so a visitor in another zone still sees Linden Falls time. The script re-reads the clock every 20 seconds and moves the tick when the minute changes, with no pulse or glow. Holidays (Christmas Eve, Christmas Day, New Year's Eve and Day, Independence Day) override the week, close bars early, and say so in a line under the day picker.
- **Pick another day.** A row of seven day buttons under the axis redraws every row, the header row included, for that day; the heading becomes "Every branch, Thursday Dec 24". Closing the panel returns the header to today.
- **Your branch is a choice.** "Make Eastgate my branch" moves that branch into the header row, and holds from the catalog go there ("Place hold at Eastgate").
- **Search never leaves the header.** On wide screens the scope select, field and Search button sit in the bar; results open as a panel under the header with call numbers in tabular figures, where each copy is and what to do: "Place hold at Central", "Borrow now" for a free eBook, "Join the waitlist" when every copy is out. Nothing found gives the spelling advice a librarian would and the phone number.
- **Borrow and renew answers the second question.** The nav item carries the loan count. The panel lists loans with due dates, renews for the real loan period from today, refuses with the reason when people are waiting or two renewals are used, shows the hold waiting on the shelf and says plainly that there are no late fines.
- **Quiet everywhere else.** Cool grey ground (`--ground`, not cream), white header and panels, slate ink, one red. No cards, no icons in tiles, no eyebrows. The rules between rows mark real rows. The page under the header (branch hours, this week, borrowing, getting a card) exists only so the nav has places to go; it uses the same ruled lists and stays out of the way.
- **Copy from the visitor's side.** "Renew for 3 weeks", "Can't renew: 3 people are waiting for it", "Returns are checked in by 10 am the next day", "We stopped charging late fines in 2021".

**Defaults, reasoned.** Hairline rules (default 3) separate the ruler rows and list items because they are rows of a table, not decoration; there are no dense columns and controls keep a 3px radius. The now tick is not default 14: it is the real time in the library's zone, moves only when the minute changes and never pulses. The header panel has one soft shadow, the only one on the page, to lift it over the content it covers; it is not a card kit (default 4).

## Do not touch

- Without JavaScript the page still answers the question: the branch grid with every address, phone and week of hours is in the HTML, the header ruler shows Central's regular Monday to Thursday hours with a link to all branches, the Menu and Search sit open in the bar, and the three panel items are links to their sections. The `ui` class (set by the head script) gates all of this; `js` only gates motion start states.

- The shared axis. `AXIS` in the script (8 to 21) must match `--open-hour` and `--close-hour`, and the 13 in `calc(100% / 13)` for the hour lines and hour marks. If you widen the day, change all three.
- The header row and the panel rows must keep one grid (`.rrow`, `--label-w`, the same column gap and the same `.wrap` padding), or the now tick stops running in one line from the header through the panel.
- Words for every bar. Keep the status text and the hidden hours list in each label; never let the bars carry information alone.
- Time zone. Hours are computed in `ZONE`; do not switch to the visitor's local time.
- Frequency rule. Panels open in 0.22s and close in 0.14s; a panel switched to from another one fades in 0.16s; a panel opened from the keyboard (or by Enter in the search field) shows at once. Arrow keys in the day picker redraw at once. Do not slow these down: the header is used many times in one visit.
- Focus. Opening a panel moves focus to its heading, the Menu moves it to the first item, Escape or Close returns it to the opener, and focus leaving the header closes what is open. Panels and the Menu list are hidden with `hidden` or `display: none` when closed, so they are never in the tab order.
- The CTA rule. Nothing in the header is hidden at load. Only the ruler's line, bars and tick start hidden, under `html.js:not(.ready)`, and only for the frame before the script takes over.
- `--buckram` and `--buckram-ink` mean open hours, focus and current state. Do not use them for decoration or for secondary text.

## Motion

Ease family: expo.out and power3.out for arrivals, power2.in only on short exits. The load sequence is the signature; every repeated response stays at or under 0.22s.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The day draws on the header ruler | signature | SC16 adapted | Load | closed line scaleX from the left, 0.6s expo.out at 0.1s; open bars scaleX from their opening time, 0.55s at 0.3s, stagger amount 0.12; now tick travels from 8 am to now, 0.8s power3.out at 0.45s, and the time under it fades in at its own place as the tick arrives (0.2s at 1.05s), so the time is never read in the wrong spot. The other text is visible from the first frame | Drawn, tick in place |
| Panel opens (hours, events, borrow, results, Menu list) | response | NV3 | Click or tap on a nav item, Search submit, Menu | clip-path `inset(0 0 100% 0)` to `inset(0)` with opacity, 0.22s power3.out; switching from one panel to another fades in 0.16s | Instant |
| Panel opened from the keyboard | response | NV3, §2.0 | Enter or Space on a nav item (`event.detail === 0`), Enter in the search field | Instant | Instant |
| Panel closes | exit | NV3 | Close, the same nav item, outside click | 0.14s power2.in, `pointer-events: none` from the first frame; reopening mid-close reverses from where it is | Instant |
| Escape | exit | §2.0 | Escape key | Instant, focus returns to the opener | Instant |
| Day picker | response | crossfade | Click on a day | bars fade in from 0, 0.16s; arrow keys redraw at once | Instant |
| Make this my branch | response | crossfade | Click | the header row's bars from 0.2 opacity to 1, 0.2s | Instant |
| Nav underline | response | HV2 adapted | Hover (fine pointers), open state | scaleX 0.18s; the open item keeps its line, so touch and keyboard see the same state | Instant |
| Buttons | response | MI1 | Press | scale 0.97 while pressed; hover colour 0.15s | Colour only |
| Rules over branches and borrowing rules | entrance | SC16 | Each grid at top 88%, once | scaleX from the left, 0.7s expo.out, stagger amount 0.25 | Drawn |
| Anchor glide | response | NV6 | In-page links (pointer) | `lenis.scrollTo`, `min(1.2, 0.6 + distance / 4000)`s, then focus on the section heading. From the keyboard (Enter) it jumps at once | Instant jump, same focus |

Lenis runs on `gsap.ticker` with `autoRaf: false`, stops while a panel or the Menu is open (panels carry `data-lenis-prevent` and scroll on their own), and is destroyed in the matchMedia cleanup. All behaviour (panels, focus, clock, search, renewals) lives outside `gsap.matchMedia`, so with reduced motion or a blocked CDN everything works with instant changes.

## Lineage

Round 2 (December 2026), built to fill the clean gap in research/style-gaps.md (no clean nav existed). The brief asked for a library header used many times a visit, so the frequency rule decided the panel timings before anything else.

## Adapting

1. **Your locations.** Edit `BRANCHES`: an `id`, a display `name`, a `short` name for buttons, address, phone, and `week`, seven days from Sunday, each a list of `[open, close]` in hours (`9.5` is 9:30) with an optional third item for a stop name. The first branch is the default "your branch".
2. **Your clock.** Set `ZONE` to the service's IANA zone. Set `AXIS`, `--open-hour`, `--close-hour` and the `13` in the two `calc(100% / 13)` rules to the earliest opening and latest closing you need. `?at=2026-12-19T14:40` pins the clock for screenshots and tests.
3. **Holidays.** `HOLIDAYS` is keyed by month-day; give `closed: true` or `until: <hour>` and a `note`.
4. **Panels.** In the HTML each panel item is a link to its section (`href="#branches"`) with `data-panel` naming its panel; the script turns it into a button with `aria-controls`, so without JavaScript the items still go somewhere. Plain links (Get a card) stay anchors. The branch grid is static HTML generated from `BRANCHES` and re-rendered by the script; change both together. Keep four items or fewer in the bar, or raise the 1280px breakpoint where the items move into the Menu.
5. **Catalog and loans.** `CATALOGUE` and `LOANS` are demo data. Replace the submit and renew handlers with your real endpoints, and keep the in-panel outcome and focus return.
6. **Copy.** Keep the status sentences short ("Open until 6 pm", "Opens at noon", "Closed now. Opens Mon at 10 am"); the label column is 14rem wide on desktop and 8.75rem on phones.

| Token | Role |
|---|---|
| `--ground` | Page background, cool reading-room grey |
| `--paper` | Header, panels, fields, the background behind buttons in ruler rows |
| `--ink` | Text, filled buttons, the now tick, loan count |
| `--ink-2` | Secondary text: statuses that are closed, times, meta lines (6.4:1 on ground) |
| `--rule` | Hairlines between rows and around the header |
| `--grid` | The hour lines in the panel ruler |
| `--closed` | The closed part of the day, hour marks, quiet button borders |
| `--field` | Search field and scope borders (3.5:1 on paper) |
| `--buckram` | Open-hours bars, focus ring, chosen day border, button hover |
| `--buckram-ink` | Red text: "Open until", the open nav item, confirmations |
| `--buckram-tint` | Chosen day background, text selection |
| `--on-ink` | Text on filled buttons |
| `--font` | Public Sans with system fallbacks |
| `--fs-xs` … `--fs-xl` | Type scale: 13px ruler and axis, 15px nav and labels, 17px body, 21px panel and section headings, fluid page heading |
| `--s-1` … `--s-9` | Spacing scale, 4px to 96px |
| `--gutter`, `--max` | Page gutter (20px, 32px from 768px) and content width (1360px) |
| `--label-w` | Width of the label column in every ruler row (8.75rem, 14rem from 768px) |
| `--bar-h`, `--row-h`, `--seg-h` | Height of the top bar, of a panel ruler row, and of an open-hours bar |
| `--open-hour`, `--close-hour` | The ends of the ruler (8 and 21); keep in step with `AXIS` |
| `--radius` | Corner radius of controls (3px) |
