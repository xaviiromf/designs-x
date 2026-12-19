# Handoff: apply the skill-evaluation corrections (December 2026)

This file is everything a new agent needs to continue the work. Read it fully before doing anything, then read `PRINCIPLES.md`, `SKILL.md`, `designs/_template/design.md` and `research/motion-techniques.md`.

## The project in one paragraph

designs-x is a curated collection of original front-end **sections** (86 today) built for AI agents to read and port. Its purpose is to give AI the tools to convey creativity and a sense of beauty in web pages, filling the gaps AI cannot fill alone. Each design is `designs/<slug>/{index.html, design.md, preview.png}`. An Astro catalogue in `site/` reads `designs/` as a content collection and deploys to GitHub Pages (https://xaviiromf.github.io/designs-x/) on every push to `main` (`.github/workflows/deploy.yml`).

## House rules (from the owner's local CLAUDE.md, which is not in the repo)

- Collection rules live in `PRINCIPLES.md`; metadata format in `designs/_template/design.md`. Follow both exactly.
- One design per folder: `designs/<slug>/index.html` (self-contained HTML+CSS, pinned CDN libraries and web fonts allowed and declared), `design.md`, `preview.png` (1440×900).
- All colours, font families, type scale and spacing scale are CSS custom properties on `:root`.
- Screenshots: `scripts/shot.sh <slug> [w] [h] [out]` uses system Chromium and writes to `.shots/` (git-ignored). For GSAP designs at 1440 wide, `shot.sh` can catch them mid-load; use `scripts/lib/cdp.mjs` with a longer wait instead (see how the previews were recaptured in commit d1d277c).
- Do not install npm packages at the repo root. The Astro site lives in `site/` with its own `package.json`. Build: `cd site && npm ci && npm run build` (Node 26 required; Node 22 fails Astro's engine check).
- Metadata, notes and copy in English. Talk to the owner in Spanish.
- The catalogue's Fullscreen / Quit fullscreen control (`site/src/pages/d/[slug].astro`) is site chrome: never copy or mention it in a design.
- The owner has explicitly authorised this run to commit to `main` and push (which deploys). Commit once, at the end, after everything is verified.

## Where things stand (commit d1d277c, deployed)

- Every design declares a `style` (clean, professional, technical, editorial, handmade, bold, atmospheric, retro), defined under **Styles** in `PRINCIPLES.md`; enum in `site/src/lib/sections.ts`; the catalogue's **Filter** panel (`site/src/pages/index.astro`) filters by style, mode and JavaScript runtime.
- A first review (by another model) was fully applied: quoted `libraries`, kebab-case tags enforced by zod, slug must start with its section (checked in `getDesigns`), truthful self-contained/tier wording, `llms.txt` links `designs.json` and per-section files under `/llms/`, `motion-techniques.md` published on the site, template has `## Motion` and `## Lineage`.
- 20 weak or redundant designs were removed (kept only in the owner's local backup). Their slugs may still appear in other designs' prose as history; that is intended. `research/effects-ledger.md` says their grounds and effects are free again.
- Four agent skills were evaluated and **none is to be installed**; parts of each are to be rewritten in our own words into our docs and tools. Full reports: `research/handoff/evaluations/` (impeccable.md, emilkowalski-skills.md, gsap-skills.md). The fourth, scroll-craft, is summarised below because its report only existed in chat.

Decisions already made, do not reopen: designs stay organised by section; styles are a secondary facet; no skill is installed; nothing is copied verbatim from those repos (paraphrase; Impeccable is Apache-2.0, the others MIT, so verbatim text would need attribution); keep our stricter reduced-motion rule (final states, native scroll); easing comes from each design's subject, not from a fixed set of curves.

## The work: apply every correction below

Split it across parallel subagents by **file ownership** so no two agents edit the same file. Suggested split:

### Agent A: GSAP code fixes (owns the four design folders below)

From `evaluations/gsap-skills.md` §2. These came from a read-through, not a browser: confirm each one is a real, visible problem before changing code, and skip (with a reason) any that is not. Two look weaker on a second read: #2 already calls `doneSplit?.revert()` before re-splitting (check whether anything re-splits on resize at all), and #3 already ignores resizes that keep the width and change height by under 90px.

1. `designs/contact-brand-agency/index.html` ~line 628 and `designs/contact-expedition-outfitter/index.html` ~line 1393 tween `height`. PRINCIPLES allows only transform, opacity, clip-path and filters. Rewrite with clip-path or transform (or a grid-rows / FLIP approach that animates only allowed properties) with the same visible result.
2. `designs/process-brewery/index.html` ~1317–1318: SplitText into lines is never reverted, so a resize leaves stale line breaks. Revert and re-split on resize (or use `autoSplit` with `onSplit`), inside the matchMedia context.
3. `designs/about-level-designer/index.html` ~1569–1572: its own undebounced `ScrollTrigger.refresh()` on every resize, on top of ScrollTrigger's automatic one. Remove or debounce.
4. `designs/about-level-designer/index.html` ~1466–1475: reads layout on every scroll event without throttling. Move to a ScrollTrigger `onUpdate` or rAF-throttle, caching positions on refresh.
5. Low risk: tweens created in event handlers after setup sit outside the matchMedia cleanup (e.g. `designs/story-mechanical-watch/index.html` ~742). Grep the GSAP designs for this pattern; wrap in `ctx.add(...)` or make them self-cleaning where it matters.

After each fix: `node scripts/check-flows.mjs` on that design (see the script's usage), a 1440 and a 390 screenshot, no console errors, reduced motion still shows final states. Update the design's `## Motion` notes if behaviour wording changes. Recapture `preview.png` only if the first screen changed.

### Agent B: PRINCIPLES.md, SKILL.md, template (owns those three files)

From `evaluations/impeccable.md` §3 and `evaluations/emilkowalski-skills.md` §3:

1. Append six defaults to **Defaults we avoid**, numbered 9–14 (never renumber 1–8; designs cite them by number): a stripe down one side of a rounded box; gradient text; coloured glow or spotlight washes on dark grounds; purple-blue or cyan-on-dark palettes; an icon tile above every heading; fake liveness (pulsing dot, typing cursor, auto-scrolling marquee). Same framing as the others: legitimate when reasoned in `design.md`, never a reflex.
2. **Quality floor** additions: more space above a heading than below it; hover never moves neighbouring elements; no content left invisible after load or when JavaScript or a CDN fails (initial hidden states must be set by script, not CSS, or have a no-JS fallback); themed `::selection` and focus colours; no grey secondary text on coloured grounds.
3. **Motion answers people** additions (Emil): a frequency rule (actions triggered from the keyboard respond instantly; responses people repeat, such as nav and CRUD, stay at or under about 250 ms); interruptibility (reverse from the current value, never lock input, an overlay lets clicks through as soon as it starts closing); no ease-in on entrances or on responses to a press or hover.
4. **Words are design** additions: generic-copy tells to avoid ("Not X. Y." rebuttals, buzzwords, stacked em dashes).
5. A short **GSAP licence** note: GSAP is free but not open source; its licence restricts some uses (verify the current terms on gsap.com before writing; at last check it barred use in tools that compete with Webflow). Porting a detailed design inherits it. Mention it in `SKILL.md` step 3 next to the `libraries` check.
6. Template: optional role column in the `## Motion` table (entrance, response, signature, exit), to support the choreography rules in Agent C's work.
7. Do not change existing designs to satisfy the new defaults; Agent E's sweep only reports.

### Agent C: research/motion-techniques.md (owns that file)

From all four evaluations:

1. **Choreography rules** (Emil): one entrance per container; no uniform stagger; the load sequence never blocks a button; exits happen together and faster than entrances.
2. **GSAP API pitfalls** subsection (gsap-skills §3): stacked `from()` tweens and `immediateRender`; trigger creation order and `refreshPriority`; `ScrollTrigger.batch()` callbacks take two arguments; SplitText kerning and `text-wrap: balance` notes; `autoAlpha` drops keyboard focus on hidden elements; tweens made in event handlers after setup must self-clean or go through `ctx.add`; `useGSAP` and `contextSafe` when porting a design to React.
3. A link to `https://github.com/greensock/gsap-skills` pinned at commit `aed9cfd` as the API-correctness reference, saying that this file wins on any conflict (that repo assumes npm imports, no Lenis, and `duration: 0` for reduced motion, all of which we do differently).
4. Fix recipe **SC11**: it sets a per-frame CSS custom property on a wrapper, so every child recalculates styles each frame. Rewrite to set it on the smallest element that needs it, or to tween transforms directly.
5. **Pinned-stage copy visibility** (scroll-craft's "cue contract"), as an addition to **SC3**: each copy cue has a plateau at full opacity, not a fade that peaks for an instant; a hero line is fully visible when the page lands; only the last act's copy stays on screen, middle acts fade out before they unpin; a pinned stage has a visible background or copy already showing as it slides in.
6. **SC12** (scroll-scrubbed image sequence / video): if a design scrubs video, encode with dense keyframes and no audio, smooth the playhead, and provide a portrait version.
7. **Planning step for detailed story designs** (scroll-craft): write a "feeling curve" (one peak) before the motion plan; afterwards do a cold scroll-through and compare it with the curve.
8. Extend a light version of the effects ledger idea to detailed designs outside the retro family (a short note, not a new ledger yet).

### Agent D: tooling, scripts/motion.mjs (owns scripts/)

From emilkowalski-skills §3 and scroll-craft. Read `scripts/motion.mjs`, `scripts/check-flows.mjs` and `scripts/lib/cdp.mjs` first; keep zero dependencies (system Chromium + CDP).

1. A **reduced-motion pass**: emulate `prefers-reduced-motion: reduce`; assert that no element with text stays at opacity 0 or clipped after load, and that Lenis is not running.
2. An **interrupt probe**: toggle a menu or dialog, interrupt at about 30% of its animation, toggle back; assert it reverses without jumping and input is not locked.
3. A **layout-shift observer** (PerformanceObserver `layout-shift`) during load and hover/press of interactive elements; report CLS and offenders.
4. A **dead-scroll check**: scroll in steps; flag stretches where nothing on screen changes (compare downscaled frames).
5. **Rendered contrast**: measure text contrast against the actual pixels behind each text line, at the brightest frame that passes under it during scroll-driven scenes.
Document usage at the top of the script and in README. Run it on 5 detailed designs, report findings; do not fix designs in this step.

### Agent E: acceptance process + sweep (owns README.md and a new research/review-process.md)

1. Write `research/review-process.md`: the steps a new design must pass before it is accepted. (a) A **blind critique** by a fresh subagent that has not read the author's notes: "could an unrelated product use this unchanged?", is there exactly one bold idea, which defaults (1–14) appear and are they reasoned, P0–P3 findings from the screenshots at 1440 and 390. (b) A **motion review** for detailed designs: a Before / After / Why table with an explicit Block or Approve, using `motion.mjs` contact sheets (normal and reduced) and duration bands (roughly 100–800 ms by purpose). (c) `check-flows.mjs`. Link it from `PRINCIPLES.md` (ask Agent B or do it after B finishes) and README.
2. **Sweep (report only, no edits to designs):** run the new defaults 9–14 and quality-floor items against all 86 designs by grep plus screenshots where needed; write `research/handoff/sweep.md` listing each hit with file:line and whether `design.md` already reasons it. Prioritise nav and CRUD (repeated use) and the 63 detailed designs.

### Integrator (you, after the agents finish)

1. Review every diff yourself; make sure PRINCIPLES, SKILL, template and motion-techniques agree with each other.
2. `cd site && npm run build` passes; `designs.json` still has 86 entries with `style`; catalogue filter works.
3. `check-flows.mjs` passes on every design Agent A touched; screenshots at 1440 and 390 look right.
4. One commit on `main` with a clear message, push, watch the `Deploy site` workflow until it succeeds, and verify the live site.
5. Report to the owner in Spanish: what changed, the sweep's top findings (as a proposal for a next round), anything skipped and why.

## Environment notes for a cloud run

- System Chromium is required by `scripts/shot.sh`, `check-flows.mjs` and `motion.mjs`. If missing, install it with the OS package manager; do not add Playwright to the repo root.
- `gh` is used to watch the deploy (`gh run list --workflow deploy.yml`, `gh run watch`).
- `.shots/` and `.removed/` are git-ignored; never commit screenshots outside `designs/<slug>/preview.png`.
