---
title: Alteration plan studio
section: portfolio
subject: Business portfolio of Taller Riquelme, a fictional family-run architecture and building studio of twelve staff in Valparaíso, Chile, that repairs and reworks old timber, adobe and corrugated-iron houses on the city's hills.
aesthetic: "Yellow detail paper on a drawing board. A whole floor plan fills the first screen like a drawing sheet, title block down the side, old walls hatched in ink and new ones in solid red pencil, with the house name standing on the top wall in the same light line. It closes on the house as built, drawn in elevation, with the request form set in the black of the hill."
mode: light
style: technical
fonts: 
  - Encode Sans, variable wdth 75-125 and wght 300-700 (Google Fonts), the only family. The house name is wdth 88 / 300 at up to 210px, so its stem matches the ink line of the walls; body is wdth 100, room names and figures wdth 87.5 / 500 with tabular figures, the studio name and buttons wdth 118 / 600.
js: One script reads CASES, PROJECTS and CONTACT at its top. It draws each house's alteration plan as inline SVG (walls are rotated rects, windows cut the walls they sit on, doors, windows, stairs and fixtures are hairline symbols, and the scale bar comes from the same units). It draws a year bar chart and a cost-versus-quote strip plot at their measured width, with hover and keyboard values, hidden tables and live lines, builds the contact links, and turns the visit form into an in-page summary with prefilled WhatsApp and email links. Nothing is sent anywhere.
libraries: []
tags: [business, architecture, renovation, construction, family-business, before-after, floor-plan, inline-svg, bar-chart, strip-plot, interactive, contact-links, social-links, whatsapp, form, variable-font]
use_when:
  - A small studio or trade business (architects, builders, joiners, landscape designers, kitchen fitters) wants to show before-and-after work as drawings rather than photos.
  - The business has an honest record per job (year, size, final cost against quote) and wants to show reliability as data, not as a hero number.
  - The owner needs to edit cases, figures and contact links without touching layout.
avoid_when:
  - The work is mainly visual finish (interiors styling, furniture, photography). Photos serve it better than plans.
  - There are fewer than about fifteen finished jobs, or no real cost-against-quote figures. The charts would look empty or invented.
  - The page must be dark. The red-and-yellow convention only reads on a light print.
---

## Why it works

**The bold idea: the alteration plan is the page.** The whole plan fits one screen, as large as the window allows, with the title block beside it as on a real sheet. What stays is hatched in ink, what came out is dashed, what was built is solid red. "As we found it", "What we changed" and "As it is now" move the same drawing through the job.

- **The name stands on the wall.** The house name is set in one light line about as thick as the drawn walls, its baseline on the top of the exterior wall. Name and plan read as one drawing.
- **One paper, two pencils.** Canary detail paper, ink and red. Red means "built new" and nothing else in the drawing.
- **A plan people in the trade would accept.** Wall thicknesses, cut windows, door swings, stair treads, kitchen runs, beds and sanitary fittings are all placed in decimetres and share the scale bar.
- **On a phone the plan is still whole.** It takes the full width and room names turn into a numbered key.
- **Below it, the record.** One plain account of the job, then every finished project as a dot against its quote across the full width, and the years under it.
- **It ends as a building.** The house just seen in plan stands in elevation on its hill, garden room red on its posts. The ground is solid ink, and the visit form is set in it.

Contrast on paper: ink 12.2:1, secondary 6.6:1. Red is used for fills, lines and error borders, not for text.

## Do not touch

