---
title: Paper edit about page
section: about
subject: The personal site of Orla Fennick (fictional), a documentary maker for radio and podcasts working from Bristol, who takes commissions, story tips and teaching invitations.
aesthetic: The radio producer's edit desk. Quarter-inch tape oxide brown as the ground, transcript paper for the text and yellow chinagraph for every mark, set in one variable serif whose grade axis thickens light text on the dark ground.
mode: dark
style: editorial
fonts:
  - "Roboto Serif (Google Fonts, variable opsz 8-144, wdth 50-150, wght 100-900, GRAD -50-100, roman and italic). The only family. The name and section headings at opsz 120-144, wdth 82-86%, weight 560-600; the transcript at text sizes 19-26px with GRAD 10; body 17px with GRAD 28, so light-on-dark text gains weight without changing width. Timecodes, durations and years use its tabular lining figures, never a monospace."
js: "Draws the hero's chinagraph marks over the struck words of a timecoded transcript (one stroke per line box, redrawn when the text reflows), builds the take's waveform and the documentaries' mini waveforms from a seeded voice model, and toggles Make the cut, which crossfades the raw and cut transcripts and splices the waveform (CSS transitions, instant from the keyboard). Also runs the narrow-screen menu sheet, a section spy, focus on in-page jumps, and a contact form validated and answered in the page. With GSAP and Lenis: the load sequence, heading rises, bar and waveform reveals and a scrubbed line down the career years."
libraries: ["GSAP 3.15.0 (ScrollTrigger, SplitText)", "Lenis 1.3.26"]
tags: [personal-site, audio, radio, podcast, documentary, transcript, waveform, edit-decision-list, svg, form]
use_when:
  - A personal site for someone whose work is spoken or recorded and then edited (radio, podcasts, oral history, interviews, documentary film, journalism), who can show their own words as the first thing on the page.
  - The person has a current project with real stages and a document from their process (an edit list, a shot list, a running order) worth showing as it is.
  - "Long, literary copy is welcome: the page is type-led and reads well at length."
avoid_when:
  - Visual portfolios that need images or video up front; the page has no media and says so.
  - Light, bright or corporate brands; the oxide ground and chinagraph yellow are the desk, not a theme.
  - "People with nothing to cut: if the work is not edited from raw material, the struck transcript becomes a gimmick."
---

## Why it works

**The one bold idea: the introduction is a paper edit.** The first thing on the page is not a bio but a transcript of Orla introducing herself, one take recorded at her kitchen table, with timecodes in the margin. Her false starts and fillers ("Is it on? Okay.", "So, um, I, I", "sort of,", "You know,", "a, uh,", ", really") are struck through in yellow chinagraph, and a chinagraph line runs down the margin beside everything that stays. That is how radio documentaries are really edited before anyone opens a computer: print the transcript, strike, bracket, and only then cut tape. The page shows her taste and her craft in the same object, and the visitor reads who she is through the way she works. Under it, the take's waveform carries the same strikes; **Make the cut** removes them: the struck stretches fade, the kept stretches slide together, each join gets a 45-degree splice mark like a cut on a splicing block, the transcript crossfades to the clean version with new timecodes, and the readout changes from 41.2 to 34.0 seconds. Everything else on the page is quiet type.

- **The numbers are true to the take.** The cuts are data (`TAPE` in the script): 7.2 seconds struck from 41.2, leaving 34.0. The cut transcript's timecodes (00:00, 00:04, 00:10, 00:20, 00:28) are the raw timecodes minus the cut time before each line, and the four splice marks sit at 7.2, 10.7, 13.9 and 25.0 seconds of the cut. The opening "Is it on?" is a trim at the head, so it has no splice.
- **Audio cannot load, so sound is drawn and written.** There is no player and no pretend play button. Each documentary has a drawn mini waveform and a "Read the first minute" transcript (native `details`) with speakers, sound cues in italics and a production note. The section says so plainly: "There is no audio on this page".
- **Her documents, not a template's.** "In the edit now" shows the six episodes of the series she is cutting, each with a five-step bar (recorded, logged, rough cut, fine cut, mixed), and the edit decision list for the first two minutes of episode 3: event, source tape, in, out, length and what you hear, with the rain bed on the second track listed apart and the running time summed. "How I work" is a real sequence (numbered for that reason) with real figures: 40 to 80 hours recorded for a half-hour, four hours to log one, −23 LUFS for broadcast and −16 for podcasts. The tape-ratio bar lays out 61 hours of Seventeen Bells with nine yellow marks for the 28 minutes used.
- **Colour from the desk.** The ground is quarter-inch tape's oxide brown (#2E2019), a chosen dark, not a tinted black. Text is transcript paper (#EEE6D8), secondary text the same paper mixed into the oxide. Yellow chinagraph (#F2D64B) is every mark the editor makes: strikes, the keep line, splices, link underlines, the active nav item, focus rings, selection and the primary buttons. Red leader tape, which marks the tail of a reel, closes the page as a strip in the footer and marks errors beside the message.
- **One serif, tuned for dark.** Roboto Serif has optical size, width and grade axes. The name and headings use large optical sizes at a slightly condensed width; body text sits at grade 28, which thickens strokes without changing widths, so light text on brown does not thin out. Timecodes, durations and years use its tabular lining figures, which keeps them aligned without falling back on a monospace (default 5).

