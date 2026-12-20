---
title: The frog in the leaf litter
section: process
subject: Hojarasca (fictional), a volunteer survey that counts Darwin's frogs along 18 stream-side lines in the coastal range of Los Ríos, Chile, showing a new volunteer the six steps from a training Saturday to a recorded line.
aesthetic: One real photograph of a Darwin's frog hidden in sunlit leaf litter, held in a viewfinder with sunlit-yellow corner marks; a pale leaf-lime ground, litter-brown ink and the green frog's green for actions, all sampled from the four photographs; a slab for headings and step numbers like a stamped survey tag, a plain grotesque for the protocol.
mode: light
style: valdivian
fonts:
  - Rokkitt (Google Fonts, variable wght 500-800). Headline at 700, step numbers at 800, step titles, the stage cue and the record card title at 700; the slab of stamped aluminium survey tags.
  - Albert Sans (Google Fonts, variable wght 400-700 and italic 400). Body, captions, credits, the form; italic only for scientific names.
js: Runs the viewfinder. Each protocol step, when it reaches the middle of the screen, moves one leaf-litter photograph (scale and translate) to that step's framing, swaps the one-line cue under it and, at "Found", sets three numbered marks onto the frog; a "Show me the frog" toggle jumps straight to the found framing (instant from the keyboard). Also handles the booking form (validation, in-place confirmation, a way back), a headline line rise, the frame opening on load, Lenis and eased in-page anchors. Without GSAP the whole photograph shows with its marks and every step and form still works.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [citizen-science, amphibians, frog, survey, volunteering, rainforest, chile, photography, sticky-stage, form, protocol]
use_when:
  - A field programme, citizen-science project or guided activity whose steps lead up to finding or recording one hard-to-see thing (an animal, a plant, a fault, a mark).
  - You have one strong photograph in which the subject is small and findable, and the process can honestly narrow down to it.
  - Five to eight real steps, each with a duration, and one sign-up at the end.
avoid_when:
  - There is no single photograph that holds the whole search; a gallery of unrelated shots breaks the idea.
  - The steps do not get closer to anything (an onboarding checklist, a billing process); the narrowing camera would be decoration.
  - A dark or night-time brand; the ground is sampled from a daylit leaf.
---

## Why it works

**The one bold idea: the volunteer's steps are a search through one photograph.** Sofía Rojas's photograph of a yellow-brown Darwin's frog in sunlit leaf litter sits in a viewfinder beside the steps (sticky on wide screens, pinned at the top on phones). At step 1 it shows the whole patch with the question "A Darwin's frog is hiding in this litter. Can you see it?". As each step reaches the middle of the screen the camera moves: still the whole patch while you train and scrub your boots, a sweep across the left of the litter while you walk the line, a tight look at the wrong part of the floor while you learn to read the outline, then the frog filling the frame at "Found", with three numbered marks set on the snout point, the leaf-coloured back and the thin legs. The marks are explained under the frame. The process is literally about finding a three-centimetre frog on the forest floor, so the camera narrowing onto it is the content, not a decoration. "Show me the frog" lets an impatient reader skip to the answer.

