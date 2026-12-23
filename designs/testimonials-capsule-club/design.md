---
title: Testimonials as one open capsule in front of a giant capsule machine
section: testimonials
subject: "Capsule Club, a fictional monthly subscription from three people in Nagoya who post a small pixel creature by an independent artist; nine subscribers tell what happened to theirs, with a subscription form."
aesthetic: "A capsule machine so close that its globe leaves the window: electric violet, thick dark outlines, balls in aqua, coral and lime with a pixel creature behind each clear half, a brass crank, and one capsule pulled open around a cream slip of paper."
mode: dark
style: retro
fonts:
  - "Mochiy Pop One (Google Fonts, 400): title, headings and the names of subscribers. A round Japanese display face that belongs on toy packaging."
  - "M PLUS Rounded 1c (Google Fonts, 500 to 800): quotes and all other text."
js: "Draws nine creatures from small letter maps, fills the globe with them once as SVG, closes and opens the capsule when the crank is turned, and runs the dialog and the subscription form (nothing is sent). No library."
libraries: []
tags: [testimonials, quotes, capsule-toy, subscription, japan, pixel-art, svg, playful, one-at-a-time, form, dialog]
use_when:
  - "Six to a dozen short stories from customers, each tied to a thing they received."
  - "Toys, stationery, snacks, stickers and other small post."
  - "Quotes that say what went wrong and how it was fixed."
avoid_when:
  - "Praise in one line, or logos of companies. There is nothing to open."
  - "Pages where all quotes must be readable at once."
  - "Serious services: health, money, law."
---

## Why it works

**The one bold idea: you stand with your nose against the machine.** The globe is wider than the window, so what you see is capsules from edge to edge, and one of them is open in front of you with a story inside.

- **One voice at a time.** The quote has the size of a headline and the whole middle of the screen. Turn the crank and the capsule closes, changes colour and opens on the next.
- **The figure is the evidence.** Each subscriber comes with the creature they talk about, in the slip, in the globe and on the shelf below.
- **Two ways of drawing, kept apart.** The machine is smooth with one thick outline; the creatures are pixels, because that is what the club sells.
- **Colour has a job.** Aqua, coral and lime are the three series and appear only on capsules, in the globe and in the tray. Violet is the machine, brass is the thing to turn.
- **The shelf is an index.** Nine creatures in a row; press one to read its story.
- **You order from the tray.** Under the shelf the machine comes back: three capsules, each the size of a football, hold the creatures of a series. Choosing one lifts its lid. The order slip lies in front of them on the same cream paper as the stories.

## Do not touch

- **The globe stays cropped.** Shown whole, it becomes an illustration of a machine.
- **Slip between the halves,** 40px over each seam. On phones the halves go above and below.
- **One outline colour,** `--ink`, everywhere, including the creatures.
- **Quotes under forty-five words,** so that the slip keeps its height. On phones a short quote is set larger (`--fit`) so that the slip is full and the crank does not move.

## Adapting

Edit `S`: series, creature, name, place, quote. A creature is sixteen rows of eight letters in `PET`, the left half of a front view; `k` is the outline and the other letters are colours in the object before it. The number of capsules follows from the size of the window.

## Motion

| What | Values |
|---|---|
| Crank turns once round | on press, 550ms |
| Capsule closes and opens | on press, 160ms each way |
| Lid of the chosen series lifts | on choice, 220ms |

With reduced motion the story simply changes. Nothing loops.

## Tokens

| Token | Role |
|---|---|
| `--violet`, `--deep`, `--glass` | Body, rim and inside of the machine |
| `--ink`, `--milk`, `--rule` | Outline and text, paper, table lines |
| `--pond`, `--attic`, `--rooftop` | The three series |
| `--brass`, `--brass2` | Crank and focus |
| `--body` | Height of the machine's body, in hundredths of the window |

## Lineage

Art direction pass, December 2026: a small machine beside a card and a grid of nine quotes became a cropped machine with one open capsule and a shelf; Mochiy Pop One and M PLUS Rounded 1c replaced the shared family faces; the pile simulation, GSAP and Lenis were removed. Later that month the form left its flat aqua ground for the machine's tray.