### Defaults, and why they are here

- **Default 2 (near-black with a single bright accent).** The ground is a brown you can name (tape oxide), not near-black, and the yellow is the colour of the editor's chinagraph pencil, which really is yellow or white on brown tape. It is used only for marks a person makes, never as decoration.
- **Default 7 (accenting words in the headline).** The struck words in the transcript are marked words in a large text, but they are the edit itself: they say what is cut and why the take is shorter, and they are removed by the one control on the hero. No other heading on the page marks a word.
- **Default 3 (hairline rules).** Rules appear only where rows are real records: the episode stages, the edit list, the documentaries, the steps, the kit and the people. There are no newspaper columns and no rules for decoration.
- **Default 8 (fade-and-slide-up on every section).** Section headings rise line by line as they arrive, because the page reads like a programme announcing its segments; that is the only scroll entrance shared by every section. Body text, rows and forms never fade or slide, and the other reveals are each tied to their content (stage bars fill, waveforms play in from the left, the career line draws with the scroll). Nothing lifts on hover.

## Do not touch

- **The tape model.** `TAPE` (start, end, cut) drives the waveform, the shifts and the splice marks; the static cut transcript's timecodes and the 41.2 / 34.0 readout must agree with it. Change one, recompute the others.
- **Marks measured from layout.** `drawMarks()` positions strokes from each line's `offsetTop` plus the struck span's client rects, so lines still rising in the intro are marked where they will land. It reruns on width change and after fonts load. Do not replace the marks with a CSS `text-decoration` while JavaScript runs; the line-through stays only as the no-JavaScript fallback.
- **Two transcripts, one cell.** The raw and cut transcripts share one grid cell and crossfade; the hidden one has `visibility: hidden` and `aria-hidden`, and a polite live region announces the change. The struck spans carry visually hidden "Cut:" text so screen readers hear what is struck.
- **Make the cut is a class.** The splice is CSS transitions on `transform` and `opacity`, so a second press mid-splice reverses from where it is. A keyboard press (`event.detail === 0`) applies the `instant` class for one frame: no travel.
- **The load never hides a button.** Make the cut, Send me a story and See the documentaries are visible from the first paint.
- **Contrast.** Paper 12.7:1, secondary paper 7.6:1 and struck text 5.5:1 on oxide; oxide on chinagraph 10.8:1. The struck words are crossed by the chinagraph stroke where they are struck; the motion audit measures 2.2:1 at the worst pixel under the stroke (median 5.5:1), which is the point of a strike, and the same words are absent from the cut version.

## Motion

House easing is `expo.out` for entrances and `power2.out` for the pencil strokes; CSS uses the same out curves (`--ease-out`), and the menu sheet uses a cubic out so an interrupted open reverses smoothly. Everything is built inside `gsap.matchMedia`. Lenis runs on `gsap.ticker` and stops while the menu sheet is open. The signature moment is the splice; the load sequence prepares it by drawing the marks.

