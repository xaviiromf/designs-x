---
title: There is a frog in this picture
section: process
subject: Hojarasca (fictional), a volunteer survey that counts Darwin's frogs along 18 stream-side lines in the coastal range of Los Ríos, Chile, showing a new volunteer the six steps from a training Saturday to a recorded line.
aesthetic: The page opens on dead leaves in a patch of sun, edge to edge, and one line of slab type asking you to find the frog. Below, a wet-leaf green ground with litter-brown slab headings and very large frog photographs, two of them wide as the window; it ends dark, with the training days as three wide rows.
mode: light
style: valdivian
fonts:
  - Rokkitt (Google Fonts, 800), a slab like stencilling on a field crate, for headings, steps, dates and the game's one line
  - Albert Sans (Google Fonts, 400, 600 and italic) for reading and forms
js: The hidden frog is a game. A click or tap on the leaves is checked against the frog's place; a miss leaves a cross and a hint that gets warmer, a hit darkens the litter round the frog and sets three numbers on what gives it away. "Show me the frog" does the same from the keyboard. The booking form checks itself and confirms in place. Plain script, no libraries.
libraries: []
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

**The one bold idea: you do the job before you read about it.** A volunteer's whole difficulty is that the animal looks like a leaf, so the first screen is nothing but litter with a frog in it. Whoever finds it already knows step 4. Whoever does not wants to.

- **One line runs the game.** It asks, it answers a wrong guess ("Not there. That one is a leaf."), it gives warmer hints, and it names the three signs when you have it.
- **The answer is a drop of light.** Everything but the frog goes to shade in one movement; no zoom, no frame, no crosshair.
- **Then the frogs come out.** Rust, green and grey ones follow, two at the full width of the window, so you see that colour will not help you and the outline will.
- **Six steps in six headings.** Each says what to do in a few words, with its time under it. Numbers are part of the sentence, not ornaments.
- **Green from the wet leaf under the frog**, brown from the litter, and the hidden frog's own yellow for what you can press in the dark.

## Do not touch

- `FROG` in the script and `.ring` in the CSS hold the frog's place as fractions of the photograph. If the picture or its crop changes, move both, and the three marks.
- `.pic` keeps 16:9 and covers the stage through container units, so the fractions hold at every window size.
- Keep "Show me the frog": it is the way in for keyboards, screen readers and tired eyes. The alternative text says where the frog is.
- Do not tint, sharpen or enlarge the frog to help. The sun and the leaves are the puzzle.
- "Look, don't dig" and "Leave it where it is" protect the animals. Keep them as headings or beside them.

## Motion

| Moment | What moves | How |
|---|---|---|
| Frog found | The light | A circle closes from 3.2 to 1 in 0.9 s, `cubic-bezier(.16, 1, .3, 1)`; the marks fade in after 0.5 s |
| Wrong guess | A cross | Appears at once where you pressed |
| Buttons, dates | Ground colour | 0.18 s |

Nothing moves on load or on scroll. With reduced motion the light closes at once.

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

In the art direction pass all four were exported again from the originals, larger and closer to uncropped, and one was added: `img/darwins-frog-grey.webp`, Darwin's frog (*Rhinoderma darwinii*), coast of Los Ríos, 13 February 2024, Flavien Saboureau, CC BY 4.0, https://www.inaturalist.org/photos/370081133. Nothing was recoloured.

Colours now in use: `--litter` from the shade between the dead leaves, `--leaf` and `--leaf-2` from the wet leaf under the green frog, lifted, `--moss` from the same leaf in shade, `--frog` from the hidden frog's back. These replace the values listed above.

## Lineage

Round 3 (December 2026), one of the first designs in the valdivian style. The photographs were chosen from a pool of CC0 and CC BY research-grade observations made inside the region. An early layout put the headline above a full-width stage, which left the first screen without a photograph; the viewfinder now starts beside the headline. After review: the reduced-motion branch had cleared the marks' positions (they fell into the frame's corner), the mark key was hidden on phones and the spent toggle left a gap; all three were fixed, the marks now move only after they fade out, and field boundaries and tall-window step heights were corrected.

Art direction pass, December 2026.

## Adapting

1. Find a photograph where the thing your people must notice is really there and really hard to see: a crack in a weld, a mole on skin, a weed in a row.
2. Set `FROG`, `.ring` and the three marks to it, and write four hints, each warmer than the last.
3. Follow with the same thing, easy to see, large.
4. Write the steps as orders of two to seven words.

| Token | Role |
|---|---|
| `--leaf`, `--leaf-2` | Page; record sheet |
| `--litter` | Text; dark ground |
| `--frog` | Marks, buttons and chosen date on dark |
| `--moss` | Button on the page |
| `--display`, `--font` | Rokkitt, Albert Sans |
| `--t-find`, `--t-h2`, `--t-h3`, `--t-l`, `--t-b`, `--t-s` | Type scale |
| `--gutter`, `--ease`, `--d-quick` | Margin; the light; responses |
