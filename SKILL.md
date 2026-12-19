---
name: designs-x
description: Curated, original front-end section designs (hero, features, pricing, testimonials, process, cta, footer, portfolio, crud, nav, story, gallery, faq, contact, team, about) as self-contained single HTML files (no build step; some load pinned GSAP/Lenis and web fonts from a CDN) with design notes. Use when building or restyling a landing page, marketing section, portfolio page or CRUD records screen and you want a distinctive, non-templated starting point to adapt to the project's brand and stack.
---

# Using designs-x

1. Read `PRINCIPLES.md` once. It defines the taste and the defaults to avoid.
2. List candidates: every `designs/*/design.md` has frontmatter with `section`, `subject`, `aesthetic`, `mode`, `style`, `fonts`, `js`, `libraries`, `use_when` and `avoid_when`. Filter by `section` (and by `style` if the target wants a visual character; see Styles in PRINCIPLES.md), then choose by `use_when`/`avoid_when` against the target project.
3. Check what the design needs at runtime. `libraries` lists pinned CDN libraries (GSAP, Lenis): if the target cannot take GSAP, keep only designs with `libraries: []` (plain JavaScript, or none when `js: none`). GSAP is free but not open source; its licence restricts some uses (see the note at the end of "How an AI should use a design" in PRINCIPLES.md), so check it before shipping. `fonts` lists the web fonts to load or substitute.
4. Open the chosen `designs/<slug>/index.html`. All tokens are CSS custom properties on `:root`.
5. Follow the design's `## Adapting` section: map the target brand to the tokens, replace copy with real content, keep **Do not touch** items intact.
6. Translate to the target stack last. Keep the one bold idea described in **Why it works**. Technique codes in `## Motion` (MI1, SC16…) are defined in `research/motion-techniques.md`.

Building one page from several designs: take the tokens and type from one design and port the others' structure onto it.

Never copy the sample copy into a real project. Never mix two designs' bold ideas in one section.
