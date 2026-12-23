---
title: Mountain hut
section: cta
subject: Ladle Hut, a fictional hut in the Sandia Mountains of New Mexico with a caretaker and thirty-two bunks that stays open through the winter, asking people to book a night.
aesthetic: Dusk from inside a warm hut. A real photograph of alpenglow behind misted glass, lavender sky and pink cloud, over a sill in the colour of the last light, with softly worn lettering.
mode: light
style: canvas
fonts:
  - Averia Serif Libre 700 (Google Fonts)
  - Averia Sans Libre 400 and 700 (Google Fonts)
js: "A simulated window pane: a grid of mist, wetness and finger grease, some 2,500 condensation beads and running drops, drawn in WebGL2 over the photograph. Pointer, touch and keyboard wiping, two buttons, and an in-page booking form. No library."
libraries: []
tags: [condensation, window, webgl, photograph, alpenglow, draw-on-glass, booking-form, winter, handwriting]
use_when:
  - A place to stay, eat or warm up in wants people to picture being inside, looking out.
  - The view is the strongest reason to book and you have one very good photograph of it.
  - The request is short, with two or three fields.
avoid_when:
  - The photograph must be seen whole at first glance, for example to compare rooms.
  - The offer needs comparison tables, several prices or a long form.
  - The place is hot and dry, where misted glass means nothing.
---

## Why it works

**The bold idea: you are already in the hut, at a window your own breath has misted.** The whole upper part of the page is one pane of glass. Somebody has rubbed a stretch clear to watch the last light and has written "stay the night" with a finger. You can rub the rest away, draw on it, breathe on it, and the mist slowly returns. The first stretch stays clear, so the view is never lost.

- **The mist behaves.** It is a field of tiny droplets, so it scatters the view into a wide blur, breaks into beads at its edges and catches the lamp behind you. A wipe leaves a wet film with streaks and pushes water to its lower rim, where it gathers, lets go and runs. Drops stick, swallow the beads in their way and leave a clear track with small beads in it.
- **Drops show the view upside down**, as real ones do: bright sky at the bottom, dark hill at the top. That detail does more for belief than any highlight.
- **A finger leaves grease.** Mist hardly settles on it, so after a full wipe the writing comes back when the glass mists again. It is true of real windows and rewards a second look.
- **A scroll leaves no mark.** On a touch screen the glass waits until the finger moves sideways, or lifts as a tap. If the browser takes the gesture for scrolling after all, the glass goes back to how it was.
- **The invitation never depends on the glass.** The heading, the price, the form and the button stand on the sill, in solid colour, readable from the first paint. On a phone the form follows directly under the text. The writing on the pane repeats the message as a picture.
- **The colours are one light.** Coral from the sunlit cliff, lavender from the sky above it, violet-black from the hill in shadow.

The version rejected first: a slate page, a thin serif headline on the left over a darkened mountain, a frosted card on the right with a "breathe" slogan.

## Do not touch

- Text stays off the glass. Words placed over it would change contrast with every wipe.
- The sharp picture is the `<img>`; the canvas is transparent where the glass is clear. That keeps the view crisp and works from `file://`, where a texture could not read the photograph. The 384 px copy embedded in the script is only ever seen blurred or inside a drop.
- `cover` in the script repeats `object-fit: cover` and `--px`/`--py`. If they differ, the mist and the view separate.
- The writing sits over the dark hills. On the pale sky the strokes would hardly show.
- Drips hang only from the s, y and g, start below the line and stay short. A long drip near the words reads as another letter.
- The rubbed stretch is there at the start: a wholly misted pane would hide the reason to look.
- `kept` holds that stretch clear for as long as the page is open. Without it an untouched window is blank within a minute. A breath fogs it, and it clears again by itself.
- Mist takes about a minute to return over what the visitor wipes. Faster, it feels like a trick; slower, nobody sees it.

