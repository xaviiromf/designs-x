---
title: Job sign-off register
section: team
subject: The team section of Brigg & Hale, a fictional seven-person consulting structural engineering practice in Sheffield, showing who designs, checks and approves each live job.
aesthetic: A calculation pad and a drawing title block. White squared calc paper on drafting-film grey, blue-black pen ink, the checker's red pen and a yellow highlighter run down the column of the engineer you choose; one plain engineering sans.
mode: light
style: professional
fonts:
  - IBM Plex Sans 400, 500, 600 and 400 italic (Google Fonts)
js: Makes the engineers' initials at the head of the register into buttons. Choosing one (click, tap, Enter, Space, or arrow keys along the heads) highlights that engineer's column, shows their card (chartered status, what they can sign, the jobs they carry and how) and updates a one-line summary with a link to the card on narrow screens. GSAP runs the heading line rise, the lede and the highlighter sweep; Lenis smooths scroll. Without JavaScript every card is shown in a stack.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [engineering, structural-engineers, consultancy, responsibility-matrix, sign-off, register, people, chartered, table, title-block]
use_when:
  - A professional firm whose clients care who is accountable for what, such as engineers, architects, surveyors, auditors, clinicians, any practice where work is prepared by one person and checked or signed by another.
  - The team is small enough (about four to nine people) to show every person as a column, and the work can be listed as current jobs or cases.
  - You want the team section to prove a process (independent checking, approval rights) rather than show portraits.
avoid_when:
  - Large teams or departments; past about nine people the columns stop fitting and the register becomes a spreadsheet.
  - Work that is confidential by client or case; this design names live jobs.
  - Teams whose story is personality and culture rather than responsibility. Use a portrait-led team design.
---

## Why it works

**The bold idea: the team is shown as the practice's job sign-off register, and choosing an engineer runs a checker's highlighter down their column.** Rows are the jobs in the office now, with job number, name and scope; columns are the seven people, headed by the initials they write in a drawing's title block. Each cell says what that person does on that job: D designs, C checks (in the checker's red), A approves for issue (boxed, like a signature box), Dr draws. The register makes the firm's rule visible without a sentence of marketing: no row has the same person on D and C, every row has one A, and only Ruth and Tomasz (director and associate director) ever hold one. Choose an engineer and a yellow band sweeps down their column, top to bottom, the way a checker highlights every member they have looked at; their card beside the register says what their chartered status lets them sign and lists the jobs they carry. A grid of headshots could belong to any firm; this one could only belong to engineers.

