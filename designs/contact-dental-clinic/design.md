---
title: Diary week appointment request
section: contact
subject: The appointment-request section of Wellgate Dental, a fictional independent two-dentist practice with a hygienist in a small UK town, for the first week after its Christmas closure.
aesthetic: A dental surgery in daylight. Mint wall-paint ground, white bracket-table paper, deep green chart ink, the hatched pencil of a practice appointment diary and disclosing-tablet magenta for the patient's own marks; one humanist sans in the family of health-service signage.
mode: light
style: professional
fonts:
  - Source Sans 3 400, 600, 700 and 400 italic (Google Fonts)
js: Builds the practice diary for one week from a seeded booking model (ten-minute units per clinician, held pain slots, kept quiet-visit slots) and, for the chosen reason, counts and draws the free slots of that appointment's real length in each part of each day. Keeps up to three ticked choices in order of preference, drops choices the new reason cannot use and says so, validates the request, and replaces the form with the reception slip (reason, ranked choices with clinicians, contact, what to bring) with Change and Start again buttons. GSAP adds the heading line rise, the slot wipe and small responses; Lenis smooths scroll.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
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

**The bold idea: the week is drawn as the practice's own appointment diary, and it re-plans for the reason you give.** Each box is one part of one day, and under its count sits a strip that is that part of the diary: one lane per clinician who is in, ruled in ten-minute units, booked time hatched like pencil, slots held for pain and kept for quiet visits outlined, and the free slots for your visit drawn as solid blocks of its real length. Change "Check-up" (20 minutes, either dentist) to "Hygienist" (30 minutes, Maren Holt only) and the whole week redraws: Monday, Wednesday and Friday read "Not in", Tuesday afternoon goes from 1 free to Full, and the blocks get longer. "Nervous-patient visit" shows only 12:20 before lunch and the last 40 minutes of Dr Okafor's day, when the waiting room is empty; "Toothache" shows only the held 8:30 and 14:00 slots. A list of time slots cannot show why a time is free; this shows how the practice actually works, so the patient's three choices are ones reception can honour.

- **Grounded in the trade.** Ten-minute units are how dental diaries are kept. The held emergency slots, the hygienist's own days, the quiet-visit times, the lunch hour when phones are still answered, the closure over Christmas with a dentist covering the line on two mornings, and the out-of-hours route through NHS 111 are the things a real independent practice tells its patients. The 999 advice (swelling reaching the eye or neck, trouble breathing or swallowing, bleeding after 15 minutes of pressure) is the guidance patients actually need, written plainly.
- **Honest counts.** Every count is computed from the diary model, not typed. "Full", "Not in", "None held", "Busy then" and "Closed" each say why a box cannot be ticked, and the accessible name spells it out ("Thursday 7 January, 14:00 to 16:00: fully booked").
- **Order of preference is a real field.** Up to three boxes, numbered 1 to 3 in magenta in the order picked. A fourth tick is refused with a sentence, not silently. Changing the reason removes choices that no longer have room and names them.
- **Magenta is the patient's ink.** Disclosing-tablet magenta, the dye hygienists use to show plaque, marks only what the patient has chosen: the reason radio, the ticked boxes and their numbers, focus rings and the preference numbers on the slip. The diary itself is chart green and pencil grey, so the patient's marks never blend into the practice's.
- **The reason sits beside the week.** From 1080px, step 1 is a narrow column to the left of the diary, so the cause (a reason) and its effect (the redrawn week) are in one glance, and the whole week fits the first screen at 1440x900. Below 1080px they stack.
- **The urgent box is the only heavy border.** Pain, swelling and the 999 rule sit in a 2px ink box with the phone number at `--t-xl`, in the band under the form between opening hours and directions; the reception number is also in the practice bar at the top, and the pain reason's note repeats it next to the week.
- **The result is the reception slip.** After sending, the form is replaced in place by what reception will see: request number, reason and length, the ranked choices with how many free slots each has and with whom, the contact method, the note, and what to bring (medicines list; arrive early if new; painkiller advice for pain; bring someone for a nervous visit). "Change this request" brings the filled form back; "Start a new request" clears it.
- **Type.** Source Sans 3 is a humanist sans in the same family of forms as the Frutiger used on NHS signage and letters, so it reads as healthcare without borrowing that identity. It has tabular figures (measured in Chromium), used for every time, count and phone number.
- **Reasoned defaults.** The diary boxes are a grid of same-radius boxes (close to default 4). They are table cells of one diary, each a checkbox, with no shadow, no gradient and no hover lift; a box with nothing free is dashed and flat so the grid reads as availability, not as a card kit. The numbered step legends (1, 2, 3) are a real sequence the form follows. No other default from the list appears.

## Do not touch

- **Lengths are real.** A block's width is the appointment length over the band length; a check-up is two units, a hygienist visit three, a nervous visit four. Never widen blocks to read better.
- **Counts come from the model.** `plan()` decides counts, lanes and the "off" reason from `DIARY`, `REASONS`, `HOLDER` and the kept slots. Do not hand-edit counts in the HTML; the static rows are a pre-render of the same function for no-JS readers (re-run it after changing the data).
- **The key explains every mark drawn.** The held entry names what the outlined blocks are kept for under the current reason (pain and quiet visits, quiet visits only, or pain only) and hides when no outlined block is drawn, as for the hygienist.
- **Magenta only for the patient's marks**; `--error` (brick red) only for validation. Never use magenta for booked time or for errors.
- **The 999 rule and the NHS 111 route stay in the urgent box** directly after the form at every width, before "Finding us". Keep the reception number in the practice bar.
- **Accessibility wiring:** the week is a real `<table>` with row and column headers; each box is a native checkbox inside its label, with a visually hidden day and time range and the long status; ranks and strips are `aria-hidden`. The picks line is a polite live region and carries the ordered choices and every refusal. Errors are linked with `aria-describedby`, and focus moves to the first invalid field. Disabled boxes are dashed and say why in text, never by colour alone. Targets are at least 44px except the diary boxes, which are 60px tall and about 70px wide on phones.
- **The tel and NHS links** open with `target="_blank" rel="noopener"`. The form has no `action`; submit is handled in the page.

