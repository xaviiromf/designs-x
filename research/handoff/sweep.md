# Sweep: defaults 9–14 and the new quality-floor items (December 2026)

Report only. Nothing in `designs/` was changed. The sweep ran on a snapshot of `designs/` at commit 851f385 (the same designs as the deployed d1d277c); line numbers refer to that snapshot. Agent A's fixes in contact-brand-agency, contact-expedition-outfitter, process-brewery and about-level-designer may have moved lines in those four files.

**How it was checked.** Helper scripts outside the repo parsed every `index.html` (CSS rules with their line numbers, `:root` tokens, inline scripts). Rendered checks used system Chromium through `scripts/lib/cdp.mjs`: every design was loaded normally, with JavaScript disabled, and (the 63 detailed designs) with GSAP and Lenis on jsDelivr blocked, then wheel-scrolled to the end; the visibility of every text element was compared across the three loads, and the three first screens at 1440 were compared by eye on contact sheets. Heading spacing was measured at 1440 and 390 with JavaScript off (final layout), text colour against its solid ground on the normal load, and 13 selected-state toggles for movement of neighbours. Each hit was then read in context and its `design.md` searched for a reason.

**Limits.** Grounds made of images or gradients were not colour-checked. The icon-tile check looks at the element just before a heading. The heading-spacing measure only compares content in the same column, so it misreads row layouts (see below). The CDN-blocked load blocks the GSAP and Lenis packages only.

## Summary

| Rule | Confirmed | Reasoned in `design.md` | Notes |
|---|---|---|---|
| 9. Stripe down one side of a rounded box | 3 (1 in a CRUD menu) | 0 | 9 more stripes sit on square-cornered callouts; decide whether 9 covers them |
| 10. Gradient text | 1 | 1 | gallery-demoparty, it is the bold idea |
| 11. Coloured glow or spotlight wash on dark | 0 decorative | 6 of 6 literal light sources | lamps, LEDs, backlight, eyeshine; the other radial gradients are dot patterns or objects |
| 12. Purple-blue or cyan on dark | 18 of 23 retro designs carry a saturated cyan; 12 pair it with lilac, violet or periwinkle | roles reasoned, the palette choice is not | family-level convergence; no purple-to-blue gradients anywhere |
| 13. Icon tile above every heading | 0 | – | 1 borderline (glyph above each card title, no tile), reasoned |
| 14. Fake liveness | 1 always-on blink, 2 focus-held loops | 0 of 3 reasoned as exceptions (all 3 described) | no pulsing live dot, typing text or self-scrolling marquee in the collection |
| More space above a heading than below | 0 | – | 49 probe flags, all row layouts, accordions or definition lists |
| Hover or focus moves neighbours | 0 | – | no `:hover`/`:focus` rule changes size, padding, margin, border width or weight; one 0.3px sub-pixel shift on a pressed state |
| Content invisible after load, with JS off or CDN blocked | 0 losses | – | 1 minor readout row; 686 plain-CSS hidden rules are all closed states (dialogs, errors, menus) |
| Themed `::selection` | missing in 58 of 86 | – | all 23 retro designs have it |
| Themed focus | 86 of 86 | – | every design styles focus with its own tokens |
| Grey secondary text on a coloured ground | 0 neutral greys | – | 6 designs use low-chroma greys tinted toward the ground; 3 weakest listed |

No `design.md` cites a default by number in a way that is now ambiguous: all citations are 1–8. The only match for "default 9" to "default 14" is `hero-observatory/design.md:32`, "the default 11 pm setting", which is a clock time.

## Top 10 for a next round (by impact)

