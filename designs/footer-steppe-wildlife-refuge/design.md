---
title: Steppe-to-ridge transect footer
section: footer
subject: Refugio Coirón (fictional), a private wildlife refuge of steppe and lenga forest on former sheep land east of Torres del Paine, Magallanes, with day trails from the river flats to a condor lookout.
aesthetic: A field transect drawn across the dusk. The ground is the shadowed hills of a guanaco photograph at dusk, the text is the guanaco's sunlit flank on that ridge, and the line of the land is coloured by what grows on it (steppe straw, mata guanaco red, beech green, scree grey). Five real photographs of the refuge's species hang under the zones they live in. One book serif.
mode: dark
style: patagonian
fonts:
  - Lora, variable wght 400-700 and italic 400-500 (Google Fonts), the only family
js: "Newsletter form only: checks the email, swaps the form for a confirmation that names the address, and offers Use a different email. The transect is HTML, SVG and CSS."
libraries: []
tags: [nature-reserve, wildlife, trails, transect, altitude, steppe, forest, photographs, newsletter, chile]
use_when:
  - A park, reserve, ski area or estate whose land changes with height or distance (steppe to forest, valley to summit, shore to headland) and whose trails belong to those zones.
  - You have one strong photograph for each zone and want the footer to be the place visitors get their bearings.
  - A dark footer under a photographic page.
avoid_when:
  - The organisation's land has no meaningful gradient; a made-up profile would be decoration.
  - You need many footer link columns (more than four) or a sitemap; the zones take the top half.
  - Photographs you cannot credit visibly under each picture.
---

## Why it works

**The one bold idea: the refuge drawn as one transect across the top of the footer.** A single profile line runs from the river flats on the left (180 m) to the ridge on the right (1,240 m), with dotted contours at 200, 600 and 1,000 m and the treeline named. The line is coloured along its length by its zone: straw over the flats and the coirón steppe, mata guanaco red over the scrub, beech green through the lenga forest, scree grey above the treeline. A thin leader drops from each zone's midpoint into the ground, to that zone's photograph, its altitude band and the trail that walks it. Below 900px the columns wrap two to a row, so the leaders go and a key of short zone names (Flats, Steppe, Scrub, Forest, Ridge) sits under the line in the same proportions; the three altitude labels stay at every width (the treeline is named from 1100px, where the line clears it). The footer's job (where am I, what can I walk, how do I get there) is answered by the shape of the land itself, and the zone columns keep the true proportions of the profile (20, 20, 16, 26 and 18 parts).

