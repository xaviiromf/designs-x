---
title: Tannet Baths
section: process
subject: How to use a fictional public hot-spring bathhouse for the first time, in five steps from the shoe lockers to the rest room.
aesthetic: "A doll's house in pixels: the bathhouse cut open along its length, honey-coloured timber, white and sea-green tile, turquoise water and autumn maples outside. Page and picture share one flat pale aqua, with terracotta roof tiles as the only strong accent. Livvic, a soft-cornered sans, for all text."
mode: light
style: pixel
fonts:
  - Livvic (Google Fonts, 500 to 700)
js: "One small inline script. It draws lit sprites from picture sheets on small 2D canvases, ten frames a second, and places the visitor from the scroll position. Everything was rendered beforehand. The scroller is native, so the page works by swipe, trackpad, links or arrow keys. Without the script the same scroller shows five stills."
libraries: []
tags: [cutaway, interior, horizontal-scroll, sprites, instructions, wayfinding, water, scroll-camera]
use_when:
  - A real sequence that happens in different places, one after another (a clinic visit, an airport, a museum route, a first day at a gym).
  - First-time visitors who are nervous about doing the wrong thing.
  - Each step needs two or three sentences, not a paragraph.
avoid_when:
  - The steps are software screens or abstract stages with no place to show.
  - There are more than six steps, or people need to compare them side by side.
  - The instructions must be printed; use a plain list.
---

## Why it works

**The process is a building, and you walk through it.** The bathhouse is one long house with its front wall taken away. The five steps are its five rooms, in the order you meet them, and the visitor in the red jumper goes with you: out of one door and in at the next. Nobody has to be told that washing comes before soaking, because the wash room is in the way.

- **Text and place move as one.** Each instruction sits right under its room, in the same sideways scroller. A swipe moves the house, the visitor and the words together.
- **Light tells you how to behave.** Cool daylight at the door, hard white tile where you scrub, warm wood and steam where you go slowly, open air on the porch, lamps and a stove where people sleep.
- **No frame around the picture.** The sky of the scene and the ground of the page are the same colour, so the house stands on the page instead of inside a panel. The next room always shows at the edge.
- **Rules as practical sentences.** Where to leave the key, how hot the water is, what to do if you feel dizzy. No customs explained, no exotic decoration.
- **The section shows how it works.** The hot-water main runs through the foundations to the pool, and the pool is cut open so its steps and depth are visible.

**The slop version we rejected:** a cream page with five numbered cards in a row, thin line icons of a towel and a drop, a wave divider and the word "ritual".

## Do not touch

- One panel is one room: 480 art px. If the panel and the room stop matching, the text slides against the house.
- `--air` is read from the rendered sky. If you change it, change `GROUND` in the scene and render the pictures again.
- `--px` stays a whole number of device pixels, with `image-rendering: pixelated`.
- The scroller is native. Do not turn vertical scrolling into sideways movement.
- The pictures obey the rules beside them: socks past the wooden step and shoes by the lockers, a towel round the waist at the stools, only heads and shoulders above the pool, robes everywhere else. Change a rule and its picture together (`cast` and `person` in `scene/bathhouse.js`).
- Washers are seen from behind, and everyone is a plain adult. Keep it that way.
- Cloth hangs as robes or lies folded, in oat and ochre. A striped or two-colour towel on a rail reads as a flag.
- Only the current room shows its text on wide screens; the neighbours show their picture. Tabbing to a hidden link walks there first. The motion audit lists those faded texts under `reduced`; each one shows as soon as its room is reached.
- The stills in the HTML are the player's own first frame, so the swap from still to moving shows nothing. If you change a sheet, rebuild the stills with it.
- Each room keeps its own vanishing point, like a row of boxes. One shared point flattens the end rooms.

## Motion

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The visitor walks to the next room | signature | 16-frame sprite placed from the scroll position, on a 2D canvas | Swipe, trackpad, room link, Next | Follows the hand; links take 0.9s for one room, 1.4s at most | Jumps to the room, stills only |
| Steam, pouring water, breathing, a bather rinsing, the stove | signature | Rendered loops from picture sheets (steam: 72 frames, 7.2s) | While that room is on screen | 10 frames a second | Still |
| Current room in the menu | response | MI1 | Room change | 0.16s | Instant |
| Buttons | response | MI1 | Hover, press | 0.16s | Instant |

Arrow keys and Enter go to a room at once. Any touch, wheel or key stops a walk in progress. One timer runs, and only while the house is on screen, the tab is shown and nothing is held. "Stop the steam" holds everything that moves by itself; the walk still follows the hand.

**Cost.** No WebGL and no engine on the page. The first room needs about 410 KB of pictures, with the steam next door; the pool's steam (350 KB) loads one room ahead. On a wide screen the house lies inside the scroller, so the browser moves it. On a phone a room is wider than the text under it, so the script pans the house with one transform.

## Lineage

Round 4 (December 2026), from the third set of source projects. The pictures were rendered with [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar, commit `8c77ab4`, MIT licence. The page ships none of its code.

What we took: the engine as a drawing tool (pixel buffers with depth, palette snapping, the figure rig used for the visitor and the bathers, the veil that draws steam) and its method of looking at rendered frames in rounds. What is ours: the small ray tracer that builds each room in one-point perspective with counted light, the furniture, the hillside, the walk tied to a native scroller, the player, the page and the copy. No artwork from the project is used.

An earlier version ran the engine in the page. It froze for seconds on load, so the rendering moved to build time.

## Adapting

Each room is a list of boxes, cylinders and ellipsoids in metres with a material each, so a room can be refurnished without drawing. The sources and the steps to render again are in `scene/` (start with its README). To swap in pictures made another way, keep the sizes: a house of 2880 x 280 art px with 240 of garden at each end, one still of 480 x 280 per room, and sprites on a transparent ground listed in `CAST`. Keep four to six rooms, each with a heading of two to four words.

| Token | Role |
|---|---|
| `--air` | Page ground and sky, one colour |
| `--ink` | Text and the current room |
| `--roof`, `--roof-deep` | The Next button, from the roof tiles |
| `--px` | CSS pixels per art pixel |
| `--panel` | Width of one step |
| `--rows`, `--lift` | Art rows shown and rows cropped from the top. Windows shorter than 860 px lose sky, roof and foundation so the step and its button stay on the first screen (down to 650 px) |
| `--aim` (on each room) | Which part of the room a phone looks at, in art px from its middle |
