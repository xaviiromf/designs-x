---
title: The curtain call
section: team
subject: The touring company of Fellside Fit-Up, a fictional small-scale theatre company from the Cumbrian fells, taking The Winter's Tale to forty-one village halls with one van and thirteen people.
aesthetic: "The page is the hall seen from above: a green stage cloth with white tape, then an orange varnished floor with its chairs, then the door. The cast list hangs on the stage's centre line in light wood-type slab and Caslon italic."
mode: light
style: bold
fonts:
  - Stint Ultra Condensed (Google Fonts), for the title and people's names
  - Libre Caslon Text 400 and 400 italic (Google Fonts), for parts and text
js: Calls one person at a time into the spotlight, which opens their note. Arrow keys move between names, Escape clears.
libraries: []
tags: [team, theatre, playbill, cast-list, ground-plan, spotlight, touring, accordion]
use_when:
  - A company whose people have real places in one room, such as a cast and crew, a band, a kitchen or a surgical team.
  - Names and roles matter more than faces, and there are no photographs.
  - 6 to about 20 people.
avoid_when:
  - Clients choose a person by face.
  - The people share no space, so the plan would be decoration.
---

## Why it works

**The bold idea: scroll down the page and you walk from the stage to the street.** The whole page is one ground plan. The cast is on the stage cloth, the stage manager is in the prompt corner at the edge, the creative team is in Row A, the technician is behind the last row, and the page ends at the door the set must fit through.

- **The centre line sets the type.** The dashed tape every stage crew lays first is the axis of the cast list: actors ranged right against it, parts ranged left. That is how a printed cast list works too.
- **The dates hang on the same line.** The first five halls are set like the cast: day on the left of the axis, hall on the right.
- **The spotlight is the interface.** Call a name and a hard yellow circle opens on that person, with their note inside it. One at a time, as in a curtain call.
- **Two floors, two colours.** Green stage cloth and orange varnish tell you where you are without a heading.
- **Playbill type without the costume.** A narrow slab in a light weight, next to a proper Caslon italic. No distressed letters, no ornaments, no red velvet.
- **The door sells the booking.** 760 mm is the one thing a hall must check, so it is drawn at the bottom and the email link stands in it.

## Do not touch

- **The list is hinged on the centre line.** Do not centre the rows on desktop.
- **Order from stage to door.** People are placed by where they work, not by rank.
- **Only the spotlight and the email button are yellow.**
- **No photographs and no initials in circles.**

## Photographs

None.

## Motion

The spotlight opens from the middle in 0.4 s. With reduced motion it appears at once.

## Adapting

1. **People** are `li` items in `.who`: a button with name and part, then the note. The one with class `on` is lit at load.
2. **Notes** must fit the circle: about 30 words, 25 is better.
3. **Long names** break into two lines in the light. On the list they need about 17 characters at most.
4. **Below 760 px** names and parts are centred and the tape shows between them.
5. **Other rooms:** a kitchen has the pass, a band has the drum riser. Change the plan, keep the walk.

## Lineage

- Whole-page pass, December 2026: "This week" became the first halls of February 2027, on the centre line; the rows of chairs are no longer cut.
- Art direction pass, December 2026. The small grey diagram with initials became the page itself; GSAP, Flip and Lenis were removed; the tour moved to spring 2027.
