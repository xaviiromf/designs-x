---
title: Hint line FAQ dialled on a telephone keypad
section: faq
subject: The FAQ of Hintline, a volunteer-run telephone line and text chat in Utrecht that gives spoiler-free hints for point-and-click and text adventures from 1985 to 1999, every evening from 18:00 to 23:00 CET, organised like the line's own telephone menu.
aesthetic: "A terracotta desk telephone seen so close that the window crops it: a handset down the left edge in 6px pixels, big cream keys, a paper index card, and a wide green-grey display that answers in dot-matrix letters."
mode: dark
style: retro
fonts:
  - "Doto (Google Fonts, 800 to 900): the display's headlines, questions and call-back titles, a dot-matrix face large enough to see its dots."
  - "Atkinson Hyperlegible Next (Google Fonts, 400 to 800): answers, keys, the index card and the form."
js: "Dials the FAQ (keypad, computer keyboard, index card), writes branches and answers to the display, tells whether the line is open from the visitor's clock, draws the handset and its cord once, and runs the call-back form (nothing is sent). No libraries."
libraries: []
tags:
  - "telephone"
  - "keypad"
  - "lcd"
  - "dot-matrix"
  - "pixel"
  - "index-card"
  - "form"
use_when:
  - "A help line, support desk or service whose questions can be numbered like a phone menu, so that a short code is a real way in."
  - "An FAQ of a dozen to twenty short answers that benefits from one place to read them."
  - "A brand with a physical object worth drawing large, whose controls can do the page's work."
avoid_when:
  - "Fewer than six questions. The keypad is then bigger than the content it navigates."
  - "Questions that have no stable order or change often: the two-digit numbers become wrong addresses."
  - "Long answers with tables or pictures; the display holds about 70 words."
---

## Why it works

**The one bold idea: the page is the telephone.** There is no picture of a phone beside an FAQ. The display is the headline and the answer area, the keys work, and the paper card that desk phones carried for quick numbers is the list of questions.

- **Scale does the work.** The handset is cropped on three sides, the keys are 120px wide and the display takes almost half the window. The object is recognised from its parts.
- **Two ways in, one place to read.** Dial a branch and a question, or press a line on the card. Either way the answer appears on the display in the same position, with the question in dots and the answer in a face made for low vision.
- **After the first digit the display is a menu.** Dialling 3 lists the games questions there, so nobody has to memorise the card.
- **The form is the same telephone.** Its coiled cord runs down the left edge, the fields are written on a second display, the half hours are keys that stay down when chosen, and the one orange key books. The number to call is the largest thing on a second paper card.
- **Everything fits a phone.** The handset goes, the display and keypad fill the first screen, the card follows, the cord crosses the page before the form, and choosing a question brings the display back into view.

## Do not touch

- **Answers live in the document.** They sit under each question on the card and show there when the script does not run.
- **Doto stays large.** Under about 28px its dots close up; answers, labels and keys use the text face.
- **Ink on the display is 9:1.** The green-grey is a surface, never a text colour.
- **`#view` is a polite live region,** so a dialled answer is announced; pressing a listed question also moves focus to its title.
- **Digits typed in a field stay in the field.** The keyboard dials only outside inputs, and Escape clears.

## Motion

| Animation | Technique | Trigger | Timing | Reduced motion |
|---|---|---|---|---|
| Key press | The face drops 6px and turns display green, `padding` swap | Press, or the same key on the computer keyboard | Held, or 0.14 s from the keyboard | Same |
| Display changes | Content replaced, a hard cut as on the real thing | Dialling, a line of the card | Instant | Same |
| Scroll to the form or display | Native smooth scroll | Key 0; choosing a question when the display is out of view | Browser default | Instant |

## Adapting

1. **Questions.** Edit the `.branch` lists: the number in `data-n`, the question, and the answer in the `.a` block under it. Up to four branches of four fit without scrolling at 1440x900.
2. **Keys.** The small words on 1 to 4 name the branches; `press` holds what star, zero and hash do.
3. **Display copy.** A headline of four words, then two sentences.
4. **Opening hours.** `status` compares the visitor's clock with the time zone and the closed days.
5. **Colour.** Change `--shell` with its darker and lighter steps, and the `C` object of the handset and cord with it; keep keys and card cream.
6. **The form.** `RULES` holds the messages; nothing is sent.

| Token | Role |
|---|---|
| `--shell`, `--shell-lo`, `--shell-hi` | Plastic, its seams and shadows, its lit edges |
| `--cream`, `--cream-lo` | Keys and cards; key sides and paper rules |
| `--ink`, `--ink-2` | Text and secondary text on cream |
| `--lcd`, `--lcd-2`, `--lcd-ink` | Display, its pressed tone, its text |
| `--t-lcd-xl`, `--t-lcd-l`, `--t-answer` | Display headline, question and answer sizes |
| `--hand` | Width kept for the handset from 1000px up |
## Lineage

Art direction pass, December 2026: the small telephone beside an accordion became the whole first screen, with answers on its display; GSAP and Lenis, the tone bars and the hours dialog removed; Handjet and Host Grotesk replaced by Doto and Atkinson Hyperlegible Next.
