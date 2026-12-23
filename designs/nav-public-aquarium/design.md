---
title: Aquarium navigation held in a glass lens
section: nav
subject: The site navigation of Port Ellery Aquarium (fictional), a public aquarium with four halls, daily feedings, visiting hours, school visits and tickets.
aesthetic: A clownfish turned into a page. White, ink and orange stripes across a full-bleed photograph of the gold anemone it lives in, one round heavy sans set large, and a single piece of thick clear glass standing over the stripes.
mode: light
style: glass
fonts:
  - Gabarito, variable wght 400-800 (Google Fonts), the only family. 700 for the bar, titles and links, 600 for today's hours, 400 for text.
js: "Draws the glass in WebGL2 (one lens on the bar, melted into one menu when open) from the photograph, the stripes and the words behind it; moves it on springs; opens menus by click, key or dragging the lens; on phones follows the scrolled row of words; shows the page picked in the menu, swaps the photograph for that page and fills in today's hours from the weekly table."
libraries: []
tags: [aquarium, museum, visiting-hours, menu, refraction, photographic, public-service]
use_when:
  - A visitor attraction or institution (aquarium, zoo, garden, museum) with four to six short section names and good photographs of its own.
  - The navigation is the first thing on the page and can take a tall bar.
  - Opening hours and what is on today matter as much as the page list.
avoid_when:
  - More than six sections, or section names longer than about nine letters; the bar needs room round every word.
  - Dense products where the header must be under 64px tall.
  - No strong photograph. Over a flat colour the glass has nothing to bend.
---

## Why it works

**The bold idea: the current section is held by a thick piece of real glass.** A lens taller than the bar stands over one word. It magnifies the word, bends the edges of the stripes into curves and pulls the water in at its rim. Pick another section and it travels there, bending every word it crosses; then it runs down into the menu, so lens and menu are one body of glass.

- **The stripes make the bending visible.** Glass over a photograph alone reads as blur. Straight ink lines, a flat orange and a white strip turn into curves as soon as the lens touches them, so the refraction explains itself.
- **The bar solves contrast.** Section names are ink on flat orange (7.1:1; 5:1 in the darkest part of the lens, at 54px bold), never on the photograph. In the menu the glass is clear at its rim and milky in its body, so the text measured at least 7.1:1 on the rendered pixels over all four photographs, at 1440 and 390 wide.
- **The rim looks outwards.** The bend samples beyond the lens instead of towards its centre, as a slab lying on a picture does. The held word is never doubled, and the photograph always shows inside the lens.
- **Every page has its water.** Each page names one of four photographs, so choosing a hall changes what the glass is bending. The stripes stay the same.
- **Phone: the words move, the lens does not.** The bar drops to the thumb and becomes a row you swipe under a fixed lens. The menu grows upwards from it. The words either side show whole, and an ink chevron at the edge says there are more and moves the row by one, so no hamburger is needed. A phone on its side gets the desktop order at a lower height, with menus that fit under the bar.
- **Hours without a click.** The white strip carries today's hours, read from the weekly table in the Visit menu (with "closed now" once the day is over), with today marked there in bold and in words.

**Rejected first version:** a navy or teal page with a frosted pill bar floating at the top, a glowing jellyfish and "Discover the ocean" on the left. It is default 12 and every aquarium template.

## Do not touch

- `reach()`. It stops the rim looking as far as the next word, which would show as a cut-off letter.
- The lens must stay taller than the bar (`--lens-over`) and overlap the strip above and the photograph below. Inside the bar it would bend nothing but orange.
- The bend direction and depth in the shader (`bend`), and `padX()`: the lens needs that much room round a word or the first and last letters are pulled out of shape.
- Two pieces of glass at most: the lens and one menu, always joined.
- Only the words of the bar are painted into the glass. The aquarium's name and hours above it are left out on purpose: folded small in the rim they read as garbled text.
- `#glass` sits above the words and paints them from the same metrics. If you change the font of `.word`, the canvas follows; if you add an icon or a border to a word, draw it in `paintWords()` too.
- The focus ring: the glass covers the held word, so `.ring` draws the ring round the glass. Keep it.
- Keyboard: Enter or Space opens at once, arrows move along the bar, Tab goes from an open word into its menu, Escape closes and returns focus. No travel on any of these.
- The canvas draws only while something moves. Do not turn it into a constant loop.
- `#glass` is only as large as the glass and its shadow. `frame()` sizes it once for a move and slides it with the lens; a canvas over the whole photograph costs ten times as much.
- `ready()` builds the shader and runs it once out of sight while the canvas is hidden. Nothing may be uploaded or drawn before it is done, or the page stops until the graphics driver answers.

