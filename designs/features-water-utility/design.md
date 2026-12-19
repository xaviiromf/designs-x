---
title: Water utility features read from the meter
section: features
subject: The customer-service features of Port Ardell Water (fictional), a Canadian city's water utility, shown to a signed-in household (sending a meter reading, reporting or finding a leak, water quality by zone, and payment plans).
aesthetic: Basement-concrete grey and white with one plain grotesk, potable-pipe blue for every action, and the customer's own meter register drawn large as the only object, with white cubic-metre drums, red litre drums and the red low-flow star.
mode: light
style: clean
fonts:
  - Geist, variable wght 400-700 (Google Fonts), the only family. 600 for headings, drum figures and buttons, 500 for errors, 400 for everything else, tabular lining figures on the drums, readings, account and amounts.
js: Draws the meter register as eight drums from one strip each and keeps it in step with the reading field (typing writes over the white drums at once, untyped drums dim). Validates and accepts a reading against the last one with usage per day and a leak warning, runs the leak check on the meter (star turns, red drums move on three litres), looks up water-quality results by postal code, and sets up a payment plan, each with an in-place result and a way back. GSAP rolls the register to the last reading once it comes into view, drives the leak check and the disclosure and result crossfades, and draws the rules between features on scroll; Lenis smooths the page.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [utility, water, public-service, meter-reading, self-service, account, forms]
use_when:
  - A utility or service whose self-service tasks all start from one physical thing the customer owns (a water, gas or electricity meter, a boiler, a parcel locker).
  - Features that are tasks, not selling points, and should work in place rather than link to a portal.
  - A civic or regulated brand that needs to read calm, exact and plain.
avoid_when:
  - The features are marketing benefits with nothing to do; the forms would be props.
  - There is no physical object at the centre of the service, so the meter would be decoration.
  - A dark or loud brand; the section's calm depends on the grey and white ground and a single blue.
---

## Why it works

**The bold idea: the customer's own meter register, drawn large and working.** Every reading, leak check and high-bill question at a water utility comes back to the same object in the basement: a row of number drums under glass, white for cubic metres (the billed units), red for litres, and a small red star that turns whenever any water flows. The section draws that register big, with real drum strips (0 to 9 and round again, shaded top and bottom like a cylinder), and makes it the instrument of the page. When it comes into view it rolls up to the last reading, 01482.316, the right-hand drums turning more times than the left like an odometer settling. When you type your reading, the digits you type replace the white drums at once and the rest dim, so you can check your number against the meter you are looking at. The leak check runs on it too: the star turns and the red drums creep from 316 to 319 litres, which is what a hidden leak looks like with every tap off.

- **One object, the rest in quiet text.** The other three features (leak, water quality, payment plans) are plain rows with a title, two sentences and one or two actions, separated by hairlines that draw in on scroll. Their tools open in place under them.
- **Layout follows what people do.** From 1024px the heading and the three features take five columns on the left, and the reading card takes seven on the right. Where the window is at least 860px tall it stays in view as you work down the left (sticky); in shorter windows it scrolls with the page, and the leak check scrolls the meter into view before it plays. On phones the register follows the heading, at a size that fits 360px.
- **Readings are checked the way a meter reader would.** Lower than the last reading: "Check you're reading the white drums, left to right." More than 999 m³ more: "Check for an extra digit." Accepted readings say what they mean ("45 m³ in 92 days, about 489 litres a day, typical for a home of two or three") and that the next bill will use this reading instead of an estimate. Very high use offers the leak check in the same sentence.
- **Whose pipe is it?** The leak feature answers the first question people have: water in the road or a lawn is the city's (call 311, any hour); inside the house it's yours, and here is how the meter tells you.
- **Results in plain words.** Water quality shows hardness, chlorine, lead and bacteria for the postal code's zone, each with a number and what it means at the kettle or the fridge. Payment plans say the amount, the date and what happens next.
- **One blue, one red.** Potable-pipe blue (`--pipe`, the colour of buried drinking-water pipe) is every button, link and focus ring. Meter red exists only on the litre drums and the star. The ground is concrete grey, not cream.
- **Copy from the customer's side.** "Most of what you'd call us about starts at your water meter", "Fixed a leak and the bill is high?", "A jug in the fridge loses the taste overnight".

**Defaults, reasoned.** The drums carry a top and bottom shade; it is the curvature of a real drum, not a gradient wash (default 4). The reading area is the one white surface with a larger radius on desktop, to hold the meter like a page from the account; the disclosure panels are plain bordered boxes in the left column, not a kit of identical cards. The red low-flow star moves only when the customer asks for the leak check; it never spins on its own (default 14).

## Do not touch

- Without JavaScript the meter still reads 01482.316 (the drum strips and their positions are in the HTML), and the leak steps, the postal-code form and the plan choices are open, each form with a line saying it needs JavaScript and how to do it by phone. The script closes the panels at start (`html.ui:not(.booted)` hides them until then, so nothing jumps). The disclosure buttons and "Show me on the meter" are hidden only when the head script's `ui` class is missing.

