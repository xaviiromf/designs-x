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

## License

MIT