- **Grounded in the trade.** Design, check and approve is how structural calculations are issued in UK practice; Category 1 and Category 2 checks are the independence levels clients and building control ask about; the letters (CEng FIStructE, CEng MIStructE, CEng MICE, IEng AMIStructE, EngTech TIStructE, Graduate) are the real grades, and the graduate sitting the Chartered Membership exam is the step every young engineer in a small firm is on. The jobs are the work of a small Sheffield practice: a mill conversion with CLT floors, a shop's goalpost frame, a school block, basement propping, barn roof repairs, a retaining wall, four loft conversions and a footbridge assessment.
- **Highlighter yellow and red pen are the only colours.** Yellow means "this is the engineer you are looking at" and nothing else; red is only the C mark. Everything else is pen ink on squared paper.
- **The calc pad is the surface.** The register sits on a 20px square grid (the pad's 5 mm square; job rows are filled white so the grid never doubles a row rule) inside a 1.5px ink frame with a title-block strip (register name, revision date, sheet 1 of 1). The rule panel at the top is set as a title block too, and doubles as the key; below 1100px, where it is a screen away, the key under the register repeats D, C and A.
- **The card answers the client's real question**: can this person sign for my job? "Can sign" lists rights and limits ("Approval for issue up to six storeys", "Signs nothing on his own until he is chartered"); "Carrying now" is derived from the register, with each job's mark repeated, so the card and the register never disagree.
- **Type.** IBM Plex Sans has the plain, slightly engineered forms of technical documentation, true tabular figures for job numbers, and a 600 weight that reads like stencilled initials in the title-block boxes.
- **Reasoned defaults.** Hairline rules, square corners and dense columns (default 3) are the register itself: every rule separates a job, a column or a title-block field, as on a real calc sheet or drawing, and there are no newspaper columns of text. The initials stamp beside each name (close to default 13) is the title-block initials box the engineer actually signs with, not an icon. The firm line above the heading is the practice's name and city, which the reader needs; it is not an eyebrow label.

## Do not touch

- **The register's integrity.** Each job has exactly one A, from Ruth or Tomasz; at least one D and one C; and nobody holds both D and C on the same job. Aisha never checks a job her graduate Felix designed, and her Category 2 checks stay on timber and CLT, as her card says. The generator that wrote the rows asserts this; keep it true when you edit by hand.
- **Mark shapes, not colour alone.** D plain, C red, A boxed, Dr smaller and grey. Every mark also has a visually hidden sentence ("Ruth Brigg approves for issue").
- **Yellow only for the chosen engineer.** No other highlight, badge or hover uses `--hi`; hover uses the paler `--hi-soft` on the initials box only.
- **The cards are complete without JavaScript.** All seven cards are in the HTML; the script hides all but the chosen one. Do not render cards from script only.
- **Keyboard:** the heads are real buttons with `aria-pressed` (a single-select group, so no `aria-controls`: pressing a chosen head again does not close anything); arrow keys, Home and End move along them and change the selection at once (no sweep). The card container is a polite live region.
- **The sticky job column below 720px.** On phones the register scrolls sideways inside its frame (never the page), the job column stays put, scopes hide, and a summary line names the chosen engineer and links to their card.

## Motion

Quick and quiet: people compare engineers by clicking through several heads, so every repeated response is at or under 250 ms. The signature is the highlighter sweep.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Heading line rises from its mask | entrance | TX1 | Load, after fonts | 0.65s power2.out | Static |
| Lede and sign-off rule fade up 8px | entrance | SC1 (two items) | Load, +0.15s | 0.45s, 0.1s apart, power2.out | Visible |
| Highlighter runs down the director's column | signature | SC16 adapted (clip-path inset, cell by cell, top to bottom) | Register enters the viewport, once | each cell 0.14s, spread 0.42s, linear like a pen stroke | Column highlighted |
| **Highlighter runs down the chosen column** | signature | Same | Click or tap on a head | each cell 0.07s, spread 0.17s (0.24s in all), linear | Instant |
| Chosen with Enter, Space or arrow keys | response | none | Keyboard | Instant | Instant |
| Card settles in | response | TR1 (opacity only) | Each choice | 0.18s from 0.35 opacity, power2.out | Instant |
| Initials box fills | response | CSS colour | Hover (soft yellow), pressed (ink) | 0.15s | Instant |
| Link underline draws | response | HV2 | Hover and focus | 0.18s scaleX | Instant |

The sweep and the card fade are killed and restarted on every new choice, so a fast run along the heads never queues; nothing locks input. The highlighter is the only thing that moves in the register; marks, rules and rows never animate. Only clip-path, opacity and transform animate. Hidden states are set by script inside the matchMedia callback (the bands start clipped) and cleared in its cleanup; the lede and rule's hidden state is under `html.js`, which a one-line script in `<head>` adds before first paint and the end script removes at once if GSAP, ScrollTrigger, SplitText or Lenis failed to load. The selection itself is plain JavaScript and works with the CDN blocked. There is no overlay, so Lenis never stops; the register's sideways scroller has `data-lenis-prevent`.

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md ("team for a structural-engineering firm").

## Adapting

1. **Tokens first.** Keep the roles: a cool ground, a white sheet with a pale grid, one ink, a secondary ink at AA on white, a correction colour for the checker, and a highlighter that reads with `mix-blend-mode: multiply` over the grid.
2. **People and jobs.** The markup was generated from two lists, people (initials, name, surname, role, letters, status line, phone, email, what they can sign) and jobs (number, name, scope, category, and a role per person). Regenerate rather than hand-edit if you change more than a cell. Keep the integrity rules above.
3. **Other professions.** Rename the roles and keep the shape: architects (drawn, checked, approved by the project architect), accountants (prepared, reviewed, signed by the responsible individual), clinics (seen, reviewed, supervised). Keep one boxed mark for the person with final authority.
4. **Copy.** "Can sign" says what the person may and may not put their name to; keep limits in it. Status lines give the year chartered or the next step to chartership.
5. **Layout.** From 1100px the register and the 360px card sit side by side and the card is sticky. Below that, the card follows the register. Below 720px the register scrolls sideways in its frame with a sticky job column, scopes hide and the summary line appears. Seven columns of 62px is the comfortable maximum; for nine people, drop `--col` to 54px.

| Token | Role |
|---|---|
| `--film` | Page ground, drafting-film grey |
| `--sheet` | Register, rule panel and card surface |
| `--grid` | The pad's squares and the light column rules (decorative) |
| `--ink` | Text, frames, title-block rules, D and A marks, pressed initials, focus ring |
| `--ink-2` | Secondary text, headers, Dr marks (AA on white) |
| `--rule` | Row rules and card dividers |
| `--edge` | Link underlines |
| `--red` | The C mark only |
| `--hi`, `--hi-soft` | Highlighter on the chosen column and selection; paler hover on initials |
| `--f-ui` | IBM Plex Sans, the only family |
| `--t-xs` … `--t-xxl` | Type scale 12, 14, 16, 20, 25 and the clamped heading |
| `--s-1` … `--s-9` | Spacing 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| `--sq` | Calc-pad square (20px) |
| `--col` | One engineer's column (56px, 62px from 720) |
| `--card` | Card column width from 1100px |
| `--max`, `--gutter` | 1240px container, 16px (32px from 720) gutter |
| `--ease` | power2.out as a CSS curve |
