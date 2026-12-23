---
title: Three channels, one phrase
section: portfolio
subject: Professional portfolio of Ines Saavedra Lagos, a fictional certified conference interpreter in Santiago de Chile (Spanish A, English B, Portuguese C), hired by event organisers, ministries, mining and health companies, unions and banks.
aesthetic: "Three full-width colour fields, one per audio channel: tomato for the floor, pink for her own voice, oxblood for the booth that depends on her. One short phrase in black Piazzolla runs across each, and every one starts later. The rest of the page passes through the same three fields."
mode: light
style: bold
fonts:
  - Piazzolla (Google Fonts)
  - Saira (Google Fonts)
js: One script reads CONTACT, LANGS, HOURS, YEARS and CALENDAR at its top and builds the contact links, a one-time slide of the three phrases, two keyboard-navigable inline-SVG charts with data tables, a pickable availability calendar that fills the enquiry, and a drafted email with mailto and WhatsApp send links, and sends nothing.
libraries: []
tags: [professional, interpreter, languages, chart, bar-chart, stacked-columns, inline-svg, calendar, availability, enquiry-form, contact-links, social-links, whatsapp, serif, multilingual]
use_when:
  - A freelance professional sells their time by the day and the buyer's first question is "are you free on these dates?" (interpreters, translators, sound engineers, locum doctors, event photographers, mountain guides).
  - The work has a natural unit worth charting honestly (directions, specialties, routes) plus a yearly volume split two ways (on site and remote, solo and team).
  - The page is multilingual or about language, and real lang attributes matter.
avoid_when:
  - The portfolio is visual work. There is no gallery here and adding one would fight the type-led hero.
  - The owner cannot publish real figures; the two charts must agree with each other or the page loses its credibility.
  - Bookings must be confirmed instantly. The calendar is a static picture of availability; it does not reserve anything.
---

## Why it works

**The bold idea: the delay is the layout.** A delegate says "Peço a palavra". Ines says "Pido la palabra" 2.2 seconds later, and the English booth, working from her Spanish, says "I ask for the floor" at 4.1. The same phrase fills the window three times, each one starting further right. On load they slide in at a fifth of the real delays; as the page scrolls they leave out of phase.

- **The page passes through the channels again.** Who she is and her figures stand on pink, in her own voice; the assignments on tomato, the floor; the calendar and the enquiry on oxblood.
- **A language keeps its colour.** Portuguese is tomato, Spanish pink and English oxblood in the opening, and so in every direction below: two small fields, the speaker's in roman and the interpreter's in italic, starting later. The same pairs are the choices in the form.
- **Roman for the speaker, italic for the interpreters.** Piazzolla at weight 800 has cut, angular joints that hold up at 180px. Saira stays small and only labels charts, calendar and form.
- **One line of plain fact under each phrase.** Who is speaking, in what language, how late.
- **Direction is the unit of the work.** Hours are grouped by the language she works into, and "Into Portuguese: not offered" is said outright.
- **The two charts agree** (976 days at about 4.5 hours of her own microphone time is 4,420 hours), and both have keyboard navigation and a table.
- **The calendar fills the enquiry.** Picked days go into the form, which becomes a drafted email or WhatsApp message. The page sends nothing itself.

Contrast: ink on pink 11.1:1, on tomato 4.6:1; secondary on pink 8.4:1; pink on oxblood 10.4:1, secondary there 8.9:1; red on pink 4.5:1, the light red on oxblood 6.9:1.

## Do not touch

- Three bands, this order, their `lang` attributes, and the `--n` step between them.
- The microphone dot stays on channel 1 only; in the calendar it means booked.
- On tomato, all text is `--ink`: the secondary colour does not pass there. On oxblood, `.onplum` turns `--ink`, `--ink-2`, `--rule` and `--tally` light, and gives the white fields their dark text back through `--plum`.
- On phones each phrase breaks in two lines and stays at about a quarter of the width.
- Reduced motion shows the phrases in place, with no slide and no scroll drift.
- Calendar states differ by outline and dot as well as colour.

## Lineage

