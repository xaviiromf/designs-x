---
title: Ship in the ice
section: hero
subject: Programme launch and pass sales for the 11th Aldermouth Documentary Festival, nine days of documentaries in a small English harbour town (fictional).
aesthetic: One damaged photograph from the 1890s across the whole screen, brown-black type on pale ice, then a dark programme and an orange-red box office.
mode: light
style: editorial
fonts:
  - Red Hat Display 500 and 700 (Google Fonts). The sentence, film titles, prices and headings, set tight at medium weight
  - Red Hat Text 400/600 (Google Fonts). Everything else
js: Runs the pass dialog (choice, quantity, concession, total, validation, confirmation). Film details are native details elements.
libraries: []
tags: [film-festival, documentary, archive, photograph, full-bleed, sepia, programme, dialog, form]
use_when:
  - A festival, archive or publisher whose subject is real events, with one remarkable real picture to stand for it.
  - The headline is one short sentence that changes meaning beside the picture.
avoid_when:
  - The picture is a clean modern stock photograph. The scratches and blur are doing the work.
  - The first screen must list the programme.
---

## Why it works

**The one bold idea: a picture that looks invented under a sentence that says it is not.** The ghostly steamship leaning in pack ice was photographed in the 1890s. "Nothing here is made up." lies on the ice below it. The festival needs no other argument.

- **The picture carries its own grain.** Fingerprints, scratches and motion blur are in the print. No texture was added, only contrast and one brown tone.
- **Cropped to be big.** The masts leave the top of the screen, so the hull is three quarters of the width.
- **Medium weight, tight.** The type is calm because the photograph is loud.
- **Then a change of light.** The programme is as dark as a cinema, with titles up to 96 px and everything else small. The box office is one orange-red field with three prices.
- **The rest of the print closes the page.** The masts the first screen cut off stand beside the five cinemas, fading into the same ice.

## Do not touch

- The sentence keeps its full stop and sits on bare ice, below the waterline, at every width. `top` on the image ties the hull to 59% of the screen height.
- Text on the photograph is `--ink` only.
- One bright colour. It is for the box office, and for the film you point at.

## Adapting

- Use a real archival picture with one clear subject and an empty third. Say what it is and who made it.
- If your picture is a different shape, change the hull ratio in `.frame img { top }`: distance from the top of the picture to the line the sentence must clear, divided by its width.
- Films are `details` elements: date and time, title, director and country, then synopsis, venue and language.
- From 600 to 820 px the opening is one window high: the hull hangs just above the two-line title and the mast tops are cut by the top edge. Under 600 px the whole ship is shown and fades into `--ice`. Under 820 px the masts move under the list of cinemas.

| Token | Role |
|---|---|
| `--ice`, `--ink` | Pale ground and brown-black text |
| `--dark`, `--screen`, `--dim` | Programme ground, its titles, its small text |
| `--pencil` | Box office and pointed-at titles |
| `--font-*`, `--t-*` | Faces and sizes |
| `--s-*`, `--gutter`, `--ease` | Spacing, margin, easing |

## Photographs

| File | Shows | Author | Licence | Source |
|---|---|---|---|---|
| `img/ship.webp` | "[Peary's Ship]", 1893-95, a steamship in pack ice | Robert E. Peary | Public domain (CC0), The Metropolitan Museum of Art | https://www.metmuseum.org/art/collection/search/285981 |

Cropped to the print, contrast raised, one brown tone. Credited at the end of the page.

## Motion

None on load or scroll. Buttons change colour. Smooth scrolling to sections is off under reduced motion.

## Lineage

Art direction pass, December 2026: the full stop that opened as an iris became a photograph.
