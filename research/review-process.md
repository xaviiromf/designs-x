# Review process

Every new design passes these steps before it joins the collection. A design that changes its first screen, its bold idea, its palette or its motion goes through them again. Small fixes (copy, a token value, a bug) need only the mechanical checks in step 4.

The rules being checked live elsewhere: taste, defaults and the quality floor in [PRINCIPLES.md](../PRINCIPLES.md), metadata in [the template](../designs/_template/design.md), motion rules and duration bands in [motion-techniques.md §2.0 "Before you animate"](motion-techniques.md#20-before-you-animate), and the retro family's rule in the [effects ledger](effects-ledger.md). This file only says how to check them.

The blind critique, its P0 to P3 levels and the specificity question are adapted, in our own words, from [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0); the Before / After / Why table and the Block or Approve verdict from [Emil Kowalski's agent skills](https://github.com/emilkowalski/skills) (MIT). Nothing is copied from either.

## Who does what

- **The author** (the agent or person who built the design) prepares the inputs, fixes every finding and asks for re-review.
- **Reviewers** are fresh subagents (or people) who did not build the design. They report; they never edit the design.
- The author may answer a finding about a default (1–14) by reasoning the choice in `design.md` instead of changing it. A P0 finding or a motion Block cannot be answered away: it is fixed.

## Order

1. **Author: entry checks.** The site build and `check-flows.mjs` pass (step 4), and the screenshots exist. These are pass or fail and say nothing about taste, so they come first.
2. **Blind critique** (every design). Written before anyone looks at probe output, so the findings are not anchored by it.
3. **Motion review** (detailed designs, non-empty `libraries`). Run after the critique is written.
4. **Mechanical checks and preview** (every design), run again after the fixes.
5. **Fix and re-review.** The author fixes. A step that raised a P0, a P1 or a Block is run again by a new subagent, since the first one is anchored to its own findings. P2 and P3 fixes need only step 4.

A design is accepted when no P0 or P1 is open, P2s are fixed or reasoned in `design.md`, the motion review says Approve, and step 4 passes.

## 1. Inputs

```sh
scripts/shot.sh <slug> 1440 900 .shots/<slug>-1440.png
scripts/shot.sh <slug> 390 844 .shots/<slug>-390.png
```

For GSAP designs at 1440 wide, `shot.sh` can catch the load sequence half way; capture with `scripts/lib/cdp.mjs` and a longer wait instead. A tall capture (`shot.sh <slug> 1440 4000`) helps the critic see the whole section. Screenshots go in `.shots/`, which is git-ignored.

## 2. Blind critique

A fresh subagent gets the two screenshots, and the path to `index.html` only for checking states it cannot see in a still (a hover, a dialog, an error). It does not read `design.md` or the author's notes until its findings are written. It answers:

- **Specificity.** Could an unrelated product use this section unchanged, with only the words swapped? If yes, the design is generic: P0. Name what ties it to its subject (materials, tools, vernacular) or say that nothing does.
- **One bold idea.** What is the one memorable element? Is there exactly one? Two competing ideas, or none, is a P1.
- **Defaults.** Which of "Defaults we avoid" 1–14 in PRINCIPLES.md appear, each with where it is seen.
- **Quality floor.** Anything visible from the screenshots: contrast, heading spacing, grey text on a coloured ground, overflow at 390, focus and selection colours if shown.

Only then does it read `design.md` and mark each default it found as **reasoned** (the note explains why this subject earns it) or **unreasoned** (a P1).

### Severity

| Level | Meaning | Acceptance |
|---|---|---|
| P0 | Broken or generic: fails the quality floor (invisible content, unreadable text, a dead end, a keyboard trap, horizontal scroll), or fails the specificity question. | Blocks. Must be fixed. |
| P1 | Off the collection's taste: an unreasoned default, no single bold idea or more than one, a style that does not match the page. | Blocks. Fix it, or reason a default in `design.md`. |
| P2 | Weakens the design: muddled hierarchy, uneven spacing, generic copy, a supporting detail that competes with the bold idea. | Fix, or explain in `design.md` why not. |
| P3 | Polish: small alignment, optical or wording details. | Author's choice. |

### Prompt template

> You are reviewing one front-end section for the designs-x collection. You did not build it and have not read its notes.
>
> Inputs: `.shots/<slug>-1440.png` (1440×900) and `.shots/<slug>-390.png` (390×844). You may open `designs/<slug>/index.html` only to check states a still image cannot show. Do not open `designs/<slug>/design.md` until step 5.
>
> 1. In two sentences, say what this section is for and who it is for, from the images alone.
> 2. Specificity: could an unrelated product use it unchanged, with only the words swapped? Answer yes or no, and name what ties it to its subject.
> 3. Bold idea: name the one memorable element. Say whether there is exactly one.
> 4. Read "Defaults we avoid" (1–14) and "Quality floor" in `PRINCIPLES.md`. List every default you see, and anything that breaks the floor, with where on the page it is.
> 5. Now read `design.md`. For each default you listed, say whether the note reasons it for this subject.
> 6. Return findings numbered F1, F2… each with a level (P0–P3, defined in `research/review-process.md`), where it is, what is wrong and the smallest change that fixes it. Most severe first. Do not edit any file.

## 3. Motion review (detailed designs)

A fresh subagent, or the critic once its critique is returned, reviews the motion. It reads the `## Motion` section of `design.md` and the page script, and looks at:

- contact sheets from `node scripts/motion.mjs <slug> .shots/<slug>-motion --audit`, run at 1440 and again with `--width 390 --height 844`: `load.png` and `scroll.png` show normal motion, `reduced-load.png` and `reduced-scroll.png` reduced motion;
- the motion.mjs probes (see the usage comment at the top of `scripts/motion.mjs`) for reduced motion, interruption, layout shift, dead scroll and rendered contrast.

It judges against §2.0 "Before you animate" in motion-techniques.md: roles, frequency, the duration bands (roughly 100–800 ms by purpose), easing, interruptibility, exits and choreography; and against the detailed-tier rules in PRINCIPLES.md (final states and native scroll under reduced motion, touch and keyboard equivalents for every hover, only transform, opacity, clip-path and filters, Lenis stopped while a menu or dialog is open).

Output: a table, one row per change, then a verdict.

| Where | Before | After | Why |
|---|---|---|---|
| Menu open (NV1) | 0.8 s, `expo.in` | 0.22 s, `expo.out` | Repeated response and an entrance: lower band, no ease-in (§2.0) |
| `.panel` close | Waits for the tween, clicks dropped | Reverses from its current value, `pointer-events: none` at once | Interruptibility (§2.0) |

**Verdict: Block** or **Approve.** It blocks on any of these:

- an animation triggered from the keyboard (arrow keys, Escape, Enter or Space on a toggle, shortcuts) that travels instead of changing at once;
- ease-in on an entrance or on a response to a press or hover;
- an animation with no interruption path: it cannot reverse mid-way, or input is locked while it runs;
- tweened layout properties (width, height, top, left, margin, padding);
- a custom property set every frame on a large wrapper, so every descendant recalculates styles (see SC11);
- content left hidden under reduced motion, or when the CDN is blocked.

Everything else in the table is a suggestion the author weighs. Approve means nothing blocks.

## 4. Mechanical checks and preview

- `node scripts/check-flows.mjs <slug>` passes: no console errors, dead links or broken flows.
- `cd site && npm ci && npm run build` passes; it validates `design.md` fields and the folder name.
- With JavaScript disabled, and with `cdn.jsdelivr.net` blocked for a detailed design, every piece of content is visible (a skip link may stay off screen until focused). DevTools request blocking does this by hand; over CDP, `Emulation.setScriptExecutionDisabled` and `Network.setBlockedURLs`.
- Every element the script shows and hides with the `hidden` attribute ends with computed `display: none` once hidden. A rule that sets `display` on the element (`.form { display: grid }`) beats the browser's own `[hidden]` rule, so a form stays on screen under its own confirmation. Add `[hidden] { display: none !important; }`, and check each swap over CDP, not by reading the `hidden` property.
- `preview.png` is a 1440×900 capture of the first screen once the load sequence has settled.
- Retro designs: the ground is new and spread around the colour wheel, and no effect is already in [effects-ledger.md](effects-ledger.md). Once accepted, add the design's block to the ledger.
- Other detailed designs: the signature is not already another design's signature in the same section (§2.0, "Check the signature").