Art direction pass, December 2026. Later the same month the lower half took up the three fields and the directions took the colours of their languages.

## Adapting

**Contact and social links.** Edit `CONTACT` at the top of the script. Delete a key to hide that link; the send buttons in the drafted email also disappear for a missing `email` or `whatsapp`. To add a network, add one line whose value is a full https URL, e.g. `mastodon: 'https://mastodon.social/@ines'`; it renders with a generic link icon and the key as its label. For a known network with its own icon, add an entry to `NETWORKS` with `label`, `url: v => ...` and an inline SVG `icon` path on a 24×24 viewBox. `whatsapp` is the number with country code; spaces, `+` and dashes are stripped. Profile networks accept a username or a full https URL. A key that is neither a known network nor a full https URL is skipped with a `console.warn`.

**Assignments.** Each `li` in `.log` holds a date, title, client, place and setting, a note and a `.lanes` list: one `li` per direction, with two `.ln` spans whose class (`pt`, `es`, `en`) gives the colour and whose second span has `to`. A fourth language needs its own `.ln` colour.

**Chart data.** `LANGS` lists the languages with their AIIC class (A, B, C). `HOURS` has one row per direction (`from`, `to`, `hours`, `events`); rows are grouped under the target language automatically, and a C-class language with no rows produces the "not offered" sentence. `YEARS` has one row per year (`onsite`, `remote`, optional `toDate: true` for the current year). The notes, the hidden sentences, the tables all derive from these arrays. The direction checkboxes in the form derive from `LANGS` (every pair into a non-C language), so emptying `HOURS` never blocks the enquiry. Empty arrays show "No hours logged yet. Add rows to HOURS at the top of the script." and all-zero rows draw empty bars, with no console errors. For another profession, rename the groupings in copy (specialties instead of directions, solo and team instead of on site and remote) and keep the structure.

**Availability.** `CALENDAR.weeks` sets how many weeks to show from this Monday (local time; at the weekend it starts next Monday). `booked` and `held` take numbers, counted as open weekdays from today so the demo never goes stale or lands on a past day, or real `'YYYY-MM-DD'` strings. For production, replace the arrays with your own dates.

**Connecting a real backend later.** The submit handler already reads every field (name, email, whatsapp, dates, directions, mode, message) after validation and before building the draft. To send it, gather those values into one object and `fetch` it as JSON to your endpoint (a form service, a serverless function, a CRM) inside the handler, keep `preventDefault`, show the same confirmation on success, and show an inline error with the mailto and WhatsApp links as a fallback on failure. Availability can be loaded the same way: fetch booked and held dates as ISO strings into `CALENDAR` before the calendar renders (for example from a shared calendar's free/busy feed).

**Brand.** Change the colour tokens first, keeping one hue for "live" and everything else in ink. Piazzolla can be replaced by another text serif with an italic and an optical-size axis; Saira by any semi-condensed sans with tabular figures. Keep the phrase to three or four short words; with a longer one, reduce `--fs-4` rather than the `--lag` step.

| Token | Role |
|---|---|
| `--floor` | Channel 0, Portuguese, the assignments field, buttons and chosen days on oxblood: tomato |
| `--mine` | Channel 1, Spanish and the first half of the page: pink |
| `--relay` | Channel 2, English, the calendar and enquiry field: oxblood |
| `--ink` | Text and bars; pink on the oxblood field |
| `--plum` | Text on white and tomato, whatever the field |
| `--ink-2` | Secondary text and input borders; light on oxblood |
| `--tally` | Microphone dot, booked days, errors |
| `--white` | Inputs, calendar cells, the draft |
| `--rule` | Dividers |
| `--fs-4` | The phrases: 12.7vw, 24.5vw on phones |
| `--fs-2` | Section heads, 41 to 90px |
| `--fs-3, --fs-1, --fs-0` | 25, 18 and 17px |
| `--lag` | 3.6vw: how much further right each phrase starts |
| `--lag-scale, --slide` | Load: real delay times 0.2, then a 1.2s slide |
| `--sp-1 to --sp-9` | 4 to 112px |
