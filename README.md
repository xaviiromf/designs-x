# designs-x

A curated collection of original front-end sections, written for AI agents to reference and port into any project.

Each design is one self-contained `index.html` with no build step (HTML and CSS, JavaScript only when the design needs it; detailed designs load pinned GSAP and Lenis from jsDelivr, and most load web fonts) plus a `design.md` that explains what it is for, why it works, what must not change, and how to adapt it.

- Browse: https://xaviiromf.github.io/designs-x/
- Index for agents: https://xaviiromf.github.io/designs-x/llms.txt (one line per design, with its first `use_when`)
- Metadata as JSON: https://xaviiromf.github.io/designs-x/designs.json (every frontmatter field, plus `runtime` and URLs)
- One section in full: https://xaviiromf.github.io/designs-x/llms/<section>.txt (e.g. `llms/hero.txt`)
- Everything in one file: https://xaviiromf.github.io/designs-x/llms-full.txt (about 10 MB)
- Motion technique catalogue cited by the notes: https://xaviiromf.github.io/designs-x/motion-techniques.md

## Using it with an AI agent

Point the agent at `llms.txt`, or clone this repo and tell the agent to read `SKILL.md`. The agent should pick a design by its `use_when` and `avoid_when` (in `design.md` or `designs.json`), check `libraries` if the target cannot load GSAP, read its notes, map the target brand onto the `:root` tokens, then translate to the target stack.

## Layout

```
designs/<slug>/index.html   the design, opens directly in a browser; <slug> is <section>-<subject>
designs/<slug>/design.md    metadata and design notes
designs/<slug>/preview.png  1440x900 capture of the top of the section
designs/<slug>/img/         photographs (see Photographs in PRINCIPLES.md)
designs/<slug>/scene/       the source of pictures rendered beforehand, only where a design has them (see Engines in PRINCIPLES.md)
PRINCIPLES.md               the taste behind the collection
SKILL.md                    instructions for agents using a local clone
research/                   motion catalogue (published as motion-techniques.md), review process, effects ledger of the retro family, historical plans
site/                       Astro catalogue, deployed to GitHub Pages
scripts/shot.sh             screenshot a design with system Chromium
scripts/check-flows.mjs     node scripts/check-flows.mjs [slug] [--json|--self-test]: fail on dead links, broken flows, console errors
scripts/motion.mjs          node scripts/motion.mjs <slug|url> <out-dir> [--audit]: contact sheets of load, scroll and hover frames; --audit adds the reduced-motion, interrupt, layout-shift, dead-scroll and contrast probes and reduced-motion sheets; --self-test checks the probes (usage at the top of the script)
```

## Contributing a design

Copy `designs/_template/design.md`, read `PRINCIPLES.md`, and build to its quality floor. Before a design is accepted it passes the review in [`research/review-process.md`](research/review-process.md): a blind critique from screenshots, a motion review for detailed designs, and the checks below.

Checks: `cd site && npm run build` validates every `design.md` (fields, quoted `libraries`, kebab-case tags, `<section>-<subject>` folder names) and runs in CI on every push. `node scripts/check-flows.mjs` (about 25 minutes for the whole collection) is not in CI: run it by hand before a release, or with a slug for one design.

## Credits

The rules and tools in this repository were written for it, but several ideas were taken from four public agent skills that were evaluated in December 2026 (reports in `research/handoff/evaluations/`). None of them is installed or bundled, and no text or code is copied; everything below was restated in our own words.

- [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0): defaults 9 to 14 and several quality-floor items in `PRINCIPLES.md`, the type adjustments for light text on dark grounds, and the blind critique with P0 to P3 findings in `research/review-process.md`.
- [Emil Kowalski's agent skills](https://github.com/emilkowalski/skills) (MIT): the frequency, interruptibility, easing and choreography rules in `research/motion-techniques.md` §2.0, "panels never grow from nothing", the Before / After / Why motion review, and the reduced-motion, interrupt and layout-shift probes in `scripts/motion.mjs`.
- [gsap-skills](https://github.com/greensock/gsap-skills/tree/aed9cfd) by GreenSock (MIT), pinned at `aed9cfd`: the GSAP API pitfalls and API reference in `research/motion-techniques.md` §3.
- scroll-craft: the copy-visibility rules for pinned stages (SC3), the feeling curve and the cold scroll-through for scroll-led designs, and the dead-scroll probe.

Designs of December 2026 also build on these projects; the design notes name the commit used:

- [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen (MIT): the refraction engine behind the glass style.
- [ascii.rest](https://github.com/bas3line/ascii) by bas3line (MIT): the drawing kit behind the ascii style.
- [pixelcore](https://github.com/xikhar/pixelcore) by Shikhar (MIT): the lit pixel-art engine used to render the pictures of the pixel style beforehand; no page ships its code.
- [Canvas UI](https://github.com/DavidHDev/canvas-ui) by David Haz (MIT with the Commons Clause): ideas only, for the canvas style. Its licence forbids redistributing or porting its components, so those designs use simulations written from scratch.

GSAP itself is not open source; see the licence note in `PRINCIPLES.md`.

The photographs in the four Chilean regional styles (atacama, matorral, valdivian, patagonian) are by iNaturalist observers and keep their own licences, CC0 or CC BY, not the MIT licence of this repository. Each design credits its photographers on the page and in its `design.md`, with links to the original observations; the files come from the [iNaturalist open data](https://github.com/inaturalist/inaturalist-open-data) on the AWS Open Data programme.

Other photographs are in the public domain, CC0 or CC BY; each design credits its own in the same way.

## License

MIT, for the code and text. The engine named in a `scene/` folder keeps its own licence, stated in that folder's `README.md`. Photographs keep the licences listed in each design's `design.md`.