1. **Add `::selection` to 58 designs**, nav and CRUD first: crud-custom-records, crud-ledger, crud-vet-clinic, crud-warehouse-bins, nav-concert-hall, nav-fashion-label, nav-yacht-builder. One rule from existing tokens; it is now on the quality floor.
2. **Retro accent convergence (default 12).** 18 of the 23 retro designs carry a light, saturated cyan (hue about 175–195°), and 12 pair it with a lilac or violet. Each hue's job is reasoned, but the family has drifted to one accent pair while its grounds were carefully spread. Proposal: add an accents column to the grounds table in `research/effects-ledger.md` and treat cyan plus lilac as taken; add a default-12 sentence where cyan is the subject's own (hero-contour-sled glacier run, pricing-riso-print-shop aqua ink, gallery-demoparty home-computer palette, cta-indie-game Noctiluca light); consider recolouring where cyan and lilac are only category slots (nav-game-museum, nav-pirate-radio, faq-hint-hotline, crud-cartridge-stall, contact-hackerspace, about-level-designer, about-pinball-technician, features-cyberdeck-kit).
3. **crud-gradebook menu indicator** (`index.html:187`, `:190`): a 6px-rounded highlight with a 3px pen-colour stripe down its left side, in a menu used many times a visit. Default 9, not reasoned. Drop the stripe (the tint already marks the item) or square the corners.
4. **contact-plumber chosen option** (`index.html:147`): a 4px inset stripe on a 4px-rounded option, on top of a tint and a bold title. Default 9, not reasoned; the stripe is redundant.
5. **Focus-held loops vs the new frequency rule.** story-speedrun-marathon `index.html:368` (selector triangle blinks for as long as a field has focus, `design.md:92`) and hero-racing-arcade `index.html:374` (marching line under a focused field, `design.md:82`). Both are described, neither is reasoned against default 14, and a keyboard response should settle at once. Proposal: blink a fixed number of times and hold, as about-pinball-technician already does (`index.html:229`, "stays on").
6. **team-fighting-game 1P tag** (`index.html:322`): blinks forever while the grid is in view (it pauses only off screen). Described in `design.md:27`, not reasoned as a default-14 exception. Proposal: blink when the cursor moves, then hold.
7. **Decide the scope of default 9.** Nine callouts carry a one-side rule on square corners: crud-gradebook `:403` error summary, crud-ledger `:121`, portfolio-studio `:232`, team-research-lab `:407` error lines, crud-custom-records `:101` toast, pricing-ski-pass `:462` note, story-glacier-research `:368` citation, faq-language-school `:419` quoted message, nav-pirate-radio `:375` current programme. Most are error messages, where a rule is a real convention. Either say in PRINCIPLES that a rule on a square-cornered callout is fine, or list them for a pass. Owner's call.
8. **process-smallsat invalid field** (`index.html:407`): a 3px inset red stripe on a field with 3px top corners. A small default-9 case in an error state; its own `design.md:41` already removed a left-edge stripe elsewhere for the same reason, so the same reasoning applies here.
9. **process-brewery Cans readout** (`index.html:426`): `.readout .cans-row > * { opacity: var(--o-tray) }` is 0 until the canning stage, so without JavaScript or with the CDN blocked the row stays invisible. Its value is 0 at rest and the summary shows the count, so it is minor; gate it under `html.js` or default the variable to 1.
10. **Grey-ish secondary text** (P3): portfolio-wildlife-photographer captions `#B3B8BC` on `#1A2138`, testimonials-piano-workshop `#A9B3A6` on `#1C3527`, contact-wedding-florist `#4E5C51` on `#ECEFD8`. They lean toward the ground but sit 20–65° off its hue; tint them closer.

Other observations, lower confidence: with JavaScript off, hero-velodrome's first screen is a huge "000 laps" board with no track and nav-fashion-label's first screen is its menu panel (no text is lost, but the fallback looks broken); at +3 s on a normal load at 1440, team-fighting-game's "Kestrel Row VS the bracket" band was still blank (it shows at once with JavaScript off), worth a look in the motion review; and hero-doc-festival's two "Synopsis of…" buttons were focusable while at opacity 0 at +3 s (probably a scroll reveal below the fold).

## Per-rule hit lists

### 9. Stripe down one side of a rounded box