- **The name sits in the sky over the low ground.** "Refugio Coirón" at display size fills the empty space above the flats, where the profile is lowest, so the drawing and the name share one composition instead of stacking.
- **Photographs carry the zones.** Lesser rhea on the flats, a guanaco on a ridge at dusk for the steppe, mata guanaco in flower for the scrub, a male Magellanic woodpecker on a beech trunk for the forest, an Andean condor for the ridge. Every picture is a research-grade iNaturalist observation from the Torres del Paine area, and each caption says so honestly ("Seen near Torres del Paine, Aug 2021") with the photographer, licence and record linked. All photos share one height so the row reads as a level band under the uneven land.
- **Palette from the pictures, on a chosen dark.** The ground is the shadowed hills of the guanaco photograph (#2B2922), a warm olive-brown, not a tinted near-black. Text is the guanaco's sunlit flank in the same picture, lifted to a pale straw. Red, green and grey appear only on the drawn line and the zone swatches, plus a lifted red for focus and link hover. No cyan, no glows: glacier blue does not appear at all, which keeps it clear of default 12.
- **One family.** Lora is a contemporary book serif with calligraphic roots and a real italic, used for the binomials in captions. On the dark it is set at weight 450 with 1.62 leading and a touch of tracking.
- **The rest is plain.** Four columns (Visit, On the trails, Take part, Contact), underlined links, one text field. The trail links jump to their zone in the transect, so nothing leads off the page.
- **One ambient motion.** Where `animation-timeline: view()` is supported and motion is allowed, the profile is uncovered left to right (clip-path) as the footer scrolls in, as if walked from the flats to the ridge. It finishes when the drawing is fully on screen. Without support, or with reduced motion, it is simply there.

Defaults checked: the dark ground is sampled, not `#111` and not paired with one acid accent (2, 5); there are no glows (11) and no cyan (12); no cards, no lift (4, 8). The contour lines are dotted and live only inside the drawing, where they mean altitude (not default 3).

## Do not touch

- **Zone proportions.** The SVG zone breaks (x = 200, 400, 560, 820 of 1000) and `.zones { grid-template-columns: 20fr 20fr 16fr 26fr 18fr }` must match, and the leaders sit at each zone's midpoint (100, 300, 480, 690, 910). The phone `.zone-key` uses the same fractions. Change one, change them all. The ridge leader starts just under the 1,000 m contour, not at the surface, so it never runs through the treeline label.
- **Altitude mapping.** `y = 290 - (metres - 100) * 0.2` in the 300-unit viewBox. The contour lines and the `.alt` labels (`top: (--sky + 120px) * y / 300`) depend on it; if you change `--sky`, nothing else moves.
- **`vector-effect: non-scaling-stroke`** on every SVG line, because the drawing stretches with `preserveAspectRatio="none"`.
- **Honest captions.** Each says where the observation was made. Do not caption a photograph as taken in the refuge unless it was.
- **Hidden-state CSS.** `[hidden] { display: none !important; }` keeps the form from showing under its confirmation.
- **The motion lives inside `prefers-reduced-motion: no-preference` and `@supports (animation-timeline: view())`.**

## Photographs

Palette tokens are medians of named regions, read with PIL, then lifted for text.

| File | Species | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/lesser-rhea-steppe.webp` | Lesser rhea (*Rhea pennata*) | Jorge Herreros de Lartundo | CC BY 4.0 | https://www.inaturalist.org/photos/154176639 |
| `img/guanaco-ridge-dusk.webp` | Guanaco (*Lama guanicoe*) | patrickc | CC BY 4.0 | https://www.inaturalist.org/photos/13847392 |
| `img/mata-guanaco-flowering.webp` | Mata guanaco (*Anarthrophyllum desideratum*) | Erasmo Macaya Horta | CC BY 4.0 | https://www.inaturalist.org/photos/27510895 |
| `img/magellanic-woodpecker-beech.webp` | Magellanic woodpecker (*Campephilus magellanicus*) | Charlie Barber | CC BY 4.0 | https://www.inaturalist.org/photos/266784537 |
| `img/andean-condor-overcast.webp` | Andean condor (*Vultur gryphus*) | Philipp Pavelka | CC BY 4.0 | https://www.inaturalist.org/photos/29645182 |

- `--ground` (#2B2922) from the shadowed hills, lower left of `guanaco-ridge-dusk.webp`; `--earth`, `--earth-2` and `--line` are the same hue stepped up.
- `--straw` (#B39C67) from the guanaco's sunlit flank in `guanaco-ridge-dusk.webp` (a small area, about 0.1% of the picture, but the one warm light in it); `--text` and `--text-2` are it lifted (11.5:1 and 7.7:1 on the ground).
- `--mata` (#D63D17) from the flowers in `mata-guanaco-flowering.webp`; `--mata-lit` is it lifted for focus rings and link hover (5.1:1).
- `--lenga` (#6C8B69) from the beech leaves in `magellanic-woodpecker-beech.webp`.
- `--scree` from the overcast sky in `andean-condor-overcast.webp` (#7D8899), lifted.

Lead photograph: `guanaco-ridge-dusk.webp`.

## Lineage

Round 3 (December 2026), one of the first designs in the patagonian style.

## Adapting

Redraw the profile from the target site's real elevation data (a few points along one walking line is enough), set the zone breaks where its habitats change, and give each zone its own photograph and trail. A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Keep four working columns at most; three works if the organisation has no newsletter.

| Token | Role |
|---|---|
| `--ground` | Footer background, button text |
| `--earth` | Ground under the profile line, photo placeholder |
| `--earth-2` | Text field fill |
| `--line` | Contours, rules, field borders, resting link underlines |
| `--straw` | Profile line and the two steppe zones |
| `--text` | Main text, the button fill |
| `--text-2` | Secondary text, captions, altitude labels |
| `--mata` | Scrub zone, text selection |
| `--mata-lit` | Focus ring, hovered link underline, form error |
| `--lenga` | Forest zone |
| `--scree` | Ridge zone |
| `--f-text` | Lora and fallbacks |
| `--t-xs` ... `--t-name` | Type scale, 13px captions to the fluid name |
| `--s-1` ... `--s-9` | Spacing scale, 4 to 104px |
| `--sky` | Height of the drawn profile (120px more on wide screens) |
| `--max`, `--gutter` | Width and side gutter |
