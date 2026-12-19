---
title: Five prints, five regulars
section: testimonials
subject: Coppice Fungi, a fictional mushroom farm growing oyster, king oyster and shiitake on oak sawdust and straw in a disused railway tunnel, quoted by the chefs, grocers and school cook who buy each week's flush.
aesthetic: Five spore prints on an oak-substrate brown ground, each under the cap that made it; fan-shaped gill prints for the oysters, round prints with a stem hole for shiitake and king oyster, every deposit in its species' real colour. Spore-white text and button, cap colours only in the drawings, one soft variable serif.
mode: dark
style: organic
fonts:
  - Fraunces (Google Fonts, variable opsz 9-144, wght 300-700, SOFT 0-100, WONK 0-1, with italics), the only family. Headline at high optical size, weight 500 and SOFT 100 so the serifs go round like a cap's margin; quotes at opsz 24 and SOFT 60; labels at opsz 12; Latin names in the true italic.
js: Opens a native dialog with a validated sign-up for the Monday flush forecast text that confirms in place, closes on Escape, backdrop and both buttons, and returns focus to the opener. With GSAP each cap rises off its print and is carried to its resting place beside it as the entry scrolls in, the headline lines rise once the font is in, and Lenis smooths the scroll.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [mushrooms, farm, fungi, spore-print, food, chefs, grocers, svg, quotes, dialog, form]
use_when:
  - A grower or producer whose buyers are named trade customers (restaurants, shops, schools), and each customer takes a different product.
  - The product has a natural trace or by-product that can stand for it honestly (spore prints, leaf rubbings, wood grain, a seed head) and can be drawn from real forms.
  - Quotes are practical and specific (quantities, delivery days, how the produce keeps) and should read slowly, one at a time.
avoid_when:
  - The quotes are short endorsements with star ratings or logos; the prints need a paragraph under each to be worth their size.
  - More than about six voices. The page becomes a specimen catalogue and the one-scale comparison stops reading.
  - A light, bright brand. Spore prints are white and pale lilac and only show on a dark ground, so the drawing does not survive a mode switch.
---

## Why it works

**The one bold idea: each regular is introduced by the spore print of the mushroom they buy, with the cap set down beside it.** A spore print is what a grower makes to identify a mushroom: the cap rests gills-down overnight and leaves a deposit that maps its gills. Here every quote sits under one. The pink oyster's fan of fine gills with a notch at the off-centre stem, the king oyster's round print with its thick stem hole, the shiitake's close round gills, the small golden oyster, the broad grey oyster. Each print is generated from that species' gill count, cap outline and stem position, and drawn in its real spore colour (pale pink for pink oyster, white for king and shiitake, lilac-grey for the oysters), all at one scale so the sizes compare. The cap that made it lies beside it in its own colour, with a fibrous margin, or the shiitake's cracks and veil flecks.

- **The drawing explains the farm.** The label under each print gives the common name, the Latin name, the substrate (oak sawdust or pasteurised straw), which flush it came from and the date it was printed. A chef learns what they are buying before they read the quote.
- **Quotes from the buyer's side.** Each one is about something a farm can actually promise: how fresh the caps are, kilos a week, flushes getting smaller, a cool box ride, spent straw going to a school garden. Names and roles are plain.
- **Earth for a ground, not black.** The page is #2B231D, the brown of a colonised oak block, chosen rather than a tinted near-black. Text is a spore white (#EDE6DC); attributions and labels are a tint of the ground.
- **One action, low and clear.** "Get Monday's flush forecast" is a spore-white pill under the lede with one line explaining what arrives and when. It is visible on load at 1440 and 390.
- **One soft serif.** Fraunces' SOFT axis rounds the serifs of the headline and quotes so the type has the curled edge of a young oyster cap; at small sizes the opsz axis keeps labels sturdy. The italic carries the Latin names, as a field guide would.

Defaults checked, honestly:

- **1** does not apply: a serif display, but on a dark brown ground with no cream and no terracotta.
- **2** and **5**: the ground is a chosen brown, not near-black, and there is no acid accent; the only light accent is the spore-white button. No eyebrows, no middle-dot meta strings (the labels are sentences), no monospace.
- **4**: no cards. Entries are a print, a label, a quote and a name on the open ground.
- **7**: the italics are Latin binomials inside the labels, a naming convention, not an accent in the headline.
- **8**: only the caps move on scroll. Quotes and labels are never faded or slid in.
- **11**, watched hardest: no glows, halos or spotlights. The prints are flat matte deposits made of gill lines with a slight grain filter; nothing lights the ground.

