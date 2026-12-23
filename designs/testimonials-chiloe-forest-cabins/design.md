---
title: Nobody is promised a pudú
section: testimonials
subject: Guest testimonials for Las Quilas (fictional), four family-run cabins at the edge of the forest outside Cucao on Chiloé, Chile, where each guest says what they came hoping to see and what they actually saw.
aesthetic: A forest photograph fills the window, wooden stairs climbing between orange arrayán trunks, and a pale block cut into its corner says "Nobody is promised a pudú" in a quiet book serif. Then a wish list in large type, what guests came for in dark ink and what they saw in bark red, and five short accounts beside or under large photographs. It ends on the dark green of the canopy with the form.
mode: light
style: valdivian
fonts:
  - Mate (Google Fonts, 400 roman and italic), the only family, from 15px credits to a headline of up to 10vw; italic for the two list headings and scientific names. Order comes from size and colour, not weight
js: Plain script for the enquiry form only. It checks the name and email, shows errors beside the fields, swaps the form for a confirmation that names the person, their email and month, takes focus and offers "Ask something else", which brings the empty form back. Everything else is HTML and CSS.
libraries: []
tags: [guest-reviews, cabins, lodging, wildlife, rainforest, chile, photography, ledger, table, form, honest-copy]
use_when:
  - Small lodgings, guides or tour operators whose guests come for wildlife or weather that nobody can promise, and who want testimonials that build trust by being honest about it.
  - Three to seven testimonials that each turn on one concrete thing seen (an animal, a view, a meal), with a real photograph of it.
  - A brand that can carry gentle self-deprecation ("Nobody is promised a pudú").
avoid_when:
  - The product reliably delivers what people come for (software, a hotel chain); the gap between "came for" and "saw" is the whole idea.
  - Testimonials that are praise without a subject ("Amazing stay!"); the ledger has nothing to hold.
  - No photographs of the things the guests mention; the right-hand column would be empty or decorative.
---

## Why it works

**The one bold idea: the headline is a refusal.** A cabin in the forest that opens with what it cannot promise is believed about the rest, so the sentence gets the corner of the first screen and the forest gets everything else.

- **The stairs lead in.** The block of page colour is cut so that the whole flight and the big orange trunk stay in view, and the path comes down to the reader's feet.
- **The wish list is the testimonial.** Five wishes, five sightings, one match. It can be read in ten seconds, and each sighting links to its story.
- **Every story opens with the same two sentences.** Came for this. Saw that. The gap between them is the charm, and the bark red carries it.
- **Pictures as big as they can stand.** The otter and the frog cross the whole window; the footprint, the chucao and the parakeets take three fifths and run off the edge.
- **One weight of one serif.** No bold display, no labels, no stars, no portraits. It sounds like people talking.

## Do not touch

- The headline. A softer one ("Meet our wildlife") undoes the page.
- The block's left edge at 48vw. Further left it covers the stairs.
- Bark red means "saw", and the button. Do not use it for wishes.
- The five quotes keep their disappointments. Do not trim them to praise.
- The line in the footer saying the photographs are not the guests' own.

## Photographs

