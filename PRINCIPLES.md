# Principles

designs-x is a collection of front-end **sections** (hero, features, pricing, testimonials, process, call to action, footer, portfolio, CRUD, navigation, scroll story, gallery, FAQ, contact, team, about me) built to be read and reused by AI agents. Every design is original, one self-contained HTML file, and ships with a note that explains why it works.

This document is the taste behind the collection. Read it before using a design, and before making a new one.

## What a design in this collection is

- **A section, not a page or a component.** It has enough content to carry a point of view, and it composes with other sections. About me is the one page-scale exception (see below).
- **Named by section.** Each design lives in `designs/<section>-<subject>/`, for example `hero-observatory`. The site build fails if a folder name does not start with its `section`.
- **Grounded in a real subject.** Each design is made for a specific, concrete product or organisation. Its palette, typography and layout come from that subject's world: its materials, its vernacular, its tools. A design for a climbing gym looks nothing like a design for a seed bank.
- **One file that runs on its own.** Self-contained means one `index.html` that opens in a browser with no build step and no local assets. CSS lives in a `<style>` block. JavaScript, if any, lives in one inline `<script>` block at the end, plus at most a one-line script in `<head>` that adds a `js` class before first paint. The only external requests allowed are web fonts (Google Fonts, or a pinned font package on jsDelivr), declared in `fonts`, and pinned runtime libraries from jsDelivr (GSAP and Lenis, loaded with their own `<script src>` tags before the inline script), declared in `libraries`. A design with `libraries: []` runs without any library. There are two exceptions to "no local assets": designs that use photographs ship them in an `img/` folder beside `index.html`, under the rules in [Photographs](#photographs), and designs built on an open-source engine ship it in a `vendor/` folder, under the rules in [Engines](#engines).
- **Tokenised.** Every colour, every font family, the type scale and the spacing scale are CSS custom properties on `:root`. Porting a design to another brand starts by changing those variables, not by hunting through rules.
- **Portfolio and CRUD sections** are larger, app-like sections. Portfolio designs carry interactive charts and editable contact/social links. CRUD designs create, read, update and delete typed records (text, integer, decimal, date, boolean, choice) kept only for the browser session.
- **About me sections** are the largest sections and the one exception to "a section, not a page": a whole personal front end for one fictional person (who they are, what they do now, how they got here, what they use, how to reach them).
- **Explained.** `design.md` says what the design is for, why it works, what must not be changed, and how to adapt it.

## Taste

### Spend boldness in one place
Each design has one memorable element: a type treatment, a drawn diagram, an interaction, a layout move. Everything around it is quiet and disciplined. If a design has three clever ideas, it has two too many.

Supporting responses are not extra ideas. A hover, a press, a focus state or a scroll cue that serves the one bold element and stays quiet is polish; the detailed tier asks for one on every interactive item, and none of them should compete with the signature.

### Typography carries personality
- One family, or two clearly distinct ones. Chosen for the subject, never by habit.
- A deliberate type scale with intentional weights, widths, tracking and leading.
- Body line length under about 75 characters. Serif body text gets slightly more leading than sans.
- When type is the visual, treat it as material: size, overlap, rhythm, cropping.
- Light text on a dark ground reads thinner and tighter than the same text dark on light: give it a little more leading, tracking and weight. Never track text tighter than about -0.04em.

### Structure is information
Borders, rules, numbers, labels and dividers must encode something true about the content. Numbered markers only when the content is a real sequence. No eyebrow label above a heading unless it tells the reader something they need.

### Motion answers people
Motion that responds to a person's action is welcome when it shows what changed. Every animation respects `prefers-reduced-motion`.

The collection has two tiers. The tier is not a field of its own: it is derived from `libraries` in `design.md`, by the same rule the catalogue uses for its JavaScript label (`runtime` in `site/src/lib/site.ts`). A non-empty `libraries` list is detailed; an empty one is simple.

- **Simple** designs use HTML and CSS, with plain JavaScript only where an interaction needs it. Ambient motion is used once at most, to draw attention to the one thing that matters.
- **Detailed** designs use GSAP and Lenis (pinned versions, listed in `libraries`) and are choreographed end to end: page-load sequence, scroll-driven moments, and a considered response on every interactive item (buttons, links, menus, cards, form controls, cursor). The techniques and recipes live in [motion-techniques.md](https://xaviiromf.github.io/designs-x/motion-techniques.md) (`research/motion-techniques.md` in the repo); the technique codes cited in `design.md` files (MI1, HV2, SC16…) are defined there. Choreography still has one signature moment; everything else supports it. Detailed designs must also: show final states under reduced motion with native scroll; give every hover effect a touch and keyboard equivalent; never hide the native cursor or trap the keyboard; animate only transform, opacity, clip-path and filters; stop Lenis while a menu or dialog is open.

Both tiers follow three more rules:

- **How often a response happens sets its speed.** A change made from the keyboard (arrow keys in tabs or lists, Escape, Enter or Space on a toggle, shortcuts) takes effect at once: no travel, at most a short colour or opacity change. Responses people repeat many times in a visit (nav menus and dropdowns, tabs, filters, CRUD create, edit and delete, form feedback) take about 250 ms or less. This cap is for repeated responses only: longer timings belong to the load sequence, scroll-driven moments and the one signature.
- **Every animation can be interrupted.** It reverses from where it is instead of jumping to an end state (in GSAP: reverse the timeline, or tween with `overwrite: 'auto'` or `quickTo`), and input is never locked while it runs: no flag that drops clicks or keys. An overlay stops catching clicks as soon as it starts closing, and Escape mid-animation still closes it and returns focus.
- **No ease-in on arrivals.** Entrances and responses to a press or hover never start slow; an ease-in curve suits only short exits. The curve itself still comes from the design's subject.

Duration bands by purpose are in "Before you animate" (§2.0) of [motion-techniques.md](https://xaviiromf.github.io/designs-x/motion-techniques.md).

### Words are design
Copy is specific to the subject and written from the end user's side. Plain verbs, sentence case, no filler, no hype. Buttons say exactly what happens. No lorem ipsum: placeholder copy is real enough to judge the design by.

Avoid the tells of generated copy: the rebuttal pair ("Not a tool. A partner."), buzzwords (seamless, elevate, unlock, next-level) and em dashes stacked through a paragraph.

## Defaults we avoid

These are the current tells of generated design. They are legitimate for some briefs, but in this collection they must be a reasoned choice written into `design.md`, never a reflex. `design.md` files cite these as "default N", so never renumber the list: add new entries at the end.

1. Warm cream background (around `#F4F1EA`) with a high-contrast serif display and a terracotta accent (around `#D97757`).
2. Near-black background with a single acid-green or vermilion accent.
3. Broadsheet layout with hairline rules, zero radius and dense newspaper columns.
4. The SaaS card kit: identical rounded cards, one radius everywhere, the same soft grey shadow, gradient washes as decoration.
5. Template chrome: tracked-out ALL-CAPS eyebrows above every heading, meta strings joined with middle dots, "WORD — fragment" labels, tinted near-black (`#0B0B0B`, `#111`) instead of a chosen dark, monospace for small data labels, `→` appended to every link.
6. A big number with a small label plus a gradient accent as the default hero.
7. Accenting a single word of a headline in italic, bold or another colour.
8. Fade-and-slide-up on every section, hover lift on every card.
9. A coloured stripe down one side of a rounded card or callout.
10. Gradient-filled text.
11. Coloured glows, halos or radial spotlight washes on a dark ground.
12. The purple-to-blue palette, or cyan on a dark ground.
13. An icon in a rounded tile above every heading or card title.
14. Fake liveness: a pulsing "live" dot, a blinking typing cursor, a marquee that scrolls on its own.
15. The split opening: headline, paragraph and two buttons on the left, the object in a small box on the right.
16. A headline that is one medium-sized sentence with a full stop, set at the same scale as every other design.
17. A drawing, a few circles or a grey panel standing in for a thing that has a real appearance: a watch, a dog, a harbour. Use a real photograph with an open licence, or draw the thing accurately.
18. Timid scale: every element between 14 and 60 px, nothing cropped, nothing larger than its container, no element that clearly wins.
19. The overcorrection: a giant word or number edge to edge on one saturated colour. It fits when the subject is a number or a sign; elsewhere it is the next template.

Defaults 15 to 19 come from looking at the whole collection side by side in December 2026. A design can be sound on its own and still repeat its neighbours, so compare every new first screen with the catalogue page before accepting it.

Defaults 9 to 14, several quality-floor items and the review process were adapted, in our own words, from [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0); the motion rules from [Emil Kowalski's agent skills](https://github.com/emilkowalski/skills) (MIT). See Credits in the [README](https://github.com/xaviiromf/designs-x#credits).

## Quality floor

Every design meets this without announcing it:

- Responsive from 360px to 1600px wide, no horizontal scroll.
- Semantic HTML: landmarks, real headings in order, real buttons and links.
- More space above a heading than below it, so it sits with the text it introduces.
- Visible keyboard focus on every interactive element. Focus rings and text selection (`::selection`) use the design's own colours.
- Hover and focus never move neighbouring elements: no change of size, border width or margin that reflows the layout.
- Text contrast at WCAG AA or better. Secondary text on a coloured ground is a tint or shade of that ground, not a neutral grey.
- `prefers-reduced-motion` respected.
- Images and drawings have text alternatives, or are marked decorative.
- No console errors.
- No content stays invisible after load, or when JavaScript or a CDN fails. Initial hidden states for animation are set by script, or by CSS scoped to an `html.js` class that the page's script adds and removes at once when a library fails to load; never in plain CSS.
- No dead ends. Every link, button and form leads somewhere that works, in the same file: an anchor to an element that exists, or a visible in-page result (a confirmation, a panel, a dialog) with a way back. Forms never submit to a server; they handle `submit` in JavaScript and show the outcome. No `href="#"` placeholders and no relative paths to pages that do not exist. External destinations (mailto:, tel:, wa.me, social profiles) are allowed and open with `target="_blank" rel="noopener"`.

Before a design is accepted it also passes the review in [review-process.md](https://github.com/xaviiromf/designs-x/blob/main/research/review-process.md).

## Styles

Every design declares one `style` in `design.md`: the overall visual character it reads as, judged from the rendered page. The subject still decides the details; the style is only a way to browse.

- **clean**: quiet and spacious. Neutral grounds, plain type, restrained colour, few objects.
- **professional**: dense, trustworthy working screens for services and businesses: forms, tables, records, rotas.
- **technical**: a drawing, map, plan, chart or instrument is the main visual.
- **editorial**: type-led and literary. Serif voices, printed matter, archives, specimens.
- **handmade**: tactile materials and marks: kraft, cloth, tape, chalk, marker, stencil, handwriting.
- **bold**: heavy display type and large saturated colour fields, set loud.
- **atmospheric**: a lit scene at night or in low light, where mood comes first.
- **playful**: soft, friendly and toy-like: rounded volumes, cheerful colour and squat proportions taken from the subject's real objects (moulded rubber, felt, wooden toys, crayon). It slides most easily into default 4 (one radius everywhere) and default 12 (pastel purple-blue); a press may overshoot, but nothing eases in.
- **refined**: restraint as luxury: one real material seen close, in photographs, with exact type and slow, exact motion. The photograph supplies the richness, so nothing is drawn to stand in for it. It slides most easily into default 1 (cream ground, high-contrast serif, terracotta), default 3 (broadsheet hairlines) and the "luxury template": near-black, gold and a thin serif.
- **organic**: natural forms and processes (growth, soil, water, leaf venation, tree rings) on earthy grounds. Every curve is a real natural form, never a generic blob; that is what separates it from handmade, where the marks are made by hand on a material. It slides most easily into default 11 (glow washes) and soft decorative blobs.
- **atacama**: north Chile, from the Arica coast to the Atacama Desert and the altiplano: salt crust, ochre and copper-oxide ground, hard high-altitude light, fog-fed cacti on the coast, flamingos on salt lakes, vicuñas, and the few weeks of the flowering desert. Real photographs of the region's own species carry the page and its palette. It slides most easily into default 1 (cream ground and terracotta): desert colour must be sampled from the photographs, never assumed.
- **matorral**: central Chile's Mediterranean scrub and sclerophyll woodland: dusty olive and silver leaves, gold summer grass, Chilean wine palm, quisco cactus, the metallic blue-green flowers of puya, hummingbirds, and the green of the short wet winter. Real photographs of the region's species carry the page and its palette. It slides most easily into default 1 and into a generic sage-and-beige "natural" palette; the greens must come from the photographs.
- **valdivian**: south Chile's temperate rainforest, from Araucanía to Chiloé: deep wet greens, moss, fern and bark, copihue red, monkey-puzzle trees, alerce, pudú, chucao, Darwin's frog, rain and shade. Real photographs of the region's species carry the page and its palette. It slides most easily into default 11 (glows on a dark ground): its light is overcast and diffuse, so it comes from the photographs, not from added halos.
- **patagonian**: the far south, Aysén and Magallanes to Tierra del Fuego: wind-bent lenga forest turning red, steppe straw, glacial and lake blues, calafate purple, guanacos, condors, huemul, penguins. Real photographs of the region's species carry the page and its palette. It slides most easily into default 12 (cyan on a dark ground): glacier blue is one sampled tone among the steppe and forest colours, not the whole page.
- **glass**: clear, thick glass that refracts what is behind it, drawn in WebGL over a rich real backdrop, for subjects where glass or water is the actual material. The bending carries information (what is selected, held, magnified), so the page must still work with plain translucent panels. It slides most easily into frosted cards over a purple-blue gradient (defaults 4 and 12): no gradient backdrops, and never more than a few pieces of glass on screen.
- **canvas**: the page's own content behaves as a physical material (cloth, breath on a window, paper, sand) simulated on a canvas, and people can touch it. The simulation is the subject's own material, never an ambient shader background. It slides most easily into default 11 (glow washes) and into effects that hide the text: the real content stays in the DOM, readable, selectable and usable without the canvas.
- **ascii**: pictures set in type: scenes, objects and instruments composed from characters on a strict grid, computed live from real data or real photographs. It suits subjects that have a true link with typed or printed characters, tables or terminals. It slides most easily into default 2 (green on black) and default 5 (monospace as costume): choose real paper, ink or phosphor colours, and set running text in a proportional face when the subject allows it.
- **pixel**: lit pixel-art scenes with real depth: painted surfaces, computed light and cast shadow, weather and small movements, at a low resolution. Unlike retro, it has nothing to do with games or cyberpunk: it is illustration, and it may be bright daylight. It slides most easily into default 11 (glows on a dark ground) and into retro's pixel lettering: set the interface in an ordinary text face.
- **retro**: the retro gamer / cyberpunk family. Its own rules: every design has its own chosen dark ground, spread around the colour wheel, never pure black and never a tinted near-black; and every effect (signature, pointer, scroll, load, button, link, field, dialog, success) is used once in the whole family. Check a new design against the [effects ledger](https://github.com/xaviiromf/designs-x/blob/main/research/effects-ledger.md) and add its effects there once accepted.

When two fit, pick the one a person would name first on seeing the screenshot.

### Photographs

Photographs are allowed in every style, and preferred wherever a drawing would only stand in for the thing itself. A photograph is the subject's evidence, so it is shown large and follows these rules:

- **Real.** No stock-library, generated or composited images. Outside the regional styles, use public-domain museum photographs or openly licensed ones of the subject itself; people may appear only if they cannot be recognised, and no brand or logo may be readable.
- **Wild and local (regional styles).** Each photograph shows a wild plant, fungus or animal native to Chile, observed in that style's region (north: Arica y Parinacota to Atacama; centre: Coquimbo to Biobío; south: Araucanía to Los Lagos and Chiloé; far south: Aysén and Magallanes). No captive or cultivated subjects.
- **Open licence, credited.** Only public domain, CC0 or CC BY photographs. The page credits each one visibly (photographer, licence with a link to its deed, and a link to the source record), and `design.md` lists them in a **Photographs** table: file, species (common and scientific name) or subject, photographer, licence, source URL.
- **Light files.** WebP in `img/` beside `index.html`, at most 1600 px on the long side and about 250 KB each, with `width` and `height` attributes, alt text that names the species or subject, and `loading="lazy"` below the first screen. Cropping and resizing are fine; recolouring, compositing or retouching the subject is not.
- **Palette from the pictures.** The main colour tokens are sampled from the photographs the design shows, and `design.md` says which photograph each main token comes from. Text contrast still meets the quality floor, so a sampled tone may be shaded for text.
- **Adapting.** A port replaces the photographs with the target project's own, licensed images, and re-samples the palette from them.

### Engines

An engine that lights, bakes or compiles a scene in the visitor's browser freezes the page: three designs once blocked it for more than four seconds on load. They follow these rules:

- **A tool, not a passenger.** Render the scene beforehand and ship pictures: lossless WebP backgrounds, sprite sheets and short loops, played by a small 2D canvas script. The page carries no engine and no WebGL scene to build. The scene's source and export steps live in `scene/` beside `index.html`, with a `README.md` that names the project, commit and licence.
- **Budgets.** Measured with the processor slowed four times: no task over 50 ms after a visitor's action, first load under 700 KB, each further state under 400 KB. Load the next state before swapping, so the old one never leaves a gap.
- **Licensed for it.** Only engines whose licence allows redistribution (MIT, Apache-2.0, BSD). If a page ever has to ship one, keep it local and pinned in `vendor/` with its licence text, and list it in `libraries`. A library that forbids redistributing its components, such as [Canvas UI](https://github.com/DavidHDev/canvas-ui) (MIT with the Commons Clause), may inspire a technique, but its code is never copied or ported.
- **Never load-bearing.** All text, links and forms are HTML. If the canvas or the script is missing, a still image or plain panel takes the canvas's place and nothing is lost. Drawing stops when the canvas is off screen or the tab is hidden, and reduced motion shows one still frame.

## How an AI should use a design

1. Pick by `section`, `use_when` and `avoid_when` in `design.md`, not by the screenshot alone. Check `libraries` and `fonts`: if the target cannot load GSAP or Lenis, pick a design with `libraries: []`.
2. Read **Why it works** and **Do not touch** before changing anything.
3. Map the target project's brand onto the `:root` tokens first. Follow **Adapting**.
4. Replace the copy with the target project's real content. Keep its length and tone roughly the same, or revisit the layout.
5. Translate to the target stack (React, Vue, Svelte, Tailwind, etc.) only after the tokens and copy are right. Keep the structure and the one bold idea intact.

GSAP is free to use, commercial work included, but it is not open source. It ships under the no-charge [standard licence](https://gsap.com/standard-license), granted by Webflow, which restricts some uses (terms of May 2025, checked December 2026: no use in no-code visual animation tools that compete with Webflow's). A port of a detailed design inherits that licence, so check the current terms before shipping GSAP in a product.

## The catalogue's fullscreen control is not part of any design

The catalogue's view pages (`/d/<slug>/`) wrap every live preview with a **Fullscreen (F)** button (the F key does the same) and, while in fullscreen, a floating **Quit fullscreen** button. That control belongs to the site, not to the design.

- When porting or building a design, do not copy it, reference it, or count it as part of the design.
- Do not add a fullscreen control to a design for this purpose. A design's `index.html` and `design.md` never mention it.
