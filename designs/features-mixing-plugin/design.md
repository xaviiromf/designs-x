---
title: Channel strip under a peak meter
section: features
subject: Brack Audio, two engineers in Sheffield, presenting Brack 2408, a mixing-console plugin (VST3, AU, AAX) modelled on the Lindqvist B-24, a 1974 broadcast desk they restored, with a 21-day trial.
aesthetic: The front of a 1970s broadcast desk at close range. Hammered green enamel, a peak meter lit amber from behind and as wide as the window, fluted knobs coloured by stage, cream fader caps.
mode: dark
style: technical
fonts:
  - Hedvig Letters Sans 400 (Google Fonts, Kanon Foundry), legends, meter scale, buttons, readouts
  - Hedvig Letters Serif, opsz 12-24, 400 (Google Fonts, Kanon Foundry), the name on the meter, headings, text
js: "Synthesises a 92 BPM demo loop with Web Audio and runs it through a working channel strip (WaveShaper preamp, four biquads, compressor, bus and glue compressor) whose controls live in four crossfading tabs. A peak programme meter reads the result with Type I ballistics, the drawn strip's knobs follow the controls, and GSAP and Lenis drive the power-up sequence (lamp test, meter lamp, a line-up snap to Test, a hold and a slow fall), the word illumination, the scrubbed fader rise, the rule draw-in, eased anchors and the meter-glass glare."
libraries: ["GSAP 3.15 (ScrollTrigger, SplitText, CustomEase)", "Lenis 1.3.26"]
tags: [audio, plugin, mixing-console, peak-meter, web-audio, tabs, scroll-driven, product, hardware-model]
use_when:
  - Software that models a piece of hardware, where the hardware's own instruments (meters, knobs, lamps) can show what the software does.
  - A product whose features are stages in a chain that runs in order (signal chain, pipeline, processing steps), three to five of them.
  - There is an honest live demo that can run in the browser, so the meter and the play button report something real.
avoid_when:
  - There is no real audio or live data. The play button, the equaliser bars and the needle would be decoration.
  - More than five stages. The tabs stop fitting on one row on phones and the strip grows past one screen.
  - Brands without a physical object to draw. The palette, the lamps and the meter all come from the desk; without an object they are costume.
---

## Why it works

**The one bold idea: you stand in front of the meter.** The first screen is a peak programme meter cut into the desk, edge to edge, with its lamps on. The product's name is printed on the face, where a maker's name goes, and it stands a little left of centre so the needle, resting on Test, clears its last figure. When the page loads the desk powers up: the knobs recall, each lamp is tested in signal order, the face warms from 12% to full and the needle snaps to Test. It stays there while nothing plays, as a desk idles on its line-up tone. Press play and it reads the real sound.

- **Knobs at hand size.** Ten knobs and a lamp run across the full width under the meter, in signal order. Each stage has its colour: preamp red, EQ cream, dynamics blue, bus black. The illuminated key above each group is the tab for that stage and is exactly as wide as its knobs.
- **Colour in real proportions.** Green enamel is the field, amber light the event, red a single 9 dB. Dark text sits only on lit things (the face, a lens, a cream key).
- **Light and depth.** The window has an inner shadow, the needle a second blade offset as its shadow, the knob a fluted skirt, a turned cap and a soft fall of light below. All of it is static CSS and SVG.
- **A real meter.** Nordic scale, linear in dB from -36 to +9 (80 degrees for 45 dB), red from +6, Test at 0 dB = -18 dBFS. Fast rise (0.03 s), return of 20 dB in 1.7 s. The red mark holds the highest peak for two bars.
- **Measured, then drawn.** The statement fills a darker band at poster size; under it 24 faders show the gain offset of each channel, with the figure printed below (three rows of eight on phones, so the figures stay upright).
- **The desk ends as it began.** The trial is a second lit window with 21 days on its scale, no needle because nothing is measured, and the form sits on its shelf where the play key was. The specs run across the desk between them like engraved legends, value first.
- **One weight, two voices.** Hedvig Letters comes from a Swedish foundry, like the fictional desk. The sans is the engraving, the serif is the manual. Hierarchy is size alone.

