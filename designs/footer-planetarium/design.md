---
title: A sky set in its own letters
section: footer
subject: The site footer of Calderwick Planetarium, a small planetarium in a street-lit Pennine mill town (fictional), at 53.7° north.
aesthetic: Sodium street-light orange with fat black Greek letters, and one switch that puts the lamps out and turns the whole footer into a painted star ceiling, ultramarine and pale gold.
mode: light
style: ascii
fonts:
  - Vollkorn, variable wght 400-900 (Google Fonts)
js: "Works out the sky over the town for the present minute from 5,044 packed stars, the Moon and five planets, and prints each star as its own Greek letter on a canvas, sized by brightness. One button puts out the street lights: the stars down to magnitude 6 arrive in order of brightness and the count climbs with them. Drag or use the compass to turn, point at or pick a constellation to have it drawn in dots. Also: open or closed now, and a newsletter form with its outcome in place."
libraries: []
tags: [ascii-art, astronomy, planetarium, star-map, greek-letters, canvas, real-time, constellations, light-pollution, newsletter, footer]
use_when:
  - A planetarium, observatory, science centre, dark-sky place or astronomy society needs a footer people stay in.
  - The subject has a real, computable state for this minute and place (sky, tide, traffic, weather).
  - One switch between two whole colour worlds tells the story of the brand.
avoid_when:
  - The footer must hold a large sitemap. There is room for about a dozen links.
  - The page above it is already orange or ultramarine and loud. This footer takes over the screen.
  - The place it stands for is not known. The sky is only true for one latitude and longitude.
---

## Why it works

**The bold idea: every star is its own letter.** Astronomers have named the bright stars with Greek letters since 1603, α for the first in a constellation, then β and γ. So the sky needs no dots and no pictures. Sirius is an α nearly 200 pixels wide, Rigel is a β, and Orion is recognisable because the letters stand where the stars stand.

- **The two colours are the argument.** A sodium lamp burns at about 2,000 K, and that is the orange of the ground. Under it only the stars brighter than magnitude 3 are left: about 80. Put the lamps out and the page goes to the ultramarine and gold of painted star ceilings, with about 2,500. That difference is why a town builds a planetarium.
- **The count is the headline.** It counts the stars actually above the horizon at that minute, for the limit in force, and it climbs as they arrive. It lies under the horizon, where the town is, so that it never covers a star.
- **The sky is true.** Positions come from a catalogue and are turned for the latitude, the longitude and the minute. The Moon and planets, which have no letters, are printed as words. The formulas were checked against the solar eclipse of 12 August 2026, the 2020 meeting of Jupiter and Saturn and the March 2026 equinox. Refraction and precession since 2000 are left out; both are smaller than a letter.
- **Show times are sized like stars.** The next show is the brightest, the ones after it grow fainter, and those already gone are thin. The row is worked out from `OPEN`, and turns to the next open day once the last show has begun.
- **The switch stands in the town.** On a phone the button that puts out the street lights is under the horizon, so it covers no star.
- **It says so when it is not dark.** In the daytime the footer tells you these stars are only here for now, and offers tonight instead.
- **Letters give way like names on a map.** Stars of similar brightness that would collide both shrink, a faint one next to a bright one shrinks alone. That is what keeps Orion's belt three stars. A star that falls inside the body of a much brighter letter is counted but not printed: β Canis Majoris disappears into Sirius.
- **The grid is the light itself.** Skyglow over the town and the Milky Way are the same field of small Greek letters, ordered by how much ink each one measures in the real font. The Milky Way thins out at its edges, letter by letter, so that it never reads as a block of text.

**Rejected first idea:** a black footer with white dots, thin constellation lines and a silhouette of a dome. Also rejected: dim red on black for night vision, which this collection already has, and a giant wordmark.

**Defaults:** none are used. The display serif is here because the stars need fat Greek letters, and the words then share their face.

## Do not touch

- The size curve (`sizeOf`) and `settle()`. Together they make constellations recognisable. A steeper curve hides neighbours, a flatter one turns the sky to confetti.
- The horizon is a straight line because the projection is stereographic and centred on it. Changing the projection bends it.
- The number is counted, never written. If the limits `TOWN` and `DOME` change, it follows.
- The daylight sentence. Without it the footer would claim stars nobody can see.
- On a phone the two neighbouring compass points stay at the edges, so that a tap can always turn the sky, and the constellations sit in one row that scrolls and fades at its right edge to say so.
- One sentence stands for the canvas for screen readers; turning and picking are real buttons below it.
- The licence notice of the star data in the script.

## Motion

| Animation | Role | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Lamps go out: ground and ink change, then the stars arrive from bright to faint while the count climbs | signature | Button (from the keyboard: immediate) | 0.42 s colour, 2.4 s stars | Immediate |
| Lamps come on again | response | The same button | 0.7 s | Immediate |
| Sky turns to a direction or a constellation | response | Compass, constellation name | 0.8 s ease-out | Immediate |
| Sky follows the hand | response | Horizontal drag | Direct | Direct |
| Constellation steps forward, the rest steps back | response | Hover, tap, or its name | Immediate | Immediate |
| Button frame | response | Hover | 0.12 s | None |

The sky is redrawn once a minute, and otherwise only when something changes and it is on screen. At load the work is cut into short tasks behind the still, and star pairs are compared by straight distance first, by arc only when close; the Milky Way is unpacked when the browser is idle.

## Photographs

None. `img/sky.webp` is this page's own drawing for 23 December 2026, 22:45. It is shown when scripts or canvas are missing, together with the words for that moment.

## Lineage

Round 4 (December 2026), from [bas3line/ascii](https://github.com/bas3line/ascii) (ascii.rest) commit c0db8a4, MIT, Copyright (c) 2026 bas3line. Taken and adapted: the idea of a field worked out cell by cell and shaded with characters, from `src/kit/field.ts` and `math.ts`. Added here: the star map, letters for stars, sizes that give way, the ramp measured from the page's font. Nothing is loaded from ascii.rest.

Stars, constellation figures and the outline of the Milky Way are packed from [d3-celestial](https://github.com/ofrohn/d3-celestial), BSD 3-Clause, © 2015 Olaf Frohn; the notice is in the script and the credit on the page. Planet and Moon positions use Paul Schlyter's published method.

## Adapting

Set `LAT`, `LON` and `ZONE` for the place, then change the town's name in the text. South of about 30° south, also remove the southern cut in the Milky Way data, which stops at 44° south. `TOWN` is the faintest magnitude the street lights leave: 3 for a town, 2 for a city, 4 for a village. Opening hours live in `OPEN` and must match the list in the HTML.

| Token | Role |
|---|---|
| `--town`, `--town-ink` | Lights on: ground and letters |
| `--town-soft`, `--town-dim` | Skyglow letters; stars that step back |
| `--dome`, `--dome-ink` | Lights out: ground and letters |
| `--dome-soft`, `--dome-dim` | Milky Way letters; stars that step back |
| `--t-count` | The number. "2,498 stars" has to fit the width on a phone |