All six are wild, research-grade iNaturalist observations from Chiloé. The arrayán stairs are the lead photograph, used only here among the valdivian designs.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/arrayan-stairs.webp` | Arrayán (*Luma apiculata*) | Miguel Vieira | CC BY 4.0 | https://www.inaturalist.org/photos/22939187 |
| `img/pudu-print.webp` | Southern pudú (*Pudu puda*), footprint | Nicolas Olejnik | CC BY 4.0 | https://www.inaturalist.org/photos/184086792 |
| `img/chucao-in-quila.webp` | Chucao tapaculo (*Scelorchilus rubecula*) | Nolan Exe | CC BY 4.0 | https://www.inaturalist.org/photos/60320062 |
| `img/huillin-swimming.webp` | Southern river otter (*Lontra provocax*) | Sebastián Saiter V. | CC BY 4.0 | https://www.inaturalist.org/photos/502070622 |
| `img/darwins-frog-green.webp` | Darwin's frog (*Rhinoderma darwinii*) | David Gutiérrez | CC BY 4.0 | https://www.inaturalist.org/photos/205861610 |
| `img/cachanas-flock.webp` | Austral parakeet (*Enicognathus ferrugineus*) | Pierre Pericard | CC BY 4.0 | https://www.inaturalist.org/photos/569821334 |

Four are cropped (the arrayán to 4:5 around the stairs, the chucao around the bird, the frog around the frog, the parakeets to 4:3 around the flock); none is recoloured or retouched.

Palette sampling (PIL; k-means on regions, the median of the brightest pixels, or the median of pixels in a hue band):

- `--ground` #E2E4E8 and `--on-quila` #E6E9EF: the overcast sky between the trees (the full frame of the cachañas photograph, 569821334, before cropping; median of pixels brighter than 225 and 235).
- `--ground-2` #C8CAC5: the same sky through thinner gaps (median of pixels brighter than 180).
- `--ink` #1C2323: the shaded wood behind the parakeets (the same full frame, main k-means centre); 12.6:1 on the ground.
- `--ink-soft` #4F5139: the wet mud beside the print (`pudu-print`, right-hand region); 6.4:1.
- `--rule` #9A9881: dry quila canes (`chucao-in-quila`, k-means centre).
- `--quila` #5A633F: the green quila stems (`chucao-in-quila`, hue 60-100 median); 5.0:1 on the ground. `--quila-deep` #3F4A2B is the same stems in shade.
- `--chucao` #79543D: the chucao's rufous breast (`chucao-in-quila`, hue 15-35 median); 5.2:1 on the ground.

In the art direction pass all six were exported again from the originals, larger and with looser crops: the arrayán stairs are now uncropped at 4:3 (the window crops them), the footprint is cropped to the print with the edge of one finger for scale and ringed by hand in SVG, and the parakeets keep the dark trees and the fence. Nothing was recoloured.

Colours now in use: `--sky` from the overcast light between the leaves, `--ink` from the shade behind the parakeets, `--bark` and `--bark-lit` from the arrayán trunk, deepened and lifted for contrast. These replace the values listed above.

## Lineage

The footprint was cropped tighter and ringed in the last December 2026 pass. Round 3 (December 2026), one of the first designs in the valdivian style. The first version opened with prose and a "one of five" line; the index table replaced it so the idea is visible in the first screen. A chucao guest who "came for the rain" was changed to "a week away from Santiago", because in Chiloé that wish would always come true and spoil the count. After review: "Ask something else" and links in the enquiry band moved to `--quila-deep` (3.9:1 to 5.7:1 on `--ground-2`); the one wish that came true is now said in words; the parakeet photograph was cropped from a soft portrait with a fence to a tighter 4:3 of the flock (the other parakeet photographs in the pool are from the mainland, so this Chiloé one was kept); selection uses the design's colours.

Art direction pass, December 2026.

## Adapting

1. Write the thing you honestly cannot promise, in under six words. Break it into three lines.
2. Use one photograph with a way into it: a path, stairs, a gate, a jetty. Place the block so that the way in stays clear.
3. Ask real guests two questions and set the answers as the list. Keep the ones that missed.
4. Show what they saw, not the guests.

| Token | Role |
|---|---|
| `--sky` | Page and the headline's block |
| `--ink`, `--ink-2` | Text, last section; fields |
| `--bark`, `--bark-2` | What was seen, button; pressed |
| `--bark-lit` | Button and errors on dark |
| `--font` | Mate |
| `--t-h1`, `--t-h3`, `--t-list`, `--t-l`, `--t-b`, `--t-s` | Type scale |
| `--gutter`, `--d-quick` | Margin; response time |