- The drum strip: eleven cells, 0 to 9 and a second 0, moved by `translateY(-position × 100 / 11 %)`. Positions above 10 wrap, so a roll can turn a drum several times. `place()` is the only writer; script and motion both go through it.
- Typing changes the drums at once and never animates (it is a keyboard change). The roll plays once, on first view, and not if someone has started typing.
- White drums are cubic metres and the only ones the reading field takes; red drums are litres. Keep that split in the drawing, the labels and the field's label.
- `--meter-red` is for the litre drums and the star only; `--pipe` is for actions only.
- Every form handles `submit` in script, shows its result in place with focus on it, and has a way back ("Send a different reading", "Look up another postal code", "Change or cancel this plan").
- The register is `aria-hidden`; the figure's hidden caption and the live caption under the meter carry its reading and the leak result in words.

## Motion

Ease family: expo.out for the register and the scroll rules, power3.out for arrivals, power2.in only on short exits, linear (`none`) for the leak check because it stands for steady flow.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Register rolls to the last reading | signature | odometer roll (per-drum turns, all stopping together) | The register at 95% of the viewport, once | 1.05s expo.out; drums turn 0, 0, 0, 0, 1, 1, 2 and 3 extra times from left to right, so the figures are readable well before the tail ends | Shows 01482.316 |
| Typing a reading | response | §2.0 keyboard rule | `input` | Instant; untyped drums dim to 30% | Instant |
| Leak check on the meter | response (demonstration) | rotation and drum roll | "Show me on the meter" (click) | star +720° and the litre drum through three litres, 3s linear, scrolling the meter into view first if it is out of view; pressed again mid-run, the drum continues from where it is. It is a simulation of ten minutes the visitor asked to watch, so it is longer than a response; from the keyboard it jumps to the end state. The caption says it is an example, not a reading of their meter, and closing the panel puts the litres back to the last reading | End state at once: star turned, 319 litres, same caption |
| Disclosure opens | response | NV3-style panel | "Check your home", "Look up your zone", "Choose a payment plan" | content rises 8px and fades in, 0.22s power3.out; Enter or Space shows it at once | Instant |
| Disclosure closes | exit | §2.0 | The same button; Escape inside the panel | 0.14s power2.in, `pointer-events: none` from the start; reopening mid-close reverses from where it is | Instant |
| Form gives way to its result, and back | response | crossfade | Valid submit; "Send a different reading", "Look up another postal code", "Change or cancel this plan" | out 0.08s, in 0.16s with a 6px rise (0.24s in all); focus moves to the result, or back to the field or chosen plan, as soon as it is visible; Enter in a field swaps at once | Instant, same focus |
| Rules between features | entrance | SC16 | Each at 90% of the viewport, once | scaleX from the left, 0.7s expo.out, stagger amount 0.2 | Drawn |
| Buttons | response | MI1 | Press, hover | scale 0.97 while pressed; colour 0.15s | Colour only |

Lenis runs on `gsap.ticker` with `autoRaf: false` and is resized after every disclosure or result swap. All behaviour lives outside `gsap.matchMedia`; without the CDN, or with reduced motion, the register shows the last reading, every tool works and every change is instant.

## Lineage

Round 2 (December 2026), built to fill the clean gap in research/style-gaps.md (no clean features section existed). The meter first sat below the heading on the left, under the fold at 1440 × 900; it moved to the right column so the bold idea is on the first screen.

## Adapting

1. **Another meter.** `LAST` holds the last reading; the register has five white and three red drums. For a gas or electricity meter, change the drum count in the HTML, `digitsOf()`, the `TURNS` array (one entry per drum) and the labels. Keep the strip and `place()` as they are.
2. **Your service area.** `ZONES` is keyed by the first three characters of a Canadian postal code; swap the key and the validation pattern for ZIP codes or postcodes.
3. **Plans and amounts.** `PLANS` returns each confirmation; the amounts also appear in the plan labels. Replace the submit handlers with real calls and keep the in-place result and the way back.
4. **Copy.** Keep the feature descriptions to two sentences and one or two actions; the right column is the place for depth.
5. **Sizes.** `--dh` and `--dw` set the drum size at each breakpoint; the figures are 62% of the drum height. At 360px the register is about 250px wide.

| Token | Role |
|---|---|
| `--concrete` | Page background |
| `--sheet` | Reading card, panels, fields, white drum faces |
| `--ink` | Text, the register's frame, dark drum figures |
| `--ink-2` | Secondary text (6.6:1 on concrete) |
| `--rule`, `--rule-strong` | Hairlines; field borders (3.7:1 on white) |
| `--pipe`, `--pipe-dark`, `--pipe-tint` | Actions, links and focus; their hover; open disclosures, chosen plan and selection |
| `--face`, `--bezel` | The meter face and its ring |
| `--meter-red` | Litre drums and the low-flow star only |
| `--warn` | Errors and the high-use warning (7.4:1 on white) |
| `--font` | Geist with system fallbacks |
| `--fs-xs` … `--fs-xl` | 13px meter labels, 15px meta and forms, 17px body, 22px feature titles, fluid heading |
| `--s-1` … `--s-9` | Spacing scale, 4px to 96px |
| `--gutter`, `--max` | Page gutter (20px, 40px from 1024px) and content width (1320px) |
| `--dh`, `--dw` | Drum height and width (40 × 26px on small phones up to 88 × 58px from 1280px) |
| `--radius` | Buttons, fields and panels (6px) |