## Motion

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| A finger writes "stay the night" | entrance | Load | About 2.4 s after half a second; the invitation is readable all along | Already written |
| Wiping, with drops that run | signature | Drag by mouse, pen or a sideways touch | Follows the hand; drops at their own weight | The glass clears; nothing runs |
| Mist returns | signature | After any wipe, except on the stretch rubbed clear at the start | About a minute | Only when "Breathe on it" is pressed |
| A sleeve wipes the pane | response | "Wipe the window" | 1.1 s (from the keyboard: at once) | At once |
| Breath | response | "Breathe on it" | About 1.5 s (from the keyboard: at once) | At once |
| Buttons | response | Hover, press | 0.16 s | At once |

With the window focused, arrow keys move a ring that clears as it goes, and Enter wipes everything. `touch-action: pan-y` keeps the page scrollable on a phone. Drawing runs at full rate only while something moves, ten times a second while mist returns, and then sleeps; about every nine seconds a bead grows too heavy and runs. It stops off screen and in a hidden tab. Without JavaScript the form is hidden and an email address takes its place. Without WebGL or JavaScript, CSS shows the same photograph softly blurred with a clear middle.

### Keeping it light

- **Prepared in short steps.** `build()`, `setup()`, `porthole()` and `soften()` are generators; `open()` runs them about 5 ms at a time, so the form answers from the start. The first picture is drawn out of sight in strips and shown whole. Until then CSS shows the blurred photograph.
- **Only what changed is redrawn.** Fingers, beads and drops call `mark()` with the place they touched; `part()` uploads and draws just that rectangle. Mist that is merely returning is redrawn one of sixteen strips at a time (`TILES`). Anything new that alters the grid must call `mark()`, or set `whole = true`. The canvas keeps its picture between frames (`preserveDrawingBuffer`).
- Noise is read from a 256 by 256 table (`LAT`).

## Photographs

| File | Species or subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/dusk.webp` | "Sandia Peak Sunset": a snow-dusted mountain and clouds in the last sun | John Fowler (Flickr: snowpeak) | CC BY 2.0 | https://www.flickr.com/photos/snowpeak/11361194135 |

The page sets its hut in the range where the photograph was taken. The hut, its caretaker, its meals and its price are invented; the page says nothing else about the real mountains, and the credit gives the photograph's own title. `--glow` comes from the sunlit cliff, lifted; `--glow-2` from the cloud; `--dusk` from the sky; `--night` from the hillside in shadow, moved towards violet. Night on glow measures about 7:1.

## Lineage

Round 4 (December 2026). The approach (an interface as a physical surface, a wipe that heals, calm defaults, a plain page beneath) was studied in [Canvas UI](https://github.com/DavidHDev/canvas-ui) at commit 004b833 (MIT with the Commons Clause), above all its Frost and Droplets components. That licence forbids redistributing or porting the components, so no code, shader, constant or structure is taken from it. The mist grid, the drops, the lens shading and the written letters were made for this design from first principles.

## Adapting

1. Replace `img/dusk.webp` with your own licensed photograph: strong light in the upper half, darker ground below. Update 1024 and 580 in `fit()` and in the `<img>` if the size differs, and set `--px` and `--py`.
2. Replace `SMALL` with the same picture at 384 by 218 px as a JPEG data URI.
3. Re-sample the four colours, and the two `lamp` colours in the shader if the room light is not warm.
4. To write other words, add the missing letters to `GLYPH` (centre lines, x-height 1, y downwards) and change the lines in `lettering()`. Up to about 14 letters fit one line.
5. Move the rubbed stretch in `porthole()` so that it uncovers the best part of the view: the passes overlap and cover the ridge and clouds, since rubbed empty sky is only a grey patch.

| Token | Role |
|---|---|
| `--glow` | Sill and page ground |
| `--glow-2` | Button hover on the glass |
| `--dusk` | Window ground while loading |
| `--night` | Text, field borders, main button |
| `--snow` | Fields, glass buttons, text on the main button |
| `--error` | Form errors |
| `--font-display`, `--font-text` | Averia Serif Libre; Averia Sans Libre |
| `--t-xs` … `--t-h1` | Type scale |
| `--s-1` … `--s-7`, `--gutter` | Spacing scale, side gutter |
| `--ease` | Curve of the small responses |
