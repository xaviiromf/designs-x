---
title: Name cut in slate
section: nav
subject: The header and menu for Plas Ogwen (fictional), a twelve-room hotel in the 1868 quarry manager's house above Bethesda, Gwynedd, shown over a one-page site with its rooms, dining room, history and a reservation request.
aesthetic: One material, Penrhyn heather slate. A riven purple-grey ground with a faint cleft grain, the house's name cut into it as V-cut inscriptional capitals that catch the light from the upper left, and every other mark in the header (the current section, the bar's lower edge) cut as a fine groove. Marcellus for what is carved, Hanken Grotesk for what is read; no accent colour.
mode: dark
style: refined
fonts:
  - Marcellus (Google Fonts). The cut name, nav labels and buttons (uppercase, +0.14em), headings at +0.01 to +0.03em. Only one weight exists, which suits carved letters.
  - Hanken Grotesk, variable wght 300-600 (Google Fonts). Body at 420 weight, 17px/1.7, +0.012em, because pale text on a dark ground reads thinner and tighter.
js: Cuts the house's name into the header on load one letter at a time (a stepped clip-path over an SVG lighting filter), then contracts it into the bar as you scroll the first 200px; keeps one current section from an IntersectionObserver and cuts a groove under its link while the previous groove fades; opens the rooms panel (wide screens) and the menu (narrow) as one reversible 0.22s timeline, instant from the keyboard, with Escape, outside click and focus-out closing and Lenis stopped while either is open; glides in-page links and moves focus to the heading; validates the reservation request and shows it back with a mailto link and a way to change it.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [header, sticky, logo-compaction, section-spy, dropdown, mobile-menu, hotel, slate, inscription, wales, reservation-form]
use_when:
  - A small hotel, inn, restaurant with rooms or any house whose name is its brand, where the name deserves to be set large once and then step aside.
  - The brand has a material that marks can be cut into (stone, slate, wood, brass), so the logo and the current-section mark can be made the same way.
  - A one-page site with three or four sections and one call to act (reserve, book, enquire), on phones and wide screens.
avoid_when:
  - Brands that need colour to sell (family resorts, festivals). The design has no accent by intent; it lives on one material.
  - More than four header links or a deep site map. The bar is split around the name, two links a side.
  - A logo that is not a short word or two. The cut name is set text; a long name or a pictorial mark will not read as an inscription.
---

## Why it works

**The bold idea: the house's name is cut into the slate.** At the top of the page "PLAS OGWEN" sits large and centred under the bar, as inscriptional capitals cut into a slate lintel, and on load it is cut one letter at a time at a steady chisel pace. The letters are real text drawn through an SVG lighting filter: the glyphs' alpha is blurred into a groove, lit by a distant light from the upper left (`azimuth 235`, `elevation 38`) with a negative surface scale so it reads as cut in, not raised, and toned into the pale grey of freshly cut slate. Welsh slate letter-cutting is a living craft in Gwynedd, and the house is built of the slate it looks out on, so the logo is made the way the house would make it. As you scroll the first 200px the name contracts into the bar's centre. It is the only large thing in the header.

- **Every mark in the header is cut the same way.** The current section's link carries a 2px groove (a shadow line over a lit line), and when the section changes the new groove is cut left to right in 0.4s at constant speed while the old one fades, as if filled with dust. The bar's lower edge, the room-panel's edge and the history's timeline are the same groove. Hover shows only a dotted setting-out line, the carver's guide for where a cut would go.
- **Restraint carries the luxury.** One material, no accent colour, wide margins (`--margin` up to 120px), body copy capped at 34rem, Marcellus at only one weight, and buttons as flat slate-dust slabs with no radius and no shadow. The only texture is a faint cleft grain at 32% opacity under everything, never enough to change contrast.
- **The rooms are named by slate size, and drawn to it.** Welsh quarries named their roofing-slate sizes after ranks of nobility, from Empress (26 × 16 in) down to Lady (16 × 8 in). Eleven rooms take those names, largest and dearest first, and each is drawn at its slate's true proportion, 2.4px to the inch, with its two nail holes. The twelfth room, the old wages office, has no slate and a dashed ring says so. The rooms panel lists all twelve with prices, so the header answers "which room, and how much" without leaving the bar.
- **Structure is information.** The history is an ordered list of real years (1868, the 1900 to 1903 strike, 1964, 2019) on one cut line. Hero facts and dining facts are `dl`s. No eyebrows, no numbered markers that are not a sequence, no arrows.
- **Copy from the guest's side.** Prices for two with breakfast, one sitting at 7pm, Bangor station 15 minutes by taxi, a drying room for wet boots, closed in January while the roof is checked. The form says what happens next and that nothing is sent until you email it.
- **Behaviour does not depend on motion.** Section spy, panels, anchors, the compact header and the form all run outside `gsap.matchMedia`. Under reduced motion or with the CDN blocked the name is shown cut, the header switches between its two states at 24px of scroll with no travel, and every panel opens at once.