- **Real species, real identification.** Step 1 puts the two frogs a volunteer meets most often side by side (Darwin's frog with its fleshy snout point, the banded wood frog with its rounded snout and the dark band through the eye). Step 4 shows a green Darwin's frog, because the outline, not the colour, is what finds them. Every claim is kept general: size about three centimetres, colour from green to brown, chytrid fungus found in the species and carried in mud.
- **The protocol is written from the volunteer's side.** Each step has a time cost ("Ten minutes, at every trailhead", "About 40 minutes for 100 metres") and one plain instruction, and step 6 shows a filled example line of the record sheet, including the rule that a walk with no frogs is recorded too.
- **Numbers are a real sequence.** The six step numbers in Rokkitt 800 are the protocol's order; the small dot before each time turns brown-frog rust on the current step, so the list shows where the viewfinder is.
- **The booking form is the end of the process,** not a separate CTA block: three real Saturdays with places left, name, email and a fitness confirmation; it answers in place with what happens next and a way back.

Defaults checked. Default 1 (cream, serif, terracotta): the ground is a pale leaf-lime tint sampled from the leaf under the green frog, not cream, the headline is a slab, and the only warm accent (rust) is an 8 px dot. Default 11 (glows on dark, the valdivian style's slide): the page is light and nothing glows; the only dark is the photograph's own litter. Default 8: no section fades in on scroll; only the headline rises once on load. Default 9: the "Why" note under step 2 has no side stripe. Default 5: no eyebrows or mono labels; the credit lines use commas, not middle dots.

## Do not touch

- **One photograph, one search.** The viewfinder holds only `darwins-frog-leaf-litter.webp`. Every state is a crop of that one image, and the frog it narrows onto is the same frog. Do not cut to a different close-up for "Found".
- **The camera never crops by aspect.** The frame is 16:9, the photograph's own ratio, so element fractions equal photograph fractions. `MARKS` (points on the frog, in photograph fractions) and `STATES` (scale and focus point) depend on that. A new photograph means new `MARKS`, new `STATES` and the same ratio in `.frame`.
- **Marks are numbered and explained below the frame.** No labels inside the photograph: they would scale with it, and they cannot fit at 360 px. The three numbered list items under the frame are always visible: three columns on wide screens, one compact wrapped line at `--t-xs` below 980 px (checked at 360 px), also without JavaScript and under reduced motion, where the marks sit on the whole photograph. Under reduced motion the script clears only the marks' opacity and transform, never their inline `--x`/`--y`.
- **The cue keeps a two-line minimum height,** so swapping it never moves the layout under a reader on phones. For the same reason, on phones "Show me the frog" sits on the photograph's lower-left corner (litter-dark fill, sun text) instead of taking its own row, so hiding it from step 5 leaves no gap.
- **Steps are at most 600 px tall on wide screens** (`min(62vh, 600px)`), so a tall window does not leave long empty runs between steps.
- **Form fields have a 3.6:1 boundary** (`--field-line` on `--field`), as WCAG 1.4.11 asks.
- **Credits stay visible** under every photograph: photographer, licence linked to its deed, and the iNaturalist photo page.
- **Accessibility.** The lead image's alt says where the frog is and what it is doing; the marks are `aria-hidden` and their meaning is in the list. "Show me the frog" is a real toggle with `aria-pressed`. Form errors are written next to their fields, linked with `aria-describedby`, and the first invalid field takes focus; the confirmation takes focus and offers "Change the booking".

## Motion

The sticky stage that changes per step is a container shared with process-brewery (SC3 pinned chapters) and process-convoy-night; what is new here is what moves inside it: one photograph reframed by a camera that narrows a search until the subject is found.

Ease family: `power3.out` for the camera and responses, `expo.out` for the load, `power2.in` only for short exits (the marks and the cue leaving). Everything runs in `gsap.matchMedia`. Reduced motion: the whole photograph with its three marks, no camera moves, native scroll, no Lenis.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 (SplitText lines, masked) | Fonts ready | 0.9s expo.out, lines 0.08s apart | Visible |
| Lede settles | entrance | Opacity | Load, +0.3s | 0.6s | Visible |
| Viewfinder opens | entrance | LD7 (clip-path inset 7% to 0) | Load, +0.15s | 0.8s expo.out | Open |
| Corner marks settle | entrance | Scale 1.6 to 1 with opacity | Load, +0.45s | 0.6s, 0.05s apart | Shown |
| Camera moves to the step's framing | signature | Scale, xPercent, yPercent on the photograph inside a fixed frame (SC3-like sticky stage, step-driven, not scrubbed) | A step's top passes 55% of the viewport (62% on phones), either direction | 0.9s power3.out, `overwrite: 'auto'`, so a fast scroll retargets from where it is | Whole photograph, no moves |
| Marks set onto the frog | signature (part) | Scale 0.4 to 1 with opacity (small marks may start small) | Camera arrives at steps 5 and 6 | 0.28s back.out, 0.06s apart, from 0.72s | Shown on the whole photograph |
| Marks leave | exit | Opacity, scale 0.6, together; they move to their new points only after this exit (`swap.call` at 0.12s), so they never jump while visible | Any state change | 0.12s power2.in | None |
| Cue swaps | response | Opacity out, text change, opacity in | With the camera | 0.1s out, 0.2s in | Static cue |
| Current step's number and dot | response | CSS colour transition | Same trigger as the camera | 0.2s | The same |
| Show me the frog | response | Same camera tween to the found framing | Click or tap; Enter or Space jump at once (`detail === 0`) | 0.5s pointer (a press is shorter than a scroll move), marks from 0.4s; instant keyboard; pressing again returns to the current step | Hidden (the marks are already shown) |
| Buttons press | response | MI1, scale 0.97 | `:active` | 0.12s | The same |
| Links | response | HV2-style underline thickens | Hover | 0.2s | The same |
| Date rows, fields | response | Ring and border colour | Hover, focus, checked | 0.18s | The same |
| Booking confirmation | response | Opacity | Valid submit | 0.2s | Instant |
| Anchor to the booking form | response | Lenis `scrollTo`, focus moves to the form section | "Book a training day" | Lenis default; instant from the keyboard | Native jump |

## Photographs

All four are wild, research-grade iNaturalist observations from southern Chile (Los Ríos and Los Lagos). The lead photograph is only used here among the valdivian designs.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/darwins-frog-leaf-litter.webp` | Darwin's frog (*Rhinoderma darwinii*) | Sofía Rojas | CC BY 4.0 | https://www.inaturalist.org/photos/254337362 |
| `img/darwins-frog-brown.webp` | Darwin's frog (*Rhinoderma darwinii*) | Nicolas Olejnik | CC BY 4.0 | https://www.inaturalist.org/photos/61450688 |
| `img/banded-wood-frog.webp` | Banded wood frog (*Batrachyla taeniata*) | Nicolas Olejnik | CC BY 4.0 | https://www.inaturalist.org/photos/184083802 |
| `img/darwins-frog-green.webp` | Darwin's frog (*Rhinoderma darwinii*) | Edu Vergara | CC BY 4.0 | https://www.inaturalist.org/photos/239065743 |

Palette sampling (PIL, k-means on named regions, then shaded for contrast):

- `--ground` #ECEFDF and `--ground-2` #DEE4C9: tints of the lime leaf under the green frog (`darwins-frog-green`, leaf region, k-means centre #AFCC5F).
- `--ink` #22170F and `--litter` #150D0B: the litter shadows of `darwins-frog-leaf-litter` (k-means centres #150D0B and #23130B).
- `--sun` #EBCB75: the sunlit frog in `darwins-frog-leaf-litter` (frog region, centre #EBCB75).
- `--green` #2E6A4E: the green frog's back in `darwins-frog-green` (#79B797), shaded to 5.5:1 on the ground.
- `--rust` #B47A51: the brown frog's back in `darwins-frog-brown` (centre #B47A51), used only for the current step's dot.

## Lineage

Round 3 (December 2026), one of the first designs in the valdivian style. The photographs were chosen from a pool of CC0 and CC BY research-grade observations made inside the region. An early layout put the headline above a full-width stage, which left the first screen without a photograph; the viewfinder now starts beside the headline. After review: the reduced-motion branch had cleared the marks' positions (they fell into the frame's corner), the mark key was hidden on phones and the spent toggle left a gap; all three were fixed, the marks now move only after they fade out, and field boundaries and tall-window step heights were corrected.

## Adapting

Change the `:root` tokens, then the photograph and its two arrays. A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Pick a lead photograph in which the subject is small, findable and sharp enough to show at about 2.4 times; find its points in photograph fractions for `MARKS`, and write one `STATES` entry per step (scale 1 for the first, the tightest scale at the step where the thing is found). Keep the frame at the photograph's own ratio. Each step keeps a short time cost, a title of under about eight words and 40 to 60 words of instruction. The form's fields change with the programme; keep the in-place confirmation and its way back.

| Token | Role |
|---|---|
| `--ground` / `--ground-2` | Page ground; record card, date rows |
| `--rule` | Hairlines between steps, unselected dot |
| `--field` / `--field-line` | Field fill; field boundary (3.6:1) |
| `--mark-bg` | Litter at 55% behind the marks and the phone toggle |
| `--ink` / `--ink-soft` | Text; secondary text, a shade of the ground's olive |
| `--green` / `--green-deep` / `--on-green` | Buttons, current step number, focus ring, selected date; hover; text on green |
| `--litter` | Photo mat, mark fills, legend numbers |
| `--sun` | Viewfinder corners, marks, selection |
| `--rust` | The current step's dot |
| `--error` | Form errors |
| `--display` / `--text` | Rokkitt; Albert Sans |
| `--t-xs` … `--t-xl`, `--t-num` | Type scale, 13 px to a fluid 38-60 px headline; step numbers 44-64 px |
| `--s-1` … `--s-9` | Spacing, 4 to 120 px |
| `--gutter` / `--container` / `--radius` | Page gutter, 1280 px width, 4 px corners |