## Do not touch

- **Real prints.** Oysters print as fans with an off-centre or lateral stem notch; shiitake and king oyster print round with a central stem hole. Do not swap a print for a generic blob or give a species a deposit colour it does not have (shiitake and king oyster are white, pink oyster is pale pink, the oysters are lilac-grey to white).
- **One scale.** All five figures share the viewBox `-108 -98 250 162` and the print sizes are relative to each other. The lede says "all drawn at one scale". Do not scale one figure up to fill its column.
- **Cap rest positions.** Each cap's outer `<g>` holds its resting place beside the print as an attribute transform; the inner `.cap` gets `--x`, `--y`, `--r` and `--px` so CSS under `html.js` can put it back over the print. Change a rest position and change those four values.
- **Works without script.** Without JavaScript, or if a library fails to load (the script removes `html.js` at once), every cap already lies beside its print and the dialog still works.
- **Accessibility.** Each figure's SVG has `role="img"` and an `aria-label` describing the print and the cap. Errors are written under their fields and announced; the confirmation heading takes focus; closing returns focus to the button.

## Motion

House curve: `power3.out` for every entrance and response. Everything is built in `gsap.matchMedia`; with reduced motion the caps are set aside and the prints uncovered by CSS, the headline is visible, and scroll is native with no Lenis.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Cap lifts off its print and is set down beside it | signature | Transform on the inner `.cap` group: a small rise (scale 1.04, `power2.out`), then `x`, `y`, `rotation` and `scale` to rest | Entry's top at 78% of the viewport, once (`ScrollTrigger.batch`) | 0.2s rise, 0.75s carry; entries in a batch 0.16s apart, the first batch 0.35s after load | Caps already at rest |
| Headline lines rise | entrance | TX1 (SplitText lines, masked) | Fonts ready | 0.9s, lines 0.08s apart | Visible |
| Button press | response | MI1, scale 0.97 | `:active` | 0.12s | The same |
| Dialog opens / closes | response / exit | Opacity on one timeline, reversed on close at 1.5x | Button; Not now, backdrop, Escape | 0.26s in, about 0.17s out; stops catching clicks as soon as it starts closing; Lenis stops while open | Instant |

Only transform and opacity animate. The dialog fades without scaling, so a close started mid-open turns back from where it is. Nothing animates layout, and the button is never hidden or delayed.

## Lineage

Round 2 (December 2026), built to fill the organic gap in research/style-gaps.md. The prints and cap outlines were generated once by a seeded script (gill count, alternating gill lengths, cap outline wobble, stem offset per species) and pasted in as static SVG paths.

## Adapting

Change the `:root` tokens first, then the figures. For other species, regenerate or redraw the print from the real gill pattern and print colour and keep every figure in the shared viewBox so the scale holds. Each entry has a figure, a label (common name, Latin name, substrate, flush, date printed), a quote of 40 to 60 words, and a name with a role. Five entries fill a three-column grid with the header in the first cell; four or six also work.

| Token | Role |
|---|---|
| `--substrate` | Page ground, field fill, stem holes and gill lines |
| `--substrate-up` | Dialog surface |
| `--line` | Dialog border |
| `--text` / `--text-soft` | Reading text; labels, attributions and notes |
| `--spore` / `--spore-ink` | Button, focus ring and radio accent; text on it |
| `--print-pink`, `--print-king`, `--print-shiitake`, `--print-golden`, `--print-grey` | Spore deposit colours, only in the drawings |
| `--cap-pink`, `--cap-king`, `--cap-shiitake`, `--cap-golden`, `--cap-grey` | Cap colours seen from above, only in the drawings |
| `--crack` | Shiitake cracks and veil flecks |
| `--error` | Field errors |
| `--font` | Fraunces and fallbacks |
| `--t-xs` … `--t-xl` | Type scale, 14px labels to a fluid 40-76px headline; `--t-quote` 19-22px |
| `--s-1` … `--s-9` | Spacing scale, 4 to 112px |
| `--gutter` / `--container` | Page gutter and 1320px content width |
| `--radius` | The pill button |
