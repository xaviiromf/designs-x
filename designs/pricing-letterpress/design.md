---
title: Names pressed into the sheet
section: pricing
subject: An interactive quote builder for wedding invitations and business cards at Quarry Lane Press, a fictional letterpress print shop.
aesthetic: "A letterpress card enlarged until it runs off the window. Two names in Fell type are pressed into white cotton under light from the top left, the near edge of the card shows its painted gold, and the order form sits on a field of navy ink."
mode: light
style: handmade
fonts: 
  - IM Fell English, roman and italic (Google Fonts), for the pressed names, the legends and the total. The digital face keeps the rough edge of the old punches, which is what an enlarged impression looks like.
  - Work Sans 400 and 600 (Google Fonts), everything else, tabular numerals in the docket
js: "Reads the form, recalculates the itemised quote and updates the card: one ink per word, an SVG filter whose distances come from the bite depth, the paper face and grain, the edge thickness and colour. On submit it opens a modal confirmation with the quote, a way back and a mailto link, and sends nothing."
libraries: []
tags: [quote-builder, configurator, interactive, svg, print, letterpress, stationery, itemised, form]
use_when:
  - The price is built from a few physical choices (material, thickness, finish, colour count) and the buyer cannot see what they are paying for in a flat mock-up.
  - Craft or manufacturing businesses that quote per job, such as letterpress, foil, bookbinding, screen print, laser cutting, signage, packaging, bespoke paper goods.
  - You want an itemised quote, so people can see what each choice costs, rather than a headline price.
avoid_when:
  - Fixed plans or subscription tiers with no configuration. Use a plan table.
  - The product has no meaningful physical section, or more than about six choices. The drawing stops explaining.
  - A checkout flow that needs payment, addresses or files. This is a quote step only.
---

## Why it works

**The bold idea: you see the bite.** The names are printed at about forty times their size on a sheet that bleeds off three sides. The near wall of every letter throws a shadow over the inked floor, the far wall catches light, and the paper gives way around it. Choose Kiss and the shadows go; choose Blind and only the shadows are left.

- **One scale for everything.** Type size, bite depth and paper thickness share the same millimetres (`TYPE_MM`), so the gold edge at the foot of the sheet gets thinner with 300gsm and doubles, in two layers, with duplex.
- **Every option changes the card.** Inks go word by word, the paper changes face colour, the edge takes its paint. The buyer sees what each price line is for.
- **White above, ink below.** The sheet is the lit object. The form is a flat navy field, with the docket as the only other piece of paper.
- **The total is set in Fell.** Its old-style figures are the one flourish in the form.
- **On phones the card comes along.** When the big card has scrolled away, the whole of it returns small at the top of the screen, names on one line, with the running price and the edge, and it changes with every choice.

Contrast: white on navy 13:1, tint on navy 8:1, rubine on paper 6.9:1, secondary on paper 7:1.

The grain in `img/cotton.webp` is a seamless tile generated for this page (paper relief and fibres lit from the top left), not a photograph.

## Do not touch

- Light comes from the top left in the filter, in the grain and in the sheet's gradient. Change one, change all three.
- The filter runs only when an option changes. Do not animate it.
- `price()` works in cents and has an assertion for the default quote.
- The warning for deep impression on 300gsm stays in words above the form.
- Native radios and checkboxes, 44px rows, a real dialog with focus return.

## Lineage

Art direction pass, December 2026.

## Adapting

1. Change the `:root` tokens. Keep the form field dark enough for the white sheet to read as the lit object.
2. Replace the content tables in the script: `JOB` (quantities, prices in cents, the printed `line` and `whose` names it), `PAPER` (caliper in mm, face colour, label), `BITE` (depths in mm), `INK`, `EDGE`, `BACK`, `PLATE` and `EDGE_SETUP`. `TYPE_MM` is the real type size the enlargement stands for. The static HTML shows the default quote so the page reads correctly before the script runs; update those numbers too.
3. For another craft, keep the idea of the finished surface seen very close. Embossing reverses the filter's offsets; foil replaces the ink fill with a metal gradient. Rewrite `setLine()` and `bite()` and leave the rest.
4. Copy length: option names should stay short (weight or name only) with detail in the description line, because the price column takes the right edge. Docket labels should fit one line at about 300px.
5. Layout: at 1180px and wider the form has four tracks: product and quantity (`--col-a`, 12.5rem) | paper and impression | inks and edges | the sticky docket (1.15fr). Below that it is two columns with the docket beside inks and edges. On phones it is one column (`.col` becomes `display: contents`, so one `--s-6` gap governs every fieldset) with the small card pinned at the top. Cut options, not columns: paper sizes, foil, envelope liners and a printed back are real upsells, but they would dilute the drawing. Add them as further fieldsets only if each one changes the drawing.
6. Replace the placeholder `proofs@quarrylane.example` (the dialog's `mailto:`) with the shop's address. To send the request to a real endpoint, `fetch` it from the `submit` handler and open the dialog on success; never give the form an `action`, so the file stays safe inside an iframe. Keep the button label "Request a proof".
7. Fonts load with `display=swap` and no metric-matched fallback. The names are fitted to the sheet again when Fell arrives.

| Token | Role |
|---|---|
| `--bed, --bed-2` | Navy ink field and the shadow of the card on it |
| `--sheet` | Card face, set by the script from the chosen paper |
| `--paper` | Docket, dialog, light text and controls |
| `--ink, --ink-2` | Text and secondary text on paper |
| `--tint` | Secondary text and control outlines on navy |
| `--rubine` | Total and button |
| `--t, --edge, --back` | Set by the script: edge thickness, edge paint, duplex back colour |
| `--sticky-h` | Set by the script on phones: height of the small card, for scroll padding |
| `--f-display, --f-text` | IM Fell English, Work Sans |
| `--t-sm to --t-xl` | 15, 17, 28, 25 and 60px |
| `--s-1 to --s-9` | 4 to 112px |
| `--side` | Side margin, 16 to 56px |
