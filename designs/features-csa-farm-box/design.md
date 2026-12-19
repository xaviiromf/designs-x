---
title: Box with the roots still on
section: features
subject: Lowfield Farm, a fictional nine-acre community-supported-agriculture farm on river silt that packs 140 weekly veg boxes from June to November.
aesthetic: A soil-profile drawing of the week's six crops lifted whole, leaves above the ground and real root systems below it, through dark topsoil, brown subsoil and grey rust-mottled silt; dry-silt ground, loam-brown ink, leaf-green actions, one humanist grotesque.
mode: light
style: organic
fonts:
  - Bricolage Grotesque (Google Fonts, variable opsz 12-96, wdth 75-100, wght 300-800), the only family. Headline at wdth 88 / 700 with -0.025em tracking, crop names and h3s at wdth 92 / 650, body at 400 with automatic optical size, amounts and depths with tabular figures.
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

**The one bold idea: the week's box drawn as the bed it came out of, roots and all.** Six crops stand in one slice of the farm's soil, each with the root system its species really makes: potato stolons ending in tubers, a carrot's orange storage root over a fine taproot with short laterals, a Chioggia beet sitting half out of the ground with laterals in two opposite ranks, chard's taproot going deepest of all, a leek's fan of leaves in one plane over a white shank and a tuft of unbranched fibrous roots, and a shallow oakleaf lettuce. Every curve comes from that biology, not from a decorative blob. The roots are drawn by a small growth model (tip growth with gravitropism, laterals emerging behind the tip) and baked into the SVG, so they are there with no script. The depth each one reached (30 to 115 cm) is a fact in the panel and the place the marker stops.

- **The drawing is the feature list.** The six tabs over the plants are the box contents with their amounts ("Potatoes 1.5 kg"). Choosing one shows its panel (amount in your share, sown or planted, lifted, roots reached, one storage or cooking note from the grower) and steps the other crops' roots back so the chosen root system reads on its own. The leaves keep their colour, so the box still looks like a box.
- **The soil is the third feature.** "The ground it grows in" explains the three layers the drawing shows: compost-dark topsoil to 28 cm, brown subsoil that holds water, grey rust-flecked silt below 70 cm where the winter water table sits, and the no-dig change that raised organic matter. The two worm channels in the drawing reach the grey layer because the copy says they now do.
- **Quiet practical features.** How a share works (26 boxes, prices, skipping) and where to collect (three places, days, a line on how) are plain text with hairline separators, no cards or icons, so the drawing stays the only loud thing.
- **Grounded palette.** The page is dry river silt (#D8D2C2), a grey beige chosen from the soil, not cream. Text is dark loam (#2A2117), actions are one leaf green (#34502A). Saturated colour lives only in the crops (carrot orange, beet pink, chard stems).
- **One type family.** Bricolage Grotesque has the slightly irregular, hand-cut warmth of a farm stand's printed sign while staying a working grotesque for amounts and dates; the width axis condenses headings so a long crop name fits its tab.
- **Copy from the member's side.** What is in my box, how much, how do I keep it, where do I collect it, can I skip a week.

Defaults checked: none of 1 to 14 appear. The ground is grey silt rather than cream, there is no serif or terracotta (1); no glows on the soil, which is flat colour (11); the three pick-up places sit in a row of plain text, not identical cards (4).

## Do not touch

- **Real root forms.** Each crop keeps its own architecture and real proportions of depth. Do not replace the generated paths with symmetric decorative roots, and do not draw a crop whose roots you have not looked up.
- **The depth scale.** 3.6 viewBox units per centimetre from the surface at y 150. The gauge, the horizon boundaries (28 and 70 cm), the marker (`SURF + depth * CM` in the script) and each tab's `data-depth` all use it. Change one and change all.
- **Tabs aligned to plants.** From 700px each tab sits over its plant through `--x` (plant x / 960). Below 700px the tabs become a 3 by 2 grid under the drawing and the drawing runs edge to edge.
- **Roots dim, leaves do not.** The selection steps back `.roots` and `.organs` of the other plants to 0.28, never the tops.
- **The drawing works without script.** Roots, organs and the marker are in the HTML; their hidden starting states exist only under `html.js`, which the script removes at once if GSAP or Lenis fails to load. Without libraries the tabs, switch and dialog still work.
- **Accessibility.** The SVG has a title and a description that lists every depth. Tabs follow the ARIA tab pattern (roving tabindex, arrows, Home, End); panels are focusable. The share switch is a real radio group with a visible focus ring. Form errors are written next to their fields and announced; the confirmation takes focus.

## Motion

House curve: `power3.out` for every entrance and response, `none` for root tips (a tip grows at a steady speed). Everything is built in `gsap.matchMedia`; reduced motion shows the grown bed, the dimmed selection and native scroll with no Lenis.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Headline lines rise | entrance | TX1 (SplitText lines, masked) | Fonts ready | 0.9s, lines 0.08s apart | Visible |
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

Round 2 (December 2026), built to fill the organic gap in research/style-gaps.md. The root systems were generated once by a seeded growth model (gravitropism, wiggle, laterals by order, two ranks for beet, distichous leaves for leek) and pasted in as static paths.

## Adapting

Change the `:root` tokens first, then the crops. For another week or farm, regenerate or redraw the plants: keep one plant per box item, real root forms, and recompute each root's `data-d` (start, s) and `data-t` (duration, s) so the bed finishes in under two seconds. Update each tab's `data-depth`, `data-cx` and `--x`, the SVG `<desc>`, and the panels (two dated facts plus roots reached, one practical note of up to about 40 words). Amounts live in `data-full` and `data-half` on the tab and on the panel's `strong`; a scheme with one size can drop the switch.

| Token | Role |
|---|---|
| `--silt` | Page ground, dialog |
| `--silt-deep` | Rules, switch track, panel separators |
| `--ink` | Text |
| `--ink-soft` | Secondary text, a shade of the ground's brown |
| `--leaf` / `--leaf-ink` | Buttons, chosen tab, switch thumb, focus ring, selection; text on it |
| `--topsoil` / `--subsoil` / `--gley` | The three soil layers |
| `--mottle` / `--stone` | Rust mottles in the grey silt, stones in the subsoil |
| `--root` | Roots, gauge, marker and layer names |
| `--foliage`, `--frond`, `--leek`, `--lettuce`, `--lettuce-heart` | Leaves |
| `--carrot`, `--carrot-line`, `--beet`, `--beet-stem`, `--tuber`, `--shank`, `--chard-*` | Crop colours, only in the drawing |
| `--font` | Bricolage Grotesque and fallbacks |
| `--t-xs` … `--t-xl` | Type scale, 13px to a fluid 34-60px headline |
| `--svg-label` | Gauge and marker text in viewBox units (13, or 32 on phones) |
| `--s-1` … `--s-9` | Spacing scale, 4 to 112px |
| `--gutter` / `--container` | Page gutter and 1320px content width |
| `--radius` | 3px on fields and focus rings |
| `--ease` | The CSS twin of `power3.out` |
