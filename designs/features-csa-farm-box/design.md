---
title: Box with the roots still on
section: features
subject: Lowfield Farm, a fictional nine-acre community-supported-agriculture farm on river silt that packs 140 weekly veg boxes from June to November.
aesthetic: "A clear sky, then soil down to river gravel; then the same sky again, with the same six crops lifted and packed in a crate. Roots a metre deep, running off the right edge; crop names in a round-shouldered slab; text in chalk white on earth."
mode: light
style: organic
fonts:
  - "Solway 700-800 (Google Fonts): title, crop names, headings"
  - "Mukta 400-700 (Google Fonts): text, amounts, depths"
js: Runs the crop tabs (click, arrow keys, Home and End) that swap the crop panel, dim the other crops' roots and move a depth marker to the chosen root tip; a full or half share switch that rewrites every amount; a native dialog with a validated "hold a share" form that confirms in place. With GSAP it grows every root from its crown at the speed and start time the growth model baked into the drawing, rises the headline lines and runs Lenis.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [farm, csa, vegetables, soil, roots, subscription, svg, tabs, growth, dialog, form]
use_when:
  - A grower, farm shop, market garden or veg-box scheme whose features include what is in season now and how the produce is grown.
  - The product changes week by week and the page should show the actual batch (this week's box, this month's harvest) rather than a generic list of benefits.
  - You want one drawn visual that carries information (root depth, soil layers) and a small set of plain practical features beside it (how the subscription works, where to collect).
avoid_when:
  - The produce is not grown in soil (hydroponics, mushrooms, fish), or the business does not grow what it sells. The drawing would be a costume.
  - More than about eight items in a batch. The bed gets too narrow on phones and the tabs stop lining up with their plants.
  - A dark or high-tech brand; the idea depends on earthy light grounds and natural colour.
---

## Why it works

**The bold idea: the page is the ground.** Above the line there is only sky, a title and leaves. Below it everything is soil, down to the gravel of the old beck, and the week's six crops hang into it with the root system each species really makes.

- **The drawing is the feature list.** The six names over the plants are the box contents with their amounts. Choosing one lights its roots, draws a line at the depth they reached and sets its name large in the soil with sowing, harvest and kitchen notes.
- **The profile is told twice.** Growing, then lifted: under the gravel the sky opens again on a crate holding exactly what the share holds (four leeks, five carrots of the kilo, six beets, one bunch of chard, two lettuces, potatoes in their bag), beside the two prices. Choosing the half share empties half of it. Collection points sit in the topsoil and the farm's address in the subsoil.
- **The layers do the background's work.** Dark topsoil to 28 cm, brown subsoil to 70 cm, blue-grey silt with rust flecks under it. The text beside them reads on all three.
- **Vegetables keep their colour.** Beet pink, carrot orange, potato yellow against the earth are the only bright notes, and they are the product.
- **Solway** has the soft, swollen slabs of lettering painted on a farm gate. Mukta stays out of its way.
- **On a phone the drawing is wider than the screen** and slides to the crop you choose, so roots stay large.
- **Copy from the member's side.** What is in my box, how much, how do I keep it, where do I collect it, can I skip a week.

## Do not touch

- **Real root forms.** Each crop keeps its own architecture and real proportions of depth. Do not replace the generated paths with symmetric decorative roots, and do not draw a crop whose roots you have not looked up.
- **The depth scale.** 3.6 viewBox units per centimetre from the surface at y 150. The gauge, the horizon boundaries (28 and 70 cm), the marker (`SURF + depth * CM` in the script) and each tab's `data-depth` all use it. Change one and change all.
- **The crate reuses the bed.** Its vegetables are `<use>` copies of the plants above (`#top-leeks`, `#one-beet` and so on) with their colour tokens varied; anything marked `full-only` leaves with the half share.
- **Tabs aligned to plants.** From 700px each tab sits over its plant through `--x` (plant x / 960). Below that the tabs are a 3 by 2 grid and `--at` slides the 170vw drawing to the chosen plant.
- **One ground line.** `--ground` is computed from `--draw`, so the title block, the panel and the drawing share the surface at every width. The `.soil-on` group carries the layers left of the drawing and down past it.
- **Roots dim, vegetables do not.** The selection steps back the `.roots` of the other plants to 0.42, never the tops or the vegetables.
- **The drawing works without script.** Roots, organs and the marker are in the HTML; their hidden starting states exist only under `html.js`, which the script removes at once if GSAP or Lenis fails to load. Without libraries the tabs, switch and dialog still work.
- **Accessibility.** The SVG has a title and a description that lists every depth. Tabs follow the ARIA tab pattern (roving tabindex, arrows, Home, End); panels are focusable. The share switch is a real radio group with a visible focus ring. Form errors are written next to their fields and announced; the confirmation takes focus.

