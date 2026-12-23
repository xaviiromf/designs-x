---
title: "About me page for a level designer, a playable level that spells First room"
section: about
subject: "The personal front end of Tomás Ibarra, a fictional freelance level designer in Montevideo who builds grey-box layouts, pacing, secrets and the first hour of play for 2D platformers and top-down adventures, with his studios, games and figures all invented."
aesthetic: "A vermilion platform level that bleeds off every edge. Cream stone blocks, forty pixels to a tile, spell FIRST ROOM; moss, a ladder, rain water, keys and a door sit in and on the letters, the last letter is unfinished, and the copy lies in the dark soil under the grass."
mode: dark
style: retro
fonts:
  - "Departure Mono (pinned jsDelivr package @proj-airi/font-departure-mono@0.17.0, SIL Open Font License): headings, the line under the title, button labels, tabs and figures, on its 11px grid."
  - "Familjen Grotesk (Google Fonts, variable 400 to 700): everything that is read, 15 to 20px."
  - "The title itself is not type: FIRST ROOM is drawn in tiles, letters seven tiles tall with two-tile stems."
js: "Builds a level to fit the window and lets the pointer, finger or keyboard paint it with six tiles, walks a marker through a five-room dungeon as a pinned scene is scrolled, moves a camera over a minimap of the page, draws a difficulty curve from DATA and contact links from CONTACT, composes a four-layer room through ordered dither, drops the name TOMÁS in blocks, and drives the buttons, fields, bio dialog and level-request form; every flow also works with the libraries blocked."
libraries: ["GSAP 3.15 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [personal, level-design, game, tile-editor, auto-tiling, canvas, pointer, pinned-scroll, minimap, chart, dither, dialog, form, monospace, departure-mono, vivid]
use_when:
  - "A personal page for someone who builds things out of parts on a grid (levels, maps, type, quilts, circuit boards) and who wants the visitor to try the craft before reading about it."
  - "The person has five clear chapters, a few true figures per project and one playful object from their work; the dungeon, the curve and the layers panel each need real content to mean anything."
  - "The page is the whole site, with room for a long scroll and a visitor who will paint for a minute."
avoid_when:
  - "Corporate or team pages; the editor, the five rooms and the name in blocks are one person's voice."
  - "Brands that need a calm, light or text-heavy page; the vermilion ground and the pixel monospace are loud by design and tire in long prose."
  - "Pages that already run a canvas toy or a pinned scene nearby; two pointer engines on one screen fight for the hand."
---

## Why it works

**The one bold idea: the title is a level, and he left the end of it for you.** The first screen is one canvas from edge to edge. Its platforms spell FIRST ROOM in stone blocks, each letter seven tiles tall, about 1,160px wide on a laptop. The letters work as a level: the ladder leads to the corridor between the two words, the corridor leads to a door on top of the last letter, one O holds rain and the other a key. Two columns of the M are missing and drawn as dotted cells. Pick solid ground, fill them, and the door opens.

- **The headline finishes in the soil.** The `h2` is "The first room teaches the whole game"; the first half is the tiles, the second is set in Departure Mono on the dark soil under the grass, with two sentences, six tiles and two buttons. Nothing else is on the first screen.
- **Two voices.** The pixel face is for headings, labels and figures. Everything that is read is a proportional grotesque at 18 to 20px.
- **Real tiles.** The first room has its own set of 8-pixel tiles, lit from the upper left: joints, a lit top, a shaded foot, moss that hangs over an edge, a cast shadow half a tile down and right. Soil, grass and flowers are fixed; everything above them can be painted over or erased.
- **The rest of the page is made of the same parts.** Five dungeon rooms walked by scroll, a stepped difficulty curve, a room in four layers, six rules, a request form and the name TOMÁS in blocks as the sign-off.
- **The minimap waits.** On desktop the seven-block map of the page appears once the first room has been left, so nothing sits on the level. On phones it is a strip along the bottom.

## Do not touch

- **Whole-number scales.** The tile is a multiple of 8 CSS pixels (24, 32 or 40 on desktop, 16 on tablets) so the 8-pixel art is never resampled; on phones it is 12, which is whole on 2x and 3x screens.
- **The composition is computed.** FIRST stands at the left wall and ROOM one screen lower at the right wall; spare columns become ledges. If you change the word, keep letters seven tiles tall with two-tile stems and check 360, 768, 1366 and 1600.
- **The missing blocks** (`o` in `WORD.M`) are the invitation. Keep them few and at an edge.
- **Painted tiles stay.** No decay, no timer. Start again restores his layout.
- **The route is computed once** (`bfs()` through `STOPS`, 84 steps) and every door threshold follows from it.
- **Hues keep their jobs.** Yellow for the player, the primary action and focus; the five tile hues for their tile and chapter; faults are always hatch plus words, because the ground is red.
- **No loops.** Each canvas redraws only after a change.

## Motion

House rule: hard cuts on an 80 ms frame (`--frame`). Nothing eases. GSAP is used for timing (`timeline().call()` at fixed times, one linear tween for the rebuild), ScrollTrigger for the walk and the drop, and Lenis for wheel smoothing on `gsap.ticker` (`lerp: 0.1`, `autoRaf: false`, `lagSmoothing(0)`, `anchors: true`, `lenis.on('scroll', ScrollTrigger.update)`; touch keeps native scrolling). CSS keyframes and transitions use `steps()`. The load sequence waits for `document.fonts.ready` plus `document.fonts.load('16px "Departure Mono"')` raced with 1.5s, and for a visible page; if the timeout wins, the layout is refitted when the font arrives. It is skipped if the page opens more than 120px down. Only transform, visibility, clip-path and canvas pixels change over time; colours switch in one cut. Everything is built inside `gsap.matchMedia` (motion, reduce, fine pointer, height 540, width 1024), and its cleanup removes listeners, timeouts, ScrollTriggers, the rebuild tween and Lenis, and restores the stills.

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| The grey box, touch | The first tile waits: it is placed when the finger moves sideways (a drag paints; `touch-action: pan-y` leaves vertical drags to the page) or lifts (a tap), and dropped if the browser takes the gesture for a scroll | `pointerdown`, `pointermove`, `pointerup`, `pointercancel` | As above | The same |
| The grey box, keyboard | Arrows move the cell cursor (starting beside the spawn), Space or Enter places, 1 to 6 pick the tile; a live region says the cell and what changed | `keydown` on the focused canvas | Instant | The same |
| Palette and reset | Picking a brush moves the white selection frame (`inset: -4px`, 2px) and updates the readout; Reset restores the layout | Click, tap, Enter or Space | Instant; the icon drops 2px while pressed (0.14s minimum) | The same |
| The story so far | CSS `position: sticky` frame, 100svh tall, over `100svh + 84 x --step-px` of scroll; one ScrollTrigger maps progress to a step of the route (`floor(p / 0.96 x 83)`) and redraws the dungeon only when the step changes | Scroll, when the window is at least 540px tall and `fitPin()` finds a scale | Scrubbed, one tile per 30px of scroll (22px below 1024); reversible | Not pinned: the whole map with every room drawn and all five cards listed |
| The marker walks | The yellow player sprite moves one tile per step and alternates two walking frames | Each step | One frame per step | Standing at the end of the route |
| Doors and rooms | A door tile is closed, then half open on the step before the marker reaches it, then open; the room behind it cuts from a plate outline to its full drawing (floor, wall hue, props), and its chapter card replaces the last with a cut (`clip-path: inset(50%)` off); the step line reads "Room n of 5, step s of 84" | The marker reaching a door step | Two frames, one per step | All doors open, all rooms drawn |
| Narrow camera | When fewer than 43 columns fit, the visible window of the dungeon follows the marker in whole tiles | Each step | Instant | The whole map at the scale that fits |
| The camera on the minimap | `--at` set to the index of the last part whose top is above 40% of the window (part tops are measured when the page's size changes; a scroll only compares them with `scrollY`); the `--door` rectangle is translated by whole blocks (no transition) and `aria-current` moves | `scroll`, resize | Instant | The same |
| Difficulty curve | DOM: twelve column buttons, each with a 4px white segment at its median, a riser to the next level, and three rows of 3-by-3 pips (hazards, collectibles, exits) growing from the bottom | Tabs (radio change) rebuild it; click, tap or mouse `pointerenter` picks a level; Left, Right, Home and End move between levels | Instant; the picked column wears the white frame and the readout changes | The same |
| The layers panel, eye toggles | Each layer is a pre-rendered 160 by 96 image; switching one off or on steps its pixels through a 4x4 Bayer threshold (25%, 50%, 75%, then all or none) and recomposes the room; the readout names the state (the lit room, the flat room, the grey box) | Click, tap, Enter or Space on an eye | Three dither steps of 70 ms (`--d-dither`) | Instant switch |
| Solo | The room shows only that layer while the button is held; the button inverts | `pointerdown` or Space/Enter held; a click without a press (assistive technology) shows it for 1s | At least 0.2s (`--d-solo`) | The same |
| Primary button, the jump, hover | CSS keyframes on `.face` in `steps(1)`: up 3px, up 6px, down 3px, at rest; at landing two 8px sand dust blocks appear at its feet and step out 7px and up 5px at two-thirds size | `pointerenter` once per entry (fine pointers), `:focus-visible`, and after every release | 0.4s (`--d-hop`): 80 ms per position, dust on the fourth frame | No hop; the face lightens to `--spawn-hot` |
| Primary button, press | The face is scaled to 4px shorter and 4px wider from its bottom edge, in one cut; the dust shows; the face lightens to `--spawn-hot` | `pointerdown`, Space or Enter | Held at least 0.14s (`--d-press`); the jump follows 0.14s after release | Squash without the hop |
| Secondary button, key and lock, hover | A pixel key at the left end of a lane under the label travels to the lock plate at the right in three steps (`transition: transform steps(3, end)`); the rim turns white | Hover, `:focus-visible` | 0.24s (`--d-key`) | Key at the lock at once |
| Secondary button, press | The lock plate cuts to its open drawing and the face inverts (white ground, vermilion label) | `pointerdown`, Space or Enter | Held at least 0.14s | The same |
| Text link, breadcrumbs | The underline is a row of 3px sand dots, one per character cell; a 7px yellow block appears on the first dot and hops two dots at a time to the last, uncovering the walked dots in yellow behind it, and stops there | Hover, `:focus-visible`; on touch, on press (`.is-tap` for 0.9s) | One hop per 60 ms (`--d-crumb`) | The block stands on the last dot and the row is yellow, at once |
| Text field, the hit box | A dashed 2px `--spawn` collision outline 4px outside the border, four 6px corner handles and a readout of the field's size in character cells at its top-right ("31 x 1"); the textarea grows with its text and its readout counts rows | `:focus-within` (a hard cut); the readout on focus and `input` | Instant | The same |
| Text field, invalid | The outline is replaced by a 6px hatched `--fault` bar under the field, the border turns `--fault` and the message fills the reserved line; cleared as soon as the value is valid | Invalid submit; `input` and `change` | Instant | The same |
| Tile-swatch radios | Each kind of game is a 44px well with its tile drawn in it; the chosen one wears the brush's white selection frame | `change` | Instant | The same |
| Lever checkbox | The lever's two drawings swap (handle left, handle right), it turns white and the state reads "no" or "yes" | `change` | Instant | The same |
| Dialog, a new room | A 6x4 grid of `--plate` tile backs over the dialog. Opening: the centre 2x2 backs show and the dialog is clipped to them; then the ring of twelve around them shows while the centre becomes dialog; then the two outer columns, while the ring becomes dialog; then the last backs go | Either bio button; Close, Escape, backdrop | Rings 60 ms apart (`--d-ring`), 0.18s in all; closing runs the rings inward and then closes. A close forced mid-animation is recovered by `settle()` | Instant |
| Success, level clear | The form is swapped for the confirmation (its box keeps the form's height); a violet flag climbs the pole in three steps, then three collectibles cut in one after another above "Level request logged."; focus moves to the heading | Valid submit | Flag 0.24s `steps(3)` (`--d-flag`), collectibles at 0.40, 0.56 and 0.72s (`--d-coin` apart) | Flag up and collectibles shown at once |
| Back to the form | "Change this" swaps the form back with every value kept and focus in the name field | Click | Instant | The same |
| Wordmark, TOMÁS in blocks | Canvas: the name is 5x7 glyphs plus the accent, on a 29 by 10 block grid sized to the content width; each letter's columns fall as stacks, left letter first, bottom block first, each from its height plus two blocks, rounded to whole blocks | ScrollTrigger on the sign-off, start `top bottom`, end `bottom bottom`, scrubbed (built at 90% of the way) | Column i starts at i/25 x 0.8 of the progress and lands within 0.14; reversible | Built |
| Wordmark, knock | A block under the pointer jumps one cell up, then falls back in two steps (half a cell, then home) | `pointermove`, `pointerdown` (touch: a tap or drag) on the built name | Up for 0.16s (`--d-knock`), half a cell for one frame | Still |
| Wordmark, rebuild | The drop is replayed from empty to built | "Rebuild the name" (keyboard and touch equivalent; shown only with motion) | 1.6s linear (`--d-rebuild`), still in whole blocks | Button hidden |
| Small presses | Brush icons and eye icons drop 2px; chart columns and hovered plates take `--deep`; a minimap block inverts | `pointerdown`, Space or Enter | Held at least 0.14s | The same |
| The first room, pointer | Canvas: the brush lays the chosen tile on every cell between the last and the current sample; tiles redraw their edges from their neighbours; when the M is whole the door turns yellow | `pointerdown`, and `pointermove` with the button held | Next animation frame; permanent | The same |
| Load, the level scrolls in | The level enters from the right edge one column at a time, then the line, the lede, the tiles and the buttons cut in | Load | 25 ms per column, copy done by about 1.7s | Full level and copy at once |

## Lineage

| Effect | Descends from | What changed |
|---|---|---|
| Pointer engine, the grey box | Lattice of cells lit under the pointer (`cta-indie-game`); crate as a grid inventory (`crud-cartridge-stall`) | Nothing lights and nothing fades: the pointer places tiles that stay, of a type the visitor picks, and each solid tile draws its edges from its neighbours. The visitor packs the grid, not an algorithm |
| Headline, collision boxes | Headline uncovered by a wake (`cta-indie-game`); type metrics | No wake and no mask travels: each line is first only its hollow collision box, then the text cuts in inside it, and the box goes one frame later |
| Load, the level scrolls in | Tiles build in (`story-speedrun-marathon`); lot tiles laid in diagonal rows (`portfolio-isometric-artist`) | The whole level enters from the right edge one column every 25 ms, as a level scrolls into a camera; no tile arrives on its own and nothing is diagonal |
| Pinned scene, five rooms | Floor plan with a marker that walks the shortest path to the room pointed at (`nav-game-museum`); scroll plays a run (`story-speedrun-marathon`) | Scroll is the walk, one tile per 30px, on a breadth-first route computed once through fixed stops; the pointer plays no part; rooms are outlines until the marker opens their door in two frames |
| Scroll marker, the camera | You-are-here marker on a minimap strip (`nav-game-museum`); the order list (`portfolio-chiptune-composer`) | A minimap of the page's seven parts, fixed at the right edge, with a hollow camera rectangle that cuts a whole block at a time; the blocks are the navigation |
| Chart, the difficulty curve | Marks on a stepped grid; stepped bars | No bars: one stepped line of median attempts across twelve levels, with three rows of pips under it for hazards, collectibles and exits, picked by pointer, tap or arrows |
| Toy, the layers panel | Filter chips turning blocks hollow; ordered-dither transitions (`faq-handheld-clinic`) | Four layers of one room with eye toggles; only the changed layer dithers, through three Bayer steps, and the others hold; Solo shows one layer while held |
| Text link, breadcrumbs | Map pin dropping onto a dotted route (`nav-game-museum`); endpoints (`portfolio-security-researcher`) | The underline is the dotted route from the start, one dot per character cell; a player block hops along it two dots at a time and stops on the last dot, turning the walked dots yellow |
| Primary button, the jump | Brick that bumps and pops a gem (`story-speedrun-marathon`); nudge (`portfolio-isometric-artist`) | The whole button hops once (3, 6, 3, 0px) and lands with two dust blocks; nothing pops out; the press squashes it instead of moving it |
| Secondary button, key and lock | Padlock shackle and keyhole pip (`contact-privacy-helpdesk`) | A key travels the button's width to a lock plate in three steps on hover; the press opens the plate and inverts the face. Nothing drops or turns |
| Text field, the hit box | Pad tinning (`features-cyberdeck-kit`); double wall (`portfolio-security-researcher`) | A dashed collision outline 4px outside the field with four corner handles, cut in at once, and a readout of the field's size in characters; invalid turns the outline into a hatched bar |
| Choice controls | Eye toggles; radio buttons as stepped diamonds (`contact-privacy-helpdesk`) | Radios are square tile swatches framed like the active brush; the checkbox is a lever with two drawn positions |
| Dialog, a new room | Tiles building in (`story-speedrun-marathon`); panel through dither levels (`faq-handheld-clinic`) | A 6x4 grid of tile backs assembles outward from the centre in three rings, 60 ms apart, each ring turning into dialog one ring later; it leaves ring by ring inward. No dither |
| Success, level clear | Waving flag (`hero-racing-arcade`); gems (`story-speedrun-marathon`) | The flag does not wave: it is raised up a pole in three steps, then three collectibles cut in one after another over the heading |
| Wordmark, TOMÁS in blocks | Falling-block assembly scrubbed by scroll (`features-cyberdeck-kit`); dust settling into a name (`footer-cartridge-publisher`) | Square blocks in the five tile hues drop column by column per letter, left letter first, in whole blocks; once built, a pointed block is knocked one cell up and falls back in two steps; a Rebuild button replays the drop |

Art direction pass, December 2026: the boxed tile editor became a full-bleed level whose platforms spell the title; body text moved from the pixel monospace to Familjen Grotesk.

## Adapting

1. **Word.** Edit `WORD` and the two `write()` calls in `reset()`. Up to about 30 columns per line fits a phone. Put the blocks the visitor completes as `o`.
2. **Props.** The ladder, water, keys, ledges, door and player are placed relative to the words in `reset()`.
3. **Colours.** Change `--ground`, derive `--well`, `--plate` and `--deep` from it, then the `LIT` shades in the script (cast shadow, hills, soil). Recheck `--white` and `--sand` on every tone.
4. **Copy.** The line in the soil is about 25 characters, the lede two sentences. Now takes three pairs, the story exactly five chapters, the rules any number.
5. **Data.** `DATA.games` (equal-length arrays), `DATA.max`, `CONTACT`; the dungeon in `ROOMS`, `DOORS`, `HALLS`, `PROPS`, `STOPS`; the layers room in `ROOM`, `LAMPS`.
6. **Retime or remove.** Every duration is a `--d-*` token. To remove the pin, delete the `layout()` call and the `.pin` rules.