- The whole plan is visible under its title at every width. The script sets `--ar` (the plan's proportions) and `.drawing` takes the width at which that height fits the screen.
- The elevation is drawn in decimetres from the same plan (`CASES[2]`): 4.2 m of garden room, 7 m of house, windows where the plan has them. Redraw it if that case changes.
- Red belongs to new work (and to form errors). Chart marks stay ink.
- The three states are CSS on `data-state`; the script only sets the attribute.
- Kept walls are drawn over removed and new ones, so the joints stay clean.
- Room names keep 15 to 21px whatever the scale of the plan.
- The figures heading, captions, labels and hidden tables are computed from `PROJECTS` and `PROMISE`.
- The case and state controls are native radio groups; the plan has a text label and a written description.

## Lineage

Art direction pass, December 2026. Full-page pass, same month: the plan now fits the screen, the cost plot is full width, and the close is an elevation of the house with the form in the ground.

## Adapting

1. **Contact and social links.** Edit `CONTACT` at the top of the script. Links render in object order. Delete a key to hide that link (and the matching send link in the form confirmation). Known keys are `whatsapp` (country code and number; spaces and `+` are stripped), `email`, `instagram` and `github` (handles, with or without `@`) and `linkedin` (a path such as `company/your-firm` or `in/your-name`). Any value may also be a full https URL, which is used as is. To add any other network, add one line whose value is a full https URL, for example `facebook: 'https://www.facebook.com/yourstudio'` (as in the demo) or `behance: 'https://www.behance.net/yourstudio'`. It gets its key as the label, and an icon from `ICON` if one has that key, otherwise a generic link icon. An unknown key whose value is not an https URL is skipped. If both `whatsapp` and `email` are missing, the confirmation says "Copy these details into a message to us" and shows no send links.
2. **Chart data.** Edit `PROJECTS`, one line per finished job: `{ year, type, m2, vsQuote }`, where `type` is a key of `TYPES` and `vsQuote` is the final account against the signed quote in percent (negative is under). Add `note` to a row to have it named when it is the furthest over. Years between the first and last row get a bar even when empty. The latest year is labelled "to date" while it is the current year. To change the promise, edit `PROMISE`: the wording, the split and the band follow. To add a type, add a line to `TYPES` (plural filter label, singular phrase).
3. **Cases.** Edit `CASES`. Plan units are decimetres. Each wall is `[x1, y1, x2, y2, 'keep' | 'remove' | 'new' | 'fixture', thickness]`, with thickness defaulting to 1.5 (15 cm); pass 3 or 5 for exterior walls. A gap is an opening and a zero-length wall is a post. A fixture is outlined only (red in "What we changed"). `doors` are `[hingeX, hingeY, width, angle, swing, status]`: the angle points from the hinge across the opening, and swing (1 or -1) picks the side the leaf opens to. `windows` are `[x1, y1, x2, y2, status]` on an exterior wall: the window cuts the wall itself, a new window in a kept wall leaves that stretch as a taken-out wall in "What we changed", and a window with no wall under it (a glazed end) takes a sixth item for its thickness. `stairs` are `[x, y, w, h, treads, 'up' | 'down' | 'left' | 'right', status]`, the direction being the way up. Each room is `[x, y, label]`, with an optional fourth item `'found'` or `'now'` for labels that exist only before or after. "What we changed" uses the "now" labels, so keep those clear of yellow walls and door swings. `fittings` are `[kind, x, y, w, h, quarterTurns, status]` with kinds counter, sink, hob, bed, sofa, table, wc, basin, bath and shower. The viewBox, scale bar and title block are computed. Keep each note to two sentences: what was taken out, then what was built.
4. **Tokens.** Map a brand onto the `:root` colours by role: a mid-tone ground, one light sheet, one dark ink, one secondary grey, and the two convention colours (if your trade has its own convention, use that instead, but keep it the only colour). If you replace Encode Sans, choose a family with a real width axis and tabular figures, or use two widths of a superfamily.
5. **A real backend later.** Load `PROJECTS` and `CASES` as JSON with the same shape (from a spreadsheet export or your job-costing system), assign them, then call `renderCase()` and `renderCharts()`. To receive requests directly, keep the form's `submit` handler, `fetch` the collected `items` to your endpoint, and show the same confirmation panel with a "Sent" line instead of the send links. Never give the form an `action`, because static hosts answer POST with 405.
6. **Self-test.** Open the page with `#selftest` and the console prints `SELFTEST PASS` or the failures. It checks the figures heading and strip caption against `PROJECTS`, the promise wording, that doors, windows and the stair are drawn, that removing and adding CONTACT keys works and that loosely typed values (`+56 9 ...`, `@handle`, a full URL) still give clean links, that plan labels are at least 12px, and that the form goes empty submit, a date too far out, valid submit, then edit. `scripts/check-flows.mjs` runs it.
7. **Stack translation.** In React or Svelte, keep `CASES`, `PROJECTS` and `CONTACT` as plain modules, hold the case, plan state and type as the only state, keep `data-state` plus CSS for the plan, and redraw the charts at a width measured with a ResizeObserver rather than scaling a viewBox, so ticks keep their size.

Chart geometry in the script (margins, the 220/320px bar plot height, the 40px axis margin, 4.5 to 11px dot radius, 58% bar width capped at 44px) is literal on purpose: it is drawing and depends on the label size.

| Token | Role |
|---|---|
| `--board` | Detail paper, the only ground |
| `--sheet` | Lighter paper: inputs, scale bar, text on ink |
| `--ink` | Text, old walls, symbols, chart marks, focus |
| `--pencil` | Secondary text, axes, input borders |
| `--new` | Walls built new, invalid fields |
| `--band` | The promise band in the strip plot |
| `--t-house` | House name, 64 to 210px |
| `--t-2`, `--t-1`, `--t-0`, `--t-s`, `--t-xs` | 34-72, 22, 18, 16, 14px |
| `--w-wide`, `--w-body`, `--w-narrow` | font-stretch 118, 100, 87.5% |
