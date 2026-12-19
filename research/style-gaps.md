# Style gaps (December 2026)

Which visual styles the collection lacks, as input for the next designs. Counts come from the frontmatter of the 86 designs at commit 44af105; outside references are listed at the end. Decisions already made stand: designs stay organised by section, `style` is a secondary facet, and every design is grounded in a real subject.

## Where the collection stands

| Style | Designs | Share | Modes | Tiers (detailed / simple) |
|---|---|---|---|---|
| retro | 23 | 27% | all dark | 23 / 0 |
| technical | 17 | 20% | 14 light, 3 dark | 13 / 4 |
| bold | 11 | 13% | 7 light, 4 dark | 8 / 3 |
| editorial | 9 | 10% | 7 light, 2 dark | 5 / 4 |
| atmospheric | 8 | 9% | all dark (by definition) | 5 / 3 |
| handmade | 8 | 9% | 6 light, 2 dark | 4 / 4 |
| clean | 6 | 7% | all light | 3 / 3 |
| professional | 4 | 5% | all light | 2 / 2 |

Style by section (`.` = none):

| Section | clean | prof. | tech. | edit. | hand. | bold | atmo. | retro |
|---|---|---|---|---|---|---|---|---|
| about | . | . | . | . | . | . | . | 3 |
| contact | 1 | . | 1 | 1 | . | 1 | 1 | 1 |
| crud | . | 4 | 1 | . | . | . | . | 1 |
| cta | . | . | 1 | . | . | 1 | 1 | 1 |
| faq | . | . | 1 | 1 | 1 | . | . | 1 |
| features | . | . | 2 | . | 2 | 1 | . | 1 |
| footer | 1 | . | 1 | 1 | . | 1 | . | 1 |
| gallery | . | . | . | 1 | . | 2 | 1 | 1 |
| hero | 2 | . | . | . | . | 3 | 1 | 2 |
| nav | . | . | 1 | 2 | . | . | . | 2 |
| portfolio | 1 | . | 2 | 1 | . | . | 1 | 3 |
| pricing | . | . | 2 | 1 | 1 | . | 1 | 2 |
| process | . | . | 1 | . | 2 | . | 1 | 1 |
| story | . | . | 4 | . | . | . | . | 1 |
| team | 1 | . | . | . | 1 | 1 | . | 1 |
| testimonials | . | . | . | 1 | 1 | 1 | 1 | 1 |

What the numbers say:

1. **Professional is the thinnest style and lives only in `crud`.** There is no professional hero, pricing, FAQ, contact, team or nav, although services businesses (law, accounting, health, insurance, public services, B2B) are among the most common real briefs. A search of every `aesthetic` and slug finds no law firm, accountant, bank, insurer, clinic (other than a vet) or public service.
2. **Clean is the second thinnest** (6), with no clean nav, pricing, FAQ, features, story or CRUD.
3. **About is retro only** (3 of 3). An agent asked for a personal site gets a gamer or cyberpunk voice whatever the person does.
4. **Retro is 27% of the collection** and every retro design is dark and detailed. Its own ledger already shows convergence (18 of 23 share a cyan accent; see `research/handoff/sweep.md`). It should not grow until the others catch up.
5. **Story is technical in 4 of 5.** There is no editorial, handmade or atmospheric scroll story.
6. **Type is narrowing.** Host Grotesk appears in about 20 designs and Handjet in about 20 (the retro family). New designs should not use either unless the subject asks for it.

## Visual characters that have no style yet

Checked against current trend surveys (Bubble, Wix, Figma, WebFX; vendor lists, so read as signals, not truth) and against what the eight styles already cover. For each: whether a person seeing the screenshot would name it before any existing style, and the defaults it risks.

