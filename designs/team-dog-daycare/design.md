---
title: Dog daycare team by play group
section: team
subject: Hartley Yard Dog Daycare, a fictional indoor dog daycare in a converted yard, introducing its staff through the four groups the dogs spend the day in.
aesthetic: Pine-green recycled-rubber play flooring flecked with coloured granules, a top-down plan of the yard drawn in fence mesh and play kit, nylon-collar colours for each group and staff shown as anodised dog ID tags, all set in Baloo 2's round, sturdy letters.
mode: dark
style: playful
fonts:
  - Baloo 2 (Google Fonts, variable wght 400-800), the only family. H2 at 800, group and tag names at 800, labels and buttons at 600-700, body at 500 with +0.01em tracking and 1.6 leading for light text on the dark floor.
js: Lays the yard plan out wide or square for phones, walks the day's dogs from the front door to their group's yard once the plan scrolls into view, hangs the ID tags as each group arrives, answers the three-question group finder by dimming the other groups' yards, dogs and staff, runs Lenis, and opens a roller-shutter dialog to book a free assessment morning with a validated form and a confirmation.
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [dogs, pets, daycare, staff, groups, plan, svg, finder, dialog, form]
use_when:
  - A care service where people are organised by who or what they look after (dog daycare, nursery rooms, care-home floors, school year groups), and a parent or owner wants to know who will be with theirs.
  - The place has a layout worth drawing and the sorting into groups is the reassurance.
  - You need a warm, friendly dark section that is not neon or night-time.
avoid_when:
  - Teams with no groups or physical place. A plain staff grid serves better.
  - More than about six groups; the plan and the collar colours stop reading at a glance.
  - Formal services (legal, medical specialists) where tags and paw-level play would undercut trust.
---

## Why it works

**The one bold idea: drop-off.** The section opens on a top-down plan of the yard, and when it comes into view the morning's dogs come in at the front door one at a time, trot up the corridor, turn through their group's gate and settle at their spot: on a nap bed, by the paddling pool, beside the tunnel. It shows, in two seconds, the thing an owner wants to know before they read a name: dogs are sorted by size, age and play style, and each group has its own space. The staff are introduced underneath, group by group.

