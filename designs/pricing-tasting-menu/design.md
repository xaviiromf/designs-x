---
title: The service, plate by plate
section: pricing
subject: Menus and prices for Zout (fictional), a twenty-seat tasting-menu restaurant on the Kraanlei in Ghent with three lengths of one weekly menu, wine and zero-alcohol pairings, a per-guest deposit and a booking request.
aesthetic: One material, the restaurant's celadon-glazed porcelain. A pale celadon ground, the week's courses drawn as empty porcelain plates from above at one scale and in order of service, and a menu card's green-black ink set in EB Garamond only. No accent colour, no shadows, no radius.
mode: light
style: refined
fonts:
  - EB Garamond, variable wght 400-600 with italic (Google Fonts). The only family. H2 400 at clamp(38px, 5vw, 60px) and -0.01em, course names 400 at 20px, notes and labels in italic at 15px, prices with lining tabular figures, buttons 500.
js: Reads the length, pairing and guest count, marks the courses that length leaves out (their plates become dashed empty places and their note says which meal skips them), updates the pairing prices, the bill, the deposit and the next eight service dates for that length (skipping the Christmas closure); validates the booking request and shows it back with a mailto link and a way to change it.
libraries: []
tags: [tasting-menu, restaurant, fine-dining, menu-lengths, wine-pairing, deposit, booking-form, porcelain, drawn-objects, ghent]
use_when:
  - A product sold in a few lengths or sizes of the same thing, where seeing what the shorter one leaves out matters more than a feature grid (tasting menus, course series, retreat lengths, guided walks).
  - A quiet, premium brand that wants prices stated plainly beside one drawn object, with no badges or highlighted "best value" tier.
  - Bookings that take a deposit and a date, and confirm by email rather than at checkout.
avoid_when:
  - Subscriptions or tiers that differ in features rather than in quantity of one sequence. Use a comparison table.
  - More than about twelve items in the sequence. The list stops reading as one service.
  - Brands that need colour or photography of the product to sell; this design shows the dishes only as their plates.
---

## Why it works

**The bold idea: the menu is drawn as its plates, from above, at one scale and in the order they arrive.** Eleven courses run down the page as eleven pieces of white porcelain on a celadon ground: a 10 cm shell dish for the oyster, 12 cm bowls, 21 cm plates, the two 27 cm plates of the mains. Choosing a length does not hide courses or grey out a table row. The plates that length does not serve leave a dashed ring where they would have been set down, the course name drops to the secondary ink, and its note changes to "Not served at lunch" or "Not served at lunch or dinner". The page says the house's rule in one line, "A shorter menu leaves courses out; it never makes a plate smaller", and the drawing proves it.

- **Refinement from restraint.** One material (porcelain and its glaze), one family (EB Garamond, the face of printed European menu cards), one ink, no accent, no radius and no shadow. Wide margins (`--margin` up to 128px), long quiet spacing between plates, italics for everything secondary. The only filled block is the porcelain-white bill, the same white as the plates.
- **The scale is honest.** Every plate is drawn at `diameter × --cm`, so the 27 cm main is visibly the largest thing on the table at every breakpoint; `--cm` steps from 3 to 4 to 5px, never a different scale per plate. The caption says "drawn from above at one scale" and does not claim a ratio it cannot keep across screens.
- **Prices are a bill, not a tier card.** The three lengths are three radio rows with when they run and what they cost, set directly over the plates they change so the empty places appear where you are looking; pairings show the price for the chosen length; the guest stepper caps at six (eight at the counter); the bill shows only lines that cost money, then the total "On the night" and the deposit taken now. No highlighted tier, no "most popular" badge.
- **Copy from the guest's side.** The week's actual courses with their producers (Oostduinkerke shrimp, Kampenhout witloof, Mechelen cuckoo chicken), what each length is and when it runs, that the deposit comes off the bill, the 72-hour cancellation, the two days' notice for a vegetarian menu, the Christmas closure, and a booking result that says nothing is sent until you email it.
- **Structure is information.** The courses are an ordered list because they are a real sequence; their order is shown by position, not by numbers. The rule above the bill's total is the only heavy line, as on a printed bill.

### Defaults, reasoned

