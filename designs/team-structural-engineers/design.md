---
title: Job sign-off register
section: team
subject: The team section of Brigg & Hale, a fictional seven-person consulting structural engineering practice in Sheffield, showing who designs, checks and approves each live job.
aesthetic: "A steel frame in red-oxide primer against a flat blue sky. Seven engineers are the columns, eight live jobs are the beams, and who designs, checks or approves is a plate bolted over the joint."
mode: light
style: professional
fonts:
  - "Saira Stencil One (Google Fonts): paint on steel, for the title, the seven names and the letters on the plates"
  - "IBM Plex Sans (Google Fonts, 400/700): job names, roles and records"
js: "A few lines of plain JavaScript paint the chosen engineer's column and show their record; arrow keys move along the girder. No libraries."
libraries: []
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

**The one bold idea: the sign-off register is a building.** A structural practice says it is safe because no job rests on one person. Here you can see that. Each engineer is a column, each job is a beam spanning the window from edge to edge, and a job stands because two or three columns hold it.

- **The girder carries the names.** One deep beam bleeds off both sides with the seven names stencilled on its web, as members are marked in the yard. It is the header of the table and the row of buttons.
- **Plates say what each person does.** Pale with four bolts: designs. Outlined: checks. Dark: approves. The letter is on each, so colour is never needed to read it.
- **Choosing someone paints their column** crane yellow from the girder to the ground, and their name appears on the ground line that stays at the foot of the window. Their record is just below: what they can sign, what they carry now, how to reach them.
- **It is still a table.** Row and column headers, a sentence in every filled cell for screen readers. The steel is only backgrounds.
- **Three flat colours from the site**: sky, primer, dark ground. Yellow is only ever the chosen engineer.

## Do not touch

- **Nobody checks their own design.** If you change the rows, keep a designer, a different checker and an approver on every beam.
- **Yellow means chosen.** No other use.
- **Stencil is for steel.** Text on the sky is Plex; the title is the only exception.
- **Edge to edge.** The beams must run out of the window on both sides. Don't put the frame in a container.

## Motion

None. The column changes colour at once.

## Lineage

Round 2 (December 2026), from sign-off registers in calculation packages and steel erected in primer.

Art direction pass, December 2026: a register and a card side by side became the frame; GSAP, Lenis and the highlighter effect were removed.

## Adapting

1. **People and jobs.** One `<th data-p>` per person, one `<tr>` per job, plates `m-d`, `m-c`, `m-a`, `m-w`. Five to eight people fit; change the `repeat(7, …)` for narrow screens to match.
2. **Any practice with a two-person rule**: pharmacies, auditors, labs, aviation maintenance. Rename the four letters in the list beside the title and in the cells.
3. **Steel** is drawn with gradients from `--steel`, `--steel-light` and `--steel-dark`. Galvanised grey or bridge green work; keep `--cream` at 4.5:1 on `--steel`.
4. **Below 1000px** the job names move onto the beams, the columns run between them and the girder with initials stays at the top. A key above it gives the seven full names, and the bar at the bottom is one line.

| Token | Role |
|---|---|
| `--sky`, `--ground` | Behind the frame; below it |
| `--steel`, `--steel-light`, `--steel-dark` | Web, lit flange, shaded flange |
| `--cream`, `--ink` | Paint and plates; text on the sky, approval plate |
| `--crane` | The chosen engineer |
| `--display`, `--font` | Stencil; text |
| `--col`, `--beam`, `--plate`, `--storey` | Sizes of the steelwork |
