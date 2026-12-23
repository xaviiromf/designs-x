---
title: Dog daycare team by play group
section: team
subject: Hartley Yard Dog Daycare, a fictional indoor dog daycare in a converted yard, introducing its staff through the four groups the dogs spend the day in.
aesthetic: "Four real dogs, close and in the grass, in four yards that fill the screen. The aisle between them is tennis-ball yellow and carries the title. Wide, squat black letters. Below: deep turf, then white with staff on anodised ID tags."
mode: light
style: playful
fonts:
  - "Unbounded 800 (Google Fonts): title and group names; wide, short-legged, heavy"
  - "Hind 400-700 (Google Fonts): text, form, tags"
js: "Uncovers the four yards from the aisle outwards on load, runs the three-question group finder and dims the other yards, hangs the staff tags as they scroll in, runs the assessment booking dialog."
libraries: ["GSAP 3.15.0 (ScrollTrigger)", "Lenis 1.3.26"]
tags: [dogs, pets, daycare, staff, groups, photography, finder, dialog, form]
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

**The bold idea: the yard seen from the aisle.** The screen is the building: four yards, a dog in each, and the walkway between them. The walkway is the only flat colour and it holds the question every owner has at the door.

- **Dogs first, and large.** Each photograph is chosen for a character that matches its group: a square little dachshund cross, a collie type trotting, a Rottweiler coming straight at you, a puppy with ears half up. All four are on grass, so four photographers read as one field.
- **The names have the same build.** Unbounded is wide and low, like a dog leaning on your legs. Names stand at the foot of each yard, over a shade that keeps the coat bright.
- **Tennis-ball yellow** is the aisle, the chosen answer and the button, nothing else.
- **The yards are links.** Each goes to its group's people below.
- **The finder makes the grouping personal.** Three questions choose the group with the daycare's real rule; the other yards and columns dim.
- **Tags say who does what.** Round for a group lead, bone for a carer, in the collar colour of the group.
- **Copy from the owner's side.** "Who looks after your dog all day", "never more than eight dogs to one carer".

## Do not touch


- **Collar colour means group** in the collar strip and on every staff tag. It is not used on the photographs.
- **Accessibility.** Each yard is a link with a described photograph. The finder is three native radio groups with a live answer; on phones the order is question, answers, result, button. The shade under each name keeps white text at AA over fur and grass.
- **Names stay off faces.** `--at` on each yard is the crop point; check eyes and nose at 1366x650 when you change a picture.
- **The first paint is the final layout.** The opening is a clip-path added by the script, so without it the four yards are simply there.

## Motion

House curve: `power2.out` and `power3.out` for anything that arrives, `back.out` where something hangs or answers a press (a tag on its ring, a dog looking up), `expo.out` for the collar strip, `power2.in` only for the dialog's short exit. Built inside `gsap.matchMedia`; Lenis runs on `gsap.ticker` and stops while the dialog is open. The heading, finder and button are on screen and usable from the first frame.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| The four yards are uncovered from the aisle outwards | signature | clip-path inset | Load, only at the top of the page | 0.9s `expo.out`, 0.08s apart | Shown |
| Collar strip buckles | entrance | SC1 variant (scaleX from the buckle end) | Group column at 85%, once | 0.5s `expo.out` | Full |
| Group's ID tags hang on their rings | entrance | Small rotate and drop about the ring, opacity | Same trigger, 0.1s after the collar | 0.45s `back.out(2)`, stagger amount 0.2s | Hanging still |
| Other groups dim | response | Opacity on pens, dogs, columns | Finder answer, "Show every group" | 0.2s | Instant |
| Chips and buttons lift and press | response | MI1 (CSS transform) | Hover and `:focus-visible` (a chip reached by arrow keys lifts at once), `:active` | 0.18s lift, 0.1s press with overshoot release | No transition |
| Text buttons' underline brightens | response | Underline colour | Hover and focus | 0.12s | Instant |
| Assessment dialog rolls up like the yard's shutter | response | clip-path inset from the bottom | "Book a free assessment morning" | 0.28s `power3.out` | Opens at once |
| Dialog rolls down | exit | Reverse of the opening from its current value | Close, Not now, Done, Escape, backdrop | 0.16s `power2.in`; stops catching clicks at once | Closes at once |

## Lineage

Art direction pass, December 2026: the dark plan with small drawn dogs became four photographs with the plan's aisle between them.
Round 2 (December 2026), built to fill the playful gap in research/style-gaps.md. One of the three designs that define `playful` for the collection, and the one that shows it in dark mode.

## Adapting

Change the groups first: the four `.group` columns, `GROUPS` and `pick()` in the script, and one photograph per yard. Keep one colour per group and make sure dark tag text passes on it (all four here are 5:1 or more with `--engrave`). Each group can hold one lead and up to three carers before its column outgrows the others. Names longer than about 16 characters wrap on the round tag; shorten the skill line rather than the name.

| Token | Role |
|---|---|
| `--ball` | Aisle, chosen chip, button |
| `--floor`, `--soft` | White ground and its secondary text |
| `--grass`, `--floor-2`, `--floor-line` | The finder's turf, chips, outlines |
| `--cream`, `--cream-soft` | Text on turf and photographs |
| `--display`, `--font` | Unbounded, Hind |
| `--t-xl`, `--t-name` | Title, yard names |
| `--sheet-soft`, `--field-bg`, `--field-focus` | The cream booking sheet's secondary text, fields and field focus ring |
| `--error`, `--error-ink` | Invalid field border and error text |
| `--engrave` | Text on tags and the dialog |
| `--sun`, `--blue`, `--tomato`, `--pink` | Group collar colours: Little legs, Steady trotters, Big bouncers, Pups and old-timers |
| `--brass` | Staff who work across every group |
| `--steel` | Split rings and the collar buckle |
| `--scrim` | Dialog backdrop |
| `--focus`, `--select-bg`, `--select-fg` | Focus ring and text selection |

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/little-legs.webp` | Dachshund cross in long grass | Jack Berry | CC BY 2.0 | https://www.flickr.com/photos/jackberry/3631542335 |
| `img/steady-trotters.webp` | White and brown collie type trotting | TexasDarkHorse | CC BY 2.0 | https://www.flickr.com/photos/utahdarkhorse/3197178602 |
| `img/big-bouncers.webp` | Rottweiler running, cropped to the upper part | Mikael Bergman | CC BY 2.0 | https://www.flickr.com/photos/dawrky/6754508487 |
| `img/pups-and-old-timers.webp` | Shepherd puppy walking | contraption | CC BY 2.0 | https://www.flickr.com/photos/88531234@N00/7928462126 |
