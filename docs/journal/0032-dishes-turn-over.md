# 0032 · Dishes: prints that turn over, sorted by time or parts

No ticket. The author asked for five layouts of the Dishes page that follow the Design system ([0031](0031-design-docs.md)), chose one, and asked for a way to sort it. It was settled as the basket was ([0030](0030-basket-redesign.md)): variants built into the running app on the real `/dishes` route, with a floating switcher. The variants are on the branch `prototype/dishes-turn-over`. An earlier round, which chose the card grid this replaces, is on `prototype/dishes-layouts`.

![Dishes as chosen, on desktop: sorted by fewest parts, Pan sauce first and Ready, Sheet-pan roast turned over to show its parts and which the basket fills](0032-dishes-turn-over/after-desktop-light.png)
![Dishes as chosen, on a phone in the dark theme, a dish turned over](0032-dishes-turn-over/after-phone-dark.png)

## The variants

| Key | Layout |
| --- | --- |
| A | A photo banner, then every dish as a print dealt onto linen, each with what it still needs as chips |
| B | What to make's layout for every dish: the basket beside, a board by readiness |
| C | A menu card, its courses by how long a dish takes, with small round photos |
| **D** | **Prints on linen that turn over to show their parts and which the basket fills** |
| E | A table of every dish against every kind of part |

## Decisions

- **D, Turn over.** It keeps to the Design system's "stay in place": a dish's back says how long it takes, whom it serves, what it is and each of its parts, with "Open the recipe →" at its foot. Escape on a back turns it face up, with focus back on its face.
- **Every part on the back.** A dot for a part the dish needs, a ring for one it can do without, and, where the basket fills a part, the Ingredient's drawing and its name ("an aromatic: your Garlic").
- **A sort: As listed, Quickest, Fewest parts.** Quickest is by the recipe's total time. Fewest parts counts the parts the basket leaves empty, or, with no basket, every part a dish needs. Each breaks a tie with the other. A change is announced ("Dishes sorted quickest first.").
- **The face says what's sorted on.** Under each name, its time and its parts ("40 min · Ready", "45 min · needs 1 more", "3 parts needed"); the one in use is set in ink.
- **The page takes the wide width,** as What to make does.
- **The sort isn't kept in the address.** A reload lists the dishes as written.

## Found along the way

- A print's paper is light in both themes, but an Ingredient's drawing takes its colours from the theme, so in dark its wash came out dark on the paper. `DishParts` keeps the light pair on paper, and a story checks it in the dark theme.
- On a 320-pixel phone the three sorts wrap to a second row; from 360 pixels they fit in one.

## Waiting for the author

- Whether the sort should be kept in the address, as the basket is.
- The dishes without a photo yet show their placeholder, which reads weakly on a print.