## Motion

Restrained and quick: this is a form patients fill once, but they change the reason and tick boxes several times, so every repeated response stays at or under 250 ms. The one signature is the slot wipe.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Heading line rises from its mask | entrance | TX1 | Load, after fonts | 0.7s power3.out | Static |
| Lede fades up 8px | entrance | SC1 (single) | Load, +0.15s | 0.5s power3.out | Visible |
| Free blocks wipe in along the time axis, box by box in reading order | signature | SC16 adapted (clip-path inset, left to right) | The week enters the viewport, once | each 0.35s, spread 0.45s, power3.out | Blocks drawn |
| **The week re-plans for a new reason** | signature | Same wipe, re-run on the new blocks | Pointer change of reason | each 0.22s, spread 0.18s, power3.out | Instant redraw |
| Reason changed with arrow keys | response | none | Keyboard | Instant redraw | Instant |
| Preference number pops | response | MI3 | Pointer tick of a box | 0.2s back.out(2) from scale 0.6 | Number shown |
| Box, radio and option state | response | CSS colour and inner-dot scale | Any tick or choice | 0.15s | Instant |
| Error message opens downwards | response | MI4 | Submit with a problem | 0.2s clip-path | Instant |
| Button press | response | MI1 | `:active` | scale 0.97, 0.12s | Colour only |
| Link underline draws | response | HV2 | Hover and focus | 0.2s scaleX | Instant |
| Slip replaces the form | entrance | CD7 (in place) | Valid submit, Change, Start again | 0.3s, opacity and 8px rise | Instant |

Every tween is interruptible: a new reason kills the running wipe and starts it on the new blocks; preference pops use `overwrite: 'auto'`; nothing locks input. The keyboard is detected with a capture-phase `keydown` / `pointerdown` pair, so arrow keys in the reason group and Space on a box change state at once. Only clip-path, transform and opacity animate. Hidden states exist only under motion: blocks are clipped by script inside the matchMedia callback and released in its cleanup; the lede's hidden state is under `html.js`, which a one-line script in `<head>` adds before first paint and the end script removes at once if GSAP, SplitText, ScrollTrigger or Lenis failed to load. The form, the diary and the slip are plain JavaScript and work with the CDN blocked. Lenis runs on the GSAP ticker; there is no overlay, so it is never stopped.

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md ("contact for a dental clinic").

## Adapting

1. **Tokens first.** Keep the roles: a pale ground, a white working surface, one dark ink, a mid-grey edge at 3:1 or more for controls, a pencil-grey hatch, one solid colour for free time and one bright mark colour for what the visitor chooses.
2. **The model.** `DAYS` (name, date, first and last unit), `BANDS` (unit ranges), `STAFF` (who works which day), `HOLDER` and `holdsFor` (who keeps the urgent slots), the kept quiet slots in the diary builder, and `REASONS` (label, minutes, length in units, who can see it, key text and note). A physio, vet or GP practice changes these and nothing else. Replace the seeded `DIARY` with real availability from your booking system; keep the unit codes (0 free, 1 booked, 2 held, 3 kept).
3. **Copy.** Reasons need a length and a person; notes say why the week looks the way it does. Keep the 999 and out-of-hours advice for your country.
4. **Layout.** From 1080px the form's first two steps sit side by side (a 22rem reason column, then the week), and the band under the form has three columns: hours, urgent box, finding us. From 720px that band is two columns; below, everything stacks. The table keeps four bands at every width; below 720px band names hide and only times show, and days shorten to three letters.
5. **No-JS.** After changing the model, regenerate the static `<tbody>` from `buildRows('checkup')` so the page reads the same without JavaScript.

| Token | Role |
|---|---|
| `--ground` | Page ground, surgery mint; note panels |
| `--paper` | Form, boxes, inputs, urgent box, held-slot outlines |
| `--ink` | Text, primary button, urgent box border, hours top rule |
| `--ink-2` | Secondary text on ground and paper (AA on both) |
| `--line` | Rules between rows and steps, box borders |
| `--edge` | Control borders (3:1 on paper), link underline |
| `--track` | Unbooked diary time that is not free for this reason |
| `--booked` | Pencil hatch of booked time |
| `--slot` | Free slots of the chosen length, and held-slot outlines |
| `--mark`, `--mark-tint` | The patient's marks: chosen reason, ticked boxes, preference numbers, focus, selection |
| `--error`, `--error-tint` | Validation only |
| `--f-ui` | Source Sans 3, the only family |
| `--t-xs` … `--t-xxl` | Type scale 13, 15, 17, 21, 26 and the clamped heading |
| `--s-1` … `--s-9` | Spacing 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| `--max`, `--gutter` | 1200px container, 16px (32px from 720) side gutter |
| `--radius` | 4px, on boxes, fields, buttons and panels |
| `--lane` | Height of one clinician's lane in a strip (7px, 8px from 720) |
| `--ease` | power3.out as a CSS curve, matching the GSAP ease |