| Where | What | Reasoned |
|---|---|---|
| crud-gradebook/index.html:187, :190 | `.menu__ind`: `border-radius: 6px` with `box-shadow: inset 3px 0 0 var(--pen)` (and a danger variant) | No |
| contact-plumber/index.html:147 | `.opt:has(input:checked)`: `inset 4px 0 0 var(--tone)` on `.opt` with `border-radius: var(--r-field)` (4px, line 127) | No |
| process-smallsat/index.html:407 | `.ctl [aria-invalid="true"]`: `inset 3px 0 0 var(--rbf)` on inputs with 3px top corners (line 394) | No (but `design.md:41` removed a similar stripe) |

Square-cornered one-side rules (not default 9 as written): crud-gradebook:403, crud-ledger:121, crud-custom-records:101, portfolio-studio:232, team-research-lab:407, pricing-ski-pass:462, story-glacier-research:368, faq-language-school:419, nav-pirate-radio:375. Checked and not stripes: double rules in crud-ledger (140, 217), chevrons drawn with borders (faq-language-school:411, portfolio-interpreter:192, portfolio-motion-designer:348), hollow-box borders in the retro designs, hero-glaze-lab:163 (a three-sided tile rim).

### 10. Gradient text

| Where | What | Reasoned |
|---|---|---|
| gallery-demoparty/index.html:196 | `.h2.is-live`: the headline shows the copper bars through `background-clip: text` | Yes, it is the bold idea (`design.md:26`) |

### 11. Coloured glow or spotlight wash on a dark ground

All are literal light sources and described in the notes:

| Where | What | Reasoned |
|---|---|---|
| process-brewery/index.html:209, :317 | backlight spill around the sight glass; haze inside the beer | Yes (`design.md:30`) |
| testimonials-youth-orchestra/index.html:122, :187 | house lights on load; lamp pool on each music stand | Yes (`design.md:5`, `:26`) |
| process-bespoke-tailor/index.html:492 | one band of light on the cloth's nap that follows the pointer | Yes (`design.md:37`) |
| contact-recording-studio/index.html:310, :391 | cap glow and the amber Rec LED | Yes (`design.md:5`, `:25`) |
| gallery-street-food-market/index.html:194, :198 | a stall's bulb lights on hover or focus | Yes (`design.md:31`) |
| portfolio-wildlife-photographer/index.html:24 | `--glow`, infrared eyeshine only | Yes |

Radial gradients that are patterns or objects, not washes: cta-indie-game 118, 396, 417 (dot lattice); pricing-riso-print-shop 85 (halftone); features-modular-synth 160 (sockets); footer-record-label 211, 346 (vinyl); process-bespoke-tailor 300 (tape holes); process-brewery 280, 441, 446 (fog dots, cans).

### 12. Purple-blue or cyan-on-dark palettes

Retro designs with a saturated cyan token (and the lilac, violet or periwinkle beside it, where there is one):

| Design | Cyan | Lilac / violet | What they mean |
|---|---|---|---|
| about-level-designer | `--ladder` #3FE0FF (:30) | `--door` #B79CFF (:36) | tile types |
| about-pinball-technician | `--bumper-a` #39E6FF (:27) | `--bumper-d` #C59BFF (:30) | bumpers and chapters |
| contact-hackerspace | `--transit` #6FE3F5 (:24) | `--racks` #D2B5FF (:25) | ways to arrive |
| crud-cartridge-stall | `--cartridge` #6FE0F0 (:19) | `--disc` #CDB4FF (:20) | item kinds |
| faq-hint-hotline | `--b1` #7FE6F5 (:22) | `--b4` #D4BFFF (:25) | question branches |
| features-cyberdeck-kit | `--cyan` #48E5E0 (:28) | `--violet` #A78BFF (:26) | modules |
| footer-cartridge-publisher | `--line-8` #63E0CF (:20) | `--line-h` #A9B8FF (:22) | product lines |
| gallery-demoparty | `--cyan` #52DBFF (:26) | blue-violet ground and frame (:16, :18) | competitions; home-computer palette, reasoned |
| nav-game-museum | `--handhelds` #7FE8FF (:21) | `--reading` #C4A8FF (:23) | museum rooms |
| nav-pirate-radio | `--music` #70E6E0 (:19) | `--archive` #C7B6FF (:21) | programme types |
| pricing-net-cafe | `--cyan` #4FE3FF (:25) | `--violet` #B48CFF (:26) | colour ghost and focus; a card tag |
| story-speedrun-marathon | `--cyan` #62D6FF (:27) | `--lilac` #C3A6FF (:29) | light and water; the ghost run |
| cta-indie-game | `--spark` #7CDDF2 (:18) | – | bioluminescent sparks and focus, on a navy ground |
| hero-contour-sled | `--run` #6FF3FF (:19) | – | the run only, reasoned as the one vivid hue |
| hero-racing-arcade | `--cyan` #46E3FF (:28) | – | roadside lamps and focus, on a motorway-blue ground |
| portfolio-chiptune-composer | `--pulse-2` #6BE4FF (:22) | – | a sound channel |
| portfolio-disk-archivist | `--head` #B8F4FF (:23) | – | the drive head, cursors, focus |
| pricing-riso-print-shop | `--aqua` #5ED6E8 (:19) | – | a real riso ink |

