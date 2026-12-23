---
title: License a photograph from the plates
section: pricing
subject: Licence prices for Pyne & Daughters Plate Archive, a fictional archive of glass negatives that licenses photographs to publishers.
aesthetic: "A picture editor's contact sheet: albumen prints edge to edge on black, with the crop and the price marked straight onto each photograph in yellow grease pencil."
mode: dark
style: editorial
fonts:
  - Covered By Your Grace (Google Fonts), only for what the pencil writes
  - Golos Text 400/500/600 (Google Fonts), for everything else
js: Fills the request form from a licence or a recent sale, keeps the chosen photograph beside the form, validates it, shows a confirmation with a reference, and opens the terms dialog.
libraries: []
tags: [pricing, licensing, photo-archive, photography, contact-sheet, handwriting, publishing, dialog, form]
use_when:
  - Licences or packages where the difference is how much of a picture, or how many pictures, the customer may use.
  - An archive, agency or photographer with strong images and item numbers buyers quote back.
  - Three to five prices and a request that ends in a quote.
avoid_when:
  - The pictures are weak or stock. They carry the whole page.
  - Feature comparison tables for software.
---

## Why it works

**The bold idea: the price is written on the photograph.** Editors choose pictures by drawing on contact sheets. Here the mark is the explanation: a small box is an inside page, a full frame is a cover, a loop round everything is every edition, a line round six prints is the yearly account.

- **The photographs are among the first great ones.** Le Gray's sea, Marville's empty street, Fenton's fruit. At this size nobody reads the page as a template.
- **Two voices only.** The pencil writes prices and nothing else; one plain sans says the rest.
- **Rows share a height, not a width**, as prints on a sheet do. Each frame grows by its own proportions.
- **Brown and yellow.** The colour of the prints is left alone. The only other colour is the pencil, which is also the focus ring, the links that ask for a licence and the chosen row in the form.
- **The form keeps the picture in view.** Choose a recent sale and its photograph stands beside the fields until you send.

## Do not touch

- **`flex-grow` on each `.lic`** is the width divided by the height of its picture. Change the picture, change the number.
- **Where the pencil writes.** Each price sits on the quietest part of its photograph. Every price is repeated in plain text below.
- **No filters on the photographs.** They are not all the same brown and should not be.
- **The handwriting face stays off headings and labels.**

## Photographs

All from The Metropolitan Museum of Art, Open Access, CC0. Cropped to the image and resized. The plate numbers on the page are invented.

| File | Photograph | Photographer | Source |
|---|---|---|---|
| wave.webp | The Great Wave, Sète, 1857 | Gustave Le Gray | https://www.metmuseum.org/art/collection/search/261941 |
| alley.webp | Rue Traversine (from the Rue d'Arras), about 1868 | Charles Marville | https://www.metmuseum.org/art/collection/search/283713 |
| fruit.webp | Still Life with Fruit, 1860 | Roger Fenton | https://www.metmuseum.org/art/collection/search/283087 |
| lamp.webp | Arts et Métiers (Ancien Modèle), 1864 | Charles Marville | https://www.metmuseum.org/art/collection/search/288026 |
| sky.webp | Cloud Study, Paris, 1855–56 | Charles Marville | https://www.metmuseum.org/art/collection/search/286336 |
| rose.webp | Flower Study, Rose of Sharon, about 1854 | Adolphe Braun | https://www.metmuseum.org/art/collection/search/265726 |
| brig.webp | Brig on the Water, 1856 | Gustave Le Gray | https://www.metmuseum.org/art/collection/search/261937 |
| cat.webp | Le Chat Momifié, about 1862 | Charles Marville | https://www.metmuseum.org/art/collection/search/286547 |
| snow.webp | The Ascent of Mont Blanc, 1861 | Bisson brothers | https://www.metmuseum.org/art/collection/search/283137 |

## Motion

None, apart from the browser's smooth scroll to a section, which reduced motion turns off.

## Adapting

1. **Pictures first.** Pick one wide and one upright for the first row, both with a quiet corner for the price.
2. **Marks** are one SVG path per picture in a 100 by 100 box that stretches with the frame. Draw them slightly wrong.
3. **Prices** appear in the pencil, the heading below, the form and the recent sales. Change all four.
4. **The form** sends nothing. Post it from the `submit` handler; the plate list is `PLATES`.
5. **Below 860 px** the prints stack at full width.

## Lineage

- Art direction pass, December 2026. Vector pictures in a green rack that turned from negative to positive were replaced by real photographs; GSAP and Lenis were removed.
