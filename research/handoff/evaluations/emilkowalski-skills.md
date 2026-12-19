# Evaluation: emilkowalski/skills for designs-x

Clone `emilkowalski_skills` (HEAD 82d613b, 2026-12-17). MIT, © 2026 Emil Kowalski. No scripts, no paid gating (README links a newsletter only). Read as data; nothing run.

## 1. What it is

22 Markdown skills, no code, aimed at product UI (toasts, dropdowns, drawers) in **React + Motion + Base UI**, with CSS/WAAPI fallbacks. GSAP and Lenis are never mentioned. Outputs are fixed tables plus a verdict.

| Skill | Output | Transfers to CSS + GSAP? |
|---|---|---|
| emil-design-eng, animate (+RECIPES) | frequency/purpose gate, easing tree, duration table, 3 curves | Yes, mostly CSS |
| review-animations (+STANDARDS) | 10 standards, Before/After/Why table, Block/Approve | Yes |
| choreograph | Lead/Support/Decoration/Static roles, timeline table | Rules yes; recipes React |
| interrupt-ui | interrupt at 30%/70%, fix table | Yes, highly |
| animation-performance | property tiers, CSS-variable recalc trap | Yes |
| find-/remove-/improve-animations | app-wide audits, executor plans | Little |
| gestures, apple-design | 1:1 drag, velocity handoff, rubber-band | Partly (CD3/CD4) |
| vocabulary, mobile-native, fix-layout-shift, break-ui | glossary, touch baseline, CLS harness, worst-case data | Partly |
| prototype, ui-research, pick-ui-library, learn-taste, ask-emil | picker, research, React library list, router | No |
| animate-expo, write-swift, ask-sonner | RN, Swift, Sonner | No (headings skimmed) |

## 2. Against designs-x

**Overlaps:** transform/opacity/clip-path only (PRINCIPLES.md detailed list; `research/motion-techniques.md` anti-pattern 4); hover gated by `(hover: hover) and (pointer: fine)` (the `fine` condition in motion-techniques §3); press scale (MI1 .96–.975 over .1–.15s vs .97/160ms); purpose-led motion ("Motion answers people"); no `transition: all` (0 of 86 designs).

**Conflicts:**
1. **300ms UI cap.** HV1/HV2 run .35–.6s, MI1 release .4s, NV1 menus .8s. Emil exempts "marketing/explanatory", which covers most sections but not repeatedly used nav and CRUD.
2. **"Never ease-in; exits ease-out."** 34 designs use `power2.in`/`expo.in`, mostly on short exits (S2 in `designs/story-mechanical-watch/design.md`). Keep; adopt only "no `.in` on entrances or responses".
3. **Reduced motion.** Emil keeps gentle fades; we show final states. Ours is stricter and fine.
4. **`scale(0)`** appears in 19 designs, on 8–24px dots, radio fills and chart points. A blanket ban would be noise.
5. **Curves.** Do not import his three cubic-beziers; our "one ease family per design" (motion-techniques §2) keeps easing subject-driven.
6. **SC11** sets `--progress` on the trigger; on a section wrapper every descendant recalculates each frame (the Vaul trap he documents).

**Gaps it fills:**
- **Frequency gate:** nothing in designs-x says keyboard-initiated or many-times-a-day actions (arrow keys in tabs, Escape, CRUD edits) stay instant.
- **Interruptibility:** no test for close-while-opening, five toggles per second, Escape mid-tween returning focus, clicks through a fading overlay, `isAnimating` guards. Our menus are GSAP timelines, so this is a real risk.
- **Choreography rules:** one entrance per container; no uniform stagger; load never blocks a CTA; exits simultaneous and shorter. They sharpen "one signature moment".
- **Review format:** Before/After/Why table and an explicit Block/Approve.

## 3. Verdict: adopt parts, do not install

The plugin's auto-triggering skills would push Motion/Base UI and a 300ms bar onto choreographed marketing sections. Take five things, rewritten with GSAP equivalents:

1. **motion-techniques.md §2.0 "Before you animate":** keyboard-triggered changes instant; repeated nav/CRUD responses ≤250ms; long timings belong to load and the signature; no `.in` on entrances; no `scale(0)` on panels or cards.
2. **Choreography rules** (the four above plus role casting: Lead = signature, Decoration = fade only) in motion-techniques, and a role note in the `## Motion` table of `designs/_template/design.md`.
3. **PRINCIPLES.md detailed list: "every animation is interruptible":** reverse from the current value (`tl.reversed()`, `overwrite: 'auto'`, `quickTo`), never lock input, `pointer-events: none` on overlays as they start closing. Fix SC11: set the variable on the element that reads it.
4. **Review step for detailed designs:** Before/After/Why table; Block on keyboard animation, `.in` entrances, no interruption path, animated layout properties, per-frame inherited variables.
5. **`scripts/motion.mjs` probes** on the existing CDP page: (a) reduced-motion pass via `Emulation.setEmulatedMedia`, asserting no `lenis` class and an empty `gsap.globalTimeline` after load; (b) interruption probe: click the first `[aria-expanded]` toggle, click again at about 30%, flag a jump or wrong end state; (c) a `layout-shift` PerformanceObserver logged to `report.json`.

**Effort:** about half a day of docs, about a day for the probes, then a retro-review of the 63 detailed designs (nav and CRUD first).
**Risks:** product-UI speed rules could flatten the choreographed tier; keep the marketing exemption explicit. Do not copy the persona boilerplate.
**Licensing:** MIT. Paraphrase needs no notice; verbatim text or code (duration tables, `rubberband()`) requires the copyright notice. Credit him in motion-techniques §1 either way.

## 4. Public examples

The repo has none; each skill links `aiforui.dev/skills/<name>`. Fetched 2026-12-19: the index shows the catalogue and workflows with no demos or pricing; `/skills/review-animations` describes its before/after in prose only. Unverified: client-side demos the fetcher could not see. His articles (`emilkowal.ski/ui/you-dont-need-animations`, `/agents-with-taste`) and Sonner are the real evidence of his taste; no third-party result built with these skills was found.
