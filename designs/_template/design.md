---
# Folder name: designs/<section>-<subject>/, e.g. hero-observatory. The build fails if it does not start with the section.
title: Short human name for the design
section: hero            # hero | features | pricing | testimonials | process | cta | footer | portfolio | crud | nav | story | gallery | faq | contact | team | about
subject: One sentence naming the concrete product or organisation this was designed for.
aesthetic: One to three sentences naming the visual direction and where it comes from (palette, type, materials).
mode: light              # light | dark
style: clean             # clean | professional | technical | editorial | handmade | bold | atmospheric | playful | refined | organic | atacama | matorral | valdivian | patagonian | glass | canvas | ascii | pixel | retro (see Styles in PRINCIPLES.md)
fonts:
  - Family name (source, e.g. Google Fonts)
js: none                 # none, or a short paragraph saying what the script does (quote it if it contains a colon)
libraries: []            # non-vanilla runtime libraries, each item quoted, e.g. ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]; [] for plain JS or none
tags: [tag, tag, tag]    # lowercase kebab-case; not the section, mode, style, libraries or tier (those are fields)
use_when:
  - Situations where this design is a strong fit.
avoid_when:
  - Situations where it would be wrong.
---

## Why it works

The design decisions that make this section good, and the reasoning behind each. Name the one bold idea first.

## Do not touch

What breaks the design if changed: proportions, relationships, the bold idea, accessibility details.

## Motion

Optional; expected in detailed designs (non-empty `libraries`). The load sequence, scroll moments and interactive responses, with their reduced-motion and touch fallbacks. Technique codes (MI1, SC16…) refer to [motion-techniques.md](https://xaviiromf.github.io/designs-x/motion-techniques.md).

A table works well when there are many moments. The Role column is optional: `entrance` (arrives once, on load or scroll), `response` (answers a hover, press, focus or key), `signature` (the one bold moment), `exit` (leaves: a closing menu or dialog, a removed record).

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 | Load | 0.6s, lines 0.08s apart | Visible |
| Primary button press | response | MI1 | `pointerdown` (Enter or Space: colour only) | 0.12s | The same |
| Menu closes | exit | NV1 | Close button, Escape | 0.2s, all items together | Instant |

## Photographs

Only in the photographic styles (the four Chilean regional styles, refined, glass, canvas, ascii); delete this section otherwise. One row per file in `img/`, and say which photograph each main colour token was sampled from. Rules in Photographs in PRINCIPLES.md.

| File | Species or subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/example.webp` | Common name (*Scientific name*) | Name or iNaturalist login | CC BY 4.0 | https://www.inaturalist.org/observations/123 |

## Lineage

Optional. Where the design came from: series, briefs, revisions it went through.

## Adapting

How to port it to another brand or product. Which `:root` tokens to change, what the copy needs, how the layout behaves with longer or shorter content.

| Token | Role |
|---|---|
| `--example` | What it controls |