## Motion

Springs, not curves (values from the source kit, a little faster). All of them start from where the glass is, so every move can be interrupted.

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Lens travels, swells by a tenth and settles | signature | Click or tap on a section, or letting go after a drag | About 0.35 s | Jumps |
| Menu grows out of the lens, its text appears once the glass covers it | signature | Same press | About 0.2 s | Shows at once |
| Menu runs back into the lens | exit | Press outside, on the same word, or a link | About 0.2 s, stops catching clicks at once | Gone at once |
| Lens follows the finger or mouse | response | Dragging on the bar | Direct | The same |
| Words pass under the lens (phone) | response | Swipe | Native scroll with snapping | The same, without smooth scrolling |
| Photograph crosses over | response | A page with other water | 0.5 s | Instant |
| Rim light leans to the pointer | response | Mouse near the lens | Direct | Off |
| Underline draws under a word | response | Hover or press | 0.18 s | Instant |
| Any of the above from the keyboard | response | Enter, Space, arrows, Escape | Instant | Instant |

## Photographs

`--orange` is the clownfish in `anemone.webp`, `--white` its bars, `--ink` its black edging; the page ground behind the photograph is the anemone's shadow. All photographs are the full frame at 1024 px, the largest size published.

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/anemone.webp` | Two clownfish in a gold anemone, Bonegi Beach | Scorpio's Sting | CC BY 2.0 | https://www.flickr.com/photos/docmartens/2888791311 |
| `img/snapper.webp` | School of yellow-tailed striped snapper, Eddy Reef, Great Barrier Reef | Paul Toogood | CC BY 2.0 | https://www.flickr.com/photos/mission-beach/6811819484 |
| `img/jelly.webp` | Jellies with amber-striped bells | Michael Fraley | CC BY 2.0 | https://www.flickr.com/photos/mrfraley/9220321946 |
| `img/green.webp` | Green anemone from above | Ana_Cotta | CC BY 2.0 | https://www.flickr.com/photos/ana_cotta/2209624906 |

Found through Open Images. The page credits the photograph on screen. Species are not named beyond what the photographs plainly show.

## Lineage

Round 4 (December 2026), from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, commit 7c332aa, Copyright (c) 2026 Bilal Abdullah Gürşen; the full notice is at the top of the script and must stay there). Adapted from React to plain JavaScript: the lens shape and smooth union, the bevel height field, the graded bend with colour split, the golden-angle frost, inner shading, rim light and caustic, the spring solver and the idea of a tab lens. Changed: the rim bends outwards, lens and menu are one shape in one canvas, the photograph and stripes are composed in the shader. Left out: the mirror of nearby elements and the kit's other components.

Whole-page pass, December 2026: the white strip is taller (96px) so the lens stands clear of the name, and the phone row got smaller words and chevrons.

## Fallbacks

- **No WebGL2 or a lost context:** the lens becomes a pale outlined ellipse behind the word and the menu a nearly solid panel. Everything works the same.
- **No JavaScript:** all menus are listed on the orange and all pages follow in the label.
- **Opened from disk (`file://`):** browsers do not let WebGL read the photographs, so the script carries four 480 px copies (`SMALL`) for the glass alone. If you only serve over HTTP, delete them.

## Adapting

Replace the four photographs, then the `WATER` table (crop, alt text, credit), then the three stripe colours, taking them from your main photograph. Give each page a `data-water`. A page needs an `article` with an id and one link to it in a menu; the script finds its section from that. Longer section names: lower `--t-word` first, then `padX()`.

| Token | Role |
|---|---|
| `--orange`, `--ink`, `--white` | The stripes, all text, the label and the credit |
| `--glass-tint` | What the open menu is milky with. Keep it light if `--ink` is dark, and measure again |
| `--glass-solid` | The menu without WebGL |
| `--strip-h`, `--line`, `--band-h`, `--lens-over` | Heights of the three stripes and how far the lens stands out of the bar |
| `--t-word` | Size of the section names; sets how large the lens is with `--band-h` |
| `--edge` | Side margin. The lens needs about 50px of it at the first and last word |
