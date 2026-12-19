---
# Folder name: designs/<section>-<subject>/, e.g. hero-velodrome. The build fails if it does not start with the section.
title: Short human name for the design
section: hero            # hero | features | pricing | testimonials | process | cta | footer | portfolio | crud | nav | story | gallery | faq | contact | team | about
subject: One sentence naming the concrete product or organisation this was designed for.
aesthetic: One to three sentences naming the visual direction and where it comes from (palette, type, materials).
mode: light              # light | dark
style: clean             # clean | professional | technical | editorial | handmade | bold | atmospheric | retro (see Styles in PRINCIPLES.md)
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

## Lineage

Optional. Where the design came from: series, briefs, revisions it went through.

## Adapting

How to port it to another brand or product. Which `:root` tokens to change, what the copy needs, how the layout behaves with longer or shorter content.

| Token | Role |
|---|---|
| `--example` | What it controls |