### Audio, so the needle is honest

A 92 BPM loop of five voices runs through an input trim, a WaveShaper preamp (one curve per transformer, 4x oversampling, matched make-up gain), four biquads, a compressor with a matching trim (`DYN_TRIM`), a bus at -12 dB with 2:1 glue, and the analyser the meter reads. A 100 ms lookahead scheduler runs on `gsap.ticker`. The AudioContext is created on the first press, inside try/catch; if it fails the button says so and is `aria-disabled`. The parts, `MAKEUP` and `DYN_TRIM` were measured together, so switching changes tone and peaks, not loudness.

## Do not touch

- The needle moves only from `meter.db`: the analyser's peak, or 0 dB while nothing plays. Never tween it for decoration.
- The dial's geometry: pivot 720,1010, radius 820, 80 degrees. `STOP`, `DEG` and `angle()` in the script match the drawn ticks.
- The `viewBox` crop is set per width by the script (phones see the scale larger). The drawing uses `meet`, and the lamp fills past its edges, so the face always reaches the window.
- `--dial-h` leaves the tabs and knobs on the first screen at 900 px of height.
- `MAKEUP`, `DYN_TRIM` and the bus level: re-measure all three if a voice changes.
- `.fader__ride` takes the scroll, `.fader__cap` the drift offset. Merging them makes the two fight.
- The peak LED's limit of about three flashes a second.
- Hidden states only under `html.js`; when the CDN fails the class is removed, the four panels stack and the form still answers.

## Motion

GSAP 3.15 and Lenis 1.3.26, inside `gsap.matchMedia`. Load: header 0.5 s, knob recall 0.6 s, lamp test 0.06 s a lamp, face warm-up 0.5 s on a filament curve, needle to Test in 0.03 s, then one flash of the play key. Scroll: the statement lights word by word (60% to 100%), 24 faders climb to the mix, the lines beside the specs draw down once. Response: lamps on in 0.08 s and off in 0.28 s, keys travel 1 to 2 px, tabs crossfade in 0.25 s, stepped knobs land on their detent in 0.35 s. The glass reflection drifts up to 16 px against a fine pointer. Reduced motion: native scroll, final states, instant lamps; the needle rests on Test and, while the loop plays, a number replaces it four times a second.

## Adapting

1. Change the enamel (`--ground`, `--deep`), the lamp colours (`--face-hot`, `--face`, `--face-edge`, `--face-cold`, `--lens-stage`) and the four knob colours. Keep `--dark` at 4.5:1 or more on every lit colour.
2. Replace the stages one for one: tab, knob group (`.mod`) and panel. Set the column ratio (`2fr 4fr 2fr 3fr`) on both `.tabs` and `.modules` to the number of knobs in each.
3. Print your product's name in `.face`. Up to about 11 characters fit under the arc.
4. Replace the graph in `audio.build()` and `audio.apply()` with what your product really does. With no honest signal, remove the play key and leave the needle on Test.

| Token | Role |
|---|---|
| `--ground`, `--deep` | Enamel, and the enamel in shadow (statement, footer) |
| `--panel`, `--dark`, `--dark-2` | Cream fields and caps, and the text on them |
| `--ink`, `--ink-2` | Legends on the enamel |
| `--face-*` | The meter face with its lamps on and off |
| `--lens-stage`, `--lens-white` | Lit stage key, lit selection |
| `--knob-red`, `--knob-cream`, `--knob-blue`, `--key` | Knob caps by stage, black keys and bezel |
| `--peak` | Red zone, peak mark and LED only |
| `--dial-h`, `--knob` | Meter height, knob size |
| `--m-*`, `--g-*`, `--ge-*` | CSS and script timings |

## Lineage


Art direction pass, December 2026; the closing section became a second meter window in the same pass's review.
