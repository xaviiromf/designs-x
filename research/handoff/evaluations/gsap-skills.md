# Evaluation: greensock/gsap-skills for designs-x

Clone at `aed9cfd` (2026-04-21), read only; nothing run or installed.

## 1. What it is

Eight Agent Skills (about 1,850 lines), plus Copilot rules, plugin manifests and small examples. **The skills are MIT** (© GreenSock). They assume GSAP 3.11 or later. The vanilla example pins **3.15.0** from jsDelivr, the same version designs-x uses.

- **gsap-core**: tweens, eases, transform aliases, autoAlpha, `immediateRender`, `gsap.matchMedia`.
- **gsap-timeline**: position parameter, labels, ScrollTrigger only on top-level animations.
- **gsap-scrolltrigger**: options, `batch()`, `scrollerProxy`, pin and scrub, `containerAnimation`, `refreshPriority`.
- **gsap-plugins**: all plugins free; Flip, Observer, SplitText, DrawSVG, MorphSVG, CustomEase.
- **gsap-utils**, **gsap-performance** (transforms, quickTo).
- **gsap-react** (`useGSAP`, `contextSafe`), **gsap-frameworks** (Vue, Nuxt, Svelte).

Where it conflicts with the designs-x setup (plain HTML, libraries from a CDN):
- All snippets use npm or ESM imports. designs-x loads UMD globals from `<script src>`.
- **There is no Lenis.** The only smooth-scroll advice is `scrollerProxy`, which Lenis does not need.
- The skills tell agents to "recommend GSAP" whenever no library is named. That contradicts the simple tier.
- For reduced motion they suggest `duration: 0`. designs-x requires final states with native scroll.
- They push `autoAlpha` and never warn that `visibility: hidden` drops focus. designs-x already knows this (`story-mechanical-watch/index.html:781`).
- **Bugs:** the `containerAnimation` example calls `Max.max` (a ReferenceError) and passes pixels as `xPercent` (`max(0, negative)` is always 0). The Nuxt composable declares `type Plugins` twice.

## 2. Audit of designs-x

I read the scripts of `story-mechanical-watch` and `process-brewery`, the motion branch of `about-level-designer`, and parts of `hero-doc-festival` and `features-ebike` (`hero-observatory` has no GSAP). I grepped all 63 GSAP designs.

**What it already does well (all 63, unless noted):**
- `gsap.matchMedia` with `motion` and `reduce` conditions.
- Lenis runs on `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`), and the cleanup restores `(500, 33)`.
- `lenis.on('scroll', ScrollTrigger.update)`, and `lenis.stop()` while an overlay is open.
- No `markers` and no GSDevTools left in.
- No ScrollTrigger on a child tween, and no `scrub` combined with `toggleActions`.
- Scrubbed tweens use `ease: 'none'`; exceptions are documented.
- Text is split only after `fonts.ready` (61 designs).
- `autoSplit` with `onSplit` returning the tween. One-off splits are reverted on complete.
- `ctx.add` after awaits, `refreshPriority`, and a CDN-blocked fallback.

This is above the skills' own bar.

**Findings:**
1. **Layout-property tweens** break the PRINCIPLES rule (only transform, opacity, clip-path and filter) and gsap-performance:
   - `contact-brand-agency/index.html:628` tweens `height`.
   - `contact-expedition-outfitter/index.html:1393` tweens `height` too.
2. **A split that is never reverted.** In `process-brewery/index.html:1317-1318` the confirmation heading is split into lines without `autoSplit` and stays split until the next submit. A resize leaves stale line breaks.
3. **A doubled, undebounced refresh.** In `about-level-designer/index.html:1569-1572` a raw `resize` handler calls `layout()` and `ScrollTrigger.refresh()` on top of ScrollTrigger's own debounced resize refresh. Lines 1489-1490 also refit every canvas on each resize event.
4. **Layout reads on every scroll.** In `about-level-designer/index.html:1466-1475`, `spot()` calls `getBoundingClientRect` on every part for each scroll event (every frame under Lenis), with no rAF coalescing.
5. **Tweens created in event handlers sit outside the matchMedia context.** Examples: `story-mechanical-watch/index.html:742`, `778-781` and `1121-1124`. They are harmless today because they revert or clear themselves (features-ebike `:1113` handles this explicitly), but no written rule covers it.

## 3. Against research/motion-techniques.md

**What the skills add:**
- the `immediateRender` stacking pitfall;
- `refreshPriority` and the order triggers are created in;
- the `batch()` callback signature;
- DrawSVG segment semantics;
- SplitText `aria`, `deepSlice` and `smartWrap`, the `font-kerning: none` tip, and `text-wrap: balance` breaking splits;
- `matchMediaRefresh()`, the function forms of the utils, and "don't nest `gsap.context` in matchMedia";
- **for porting**, `useGSAP` with `contextSafe`, which fits SKILL.md step 6 (team-theatre-company already points at `useGSAP`).

**What they lack:** Lenis, CDN loading and its fallback, `html.js` gating, keyboard and touch parity, overlays that stop scrolling, and all of the taste: one signature moment, default 8, timing ranges, exits faster than entrances, text readable at rest, the 14 anti-patterns.

motion-techniques §3 is already a better setup guide for this stack.

## 4. Verdict: adopt parts, as a pinned reference

- **Do not install them as skills** (plugin or `npx skills add`). Their broad triggers and the "recommend GSAP" push would leak into the simple tier and into unrelated work.
- **Do:**
  1. In motion-techniques §3, link the upstream repo at commit `aed9cfd` as the API-correctness reference: core, scrolltrigger and plugins for building; react and frameworks for porting. Add one sentence: motion-techniques wins on conflict (Lenis over scrollerProxy, final states over `duration: 0`, opacity over autoAlpha where focus matters, and the broken `containerAnimation` example, where SC4 applies instead).
  2. Add a short "API pitfalls" list to §3: immediateRender, refreshPriority, the batch signature, and SplitText kerning and balance.
  3. Add a rule: tweens created after setup either clean up after themselves or go through `ctx.add`.
  4. Fix findings 1 to 4.
- **Effort:** about 1 hour for docs; 2 to 3 hours for the fixes and screenshots.
- **Risks:** upstream drift (pin it), the broken example, vendor bias toward GSAP.
- **Licensing:**
  - Skills and designs-x are both MIT: linking or quoting with attribution is fine.
  - **GSAP itself is not open source.** It ships under GreenSock's "standard no-charge" license, which is free for commercial use but has restrictions. From memory and unverified: no use in tools that compete with Webflow's visual builder.
  - Every port of a detailed design inherits that license. After checking the current terms, consider a one-line note in PRINCIPLES "How an AI should use a design", step 1.