## Motion

House curve: `power3.out` for every entrance and response, `none` for root tips (a tip grows at a steady speed). Everything is built in `gsap.matchMedia`; reduced motion shows the grown bed, the dimmed selection and native scroll with no Lenis.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 (SplitText lines, 14% and opacity) | Fonts ready | 0.9s, lines 0.08s apart | Visible |
| Lede settles | entrance | Opacity | Fonts ready, +0.25s | 0.5s | Visible |
| Roots grow from the crowns | signature | SC16-style line draw (`stroke-dashoffset` on `pathLength="1"`), one timeline | Drawing's top at 82% of the viewport, once; jumps to the end if scrolled past | Each root starts when its parent's tip passes the branch point and draws at its order's tip speed; about 1.7s for the whole bed, deepest chard root last | Grown |
| Carrot, beet, tubers and leek shank swell | signature (part) | Scale 0.35 to 1 from the crown or centre, with opacity | With their roots | 0.55s | Visible |
| Other crops' roots step back, depth marker appears | entrance | Opacity | Growth complete | 0.2s, marker 0.3s | Dimmed, marker shown |
| Choose a crop | response | Opacity on roots, marker `y`, panel opacity | Click or tap; arrow keys, Home, End | 0.2s dim, 0.25s marker, 0.18s panel. Keys: marker and panel change at once, only the dim fades | The same, no travel |
| Tab underline | response | `scaleX` from the left | Hover (fine pointer) to 45%; chosen to 100% | 0.2s | The same |
| Share switch | response | Thumb `translateX`, amounts flash from 0.25 opacity | Pointer change | 0.2s | Keys move the thumb at once |
| Buttons press | response | MI1, scale 0.97 | `:active` | 0.12s | The same |
| Dialog opens / closes | response / exit | Opacity on one timeline, reversed on close at 1.5x | Button; Close, Not now, backdrop, Escape | 0.26s in, about 0.17s out; stops catching clicks as soon as it starts closing; Lenis stops while open | Instant |
| Confirmation | response | Opacity | Valid submit (pointer) | 0.2s | Instant |

Property exception: root growth tweens `stroke-dashoffset` on thin SVG paths, which is paint-only (the same properties DrawSVG would animate), runs once for about 1.7 s on thin paths and is never scrubbed. Plant and organ dimming is opacity. Nothing animates layout.

## Lineage

Second look, December 2026: the plain text blocks under the drawing became the gravel layer, the packed crate, the collection points and a footer.
Art direction pass, December 2026: the framed soil panel on beige became the page itself, sky above and earth to the end; crop names grew, the pill switch became a plain one.
Round 2 (December 2026), built to fill the organic gap in research/style-gaps.md. The root systems were generated once by a seeded growth model (gravitropism, wiggle, laterals by order, two ranks for beet, distichous leaves for leek) and pasted in as static paths.

## Adapting

Change the `:root` tokens first, then the crops. For another week or farm, regenerate or redraw the plants: keep one plant per box item, real root forms, and recompute each root's `data-d` (start, s) and `data-t` (duration, s) so the bed finishes in under two seconds. Update each tab's `data-depth`, `data-cx` and `--x`, the SVG `<desc>`, and the panels (two dated facts plus roots reached, one practical note of up to about 40 words). Amounts live in `data-full` and `data-half` on the tab and on the panel's `strong`; a scheme with one size can drop the switch.

| Token | Role |
|---|---|
| `--sky`, `--ink`, `--ink-soft`, `--leaf` | Above ground: air, text, secondary text, focus and chosen crop |
| `--chalk`, `--chalk-line`, `--root` | In the soil: text, hairlines, living roots |
| `--paper` | Dialog |
| `--draw`, `--ground` | Drawing width on desktop and the ground line derived from it |
| `--font-display`, `--font` | Solway, Mukta |
| `--t-xl`, `--t-crop` | Title and the two lower headings, chosen crop name |
| `--topsoil` / `--subsoil` / `--gley` | The three soil layers |
| `--mottle` / `--stone` | Rust mottles in the grey silt, stones in the subsoil |
| `--foliage`, `--frond`, `--leek`, `--lettuce`, `--lettuce-heart` | Leaves |
| `--carrot`, `--carrot-line`, `--beet`, `--beet-stem`, `--tuber`, `--shank`, `--chard-*` | Crop colours, only in the drawing |
| `--svg-label` | Gauge and marker text in viewBox units (13, or 32 on phones) |
| `--s-1` … `--s-9` | Spacing scale, 4 to 112px |
| `--gutter` / `--container` | Page gutter and 1320px content width |
| `--radius` | 3px on fields and focus rings |
| `--ease` | The CSS twin of `power3.out` |
