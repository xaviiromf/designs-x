---
title: Worst week on record
section: testimonials
subject: Testimonials for Haldane Freight, a fictional sea and road freight forwarder in Immingham, from two importers and one exporter, each pinned to the shipment that went wrong.
aesthetic: An operations screen in a forwarder's office. RAL 7016 anthracite (the grey of quay cranes and container frames), pale text, a grey-green planned rail and a white actual rail, and signal yellow from lashing gear and hazard marking kept for what went wrong; one plain sans with tabular figures.
mode: dark
style: professional
fonts:
  - Red Hat Text 400, 500, 600, 700 and 400 italic (Google Fonts)
js: Opens and closes each shipment's event log (a disclosure with aria-expanded). GSAP runs the heading line rise and, once per record as it scrolls into view, lays down the planned and actual tracks (rails, markers, connectors, the incident flag); Lenis smooths scroll. The tracks, tables and logs are static HTML and read the same without JavaScript.
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [logistics, freight, shipping, b2b, evidence, timeline, case-study, milestones, disclosure, references]
use_when:
  - A B2B service whose customers judge it by what happens when something goes wrong, such as forwarding, couriers, field service, IT support, construction or facilities.
  - The firm can show dated records (planned against actual, tickets, logs) and the customers have agreed to them being published.
  - The audience is operations people who distrust adjectives and want numbers they can check.
avoid_when:
  - Consumer testimonials about feelings or taste; there is no record to show.
  - Services without a plan to measure against, where a planned-versus-actual track would be invented.
  - A light, airy marketing page; this is dense and dark on purpose.
---

## Why it works

**The bold idea: every quote is pinned to its shipment record, drawn as a planned rail and an actual rail joined milestone by milestone.** The customer says what went wrong in their own words; beside it, the record shows it. A vertical connector means a milestone happened on plan; a slanted one shows by how much it slipped, and whether the next milestones caught up. The incident is the one yellow connector and the one yellow flag ("Rolled, next sailing", "Held: licence number missing", "Brought forward 24 days"). Hollin & Pike's track leans two days late at Ningbo and straightens again by delivery; Dunmore's slips at Kaohsiung customs and claws back a day; Northgate's connectors all lean backwards, because the frames left 24 days early to beat the Red Sea diversion. Under each track, a milestone table gives the dates and the difference in words, and an event log lists the timestamped steps. Adjectives are replaced by evidence: no "reliable", "seamless" or star ratings anywhere.

- **Grounded in the trade.** Rolled containers before Chinese New Year, a customs hold for a missing import licence number, carriers rerouting round the Cape of Good Hope after December 2023: these are the incidents forwarders actually handle. Ports carry their UN/LOCODEs (CNNGB, GBFXT, TWKHH), each shipment its equipment, Incoterm and booking reference, and the Kaohsiung log is stamped in both Taiwan and UK time, as a forwarder working through an agent would write it.
- **The ocean is compressed, honestly.** Five or six weeks at sea would crush the port events into a corner, so the passage between the last departure and the first arrival takes a fixed 18% of the width, hatched and labelled "At sea, not to scale"; both vessels are at sea for the whole of that span in each record. The label gives no number, because the span is only the part of the passage the two voyages share; voyage lengths are in the table. Everything else is to scale.
- **Yellow means "what went wrong".** Signal yellow marks only the incident connector, the incident marker and flag, late differences in the tables, the incident row, and focus and selection. The call to action is pale on anthracite so yellow keeps that single meaning.
- **The quote leads, the facts follow.** The customer's words are the largest text in each record; under them the person, the business and how long they have been a customer, then three facts with the numbers right-aligned ("Delivered within a day of plan: 43 of 46"). Then the file. Phones keep that order.
- **The ending is a real offer.** All three customers have agreed to take a reference call; the section ends with "Ask for an introduction" (mailto with a prefilled template) and a phone number.
- **Type.** Red Hat Text is a sturdy UI sans with true tabular figures and a 500 weight that keeps quotes readable on a dark ground; light text gets slightly more leading and a touch of tracking.
- **Reasoned defaults.** A dark ground with one accent is close to default 2. The ground is a chosen industrial anthracite (RAL 7016), not a tinted near-black, and the accent is signal yellow with one meaning, taken from lashing gear and hazard marking on a quay, not an acid green or vermilion. The three file panels share one radius and fill (near default 4): they are the same kind of document, a shipment file, with no shadow or gradient, and the design's interest is in the tracks inside them. The firm line above the heading names the forwarder and its port, which the reader needs; it is not an eyebrow.

## Do not touch

- **The tracks are data.** Every marker comes from a planned and an actual date; the incident is the milestone named in `flag`. Never nudge a marker for looks. Same-day milestones keep a solid vertical connector, different days a dashed slanted one.
- **The compression rule.** Only the span where both voyages are at sea is compressed, it is always labelled, and it never hides a milestone.
- **The table carries the dates.** The track is `role="img"` with a full text alternative (every milestone, planned and actual, and the difference); the table repeats it for sighted readers. Below 560px the Planned column hides and each planned date moves under its milestone name, so phones keep both sides.
- **Yellow's single meaning**, as above. Do not use it for buttons, links or decoration.
- **Customer approval.** The lede says each customer checked their record. If you adapt this, keep that true.
- **Disclosure wiring:** each log button has `aria-expanded` and `aria-controls`; the list uses `hidden` when closed. Enter or Space opens and closes it at once (no animation).