- **Default 1 (cream, high-contrast serif, terracotta)**: avoided on all three counts. The ground is a cool celadon grey (`#E2E7E1`) taken from the glaze, EB Garamond is a low-contrast old-style face rather than a display Didone, and there is no warm accent; chosen states are the menu's green-black ink.
- **Default 3 (broadsheet hairlines)**: rules appear only above each length and between the radio rows in the bill, and once above the total. The course list has none; plates and space separate the courses.

## Do not touch

- **One scale for every plate.** `--d` on each SVG is the real diameter in centimetres; width is `calc(var(--d) * var(--cm))`. Do not size plates for balance.
- **Empty places, not hidden courses.** A left-out course keeps its row and its footprint, drawn as a dashed ring (`.place`), so the reader sees the gap in the service. Removing the row loses the idea.
- **Its text stays readable.** Left-out course names use `--ink-2` (5.8:1 on the ground), never opacity, so they still pass AA.
- **The lengths sit over the plates.** The Length fieldset is the first thing in `.service`, outside the bill's box, and its radios join the bill with `form="bill"`; its own `change` listener renders, and it is disabled with the bill's fieldsets while the booking is shown. On phones it stays a stacked list right above the first plate; from 700px it is a row of three. Moving it back into the bill puts the choice a screen or more away from the plates on phones.
- **Static HTML shows dinner.** The default length is dinner and the markup already carries `is-out` on the three evening-only courses, so the page is right before the script runs and without it.
- **Repeated responses stay short.** Plate and colour changes are 0.18s opacity and colour transitions; radios scale their dot in 0.18s; the press on a button is 0.1s. There is no ambient motion. Reduced motion makes every transition instant.
- **Accessibility wiring.** Every choice is a real radio in a fieldset with a legend ("Length, a guest", "Pairing, a guest"); without JavaScript a note under the date gives the email address; the stepper buttons have labels and disable at their limits; the course count and the bill are polite live regions; each plate is an image with its kind and diameter as its name; errors sit under their fields with `aria-describedby`; the booking result takes focus.
- **Contrast.** Ink on glaze 12:1, on porcelain 14.2:1; secondary 5.8:1 and 6.9:1; the rim colour (2.7:1) is for plate lines and control edges only, never text.

## Lineage

Round 2 (December 2026), built to fill the `refined` gap in research/style-gaps.md. The light, simple-tier member of the first three refined designs.

## Adapting

1. **The sequence.** Replace the eleven `<li class="course">` items: name, a short italic note, the plate kind (plate, bowl, shell) and its real diameter in `--d`, and `data-menus` listing the lengths that serve it. Put `is-out` on the items the default length leaves out.
2. **Lengths and prices** live in `MENUS` in the script (price, each pairing's price, weekdays, time, seat cap) and in the radio rows' static prices. Keep both in step. `DEPOSIT` is per guest.
3. **Another object.** For a spa, draw the treatment rooms' beds; for a walking company, each day's distance as a line. Keep one scale and the empty-place treatment for what a shorter option leaves out.
4. **Copy length.** Course names fit one line at about 30 characters on phones; notes one or two lines.
5. **Booking.** Replace `tafel@zout.example`. To send to a real endpoint, `fetch` it in the submit handler and show the result on success; never give the form an `action`.

| Token | Role |
|---|---|
| `--glaze` | Celadon glaze: page ground |
| `--porcelain` | Plates and the bill |
| `--ink` | Text, checked radios, primary button, focus, selection |
| `--ink-2` | Secondary text, notes, left-out courses |
| `--rim` | Plate rims and wells, dashed empty places, control edges (never text) |
| `--hair` | Rules between radio rows |
| `--fault` | Form errors, always with text |
| `--f` | EB Garamond with Garamond and Times fallbacks |
| `--t-xs` … `--t-h2` | Type scale 15, 17, 20, 24px, then clamps for the bill heading and H2 |
| `--s-1` … `--s-9`, `--margin`, `--max` | 4px spacing scale to 112px, side margin up to 128px, 1180px content |
| `--cm`, `--plate-col` | Pixels to the centimetre for the plates (3, 4, 5) and the plate column width |
| `--ease`, `--dur` | power3.out-like curve and 0.18s for every response |