Each design.md reasons what each hue means; none weighs the cyan-and-lilac pairing against the family. Retro designs without a cyan: portfolio-isometric-artist (blueprint blues), process-convoy-night, team-fighting-game, testimonials-capsule-club (electric-violet ground, reasoned as the machine's colour). Outside the retro family, five dark designs sit on blue grounds for a named reason (story-mechanical-watch blued steel, hero-velodrome arena navy, gallery-skate-archive blue screen, portfolio-wildlife-photographer night, footer-type-foundry smalt); none uses a purple-to-blue gradient or a cyan accent.

### 13. Icon tile above every heading

No tile hits: no heading in the collection has a small square icon in a tile directly above it. One borderline case, by eye on the screenshots: team-restaurant-kitchen (`index.html:485` and the four tickets after it) prints a 96px station glyph above every cook's name, without a tile. `design.md:32` reasons the glyphs as dot-printed ticket marks, so it reads as subject, not chrome.

### 14. Fake liveness

| Where | What | Kind | Reasoned |
|---|---|---|---|
| team-fighting-game/index.html:322 | 1P tag blinks forever while in view | always on | Described (`design.md:27`), not as an exception |
| story-speedrun-marathon/index.html:368 | selector triangle blinks while a field has focus | focus-held | Described (`design.md:92`) |
| hero-racing-arcade/index.html:374 | marching line under a focused field | focus-held | Described (`design.md:82`) |
| faq-language-school/index.html:958 | rotating phrase in the hero, with a Pause button | always on | Yes (`design.md:45`) |
| cta-indie-game/index.html:133 | grain loop, paused off screen | ambient | Yes, "the only loop" (`design.md:56`) |
| hero-velodrome/index.html:1171 | riders lap the track while in view | ambient, subject | Yes (`design.md:17`) |
| story-mechanical-watch/index.html:893 | 2.5 Hz balance wheel | ambient, subject | Yes |
| story-cargo-sailing/index.html:1571 | wake loop while the crossing is in view | ambient, subject | Described |

Loops that run only during a state a person started (held, hovered, playing, pouring), which are responses rather than liveness: crud-cartridge-stall:355, features-cyberdeck-kit:176–177, features-mixing-plugin:390, gallery-demoparty:232, :235, gallery-skate-archive:305, hero-doc-festival:233, process-brewery:336, :365, team-restaurant-kitchen:1142. Timers: footer-botanic-garden:1091 follows the real clock, nav-pirate-radio's on-air lamp (:151) follows the real schedule and does not pulse, about-level-designer:1617 is a one-shot.

### More space above a heading than below

No confirmed hit. The probe flagged 32 headings in 11 designs at 1440 and 17 in 6 at 390; screenshots show row layouts where the heading labels a row and its content sits beside it (pricing-bouldering, hero-doc-festival, nav-concert-hall, nav-yacht-builder, portfolio-motion-designer), accordions (faq-hint-hotline), definition lists (testimonials-mountain-hotel), and a small label set tight above a heading (process-bespoke-tailor). The tight label above a heading is the eyebrow pattern, already covered by "Structure is information".

### Hover or focus moves neighbours

No `:hover` or `:focus` rule changes width, height, padding, margin, border width, font weight, letter spacing or gap in flow. Hover border changes are colour only. Selected states that change weight were toggled in a browser; the largest movement was 0.3px (crud-vet-clinic:259, `.sort__btn[aria-pressed="true"]` goes bold and the button grows 1px). Hover-driven script changes are left to motion.mjs's layout-shift probe.

### Content invisible after load, with JavaScript off or the CDN blocked

No text that shows on a normal load was missing with JavaScript off or with GSAP and Lenis blocked; every first screen matched by eye, apart from canvases and script-built grids, which are empty without JavaScript, as expected. Text hidden in all three loads is closed state: error messages (cta-city-marathon, features-mixing-plugin, nav-fashion-label), a confirmation (portfolio-wildlife-photographer), a closed season panel (nav-concert-hall; its links are not focusable while closed), hidden map labels (footer-architecture-biennale, story-glacier-research), sizing ghosts (faq-camper-rental). The one difference is process-brewery:426 (Top 10, item 9). Two first screens degrade badly without JavaScript although no text is lost: hero-velodrome shows the lap board as a huge "000 laps" with no track, and nav-fashion-label shows its full-screen menu panel in place of the hero. Both are fine with only the CDN blocked. Of 686 plain-CSS rules that set opacity 0, `visibility: hidden` or a full clip-path outside `html.js`, none hides content at rest; they style dialogs, menus, errors, tooltips and visually hidden native inputs.

### Themed `::selection` and focus

Missing `::selection` (58; `(s)` marks simple designs): contact-brand-agency, contact-expedition-outfitter, contact-plumber (s), contact-recording-studio, contact-wedding-florist (s), crud-custom-records (s), crud-ledger (s), crud-vet-clinic, crud-warehouse-bins, cta-bird-count (s), cta-city-marathon, cta-tide-forecast (s), faq-camper-rental, faq-language-school, faq-moving-company (s), features-coffee-roaster, features-ebike, features-mixing-plugin, features-modular-synth (s), features-seed-library (s), footer-architecture-biennale, footer-record-label, gallery-botanical-illustration, gallery-street-food-market (s), gallery-zine-fair (s), hero-doc-festival, hero-glaze-lab (s), hero-observatory (s), hero-perfumery, hero-transit-line (s), hero-velodrome, nav-concert-hall, nav-fashion-label, nav-yacht-builder, portfolio-interpreter (s), portfolio-motion-designer, portfolio-personal (s), portfolio-studio (s), portfolio-wildlife-photographer, pricing-bouldering (s), pricing-coworking, pricing-letterpress (s), pricing-photo-licensing, pricing-ski-pass, process-bespoke-tailor, process-brewery, process-smallsat, process-timber-frame (s), story-glacier-research, story-mechanical-watch, story-solar-coop (s), team-research-lab, team-restaurant-kitchen, team-theatre-company, testimonials-mountain-hotel, testimonials-piano-workshop (s), testimonials-surf-school, testimonials-youth-orchestra.

Focus: all 86 designs style `:focus-visible` with their own colour tokens. The only system colour is pricing-photo-licensing:399, `Highlight` inside `@media (forced-colors: active)`, which is correct.

### Grey secondary text on a coloured ground

No neutral grey on a coloured ground. Low-chroma secondary text, measured on the normal load:

| Design | Text on ground | Count | Verdict |
|---|---|---|---|
| portfolio-wildlife-photographer | #B3B8BC on #1A2138 (captions) | 64 | weakest: almost neutral, 19° off the navy |
| testimonials-piano-workshop | #A9B3A6 on #1C3527 / #142A1E | 30 | green-grey, 40° off the cloth green |
| contact-wedding-florist | #4E5C51 on #ECEFD8 | 11 | green-grey on a yellow-green paper, 65° off |
| crud-ledger | #4A5D4B on #E8F0DF | 38 | tinted to the ledger green; fine |
| contact-expedition-outfitter | #4F5A63 on #E0ECF5 | 5 | same hue as the ground; fine |
| footer-record-label | #A8999C on #2E1219 | 14 | same hue as the oxblood; fine |
