---
title: Under the loupe
section: gallery
subject: A gallery of recent pieces by Ailsa Rennie (fictional), an independent goldsmith working by appointment in Stockbridge, Edinburgh, with how each piece is made and a commission enquiry.
aesthetic: The goldsmith's own renderings, drawn in the flat tones and hard white highlights of a bench rendering on a warm graphite board, read through a jeweller's 10x loupe. One material for the page (the board), metal and stone colour only inside the drawings, Cormorant for names and Jost for what is read.
mode: dark
style: refined
fonts:
  - Cormorant, variable wght 500-700 with italic (Google Fonts). Masthead name, H2 (500, -0.005em), piece names, the thumbnail names, step numbers and the signet's engraved letters. Never below 500 on the dark ground.
  - Jost, variable wght 400-500 (Google Fonts). Body at 420 weight, 17px/1.7, +0.015em, because pale text on a dark ground reads thinner and tighter; the hallmark's tiny letters.
js: Draws a jeweller's loupe over the current rendering and moves it by transform only (the lens is a clip on a group that magnifies the same SVG three times about the loupe's centre); glides it to a chosen detail (claws, milgrain, hallmark, engraving, bail, chain) and names the detail nearest the lens when a mouse moves it or a finger taps the drawing; swaps the four pieces with their details, steps and prices; plays a short load sequence ending with the loupe brought onto the first detail; validates the commission enquiry and shows it back with a mailto link and a way to change it.
libraries: ["GSAP 3.15.0", "Lenis 1.3.26"]
tags: [jewellery, goldsmith, loupe, magnifier, svg-illustration, hallmark, process, commission-form, edinburgh, interactive]
use_when:
  - Makers whose quality lives in details too small to see at arm's length (jewellery, watchmaking, engraving, bookbinding, instrument making), and who would rather show drawings than photographs.
  - A small gallery of four to six pieces, each with two or three details worth explaining.
  - A commission business where the page should end in an enquiry, not a checkout.
avoid_when:
  - Large catalogues or e-commerce with filters and carts. One piece is on the stage at a time.
  - Products whose appeal is colour, texture or scale best shown by photography (textiles, furniture in a room).
  - Brands that need a bright, loud first screen. The design is deliberately quiet and dark.
---

## Why it works