| Animation | Role | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|---|
| Name lines rise | entrance | TX1 | Fonts ready (2.5 s cap) | .9s expo.out, .08 apart | Visible |
| Role and availability | entrance | LD8 | t0.15 | opacity and y 10, .7s, .08 apart | Visible |
| Transcript lines arrive | entrance | SC1 in reading order, one per line | t0.25 | opacity and y 14, .7s, capped at .4s total stagger | Visible |
| Chinagraph strikes draw | entrance | SC16, clip-path left to right | t0.85 | .3s power2.out each, .9s total in reading order; waveform strikes scale on the same beats | Drawn |
| Keep line in the margin | entrance | SC16, scaleY | t1.40 | .8s expo.out | Drawn |
| Make the cut | signature | CSS transitions on a class | Button | Struck stretches fade .2s; kept stretches slide together .7s ease-out; splice marks appear after .45s; transcripts crossfade .3-.35s; readout swaps (MI2) .25s; a second press reverses from where it is | Instant |
| Make the cut from the keyboard | response | Same, `instant` class | Enter or Space | No travel | Instant |
| Section headings | entrance | TX1 | top 88%, once | .9s expo.out, .08 apart | No split |
| Episode stage bars | entrance | SC16, scaleX | top 90%, once | .5s expo.out, steps .06 apart | Filled |
| Documentary waveforms | entrance | MD1-style clip-path, playing in from the left | top 92%, once | .9s power2.out, .3s total stagger | Drawn |
| Tape-ratio marks | entrance | Scale from the bar's floor | top 85%, once | .5s expo.out, .5s total stagger | Drawn |
| Career line | entrance | SC16, scrubbed | `.path` top 70% to bottom 70% | Follows the scroll, ease none | Full line |
| Links and nav | response | HV2 variant: a chinagraph stroke drawn under the word | Hover, focus-visible; the nav item for the section in view keeps it | .2s clip-path | Static stroke on the current item |
| Buttons | response | MI1 | `:active` | scale .965 in .12s | The same |
| Radio choice | response | MI3 (dot) | Change | .12s scale | Instant |
| Menu sheet (under 860px) | response and exit | NV1, clip-path | Menu button, Escape, a link, focus leaving | Open .24s, close .18s, cubic out, reverses mid-way; from the keyboard (Enter or Space on Menu, Escape) it opens and closes at once | Instant |
| Read the first minute | response | CD6 without height tween | `details` toggle | Sheet fades and settles 4px in .22s; Lenis and ScrollTrigger resize | Instant |
| Form errors and confirmation | response | MI4 | Submit, blur | Instant messages; confirmation settles .25s | Instant |

Property notes: colour changes on hover (button fills, borders, text colour, waveform stroke) are CSS transitions of paint-only properties. Nothing animates layout; the waveform splice moves SVG groups with `transform`, the marks reveal with `clip-path`.

## Lineage

Round 2 (December 2026), built to fill the editorial gap in research/style-gaps.md: the about section was retro only (3 of 3), and this is its first editorial, non-retro design.

## Adapting

1. Record (or write) the person's own introduction as a transcript with timecodes, then mark the fillers and false starts honestly. Put the struck spans in `<s data-cut>` with the visually hidden "Cut:" prefix, write the clean version in `#tx-cut`, and update `TAPE`, `LINES` and `RAW` in the script and the readout numbers so they agree.
2. Replace the current project, the edit list, the documentaries and their first-minute transcripts. Keep each transcript short (four or five lines) and keep sound cues in italics under the speaker "Sound".
3. Map the tokens. Keep a dark ground with a nameable colour, one mark colour that is the person's real tool (a red pen, a highlighter, a grease pencil) and that passes 3:1 as a focus ring, and re-check `--paper-2` and `--paper-struck` at 4.5:1 on the ground.
4. For other trades: an oral historian strikes and brackets an interview; a film editor shows an assembly with cuts; a journalist shows a quote list. Keep the one transcript and the one control; do not add a second interactive object to the hero.
5. Copy length: the hero transcript works at five to six lines of 60 to 140 characters. Longer, and Make the cut falls below the first screen.

| Token | Role |
|---|---|
| `--oxide` | Ground (tape oxide), text on chinagraph |
| `--oxide-2`, `--oxide-3` | Raised surfaces (fields, open transcripts, menu sheet); lanes and empty bars |
| `--paper` | Text |
| `--paper-2` | Secondary text and timecodes (7.6:1) |
| `--paper-struck` | Struck words (5.5:1) |
| `--paper-3` | Rules, ruler ticks, mini waveforms at rest |
| `--wave`, `--wave-cut` | Kept and struck waveform bars |
| `--china` | Chinagraph: strikes, keep line, splices, underlines, focus, selection, primary buttons |
| `--leader`, `--leader-line` | Red tail leader strip; error border and the mark beside an error message |
| `--font`, `--grade-body`, `--grade-display` | Roboto Serif and its grade for body and display |
| `--t-xs` ... `--t-h1`, `--t-tx`, `--t-year` | Type scale: 13, 15, 17, 20; transcript 19-26; h2 30-52; name 48-100; years 28-44 |
| `--s-1` ... `--s-9`, `--gutter`, `--max`, `--measure`, `--header` | Spacing 4 to 112, side gutter, content width, body measure, header height |
| `--ease-out`, `--ease-press`, `--ease-menu`, `--d-press`, `--d-quick`, `--d-swap`, `--d-splice` | CSS curves and durations: press, quick responses, label swap, the splice |
