---
title: Attendance note for a free first call
section: hero
subject: Halloran Begum, a two-partner family law and mediation practice in Leeds that offers a free 30-minute first call to people who are separating, responding to divorce papers, or stuck on arrangements for their children.
aesthetic: A solicitor's file on a stone-grey desk. The firm's pre-printed attendance-note form in plum stationery ink, filled in with a typed serif, held by a green treasury tag through two punched holes; violet-black ink and a calm sans for everything the visitor reads and presses.
mode: light
style: professional
fonts:
  - Source Serif 4 (Google Fonts, variable opsz 8-60, wght 400-650). The headline, the wordmark, the note's title, everything typed onto the note, dialog titles and the booking summary.
  - Inclusive Sans (Google Fonts, variable wght 300-700). Body, lede, controls, the situation chooser, the note's printed form labels, the form and the fees table. Its zero is slashed, which keeps phone numbers unambiguous.
js: Rewrites the attendance note (matter, fee earner, what we'll ask, the three first steps) when the visitor picks their situation, and carries that choice into the booking form. Opens two native dialogs, a booking form (time slot, topic, first name, phone, voicemail consent, note) validated in place with a confirmation and a way back, and a fees table. Focus returns to the opener when a dialog closes.
libraries: []
tags: [law, family-law, solicitor, divorce, mediation, booking, attendance-note, legal, uk, form]
use_when:
  - A professional service whose first meeting is free and whose visitors arrive anxious, and you want the hero to say exactly what that first meeting covers.
  - The service already writes a standard record of a first meeting (an attendance note, an intake sheet, a triage form) that can be shown filled in before it happens.
  - Visitors fall into three to five distinct situations, each with its own first steps.
avoid_when:
  - The product is self-serve and there is no first conversation to describe.
  - A brand that needs to feel exciting or loud. This hero is meant to lower the pulse.
  - More than five situations, or situations that need more than three steps each. The note stops fitting the first screen.
---

## Why it works

**The bold idea is the attendance note, filled in before the call.** Every solicitor writes an attendance note during a client call: a pre-printed form with the client, the matter, the fee earner and the time engaged in six-minute units, then what was discussed. The hero shows that note for the visitor's own first call, written up in advance. It says what we'll ask, what happens first and what you leave with, so the most worrying unknown (what will this call be like, and will it cost me) is answered by the firm's own paperwork. Picking a situation on the left rewrites the note: the matter line, the fee earner (mediation goes to the mediator partner) and the three first steps all change, and the booking form inherits the choice.

- **The vernacular is real.** Time engaged reads "30 min, 5 units" and Charge reads "Nil, first call", the way a fee earner records unbilled time. The steps use the words the visitor will meet next: acknowledgement of service within 14 days, Form E, MIAM, form C100, child arrangements order, consent order. Each is explained in the same sentence, so the jargon is a preview rather than a wall.
- **Plain language first.** The headline is an instruction a worried person can act on ("Talk to a family solicitor before you decide anything."). The lede answers price, length and commitment in three short sentences. The chooser's options are written in the visitor's words ("I've received divorce papers"), each with a one-line hint.
- **Two inks, two voices.** The note's printed layer (form labels, title, step numbers) is the firm's plum stationery ink; what is written onto it is typed in Source Serif 4. Everything on the page around the note is Inclusive Sans in violet-black. That split is what makes it read as a filled-in form rather than a styled card.
- **The treasury tag is the only ornament.** A green cord through two punched holes in the top corner, the way UK solicitors bind file papers. It is decorative and hidden from assistive technology. Treasury-tag green appears nowhere else.
- **Safety is in the first screen.** A quiet line under the chooser gives 999 and the National Domestic Abuse Helpline, because some visitors to a family law site are not safe at home. The booking form asks whether a voicemail is safe to leave and says the firm will never name itself on a shared phone.
- **Calls to action that say what happens.** "Book a free first call" opens a dialog with six real slots (the office closes between Christmas and the new year, and the slots say so). The phone number beside it carries its hours. "How we charge" opens a fees table with fixed fees, hourly rates in units, VAT stated once and an honest line about legal aid.
- **Quick and calm.** The note updates at once. A pointer click gets a 160 ms opacity settle so the eye sees what changed; arrow keys in the radio group change it instantly. Nothing else moves.
- **Defaults.** None of the "Defaults we avoid" appear. The ground is a cool stone grey (#E6E6E2), not cream, and the accent is plum, not terracotta, so the serif headline does not tip into default 1. The form boxes on the note are a printed form's cells, not broadsheet rules (default 3). Labels are sentence case and there are no eyebrows (default 5).
- **No dead ends.** The wordmark is an anchor to the top. Phone numbers are `tel:` links with `target="_blank" rel="noopener"`. Both dialogs are native `<dialog>` with `showModal`, close on their buttons, Escape or the backdrop, and return focus to the opener. The booking form never posts: it validates in place, then shows a confirmation with a reference, "Back to the page" and "Pick another time".

## Do not touch

- The note is a filled-in form: printed labels in `--plum` and Inclusive Sans, entries in Source Serif 4 and `--ink`. Do not set the entries in the sans or the labels in the serif.
- The note's three parts and their order: We'll ask, What happens first (exactly three numbered steps, a real sequence), You leave with. The footer line about no charge and no obligation stays.
- The situation chooser is a native radio group (`fieldset`, `legend`, `input type="radio"`): arrow keys move through it and change the note at once. Do not turn it into buttons or animate keyboard changes.
- The note body is `aria-live="polite"`, so a screen reader hears the new steps after a change.
- The safety line and the voicemail question. Removing them makes the page less safe for the people most likely to need it. Keep the safety line before the chooser, so the chooser and the note stay adjacent.
- The street address sits outside the `nav`, as a plain paragraph in the masthead; only links and buttons are nav items.
- `--tag` is for the treasury tag only. `--error` is for form errors only.
- Focus is a 2px plum ring with a 2px offset on every control; inputs use a 0 offset and a plum border. Phone targets are at least 44px.

## Motion

Simple tier. One response, no ambient motion.

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Note settles after a situation change | response | Pointer pick in the chooser (arrow keys: instant) | 0.16s opacity from 0.35, ease-out | None, instant |
| Buttons darken on hover | response | Hover | 0.15s colour | The same |

The dialogs open and close without animation.

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md (no professional hero; no law firm in the collection).

## Adapting

1. **Tokens.** Swap `--plum` for the firm's stationery colour (keep it at 7:1 or better on `--paper`, since it carries small labels), `--ground` for a desk or file-board neutral that is not cream, and `--tag` for whatever binds that trade's papers, or remove the SVG.
2. **Situations.** The four situations live in the `NOTES` object in the script (matter, fee earner, what we'll ask, three first steps) and as four radios plus four `<option>`s in the booking form. Keep the keys in step. Write the options in the visitor's words and each step as an action with its reason.
3. **The form.** If the trade's first-meeting record is not an attendance note, rename the fields to that record's real ones (a GP's triage note, an accountant's onboarding sheet, an architect's site-visit sheet) and keep the units-and-charge pair or its equivalent, so the price of the first meeting is stated on the document.
4. **Slots.** The six slot labels and values in the booking dialog are hard-coded; feed them from a calendar in production, and keep the closure line when there is one.
5. **Layout.** From 1080px the copy and chooser sit left (the chooser as a 2 by 2 grid) and the 540px note right. Below that everything stacks: headline, lede, actions, safety line, chooser, note. The safety line sits above the chooser at every width, so on phones the note follows the radios directly and a change is visible below them (review round 2, F1). The note's form cells run three across from 640px and two across below.

| Token | Role |
|---|---|
| `--ground` | Page: stone grey under the file |
| `--paper` | The note, dialogs |
| `--ink` | Text, primary buttons |
| `--ink-soft` | Secondary text, hints |
| `--plum` | Printed form ink: note labels, title, step numbers; selected state; focus ring; button hover |
| `--plum-wash` | Selected situation and slot background |
| `--form-rule` | The note's printed cell borders and dividers (decorative) |
| `--line` | Rules between chooser rows and under the masthead |
| `--edge` | Control borders (3:1 or better) |
| `--error` | Form errors only |
| `--tag`, `--tag-metal` | The treasury tag drawing only |
| `--f-text`, `--f-serif` | Inclusive Sans for UI and reading, Source Serif 4 for headline and typed entries |
| `--t-xs` … `--t-xl`, `--t-h1` | 13, 15, 17, 20, 26px and a fluid 34 to 54px headline |
| `--s-1` … `--s-9` | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| `--gutter`, `--max`, `--note-w`, `--radius` | Side gutter, 1320px container, 540px note, 4px control radius |