- **Grounded in the daycare's own things.** The ground is the place's floor: pine-green recycled rubber crumb: a dense, irregular tile of 2–4px granules a shade either side of the floor, with the odd coloured granule real play flooring has. It reads as a surface you walk on, not a sky of evenly spaced dots. Each group has a collar colour (sunflower, ball blue, tomato, bubblegum), drawn as a nylon collar with stitching and a steel buckle above the group's column, and the dogs on the plan wear it. Staff are dog ID tags in the same anodised colour, hung on split rings: round tags are group leads, bone tags are carers, brass for the two people who work across every group. Each tag carries what an owner asks: name, role, one skill and their own dog.
- **Playful in the dark without neon.** The colours are matte, mid-light pigments (the flat colours of nylon webbing and anodised aluminium), each 6:1 or more on the floor, and nothing glows: no halos, no blur, no light washes (default 11 avoided). Text on tags is dark "engraved" ink. Body text is warm cream at weight 500, 1.6 leading and +0.01em, so it holds up on the dark ground. The ground is a chosen pine green (#183229), not a tinted black, with four collar colours instead of one accent (default 2 avoided).
- **The one blue is a ball.** Steady trotters' collar is a mid ball blue (#7FB2EC). It is one of four warm-led collar colours on a green ground, not a cyan-on-dark scheme (default 12), and there is no purple anywhere.
- **Radii follow objects** (default 4 avoided): collars and the main button 10px like webbing ends, finder chips fully round like half a ball, the yard building 28px on the plan, a 6px frame on the roller-shutter dialog, round and bone tag outlines. There are no cards and no soft shadows.
- **The finder makes the grouping personal.** Three questions (age, size, play style) choose the group with the daycare's real rule: puppies under 6 months and dogs over 9 always go to Pups and old-timers, small dogs to Little legs, the rest by how they play. The answer names the people and the yard, and everything else on the page dims, so the right column of tags stands out.
- **Copy from the owner's side.** "Who looks after your dog all day", "never more than eight dogs to one carer", "Reads a play bow from across the field". Buttons say what happens: "Book a free assessment morning", "Show every group", "Change the morning".

## Do not touch

- **Not the theatre company's spotlight.** `team-theatre-company` also moves people across a drawn plan, but it is one chosen person, on a click, lit up for attention. Here it is every dog at once, on scroll, once, and what it shows is the sorting: who goes to which yard. The finder then dims the other groups rather than picking out a single dog. If you port this, keep it about groups arriving, not an individual being selected.
- **Dogs read as dogs at a glance.** Top view with paws at the four corners, ears splayed out from the head, a long muzzle and a short curled tail; sizes run from about 1.0 (pups) to 1.9 (big bouncers) so the groups differ by size as well as collar. Keep the muzzle and ears if you redraw them: without them the shape reads as a mouse.
- **Gates are drawn as gates.** Each gap in a pen's fence has a post either side and the leaf swung right back against the inside of the fence, hinged on the post away from the pen's name so it never crosses a label; the script recomputes both for the phone plan.

- **Plan geometry.** Pens, gates and dog spots are pen-local; `LAYOUTS` in the script gives each pen's origin, gate gap, inner gate point, the door and the corridor for the wide plan (720 by 460) and the phone plan (500 by 500, corridor across the middle, door on the left wall). Routes are door, corridor, gate, spot. The markup carries the wide layout and every dog's final transform, so the plan is complete with no JavaScript.
- **Collar colour means group** everywhere: pen fence, the dogs' collars on the plan, the collar strip, the group name and the staff tags. Tag shape means role. Keep both, and keep the legend sentence that says so.
- **Dimming goes on the dog's `<use>`, not the dog.** The walk-in sets opacity on each `.dog`; the finder's `.dim` sits on its child so the two never fight.
- **Accessibility.** The plan is `role="img"` with a figcaption that says what it shows. The finder is three native radio groups (arrow keys work) with a visible ball-seam mark and a focus ring; the answer is `aria-live`. The dialog is native `showModal()`, closes on Escape, the backdrop, Close, Not now or Done, and returns focus to the button that opened it; errors are inline `role="alert"`. Selection uses the cream-and-ink chip state, never colour alone.
- **Hidden states only under `html.js`.** Dogs start hidden only when the script runs; the script removes `js` at once if GSAP, ScrollTrigger or Lenis is missing, and reduced motion places every dog at its spot.

## Motion

House curve: `power2.out` and `power3.out` for anything that arrives, `back.out` where something hangs or answers a press (a tag on its ring, a dog looking up), `expo.out` for the collar strip, `power2.in` only for the dialog's short exit. Built inside `gsap.matchMedia`; Lenis runs on `gsap.ticker` and stops while the dialog is open. The heading, finder and button are on screen and usable from the first frame.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Dogs come in at the door, trot up the corridor, through their gate and settle facing their own way | signature | Path follow on computed polylines (transform attribute per frame), heading blended through each corner, staggered by arrival order | Plan top reaches 70% of the viewport, once (in the first screen on wide windows) | Each dog 0.9s `power2.out`, final turn 0.35s; 13 starts spread over 1.3s | Dogs at their spots |
| Collar strip buckles | entrance | SC1 variant (scaleX from the buckle end) | Group column at 85%, once | 0.5s `expo.out` | Full |
| Group's ID tags hang on their rings | entrance | Small rotate and drop about the ring, opacity | Same trigger, 0.1s after the collar | 0.45s `back.out(2)`, stagger amount 0.2s | Hanging still |
| Chosen group's dogs look up | response | Scale 1.25 to 1 on the dog's `<use>` | Finder answer by pointer; from the keyboard only the dimming happens | 0.24s `back.out(3)`, 0.04s apart | None |
| Other groups dim | response | Opacity on pens, dogs, columns | Finder answer, "Show every group" | 0.2s | Instant |
| Chips and buttons lift and press | response | MI1 (CSS transform) | Hover and `:focus-visible` (a chip reached by arrow keys lifts at once), `:active` | 0.18s lift, 0.1s press with overshoot release | No transition |
| Text buttons' underline brightens | response | Underline colour | Hover and focus | 0.12s | Instant |
| Assessment dialog rolls up like the yard's shutter | response | clip-path inset from the bottom | "Book a free assessment morning" | 0.28s `power3.out` | Opens at once |
| Dialog rolls down | exit | Reverse of the opening from its current value | Close, Not now, Done, Escape, backdrop | 0.16s `power2.in`; stops catching clicks at once | Closes at once |

## Lineage

Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection, and the one that shows it in dark mode.

## Adapting

Change the groups first: the four `.group` columns, `GROUPS` and `pick()` in the script, the pen names and kit on the plan, and the dogs' `data-group`. Keep one colour per group and make sure dark tag text passes on it (all four here are 5:1 or more with `--engrave`). Each group can hold one lead and up to three carers before its column outgrows the others. Names longer than about 16 characters wrap on the round tag; shorten the skill line rather than the name.

| Token | Role |
|---|---|
| `--floor`, `--floor-2`, `--floor-line` | Page ground, the plan's floor, walls and the plan's desk |
| `--floor-texture` | The rubber-crumb ground: an inline SVG tile of irregular granules. Its colours are hexes inside the tile (listed in the comment above it), a shade either side of `--floor` plus sparse coloured flecks; keep them that close to the floor or it turns into confetti |
| `--sheet-soft`, `--field-bg`, `--field-focus` | The cream booking sheet's secondary text, fields and field focus ring |
| `--error`, `--error-ink` | Invalid field border and error text |
| `--cream`, `--cream-soft` | Text and secondary text (a tint of the floor) |
| `--engrave` | Text on tags and the dialog |
| `--sun`, `--blue`, `--tomato`, `--pink` | Group collar colours: Little legs, Steady trotters, Big bouncers, Pups and old-timers |
| `--blue-label`, `--tomato-label` | Lighter cuts of those two collars for their names on the plan (AA on the pen floor) |
| `--brass` | Staff who work across every group |
| `--steel` | Split rings and the collar buckle |
| `--scrim` | Dialog backdrop |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |
| `--r-collar`, `--r-chip`, `--r-plan`, `--r-shutter`, `--r-field` | Radii of collars and buttons, chips, the yard building, the dialog, fields |
| `--font` | Baloo 2 and fallbacks |
| `--t-xs` ... `--t-xl` | Type scale, 14px to the fluid 38-64px H2 |
| `--s-1` ... `--s-9`, `--gutter`, `--container` | Spacing scale (4 to 104px), side gutter, 1320px max width |
