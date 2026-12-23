---
title: Say what it did
section: contact
subject: A workshop that repairs old clocks and watches, where the visitor writes what theirs did and gets a first answer while a real movement turns to the part in question.
aesthetic: One gilded watch movement, photographed so close that its screws are the size of coins, rising like a sun over a page the blue of heat-treated steel. The visitor's own sentence is the headline, in a flared face.
mode: light
style: refined
fonts:
  - El Messiri 500, 600, 700 (Google Fonts, variable wght 400-700), everything
js: Vanilla. Keyword rules that read the visitor's sentence, CSS transforms that turn the photograph, a fit-to-box loop for the headline field, and a form handled in the page.
libraries: []
tags: [clock, watch, repair, workshop, contact-form, free-text, photography, blue, brass, public-domain]
use_when:
  - People arrive with a problem in their own words, and about ten kinds of problem cover most of them.
  - You have one large, sharp photograph of the thing you repair, and can say where each part is in it.
avoid_when:
  - A wrong first guess could hurt someone (medical, electrical, legal). These are keyword rules and they do misread.
  - The object has no parts worth pointing at, or your photograph is under about 1400 px.
---

## Why it works

**The bold idea: the visitor's complaint is the headline, and the watch turns to answer it.** "It stopped when I wound it" is written at the size other pages keep for a slogan. The movement below turns, as it would in a watchmaker's hand, until the part that would be looked at first comes to twelve o'clock under the reply, and a line drops onto it. Fall: the balance. Gains ten minutes: the silver figure plate. Hands: the watch goes over on its edge and shows its dial. A clock that was moved: the back of a table clock, at the point where the pendulum hangs.

- **The form starts with the answer.** The visitor gets something useful before being asked for an email address, and their sentence is carried down into the form.
- **The reply says what not to do.** An owner who cannot tell what is wrong should leave the piece alone, so nearly every answer ends in "do not wind it, do not open it", and none asks for more than looking or listening.
- **It would sooner ask than guess.** What the visitor says did *not* happen is removed before the rules look ("it did not get wet" is not about water). If nothing is left, the page says it cannot tell and asks three questions. A battery watch is sent elsewhere, and a swallowed part gets a doctor, not a watchmaker.
- **The blue is a fact.** Watch steel turns blue when it is heated. The ground is the lit side of a blued wheel, and that wheel is on the page, as large as the watch above it and cropped by the window's edge.
- **The form is the workshop's ticket.** A white tag with a punched hole lies over the wheel: It did, It is a, Your email, three ruled lines. The visitor's own sentence is the largest thing on it, and the button is the stub below a row of holes.
- **The round watch makes the layout.** It leaves two free corners, and the ready phrases sit in them. On narrow screens they become one native picker.
- **One typeface.** El Messiri has flared ends and a calligraphic *w* and *t*, close to the engraved signature on the plate without imitating it.

Rejected as the reflex version: a near-black page, a brass pocket watch at the right, "Time, restored" in a thin serif at the left, and a grey form with a "Message" box.

## Do not touch

- The part positions in `PART`. They were measured in the photographs; a wrong one makes the line point at nothing.
- The watch turns only in answer to words. No idle rotation and no moving hands: it is a photograph of a stopped watch.
- The visitor's words stay the largest thing on the page.
- The placeholder is an example with its own real answer below it. It is drawn by `.eg` with a caret in front, so the headline reads as a field. If you change the example, change `.eg`, the `placeholder` attribute and the answer together.
- "We would start at…" is a first guess, and is worded as one. Do not turn it into a diagnosis.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The movement turns to the part, by the shorter way | signature | CSS transform (rotate), long ease-out | A new answer from typing, a ready phrase or the picker | 1.5 s | Immediate |
| The watch turns over to its dial, or gives way to the clock | signature | CSS transform (scaleX) to its edge, photograph swapped, and back | An answer that belongs to another photograph | 0.2 s and 0.32 s | Immediate swap |
| The pointing line grows or withdraws | response | CSS transform (scaleY) and opacity | An answer with no single part | 0.5 s in, 0.15 s out | Immediate |
| Caret in front of the example blinks | invitation | CSS steps | Empty field without focus | 1.1 s | Still |
| Line under the writing field widens | response | CSS transform (scaleX) | Hover, focus | 0.25 s | Immediate |
| Buttons and links | response | Colour, underline, press scale | Hover, focus, press | 0 s | The same |

Typing is read 0.38 s after the last key, so the watch does not chase half words; Enter answers at once. A new answer redirects a turn that is still running. Ready phrases pressed from the keyboard answer without movement. Without JavaScript the still movement, the first example with its answer, the packing advice and the address remain, and the form is replaced by one line.

## Photographs

All photographs: The Metropolitan Museum of Art, New York, Open Access (CC0). Makers, places and dates are from the Museum's published data. Cropped to a circle and resized only.

| File | Species or subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/movement.webp` | Movement of a pair-case watch, Robert Sanderson, London, 1749 | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/194055 |
| `img/dial.webp` | Dial of the same watch | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/194055 |
| `img/pendulum.webp` | Back plate and pendulum of a table or bracket clock, Daniel Delander, London, probably ca. 1720 | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/205603 |
| `img/wheel.webp` | Blued steel wheel of a watch, Jonas Thorelet, London, ca. 1720 | The Met | CC0 1.0 | https://www.metmuseum.org/art/collection/search/194048 |

`--steel` comes from the lit part of the blued wheel in `wheel.webp` (70th percentile of its blue pixels: 28, 103, 133), taken slightly brighter and held where white text reaches 5.5:1. `--steel-deep` is the same wheel in shade, `--steel-pale` a tint of it.

## Lineage

Round 4 (December 2026). Worked through the method of [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, commit 3c761b6), by hand and without its engine: name the category's reflex and refuse it, take the world from the subject's own material, commit one colour at page scale, make the first screen demonstrate the mechanism, then critique the render. No code or text was taken from it.

Known limits: the rules read English keywords, not meaning, and the first matching rule wins, so a story with two faults gets one answer. Negation is handled for listed events and common phrasings only. The advice is general, deliberately cautious, and was not reviewed by a watchmaker. On wide high-density screens the 1444 px movement is shown slightly above its own resolution.

## Adapting

Replace the photographs first: one object seen square on, large and sharp. For each part, measure its offset from the centre of the circle, divide by the radius, and put it in `PART.at`; `stop` is where the line ends (0 centre, 1 edge) and `null` hides it. Then rewrite `RULES` from the messages you really receive, urgent and most telling words first, with a second answer where clocks differ from watches, add your events to `EVENT` so they can be denied, have the answers read by the person at the bench, and re-sample the ground from your own picture.

| Token | Role |
|---|---|
| `--steel` | The page ground, and buttons and rules on the pale section |
| `--steel-deep`, `--steel-pale` | Text on pale, and the ground of the second section |
| `--silver` | Text and the pointing line on steel, fields on pale |
| `--face` | The one typeface |
| `--t-0` to `--t-4` | Type scale; `--t-4` is the largest the visitor's words can be |
| `--d` | Diameter of the watch |
| `--turn` | Time and curve of the turn |

The workshop, its address and hours, and its two-day reply are fictional: replace them with yours, and connect the form to a real inbox before promising an answer.