**The bold idea: you read the work the way a goldsmith does, through a 10x loupe.** The stage shows one piece as a rendering on dark board, and a loupe sits over it, magnifying the same drawing three times through a moving lens. The renderings carry details that are specks at life size and come alive under the lens: the beads of milgrain rolled along a shoulder, the claws filed round, the lining graver's forty cuts to the centimetre behind a monogram, the trace chain's soldered links, and the hallmark struck inside the band (the maker's initials, 750 for 18ct gold and the Edinburgh castle), which is exactly what a jeweller checks with a loupe. The page opens with the loupe on the Firth's hallmark, so the first thing it shows is "AR 750" and the castle read at 3x while the diamond stays whole above it; each detail button glides the loupe there and the caption explains what you are seeing. The magnification is the explanation of how the piece was made, so the gallery and the "how it is made" content are one thing.

- **Why renderings, not photographs.** Goldsmiths render a commission on toned board before any metal is cut, and the page says so. The drawings borrow that rendering's flat tones and hard highlights; the copy does not name a medium (no paint texture is drawn), so it claims nothing the images do not show. That makes the collection's no-photographs rule part of the subject: the commission section promises "you see a rendering like these before any metal is cut".
- **Refinement from restraint.** The ground is the rendering board itself, a warm graphite (`--board`), with no panels, cards, glows or gradients. Metal and stone colours exist only inside the drawings, painted as flat gouache tones with hard white highlights, never as interface colour. The interface is gouache white on board, one hairline per row, round pills only where something is chosen.
- **The loupe is an object, not a spotlight.** A hard rim with a knurled edge, a board-coloured lens that hides the life-size drawing beneath it, and no glow or vignette, so it never reads as a radial spotlight wash.
- **Each piece is specific.** Prices, metals and stones, and three or four making steps per piece in the order they happen (numbered, because they are a sequence). Old-cut diamond reset or your own stone, Akoya pearls matched by daylight, a signet forged from bar and lined by hand, a moonstone in a silver bezel with gold milgrain.
- **Copy from the client's side.** Eight to twelve weeks, a third as deposit once you approve the rendering, free resizing for life, your own gold remade, a reply within two working days, and an enquiry that is shown back before you email it.

### Defaults, reasoned

- **Default 2 (near-black with a single accent)**: the ground is a chosen warm graphite, not a tinted near-black, and the interface has no accent; gold appears only as the metal of the pieces.
- **Default 11 (glows on a dark ground)**: avoided on purpose. Jewellery invites sparkle and halos; here highlights are hard white strokes and the loupe has a solid rim and an opaque lens.
- **Default 5**: no eyebrows or tracked caps; the masthead is a name and a place.

## Do not touch

- **Transform-only magnification.** The loupe group is `translate(x y)`; inside the lens clip, `#mag` is `scale(3) translate(-x -y)` over the same `<use>`. Only those two `transform` attributes change per frame, and only when the position changed (`render` on the GSAP ticker compares a key). Do not animate the clip circle's attributes or redraw the symbol.
- **The board under the lens.** The `board-fill` rect inside the clip hides the life-size drawing, so the lens never shows two scales at once.
- **Details that only the loupe reveals.** The milgrain beads (r 1.25 to 1.35), the hatching (0.55 stroke at 2.4 spacing), the hallmark (3.6 unit letters) and the chain links are drawn at life size and sized to read at 3x. If you change `ZOOM`, resize them so they still read.
- **Points are in drawing units.** Each piece's `points` (x, y in the 600 × 600 viewBox) must sit on the detail; the caption names the nearest point within 70 units of the lens.
- **Keyboard and frequency rules.** A detail chosen with Enter or Space (`event.detail === 0`) jumps the loupe with no travel; with a pointer it glides 0.7s (the signature). A piece chosen from the keyboard swaps at once; with a pointer the swap is 0.12s out, 0.22s in. The pointer follow uses `quickTo` (0.5s), so it is always interruptible; nothing is locked while it runs.
- **Interrupting a swap.** A second pick during a crossfade kills the running timeline (`swapTl.kill()`) and fades out from the current opacity; the newer pick's own swap sets the latest piece. Never `progress(1)`: it jumps the old piece back to full opacity for a frame.
- **The follow survives glides.** A killed `quickTo` cannot be revived, so `stopLoupe()` kills the loupe's tweens and builds a fresh pair of `quickTo` calls. The follow only stops the loupe when a glide or the load is still running, and takes over from where the loupe is.
- **Phones keep the stage and its details together.** Below 980px the order is heading, strip (one row of four small thumbnails, names only), stage, then name, price and the detail buttons, so a detail button and the loupe it moves fit on one screen.
- **Touch.** A tap on the drawing sends the loupe there; a drag scrolls the page (`touch-action: pan-y`), so the stage never traps scrolling.
- **Reduced motion and blocked CDN.** No load sequence, no Lenis; the loupe still follows a mouse exactly (it is direct manipulation) and jumps to chosen details.
- **Contrast.** Gouache on board 12:1, thinned gouache 6.8:1 (6:1 on the lighter board), field and idle pill edges 4:1, error text 8.2:1.

## Motion

One ease family: power3.out for arrivals and responses, power2.in for the short swap exit. Everything runs in one `gsap.matchMedia` with `motion` and `reduce`. Lenis (`lerp .09`, `autoRaf: false`, `anchors: false`) runs on `gsap.ticker` with `lagSmoothing(0)`; the loupe's `render` is a second ticker callback that only writes when the position changed. Cleanup kills the loupe tweens, finishes any swap, clears inline states, puts the loupe on the current detail, removes both ticker callbacks and destroys Lenis. Technique codes refer to `research/motion-techniques.md`.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The rendering settles | entrance | LD6 (scale-settle, 0.985 to 1) | Load, t=0.1 | opacity and scale, 1s power3.out | Shown |
| Heading, intro, piece details | entrance | LD8 | Load, t=0.15 and 0.35 | opacity and 12px, 0.9s, 0.1s apart (readable by about 0.4s) | Shown |
| Loupe brought onto the first detail | signature | CU4 adapted (lens on a group transform) | Load, t=0.7 | from beyond the right edge, 1.1s power3.out | Placed |
| Loupe glides to a chosen detail | signature | CU4 adapted | Detail button with a pointer; tap on the drawing | 0.7s power3.out; kills the loupe's tweens first | Jumps |
| Loupe follows the mouse | response | CU1 / quickTo | `pointermove` over the stage (fine pointers) | `quickTo` 0.5s power3.out; caption names the nearest detail | Follows exactly |
| Detail chosen from the keyboard | response | — | Enter or Space on a detail button | Instant | Instant |
| Piece swap | response and exit | Crossfade | Thumbnail with a pointer (keyboard: instant) | out 0.12s power2.in, in 0.22s power3.out, stage, loupe and details together; a second pick continues from the current opacity | Instant |
| Thumbnail hover | response | Lift | Hover (fine pointers) | drawing 3px up (only under `no-preference`) and name to full colour, 0.2s | Colour only |
| Detail pills, metal pills, buttons | response | MI1 | Hover, press | colour and border 0.2s; press scale 0.97 to 0.98 in 0.1s | Colour only |
| Commission intro | entrance | SC1, once | Scrolled into view | opacity and 16px, 0.9s power3.out | Visible |
| "Commission a piece" and "Back to the pieces" | response | Lenis scrollTo | Click | 1.1s ease-out cubic, then focus lands on the heading | Native jump |
| Field errors | response | MI4 | Invalid submit or blur | fade and 4px, 0.2s | Instant |
| Enquiry result | response | Crossfade | Valid submit, Change the enquiry | opacity 0.3s | Instant |

## Lineage

Round 2 (December 2026), built to fill the `refined` gap in research/style-gaps.md. The dark gallery among the first three refined designs, with drawn objects standing in for the photographs the collection does not allow. It is the only lens in the gallery section, but about the sixth across the collection (see the CU4 note in gallery-botanical-illustration); here the lens is the subject's own tool, not a viewer added to a picture.

## Adapting

1. **Pieces.** Each piece is a `<symbol>` on a 600 × 600 viewBox, styled by shared classes (`.m`, `.m-hi`, `.m-lo` for gold; `.r…` red gold; `.s…` silver; `.hi` for highlights; `.d-…` stone facets; `.pearl`, `.moon`). Add its entry to `PIECES` with name, materials, price, alt text, two or three `points` and its steps, and a thumbnail button with `data-piece`.
2. **Another craft.** Watchmaking (the jewel count, the perlage, the balance), engraving, bookbinding (headbands, tooling), instrument making (purfling, a maker's label read through the f-hole). Keep details small enough that the loupe is needed.
3. **Tokens.** Keep the board dark and warm enough for the metal tones to sit on it; move the rendering colours with the materials; keep interface colour out of the drawings and drawing colour out of the interface.
4. **Retiming.** `ZOOM` and the lens radius `R` (and the `#lens` circle and rims) go together. Glide time is in `fx.glide`; follow lag in the two `quickTo` calls; the load in the `load` timeline.
5. **Enquiry.** Replace `bench@ailsarennie.example`. To post to a real endpoint, `fetch` from the submit handler and show the result on success; never give the form an `action`.

| Token | Role |
|---|---|
| `--board`, `--board-2`, `--board-3` | Rendering board: ground, lit board (result), board in shadow (field wells, knurling) |
| `--gouache`, `--gouache-2` | Text and selected pills; secondary text |
| `--edge`, `--rule` | Field, idle pill (4:1) and loupe-rim edges; row rules |
| `--fault` | Form errors, always with text |
| `--gold`, `--gold-hi`, `--gold-lo` | Yellow gold in the renderings |
| `--rose`, `--rose-hi`, `--rose-lo`, `--rose-field` | Red gold and the signet's lined field |
| `--silver`, `--silver-hi`, `--silver-lo` | Silver and platinum, and the loupe's inner rim |
| `--white` | Highlights in the drawings |
| `--pearl`, `--pearl-lo`, `--stone-dk`, `--stone-md`, `--stone-lt`, `--moon`, `--moon-lo`, `--moon-hi` | Stones and pearls |
| `--mark` | The struck hallmark cartouches |
| `--f-display`, `--f-text` | Cormorant and Jost |
| `--t-xs` … `--t-h2` | Type scale 13, 15, 17, 22px, then clamps for piece names and H2 |
| `--s-1` … `--s-10`, `--margin`, `--max`, `--measure` | 4px spacing scale to 160px, side margin up to 128px, 1200px content, 32rem measure |
| `--ease`, `--dur-ui` | power3.out and 0.2s for every repeated response |