## Motion

Restrained: the tracks are drawn once, because watching the plan go down and the reality follow is the point. Everything a reader repeats stays under 250 ms.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Heading lines rise from their mask | entrance | TX1 | Load, after fonts | 0.7s, lines 0.08s apart, power3.out | Static |
| Lede fades up 8px | entrance | SC1 (single) | Load, +0.2s | 0.5s power3.out | Visible |
| **Track laid down**: planned rail, then actual rail grow from the left; planned markers, connectors, actual markers appear in milestone order; the incident flag wipes open | signature | SC16 adapted (scaleX rails, clip-path flag) with MI3-style marker pops | Each record's track at 80% of the viewport, once | rails 0.5s (0.12s apart), markers 0.25s spread 0.2s, connectors 0.3s from +0.35s, flag 0.3s at +0.7s; the incident is in place by 1s, power3.out | Drawn |
| Event log opens | response | CD6 without height (clip-path and opacity; the list takes its height at once) | Pointer click | 0.22s power3.out | Instant |
| Event log closes | exit | Same timeline reversed | Pointer click | 0.15s (timeScale 1.5), list hidden on completion | Instant |
| Log opened or closed with Enter or Space | response | none | Keyboard (`event.detail === 0`) | Instant | Instant |
| Plus turns to minus | response | CSS rotate | Log toggle | 0.2s | Instant |
| Log sign and buttons press | response | MI1 | `:active` | scale 0.92 / 0.97, 0.12s | No scale |
| Link underline draws | response | HV2 | Hover and focus | 0.2s scaleX | Instant |

The log is one paused timeline played forward and reversed, so a second click mid-opening reverses it from where it is; nothing locks input. Each record's track runs once and never replays. Only transform, opacity and clip-path animate (the connectors fade; their geometry never tweens). Hidden start states (the lede, and each track's rails, markers, connectors and flag) are in CSS under `html.js` and `prefers-reduced-motion: no-preference`, so a track above the fold never paints drawn and then collapses. A one-line script in `<head>` adds `js` before first paint, and the end script removes it at once if GSAP, ScrollTrigger, SplitText or Lenis failed to load, which shows every track drawn. With the CDN blocked the disclosures still work as plain JavaScript and every track is drawn. There is no overlay, so Lenis never stops.

## Lineage

Round 2 (December 2026), built to fill the professional gap in research/style-gaps.md ("testimonials for a freight forwarder").

## Adapting

1. **Tokens first.** Keep the roles: a dark chosen ground, a slightly lighter file panel, pale text, a secondary text at AA on both, a dimmer rail for plans, a bright rail for what happened, and one warning colour.
2. **Records.** The markup was generated from a list of records (client, trade, town, person, role, year, quote paragraphs, ports with codes, load, terms, reference, three facts, flag milestone and text, milestones as name, planned ISO date, actual ISO date, and log entries). The script positions markers with a piecewise scale that compresses the span between the last departure and the first arrival. Regenerate rather than hand-place markers.
3. **Other services.** Keep "planned against actual" and swap the milestones: an IT incident (reported, acknowledged, workaround, fixed, closed against the SLA), a building job (stages against the programme), a courier (collection to delivery). Compress the long uneventful stretch, label it, and keep one incident per record.
4. **Copy.** Quotes name the incident and what the firm did, in the customer's voice, two paragraphs at most. Facts are three lines with a number or a short outcome. Keep "checked by the customer" only if it is true.
5. **Layout.** From 1000px the quote column (5fr) sits beside the file (7fr). Below, they stack, the lane wraps with the arrow kept beside the destination, markers lose their numbers and shrink to 11px, the sea label hides, and the table's planned dates move under the milestone names.

| Token | Role |
|---|---|
| `--ground` | Page ground, RAL 7016 anthracite |
| `--panel`, `--panel-2` | Shipment file surface; hover fill on the log sign |
| `--text` | Text, actual rail and markers, primary button |
| `--text-2` | Secondary text, attributions, table heads, log times |
| `--rail` | Planned rail, planned markers' ring, connectors, the lane arrow |
| `--line`, `--line-2` | Rules; stronger rules, compressed-passage edges, link underlines |
| `--signal`, `--signal-ink` | The incident (connector, marker, flag, late differences, incident row), focus and selection; dark text on light fills |
| `--f-ui` | Red Hat Text, the only family |
| `--t-xs` … `--t-xxl` | Type scale 12.5, 14, 17, 20, the clamped quote size and the clamped heading |
| `--s-1` … `--s-9` | Spacing 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| `--max`, `--gutter` | 1240px container, 16px (32px from 720) gutter |
| `--radius` | 3px on file panels, buttons and the log button |
| `--plot`, `--yp`, `--ya` | Track height (120px) and the planned and actual rail positions; the SVG connectors use the same positions as percentages (20 and 70) |
| `--pt`, `--lab` | Marker size (18px, 11px on phones) and the row-label column |
| `--ease` | power3.out as a CSS curve |
