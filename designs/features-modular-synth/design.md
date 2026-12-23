---
title: Patched panel
section: features
subject: Halde Instruments, a two-person Eurorack maker (fictional), presenting Crease, a 10 HP analogue wavefolding oscillator.
aesthetic: An aluminium front panel seen from a hand's width away on cobalt blue, with a black knob cut by the screen edge and thick yellow and red cables.
mode: dark
style: technical
fonts:
  - Sofia Sans Extra Condensed 800 (Google Fonts). Headline, feature titles, panel lettering, control names in the text
  - Sofia Sans 400/700 (Google Fonts). Text
js: Opens and closes the quick reference dialog. The drawing is static SVG.
libraries: []
tags: [hardware, synthesizer, eurorack, close-up, svg, cables, product, connections]
use_when:
  - A hardware product whose features map one to one onto controls, ports or connectors.
  - Three to five features, each named by a label printed on the device.
avoid_when:
  - Software or services with nothing physical to point at.
  - The buyer needs to see the whole product first. This is a close view.
---

## Why it works

**The one bold idea: you are standing at the module, and its cables rule the page.** The panel runs off the left of the screen, the FOLD knob is more than a third of the screen wide, and each patch cable leaves its jack, crosses the edge of the metal and goes off the right side. The feature it explains hangs under it.

- **The cables are the layout.** Four cables make four rows. No boxes, icons or connector lines.
- **Drawn as objects.** Knurled rim, hex nuts, slotted mounting holes with a screw off-centre, cable shadows that fall on metal and field alike.
- **The panel speaks its own language.** The names in the text use the face printed on the panel.
- **Colour has a job.** Yellow is control voltage, red is audio, as the introduction says.
- **It ends on metal too.** The price is printed across a second panel with a screw in each corner, beside the order button and three shops where you can try one.

## Do not touch

- Knob and panel stay cropped. Shrinking them until they fit brings back a small product in a void.
- The cables leave the screen. They never end at the text.
- Yellow and red are for cables, with yellow also on hover and focus.

## Adapting

- The drawing is one SVG, 1440 by 1960, and the section has the same ratio. The text is placed with percentages of it: each `.f1` to `.f4` top is its jack's y plus 190, divided by 1960.
- To move a jack, move its circle group and its cable path, then recompute that top.
- Between 600 and 999 px the headline runs across the top and the whole panel stands under it, stretched: the parts marked `data-m` in the drawing slide down with CSS transforms (in drawing units, 1440 to the screen's width), so every cable gets more room for its text. Below 600 px the panel becomes a cropped picture and each later feature gets its own small jack and cable.

| Token | Role |
|---|---|
| `--field`, `--deep` | Cobalt ground, dark blue for shadows and button text |
| `--cv`, `--au` | Control voltage and audio cables |
| `--alu`, `--silk` | Dialog metal, panel lettering |
| `--font-*`, `--t-*`, `--gutter` | Faces, sizes, margin |

## Motion

Pointing at a feature fades the other cables. Nothing else moves. Off under reduced motion.

## Lineage

Second look, December 2026: price panel added, the 0 on the dial brought back inside the edge, the whole panel redrawn taller for tablets.

Art direction pass, December 2026: the small green panel in a dark void became a close view at the size of the hand.