| Character | Covered today? | Recommendation |
|---|---|---|
| **Playful**: soft volumes, rounded and toy-like forms, friendly colour; families, children's learning, pets, toys, consumer apps | No. 0 designs read as playful; `bold` is loud, not soft | **Add as a style.** Risks default 4 (one radius everywhere) and default 12 (pastel purple-blue). Forms come from the subject's real objects (moulded rubber, felt, wooden toys, crayon, enamel pins), never from a generic rounded kit |
| **Refined**: restraint as luxury; wide margins, fine type, one material, slow and exact motion; hotels, jewellery, perfume, fine dining, architecture, property | Partly. Luxury subjects exist (perfumery, fashion label, tailor, watch, mountain hotel) but were made tactile, so they read as bold, editorial, handmade or technical | **Add as a style.** Risks default 1 (cream, serif, terracotta) and default 3 (broadsheet hairlines). The collection allows no photographs or local assets, so refinement must come from type, material and drawn objects |
| **Organic**: natural forms and processes (growth, soil, water, leaf venation, tree rings), earthy grounds; farming, wellness, outdoor, sustainability | Partly. Three botanical subjects exist, filed as clean or editorial | **Add as a style**, kept distinct from `handmade` (marks made by hand on a material) by its forms coming from nature itself. Risks default 11 (glow blobs) and the generic "blob" shape; every curve must be a real natural form |
| Swiss / structured grid typography | Yes, inside `clean` and `editorial` | Do not add. Build more `clean` designs on strict grids instead |
| Neo-brutalism (thick borders, hard offset shadows, flat brights) | Can appear under `bold` | Do not add. It has itself become a template look, and Impeccable's detector flags hard shadows; use it only as a reasoned choice in a `bold` design |
| Raw brutalism (system fonts, raw HTML, monospace) | No | Do not add. It overlaps default 5 (monospace for small labels) and suits few briefs |
| Y2K, chrome, dopamine colour | Close to `retro` | Do not add while retro is frozen |
| Glass and soft skeuomorphism | Inside `technical` objects | Do not add; a frosted panel is a treatment, not a style |
| Maximalist collage | Partly `handmade` | Do not add; a collage design files under `handmade` or `bold` |

## Proposal for the next round

Two kinds of work, in this order:

**A. Rebalance the existing styles (no schema change).** About 14 designs:

- **professional ×6**, light, mostly simple tier (these are screens people use repeatedly, so the frequency rule matters): hero for a family-law practice, pricing for an independent accountant, FAQ for a municipal permits office, contact for a dental clinic, team for a structural-engineering firm, testimonials for a freight forwarder.
- **clean ×4**: nav, pricing, FAQ, features (for example a public library's booking nav, a bike-share's pricing, a vaccination centre's FAQ, a water utility's features).
- **about ×3, not retro**: one editorial, one handmade, one clean (for example a translator, a cabinetmaker, a GP).
- **story ×1, editorial or atmospheric**, so scroll stories are not all diagrams.

**B. Add three styles: `playful`, `refined`, `organic`.** About 9 designs, 3 each, spread across sections that have none of them yet (hero, pricing, team, gallery, cta). Adding a style needs:

1. a one-line definition under **Styles** in `PRINCIPLES.md`, in the same form as the other eight, plus a sentence naming the defaults each one is most likely to slide into;
2. the value in `STYLES` and `STYLE_NAMES` in `site/src/lib/sections.ts` (the zod enum and the catalogue filter read them);
3. at least two designs per new style before it ships, so the filter never shows a one-item style;
4. every design through `research/review-process.md`, with the blind critique asked explicitly whether the screenshot reads as the declared style.

Constraints for all new designs: no retro and no Host Grotesk or Handjet unless the subject demands it; spread light and dark so no new style is single-mode by accident; keep at least a third simple tier (the collection is 63 detailed to 23 simple).

## Sources

- Bubble, "Web Design Trends 2026: What's In and What's Out": https://bubble.io/blog/web-design-trends/
- Wix, "The 11 Biggest Web Design Trends of 2026": https://www.wix.com/blog/web-design-trends
- Figma, "Top Web Design Trends for 2026": https://www.figma.com/resource-library/web-design-trends/
- WebFX, "20 Web Design Trends in 2026": https://www.webfx.com/blog/web-design/web-design-trends/
- Nielsen Norman Group, "Neobrutalism": https://www.nngroup.com/articles/neobrutalism/