### Defaults, reasoned

- **Default 2 (near-black with one acid accent)** is avoided: the ground is a chosen heather slate (`#2F2A35`), not a tinted near-black, and there is no accent at all.
- **Default 5 (tracked caps)**: the nav labels and buttons are tracked capitals because they are set in an inscriptional face that is cut, not printed; there are no eyebrows above headings and no meta strings joined by middle dots.
- **Default 3 (broadsheet hairlines)**: rules appear only between list rows and as the cut grooves, never as dense column dividers, and the page is mostly open space.

## Do not touch

- **The groove on Reserve.** The header's Reserve button carries a `.cutline` like the links; it is absolutely placed inside the button, so the positioning rule for the button's label is `.btn > span:not(.cutline)`. A plain `.btn > span` outranks `.cutline` and collapses the groove to nothing on the one section that is the call to act.
- **The cut filter.** `#vcut`: blur 2.2, diffuse lighting with `surfaceScale -6`, light from 235° at 38°, then a linear tone map into slate greys. A positive surface scale embosses the letters instead of cutting them. Raising the blur past about 3 rounds the groove into a pillow.
- **The name is text.** `#markText` stays a `<text>` element in Marcellus with `letter-spacing 16` in a 1000 × 140 viewBox. The script reads each letter's extent (`getExtentOfChar`) to step the clip, so changing the name needs no code change, only a check that it fits the viewBox.
- **Header geometry.** The name is laid out at its large size (`--mark-w`, `--mark-top`) and scaled down into the bar (`--mark-s`, `--mark-up`) so it never rasterises from small to large. `--mark-up` is the distance from the large name's centre to the bar's centre: `bar-h / 2 - (mark-top + mark-w × 0.07)`. Change the four tokens together, per breakpoint.
- **Frequency rules.** Panels open in 0.22s and close by reversing the same timeline at 1.5× (about 0.15s); a keyboard open or close is instant (`event.detail === 0`, Escape); a closing panel stops catching clicks at once (`.is-closing`). Slow, exact motion belongs only to the load cut and the scrubbed compaction.
- **Calls to action are never hidden.** Reserve and the hero buttons are visible from first paint; only the name and the hero copy animate in.
- **Accessibility wiring.** Rooms and Menu are buttons with `aria-expanded` and `aria-controls`; each panel follows its button in the DOM, so Tab walks into it; focus leaving a panel closes it; Escape closes and returns focus. The current section is `aria-current="true"` on every link that points at it. The name link has its own focus ring around the large name.
- **Contrast.** Dust on slate 11.5:1, weathered dust 6.6:1 on slate and 5.7:1 on the panel slate, field edges 3.9:1, error text 8.1:1. The cut name is a logo; its pale faces pass the contrast probe against the ground.

## Motion

