---
title: Diary week appointment request
section: contact
subject: The appointment-request section of Wellgate Dental, a fictional independent two-dentist practice with a hygienist in a small UK town, for the first week after its Christmas closure.
aesthetic: "The practice's appointment book lying open: oxblood leather, two pages of ruled paper with a red margin, everyone else's visits shaded and noted by the work, never by name, and the free times left white for you."
mode: light
style: professional
fonts:
  - "Ovo (Google Fonts, 400): title, days, hours and the times themselves, like the lettering of a printed diary"
  - "Source Sans 3 (Google Fonts, 400/700, 400 italic): everything you read or type"
  - "La Belle Aurore (Google Fonts): the receptionist's hand, for your choices and, paler, the work noted in taken time"
js: "Plain JavaScript draws the week for the chosen kind of visit from a fixed diary, keeps up to three choices in order, checks the form and returns a request slip. No libraries; nothing is sent."
libraries: []
tags: [dental, healthcare, clinic, appointment-request, booking, availability, diary, form, opening-hours, emergency]
use_when:
  - A clinic, surgery or practice takes appointment requests that reception confirms by phone, and the time a visit needs depends on why the person is coming.
  - Patients should see honestly how full the week is before they choose, instead of picking from an endless list of identical slots.
  - Opening hours, an urgent line and when-to-call-999 advice must sit beside the form, not on another page.
avoid_when:
  - Real-time self-booking against a live diary, with payment or deposits. This is a request step; reception still confirms.
  - Services with one appointment length and no staff rota, where the week grid would show the same thing in every box.
  - A dark or after-hours brand, or a marketing hero. This is a daytime working screen.
---

## Why it works

**The one bold idea: you are shown the book.** Reception has always answered this question by turning a big diary round on the desk. So the form is that diary, open at the first week of January, across the whole window with the fold down the middle.

- **Space means free.** Visits already taken are shaded and carry the receptionist's note of the work ("crown prep", "root canal") for as long as they last; nobody's name is on show. What is left white, with a printed time, is yours to pick. No key and no colour code are needed.
- **Your choices are written in.** Pick a time and the line is marked and "first choice" appears in pen. Up to three, in order. They are copied beside the form below, where each line says first, second or third choice, or "not picked yet".
- **Four index tabs replace step one.** Check-up, toothache, hygienist, nervous visit. Each turns the same week to a page that fits it: toothache opens the held slots, the hygienist's days are Tuesday, Thursday and Saturday.
- **One light serif on dark leather.** Ovo is wide, quiet and slightly old, at one large size for the title and a small one for the times. Nothing is bold except labels.
- **The number is there first.** Someone in pain should ring, so the phone number is as large as the days, top right.

## Do not touch

- **Never write a readable name in another person's slot**, not even an invented one. The book shows the work and its length; the person stays private. That is a promise.
- **Red is print.** Margin rules, hours, "held for pain" and errors. Not a button colour.
- **One pen, two strengths.** Reception's notes are paler, on shaded paper; the visitor's choices are full ink on yellow.
- **Real minutes.** A slot is as tall as it is long. `--u` is ten minutes; change it and the whole page scales.

## Motion

None beyond colour under the pointer. A book does not animate, and the page is ready as soon as it is drawn.

## Lineage

Round 2 (December 2026), from the desk diaries still used at small practices.

Art direction pass, December 2026: a three-step card on mint became the open book; GSAP, Lenis and the numbered steps were removed. Taken time then changed from scribbles to shaded visits of varied length.

## Adapting

1. **Any place with a desk diary**: hairdresser, physiotherapist, piano teacher, garage. Change `DAYS`, `STAFF` and `REASONS`; the tabs are the radio labels.
2. **Real availability.** `plan(day, reason)` returns `{ staff, slots: [{ x, who }] }`, with `x` counted in ten-minute units from 8:30. Replace the seeded `DIARY` with yours and send only free or taken, never who.
3. **Cover.** Change `--cover` and `--cover-2`; keep `--cream` at 4.5:1 on both.
4. **Below 1000px** the book becomes a list of the free times, day by day, with 48px targets.

| Token | Role |
|---|---|
| `--cover`, `--cover-2`, `--cream` | Leather, tabs behind, lettering on them |
| `--paper`, `--rule`, `--red` | Page, feint rules, printed margin and errors |
| `--ink`, `--ink-2` | Text and pen; quieter text |
| `--pick` | A time under the pointer or chosen |
| `--taken` | Shading on time that is already someone else's |
| `--display`, `--font`, `--hand` | Printed, read, handwritten |
| `--u` | Height of ten minutes |
