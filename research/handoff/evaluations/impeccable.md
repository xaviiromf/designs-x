# Impeccable (pbakaus/impeccable): evaluation for designs-x

Evaluated 2026-12-19 from a read-only shallow clone (commit 46fe6de, skill 0.1.51). Nothing was run or installed.

## 1. What it is

A design skill plus a Rust engine for coding agents. `skill/SKILL.src.md` routes `/impeccable <command> <target>` to 24 playbooks in `skill/reference/` (critique, audit, polish, typeset, animate, new-work…). Every UI edit first loads `reference/craft-floor.md` (verify checks plus a "Refuse" list). Agents write `PRODUCT.md`/`DESIGN.md`, then name a command and target.

- **Output:** code edits; critique reports with Nielsen scores and P0–P3 findings (saved under `.impeccable/critique/`); detector findings (JSON/SARIF/GitLab).
- **Detector:** 63 deterministic rules (`crates/foundation/src/registry.rs`): side-tab, overused-font, ai-color-palette, cream background, icon-tile-stack, hero eyebrow, failed reveal, heading rhythm, hover layout shift…
- **Dependencies:** a native engine binary (launcher `skill/scripts/impeccable`, or downloaded to `~/.impeccable/bin/`); Node for `npx`; Chrome for URL scans; optional image generation.
- **Network:** engine download, a daily update check, a "visual directions" catalog from impeccable.style/api with opt-in telemetry, and world-card images. `IMPECCABLE_OFFLINE=1` disables them. The README says its installed hooks "run outside model approval".
- **License:** Apache-2.0. `NOTICE.md` credits MIT, OFL and MPL third-party parts. The project started from Anthropic's frontend-design skill.

## 2. Compared with designs-x

**Overlaps (we already have it):**
- Cream ground, hero-metric, identical card grids, section fades, eyebrows, numbered sections and mono as costume (`craft-floor.md` Refuse) are our defaults 1, 4, 5, 6 and 8, plus "Structure is information" (`PRINCIPLES.md`).
- "One authored moment" = "Spend boldness in one place".
- Contrast, measure, focus and states ≈ our Quality floor. We already use `text-wrap` in 67/86 designs and `::selection` in 28.
- "The brief wins" ≈ our reasoned exceptions (e.g. `designs/hero-observatory/design.md` on default 2).

**Conflicts:**
- **Eyebrows are banned outright** ("no brief earns it back"). We allow one when it informs.
- **Texture bans:** its rules (detector rules, plus the bans in its Codex section) cover `feTurbulence` grain, `repeating-linear-gradient` stripes, grid backgrounds and hard offset shadows. In designs-x, 11 designs use `feTurbulence`, 33 use repeating gradients and 3 use hard shadows, mostly on purpose (handmade, retro, technical). As a gate, it would flag much of the collection.
- **Scope:** it builds whole products and pages, with image-generated comps and raster art. We ship one self-contained section, with no local assets and tokens on `:root`.
- **Rubric:** Nielsen's 10 heuristics (`critique-rubric.md`) fit apps better than a marketing section. Our bar is subject grounding.
- **Motion:** it pushes exponential ease-out and calls bounce dated. Our `research/motion-techniques.md` sets easings per recipe.

**Gaps it fills:**
1. **Unlisted anti-patterns:** side-stripe accent on rounded boxes; gradient text; coloured glow and radial "spotlight" on dark; purple/violet or cyan-on-dark palettes; an icon in a rounded tile above every heading; fake liveness (pulsing dot, typing cursor, auto marquee); copy cadence ("Not X. Y.", buzzwords, em-dash saturation).
2. **Mechanical floor:** more space above a heading than below; hover never shifts neighbours; no content stuck at opacity 0 after load (a real risk for our GSAP tier); themed selection, caret and focus; tinted, never grey, secondary text on coloured grounds; tracking ≥ -0.04em.
3. **Critique process:** a design review written *before* the detector runs, so the findings don't anchor it; F-numbered P0–P3 findings; and a "design specificity verdict" ("could an unrelated product use it unchanged?"). Our accept step (`shot.sh`, `check-flows.mjs`, `motion.mjs`) has no written review rubric.
4. **Motion review** (`skill/agents/impeccable-motion-reviewer.md`): normal vs reduced-motion filmstrips, duration bands (100–150/150–300/300–500/500–800 ms), exits faster than entrances, and a ship/fix/recapture verdict. `motion.mjs` already makes the sheets.
5. **Type details** (`reference/typeset.md`): give light-on-dark text more leading, tracking and weight; trim labels to cap height for optical centring.

## 3. Verdict: adopt parts, not the tool

Don't install it, wire its hooks or gate on its detector. Its rules conflict with our styles, it adds network use and telemetry, and it is built for products, not a section library. Take these:

1. **Add defaults 9–14 to `PRINCIPLES.md`** (append only): side-stripe border; gradient text; coloured glow/spotlight on dark; AI purple-blue or cyan-on-dark palette; icon tile above heading; fake liveness. Each is allowed when reasoned in `design.md`.
2. **Extend the Quality floor:** heading space above > below; hover never shifts layout; no content hidden after load or when JS fails; themed `::selection` and focus colours; no grey secondary text on coloured grounds.
3. **A critique step before accepting a design:** a fresh subagent that hasn't seen the author's notes answers the specificity question, checks the one-bold-idea rule and the defaults against the screenshot, and returns P0–P3 findings. Then run `check-flows.mjs`.
4. **Motion review for the detailed tier:** compare normal and reduced-motion `motion.mjs` sheets against the duration bands, with a ship/fix rule.
5. **Copy tells in "Words are design":** rebuttal cadence, buzzwords, em-dash saturation.

**Effort:** about half a day for `PRINCIPLES.md`, `designs/_template/design.md` and a critique prompt. Sweeping the 86 existing designs against the new defaults is extra; sample it.

**Risks:** homogenising. Its bans enforced as a gate would push every design toward one "un-AI" look and flatten the handmade, retro and technical styles. Keep the new items as defaults, not bans. Rules restated in our own words need no notice; copying text verbatim needs Apache-2.0 attribution.

## 4. Gallery / examples

- README before/after: `docs/images/readme-without.webp`, `docs/images/readme-with.webp`.
- Case study https://impeccable.style/cases/neo-mirai; rule catalogue https://impeccable.style/slop; docs https://impeccable.style/docs.
- In-repo demo: `demos/landing-demo/classic/index.html`.

## 5. Unverified

No web page was opened. The detector was not run, so its false-positive rate on designs-x is an estimate from grep counts. Telemetry was not audited beyond the README.