One ease family: power3.out for arrivals and responses, linear for anything a chisel does (the cut name, the section groove) and anything scrubbed. Everything runs in one `gsap.matchMedia` with `motion` and `reduce`. Lenis (`lerp .09`, `autoRaf: false`, `anchors: false`) runs on `gsap.ticker` with `lagSmoothing(0)` and stops while a panel is open. Cleanup kills the panel timelines (made in handlers, so not reverted by matchMedia), clears their inline states, destroys Lenis and puts the class-based compact header back. Technique codes refer to `research/motion-techniques.md`.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The name is cut, letter by letter | signature | LD4 adapted (stepped clip-path over a lit SVG) | Load, t=0.35 | each letter 0.085s linear, 0.025s between letters, about 1s for PLAS OGWEN | Shown cut |
| Hero heading, lede and facts settle | entrance | LD8 | Load, t=0.5 | opacity and 14px, 1.1s power3.out, 0.12s apart (readable by about 0.4s) | Visible |
| Name contracts into the bar | entrance (scrubbed) | NV2 + LD5 adapted | Scroll 0 to 200px | scale 1 to `--mark-s`, y to `--mark-up`, ease none; bar ground fades in from 120px | Switches at 24px, no travel |
| Current-section groove is cut | response (scroll) | SC16 + NV6 | IntersectionObserver band at 40 to 45% | new groove clip-path wipe 0.4s linear (vertical in the phone menu); old groove fades 0.25s | Groove switches |
| Timeline groove runs down the years | entrance (scrubbed) | SC16 | `.years` from top 70% to bottom 60% | scaleY 0 to 1, ease none | Drawn |
| Rooms panel and menu open | response | NV3 / NV1, short band | Click; Enter or Space opens at once | clip-path from the top edge with opacity .4 to 1, 0.22s power3.out; rows 0.2s, stagger amount 0.06 | Instant |
| Rooms panel and menu close | exit | Timeline reversed | Click, outside press; Escape and focus-out close at once | 1.5× reverse, about 0.15s, pointer events off at once | Instant |
| Link hover and focus | response | HV2 variant | Hover (fine pointers), focus-visible | colour 0.2s, dotted setting-out line fades in 0.2s | The same |
| Room names in the panel | response | Text nudge | Hover (fine pointers) | name 4px right, price to full colour, 0.2s | The same |
| Buttons | response | MI1 | Hover, press | slate veil 12% in 0.2s; press scale 0.98 in 0.12s | The same, no scale |
| Anchor glide | response | NV6 | Any in-page link with a pointer (from the keyboard, `event.detail === 0`, it jumps with `immediate: true`) | `lenis.scrollTo`, `min(1.6, 0.8 + distance / 5000)`s, cubic out, then focus the heading; spy locked to the target | Instant jump, same focus |
| Form result | response | Crossfade | Valid submit, Change the request | opacity 0.3s | Instant |

## Lineage

Round 2 (December 2026), built to fill the `refined` gap in research/style-gaps.md. One of three designs that define the style: dark, detailed, one material, the brand's name as the cut object.

## Adapting

1. **Name and material.** Change `#markText` and the `<title>`. For stone, keep the filter and shift the tone map's intercepts toward the stone's cut colour; for wood or brass, lower `surfaceScale` to about -3 and warm the tones. Keep the ground and `--slate-2` as one material in two finishes.
2. **Sections.** Keep `ORDER`, the section ids and the `data-spy` attributes in step; every section needs `min-height` above the spy band (56svh here). Two links a side of the name fit from 900px; below that the Menu panel lists them.
3. **The rooms panel** is generated content: twelve links in three columns. For fewer items use two columns; for a non-hotel, list what people choose between (treatments, tables, tours).
4. **Retiming.** The cut pace is the `.085` and `.025` in the load timeline; compaction is the 200px `end`. Panel timings live in `tlFor()`. To remove the cut, delete the load timeline and the `html.js .mark__cut` rule.
5. **Stack translation.** Measure nothing per frame: the large and compact states are tokens. Keep the panel's inert-by-`hidden`, focus-out and Escape rules, and run Lenis on the GSAP ticker.

| Token | Role |
|---|---|
| `--slate` | Riven slate: page ground |
| `--slate-2` | Dressed slate: panels, menu, dining card, result |
| `--slate-3` | Shadow side of a cut: grooves, field wells |
| `--dust` | Fresh-cut dust: text, primary buttons, focus, selection |
| `--dust-2` | Weathered face: secondary text, idle links, lit side of grooves |
| `--edge` | Field and ghost-button edges, setting-out line |
| `--lip` | Row rules and the lit lip of the bar's edge |
| `--fault` | Form errors, always with text |
| `--f-cut`, `--f-text` | Marcellus for cut and display, Hanken Grotesk for reading |
| `--t-xs` … `--t-h1` | Type scale 13, 15, 17, 21px, then three clamps for card, H2 and H1 |
| `--s-1` … `--s-10`, `--margin`, `--max`, `--measure` | 4px spacing scale to 168px, side margin up to 120px, 1120px content, 34rem measure |
| `--ease`, `--dur-press`, `--dur-ui` | power3.out, 0.12s press, 0.2s responses |
| `--bar-h`, `--mark-w`, `--mark-top`, `--mark-s`, `--mark-up` | Bar height and the cut name's large size, position, compact scale and travel |
