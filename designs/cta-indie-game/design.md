---
title: Indie game wishlist and demo call to action
section: cta
subject: Noctiluca, a night-harbour puzzle game by Lowwater, a two-person studio in Hobart, asking players to wishlist it on Steam and play the free demo (Bay One) tonight, with a launch-day email as the fallback.
aesthetic: "A pixel-art title screen. A harbour at night in blues and teals, the title standing in the water as drawn letters (the O is the moon, the I is the lighthouse), and plankton light that shows what is under the surface wherever the boat goes."
mode: dark
style: retro
fonts:
  - "Hanken Grotesk (Google Fonts, 400 to 800): everything that is read. The title is not a font: nine letters drawn in the script on the picture's own pixels."
js: "Paints the bay once as two low-resolution pictures (dark and lit), shows one or the other per pixel from a light field, sails the boat to the pointer, draws one puzzle once across the part below, and runs the demo dialog and the in-place email form (nothing is sent). No libraries."
libraries: []
tags:
  - "game"
  - "indie"
  - "wishlist"
  - "demo"
  - "title-screen"
  - "pixel-art"
  - "canvas"
  - "dialog"
  - "form"
use_when:
  - A game, app or tool whose core mechanic can be shown as a field that responds to the visitor (light, ink, sound, growth), and the page has one or two concrete asks.
  - Asking for a wishlist, pre-order or waitlist, with a free trial or demo as the second step and an email as the fallback.
  - The brand has a grid or pixel world (tiles, boards, cells) that can carry both the layout and the type.
avoid_when:
  - The product has no interaction to stand in for. Then the lattice is decoration and should go.
  - Light, warm or editorial brands. The navy ground and pixel display face are loud by design.
  - Pages that already run a cursor or canvas effect nearby. Two pointer fields fight each other.
---

## Why it works

**The one bold idea: the call to action is the game's title screen.** The first window is a finished picture of the harbour, 360 to 400 art pixels wide, with the title as its largest object and two buttons on the quay below it.

- **The title is drawn as a logo.** NOCTILUCA stands ankle deep in the bay: cream faces, a dark side, the feet broken by ripples, a dim reflection. The O is a full moon and the I a striped lighthouse whose beam crosses the sky.
- **The water is the mechanic.** The bay exists twice, dark and lit. Moving lights the plankton and shows the second picture: ripples, fish, and a whale asleep across the whole width. What has been lit stays half visible, so the visitor finds the whale piece by piece.
- **The boat is the cursor.** It rows to wherever the pointer or finger is, with its own lamp. On load it crosses the bay once, which explains the idea before the sentence does.
- **Then the same water from above.** Past the quay wall one puzzle fills the window's width in the same pixels: rocks with a wet face, the boat's lit trail with an eel, a ray and a shoal in it, currents, the lamp on the jetty. The facts lie on open water with no waves behind them.
- **The last band is the water fully lit.** At the foot of the puzzle the light spreads, dot by dot, into the plankton colour that carries the launch-day email.
- **Cheap.** The pictures are painted once as numbers in memory (`Pixels`), a few milliseconds at a time (`work`), first the bay and then the puzzle, so the page answers while it is being drawn. After that the canvas, about 80,000 pixels, runs at 30 frames a second only while the boat moves or the light fades; it stops 2.5 seconds later and off screen.

## Do not touch

- **Whole pixels.** The canvas is shown at 3 to 5 times its size with `image-rendering: pixelated`; `stampShape` removes soft edges from every curve.
- **Lamp yellow is for light and for the wishlist button.** Glow is for moving water, focus and the launch band.
- **The bay ends at the quay.** `quay.offsetTop` sets the water's lower edge, so the opening's text never sits on the water. In the puzzle, `inWords` keeps the waves away from the paragraphs.
- **The real heading is text.** The `h2` stays in the document for assistive technology and shows as type when the script does not run.
- **`touch-action: pan-y`** on the bay, so a finger can still scroll the page.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Opening crossing | Boat on a sine path, light stamped around it | Load | 2.6 s, eased | The lit trail is drawn at once, boat at its end |
| Boat follows | Straight line to the target at 55% of the width per second | Pointer move, press or drag on the water | Until it arrives | Boat and light jump to the point |
| Light | Per-pixel value with a 0.5 s half-life over a 4x4 ordered pattern; half of the peak stays | Wherever the pointer or boat has been | Stops 2.5 s after the last move | No fade |
| Buttons and links | Colour swap, 2px press | Hover, focus, press | Instant | Same |

## Adapting

1. **The title.** `GL` holds the letters as shapes on a unit cap height, with their widths. Add the ones you need and choose which letter becomes an object.
2. **The hidden picture.** Replace `body` (the whale) with whatever your game hides; keep it wider than half the bay and one flat dark tone.
3. **The scene.** `C` is the palette; hills, trawlers, quay and bollards are a few rectangles each in `build`.
4. **The puzzle.** In `drawBoard`, `way` is the boat's route, `next` the currents ahead and `rocks` a list of ellipses that merge; all are fractions of the picture, so it fits a phone.
5. **Copy.** One sentence of about 28 words under the title, two buttons, one fact paragraph.
6. **The form.** `check` holds the rules; nothing is sent.

| Token | Role |
|---|---|
| `--night`, `--quay`, `--quay-2` | Sky and page top; ground for text; secondary buttons |
| `--foam` | Text on the quay and the water |
| `--glow`, `--ink` | Plankton light, focus and the launch band; text on it |
| `--lamp`, `--lamp-hi` | Wishlist button and its hover |
| `--fault` | Errors on the launch band |
| `--t-*`, `--gut`, `--max-w`, `--tap`, `--notch` | Type scale, side gutter, content width, control height, stepped corner |
## Lineage

Art direction pass, December 2026: the dotted lattice with a headline and a tray became a drawn title screen with a boat, a logo and a whale; GSAP, SplitText and Lenis removed; Handjet and Host Grotesk replaced by a drawn title and Hanken Grotesk. The flat tile board became a full-width picture of the bay.
