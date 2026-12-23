---
title: The year in 1,411 tides
section: hero
subject: Hero, sample month and order form for the 2027 tide almanac of Skerrow Haven, a fictional harbour town, printed and sold by post.
aesthetic: Two inks on marigold almanac stock. Deep blue, red for red-letter days, and the green that a half tint of blue makes over yellow. A fat antique slab for the title, and a harbour seen from the side like a linocut, with the almanac's own figures cut into every shape.
mode: light
style: ascii
fonts:
  - Hepta Slab, variable wght 400-900 (Google Fonts)
  - Noto Sans Mono, variable wght 100-900 (Google Fonts)
js: "Predicts every high and low water of 2027 for a fictional port from seven harmonic constituents and draws its harbour in elevation on a canvas: wall, steps, ladder, tide staff, lighthouse and boats at one scale in metres, each filled with the year's tide figures in order. Dragging (or arrow keys) over the picture sets the hour; the water stands at that height, the boats float or sit down and lean on the mud. Also steps through the days, builds the month table and runs the order form."
libraries: []
tags: [ascii-art, tides, almanac, print, canvas, data-driven, harbour, slab-serif, mail-order, range-slider]
use_when:
  - The product is a book of numbers, or a year of data, and its own figures can become the picture.
  - One continuous quantity (hour, level, load, price) can drive a whole scene that people recognise at once.
  - The brand can carry a loud coloured ground and heavy slab lettering.
avoid_when:
  - The figures must be exact for a real place. This tide model is invented.
  - The brand needs a neutral or quiet ground.
  - The audience is mostly on very old devices. The picture redraws about thirty times a second while it is on screen.
---

## Why it works

**The bold idea: the tide is simply how high the water stands.** The harbour is seen straight from the side, at one scale up and across. Drag, and a green body of water made of the year's figures rises or drops five metres against the wall. At high water two boats ride at the height of the quay; at low water the steps, the ladder and the staff stand bare and the boats lean on the mud. The two pictures cannot be mistaken for each other, even at the size of a stamp.

- **Shapes first, figures second.** Everything solid is a flat silhouette with a hard edge, and the air is empty paper. Only then are the almanac's own lines set into each shape, in order: the water starts on 1 January, the mud on 1 September. Nothing is shaded, so nothing turns to noise. The mud is set light and thin, so the water stays the loudest thing below the quay.
- **Three tones and one accent.** Paper is air, green is water, blue is anything solid. Red is the small boat, the bands of the light, the biggest springs and the hour being read.
- **The level is real within its own world.** The staff on the wall is numbered in metres and the water stands where the forecast says. A boat floats when there is enough water for her draught over her piece of mud.
- **The hour has its own band.** Twenty-four hours run across the full width under the picture, with the day's high and low waters at their times and a red plate for the hour. No label ever prints over the picture. On a phone, labels that would touch move apart just enough, on every day of the year.
- **1,411 is counted, not written.** It is the number of turning points the script finds in 2027. Springs follow the real moon, because the constituents use its real longitudes.
- **Colour comes from the press.** Marigold stock, one blue, one red. The green is the blue's half tint overprinted on yellow, and it only ever means water.
- **The table underneath is the proof.** A plain, semantic HTML month in the same figures. Press a day and the harbour shows it.

**Rejected first idea:** a navy ground with a thin cream serif headline on the left and a line chart of the tide in a card on the right. That is every marine app, and it could sell anything. Also rejected: an aerial view of the bay shaded in figures, which was built first and looked like camouflage, and a sea drawn with the usual ramp of dots and hashes, because those characters say nothing.

**Defaults:** the monospace (default 5) appears only for tide figures, which are tables. Everything people read as sentences is Hepta Slab.

## Do not touch

- The view from the side, and one scale for both directions. An angle or a perspective hides the rise of the water, which is the whole point.
- Empty air. No sky, clouds, gulls or curve.
- The weight of the mud. Heavier figures or a thick outline make a second waterline.
- Solid outlines: figures stay inside the edge of a shape, and masts, piles and railings carry none.
- The picture's text must be the product's own data, in order.
- One horizontal scale in the band: the plate, the labels and the range all map 0 to 24 h across the full width.
- The native range input over the picture. It gives drag, touch and keyboard for free; its value is spoken as "10:05, 5.6 metres, falling".
- The canvas has `role="img"` and one sentence. The figures inside it are never exposed one by one; the month table is.

## Motion

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| The tide goes out from the morning's high water to the hour shown | signature | Load, once; stops at the first touch or key | 2.2 s, ease-out | Finished frame |
| Water and boats follow the hour | response | Drag | About 0.25 s exponential approach | Immediate |
| Water and boats jump | response | Arrow keys, date field, table row | Immediate | Immediate |
| Gentle swell, boats moving with it | signature | While the picture is on screen and the tab is visible | About 30 frames a second | One still frame |
| Button and step colours | response | Hover, press | 0.12 s, colour only | None |

The harbour, the mud, the boats and the sheet of figures for the sea are each drawn once per size. A frame only places them and cuts the surface.

## Lineage

Round 4 (December 2026), from [bas3line/ascii](https://github.com/bas3line/ascii) (ascii.rest) commit c0db8a4, MIT, Copyright (c) 2026 bas3line. Taken and adapted: a field of characters set on a fixed grid from `src/kit/field.ts` and the seeded noise of `src/kit/math.ts`; the licence text is in the script. None of its ready pieces is used. The harbour, the boats and the tide model were drawn and written for this design. Nothing is loaded from ascii.rest.

`img/harbour-still.webp` and `img/harbour-still-phone.webp` are captures of the canvas itself. They show without JavaScript or canvas.

## Adapting

Replace `TIDES` and `Z0` with a real port's published constituents if you have them and the right to use them, and say where they come from. For another harbour, change the shapes in `build()` and `boat()`; everything is in metres above chart datum. `LINE` is the text, one string. Below about 27 m of visible width the scene keeps one boat and the wall. The title fills one line at 1440 px with 19 characters; adjust `--t-h1` for a longer one.

| Token | Role |
|---|---|
| `--stock`, `--stock-2` | Paper, and the paper in the sun for fields and hovered rows |
| `--blue` | First ink |
| `--tint` | Half tint of the first ink over the paper: water |
| `--red` | Second ink: the biggest springs, the hour, the small boat, errors, focus |
| `--slab`, `--figures` | Title and text; tide figures. |
