---
title: Came for, and saw
section: testimonials
subject: Guest testimonials for Las Quilas (fictional), four family-run cabins at the edge of the forest outside Cucao on Chiloé, Chile, where each guest says what they came hoping to see and what they actually saw.
aesthetic: A ledger of hopes and sightings on an overcast-sky grey ground, every quote headed by two lines, "Came for" and "Saw", in one book serif; real photographs of the animals the guests saw (a pudú's footprint where the pudú never came); quila-green actions, the chucao's rufous on the "Saw" label, and every colour sampled from the photographs.
mode: light
style: valdivian
fonts:
  - Mate (Google Fonts, 400 roman and italic), the only family. Roman for the headline, the "Saw" lines, quotes and body; italic for the ledger labels, the table caption, hints and scientific names. Hierarchy comes from size and colour, not weight.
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

**The one bold idea: every testimonial is a ledger entry, "Came for" and "Saw", and the page admits the two rarely match.** The headline says it outright, "Nobody is promised a pudú." Under it, a five-row table gives the whole page at a glance: a pudú, its footprints; a week away from Santiago, a chucao; the beach at Cucao, a huillín; Darwin's frog, Darwin's frog; some quiet, cachañas, very loud. Each "Saw" links to its guest. Below, every entry repeats the same two lines in a shared label column, with "Saw" set large because it is the payoff, then the guest's quote and the photograph of what they saw. Wildlife lodgings usually promise animals; this one sells the honesty, which is what a sceptical traveller believes.

- **The photographs are evidence, not mood.** The pudú entry shows a footprint in mud beside a hand, because that is all the guests saw. The one guest who got their wish (the frog) is the only entry whose two lines are the same; it says so in words, "the one wish" beside its row in the table and "Saw, at last" on its entry, and its "Came for" is set in full ink.
- **One shared label column.** "Came for" and "Saw" sit in the same 7.5 rem column in every entry (CSS subgrid), so scrolling reads like going down one log rather than past five cards. There are no cards, no stars, no avatars.
- **The forest's colours are in the photographs.** The ground is the overcast Chiloé sky seen between the trees; the cinnamon of the arrayán, the green of the frog and the brown river stay in the pictures. The page's own colour is limited to quila green on links and the button, and the chucao's rufous on the "Saw" labels.
- **Copy keeps to what is true.** The guests and the cabins are fictional and the footer says so; every animal is real and lives on Chiloé, and each species line says only safe things (the pudú is one of the smallest deer in the world, the huillín is endangered and shy, a chucao calling on your right is good luck in southern Chilean lore, Darwin's frog sits still like a leaf). The log heading says the photographs were taken by iNaturalist naturalists, not by the guests.
- **The enquiry keeps the promise.** "Come and see what you get." The form asks what you hope to see and says "we will tell you honestly how likely it is"; the confirmation repeats it.

Defaults checked. Default 1 (cream ground, serif, terracotta): the ground is a cool overcast grey (#E2E4E8), the accent is quila green, and the only warm colour is a small italic label. Default 3 (broadsheet hairlines): rules appear only between ledger entries and table rows, where they separate records. Default 4 (card kit): no cards, shadows or radius. Default 5 (template chrome): the "Came for" and "Saw" labels are content, not eyebrows; no mono, no middots, no uppercase tracking. Default 8 (fade-up on everything): nothing animates. Default 11 is a dark-mode risk and does not apply.

## Do not touch

- **The pair of lines, in that order, on every entry.** "Came for" first, small and soft; "Saw" second, large. Do not drop the first line from entries where it flatters less; the mismatch is the point.
- **The shared label column** (`--label-w`, `.ledger { display: contents }` and the subgrid rows). Entries with their own label widths break the log.
- **The index table at the top** is a real `table` with column headers, and its "Saw" cells link to the entries (`#g-pudu` and so on). Keep it in step with the entries.
- **The footer's disclosure** that the place and guests are fictional and the photographs were not taken there, and the credit under every photograph (photographer, CC BY 4.0 linked to its deed, iNaturalist photo page).
- **Mate at one weight.** Do not fake bold; it has none.
- **Accessibility.** Skip link to the guests; the ledger is a `dl` per entry; quotes are `blockquote`; the form has labels, errors tied with `aria-describedby` and `aria-invalid`, and a confirmation that takes focus and offers a way back. Smooth anchor scrolling only without reduced motion.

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

## Lineage

Round 3 (December 2026), one of the first designs in the valdivian style. The first version opened with prose and a "one of five" line; the index table replaced it so the idea is visible in the first screen. A chucao guest who "came for the rain" was changed to "a week away from Santiago", because in Chiloé that wish would always come true and spoil the count. After review: "Ask something else" and links in the enquiry band moved to `--quila-deep` (3.9:1 to 5.7:1 on `--ground-2`); the one wish that came true is now said in words; the parakeet photograph was cropped from a soft portrait with a fence to a tighter 4:3 of the flock (the other parakeet photographs in the pool are from the mainland, so this Chiloé one was kept); selection uses the design's colours.

## Adapting

A port replaces the photographs with the target project's own licensed images and re-samples the palette from them. Change the `:root` tokens, then the entries: each needs a short "Came for" (two to five words), a "Saw" that names one thing (up to about eight words; it is set large), a quote of two short paragraphs, a name, home town, cabin or product and month, and one photograph of what was seen. Update the index table when entries change. Portrait photographs take `.shot.tall`. Below 860 px the photograph moves between the ledger lines and the quote, and the lead photograph moves above the headline.

| Token | Role |
|---|---|
| `--ground` / `--ground-2` | Page ground; enquiry band |
| `--ink` / `--ink-soft` | Text and "Saw" lines; "Came for" lines, captions, credits |
| `--rule` | Hairlines between entries and table rows |
| `--quila` / `--quila-deep` / `--on-quila` | Links, the button, selection; hover, focus ring and links on `--ground-2`; text on the button and selection |
| `--chucao` | The "Saw" labels, "the one wish" note |
| `--error` | Form errors |
| `--face` | Mate and fallbacks |
| `--t-saw` / `--t-xl` | "Saw" lines; headline |
| `--label-w` | The shared label column |
