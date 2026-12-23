---
title: Seed checkout card
section: features
subject: Ashby Seed Library, a free community seed library in a public library that lends heirloom seeds to local gardeners and asks for saved seed back at harvest.
aesthetic: A manila checkout card the size of the page, laid over a drawer of dried yellow-eye beans. Pre-printed library blue, typed-in ink, and two rubber date stamps at poster size.
mode: light
style: handmade
fonts:
  - Libre Franklin 400/600/700 (Google Fonts)
  - Sofia Sans Extra Condensed 800 (Google Fonts), in the date stamps, the drawer label, the seasons on the back of the card and the packets
js: Opens and closes the variety catalogue dialog from the drawer label (native dialog, closes on button, Escape or backdrop click).
libraries: []
tags: [library, lending, loop, index-card, stamp, ruled, photograph, civic, gardening]
use_when:
  - The features are stages of a real loop or lifecycle (borrow, use, return; order, ship, renew) and you want to show who acts at each stage.
  - A civic, library, lending, rental or membership service whose own paperwork is a recognisable artefact.
  - You have four or fewer primary features with one or two short sentences each, plus up to three secondary ones.
avoid_when:
  - The features are parallel capabilities with no order. The card's rows imply a sequence.
  - More than five primary features. The card gets long and the ruled-baseline system becomes a chore to read.
  - There is no good close photograph of what is being lent. Without it the card is a form on a plain ground.
---

## Why it works

**The bold idea: the feature list is one filled-in checkout card, big enough to be the page.** The card belongs to a real lot (Yellow Eye bush bean, lot 26-031, saved by Ruth Okafor), and its four rows, Borrowed, Sown, Grown, Returned, are both the season and the features.

- **You see the seeds first.** A close photograph of dried yellow-eye beans fills the left quarter and stays in view while the card scrolls past. The card runs off the right edge, so it reads as an object lying on the drawer, not as a panel in a layout.
- **The stamps are the display type.** MAR 21 2026 in violet and SEP 30 2026 in red are the largest marks on the card. They sit only on the two rows where the library's desk acts; the six months between them are the gardener's, and those cells stay empty.
- **Two layers of ink.** What the printer put on the card is blue (`--print`); what someone filled in is near-black. That split is what makes a table read as a card in use.
- **Everything sits on the rulings.** Lines are 36 px apart and every size on the card shares that pitch.
- **The back of the card keeps the history.** Under the front comes the same card turned over, on lighter stock with the same rulings: who grew the lot in each of four seasons, how it sprouted and what came back, one hailstorm included.
- **It ends in the drawer.** Four packets, beans, peas, lettuce and tomatoes, stand at uneven heights behind the drawer's manila front, each with a large photograph and the one step that saves its seed.
- **One way in.** The drawer label on the beans carries the size of the collection, 214, and opens the card file.
- **Honest copy.** A failed crop is still worth reporting; the Returned row says so.

Motion: the two stamps press on once at load (0.32 s, at 0.5 and 1.1 s). With reduced motion they are simply there.

## Do not touch

- **The pitch system.** `--pitch` must equal the card's line-height, vertical padding inside the card must be a multiple of it, and labels and stage names stay inline with `line-height: 1`.
- **`--rule-y`** is tuned to Libre Franklin at 19 px on 36 px. Re-check it if the face or size changes.
- **Stamps on Borrowed and Returned only.** A stamp on every row turns information into decoration.
- **Stamp accessibility.** Each stamp is `role="img"` with the full date as its label, and the table keeps its explicit ARIA roles because the phone layout sets it to grid.
- **The photograph matches the card.** The beans shown are the variety written on the card. Change one, change the other.
- The ink filter runs on two small boxes only and never animates.

## Adapting

Change the `:root` tokens first, then the photograph, then the copy. Keep the artefact if the product has one: a rental agreement, a tool-library tag or a membership card can take the card's place with the same rows-and-stamps logic. Remarks run two or three lines of about 38 characters at desktop. `--photo` sets how much of the picture the card leaves uncovered. Below 1000 px the photograph becomes a band above the card; below 760 px each row becomes name and stamp on one line with remarks beneath.

## Photographs

| File | Subject | Photographer | Licence | Source |
|---|---|---|---|---|
| `img/beans.webp` | Yellow-eye beans (*Phaseolus vulgaris*), dried | benketaro | CC BY 2.0 | https://www.flickr.com/photos/misskei/2110907335 |
| `img/packet-beans.webp` | Green beans | Mohammed Mahdi | CC BY 2.0 | https://www.flickr.com/photos/mobentec/5362356515 |
| `img/packet-peas.webp` | Shelled peas | John S. Quarterman | CC BY 2.0 | https://www.flickr.com/photos/98706376@N00/7104601843 |
| `img/packet-lettuce.webp` | Butterhead lettuce | Eric BC Lim | CC BY 2.0 | https://www.flickr.com/photos/ericlbc/3704845618 |
| `img/packet-tomatoes.webp` | Tomatoes on the vine | www.bluewaikiki.com | CC BY 2.0 | https://www.flickr.com/photos/lfl/3606304866 |

The packet pictures are cropped to 4:5 and enlarged up to 1.2 times.

`--bean-dark` is the shade between the beans in this photograph.

## Lineage

Art direction pass, December 2026: the card grew from a boxed object beside a headline to the page itself, over a photograph.
