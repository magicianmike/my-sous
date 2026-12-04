# 0033 · A dish's page: an open cookbook

No ticket. The author asked for five layouts of a dish's page (`/formulas/[id]`) that follow the Design system ([0031](0031-design-docs.md)), then for variations on the part they chose, twice. It was settled as the Dishes page was ([0032](0032-dishes-turn-over.md)): variants built into the running app on the real route, with a floating switcher. All three rounds are on the branch `prototype/dish-page`.

![A dish's page as chosen, on desktop: the photo taped across the left page, the name and facts under it, then What goes in with the acid's line open; the recipe on the right page](0033-dish-page/after-desktop-light.png)
![A dish's page as chosen, on a phone in the dark theme: the print on its light paper, captioned as the dish as written](0033-dish-page/after-phone-dark.png)

## The rounds

| Round | Question | Variants | Chosen |
| --- | --- | --- | --- |
| 1 | The page | A the recipe beside its parts · B parts as prints that turn over · **C a cookbook spread** · D cook along, step by step · E parts on a board by where they come from | C |
| 2 | What goes in, on C's left page | C1 every choice as a chip · **C2 an ingredient list whose lines open** · C3 a shopping note · C4 a contact sheet · C5 one sentence | C2 |
| 3 | The head of the left page | **H1 the print across the column, the facts in one line** · H2 a banner · H3 a recipe card with a stamp · H4 time as a bar, what's missing one tap away · H5 a magazine opener | H1, its print widened to the column |

## Decisions

- **An open book across the wide page.** The left page holds the dish: its photo, name, what it is, the facts, readiness, then What goes in. The right page holds the recipe: Ingredients, then Method. A spine runs between them. On a phone the pages stack.
- **The photo is a print taped across the left page, and it lies still.** The author ruled that a card lifts under the pointer only if pressing it does something, such as turning over to show its back. This print has no back, so `Polaroid` takes `still`. The Design system's Lift now says so, and its own sample prints that only show a photo lie still too. The caption ("As written: chicken thigh, garlic, lemon and basil.") is written on the print's paper.
- **The facts in one ruled line:** Serves 2 · Prep 10 min · Cook 30 min · In all 40 min.
- **What goes in reads as a cookbook's ingredient list.** Each part is one line: the drawing of what's in it, its name in italics, a dotted leader, its role, and where each Ingredient came from (Yours, Suggested, Added). A part with nothing in it reads "Choose one", or "None yet" if it's optional.
- **A line opens below itself, one at a time.** It shows why each Ingredient is there, a chip to add a suggested one to the basket, the checklist of what could go in, and "Open Lemon →" last, as on a card's back. Undo stays under the line after the latest change, open or not.
- **The line is the part's heading,** so focus returns to it after an undo or an add, as it did to the old card's heading. Its name follows what it shows: "Lemon, an acid, Suggested".
- **What it still needs is one tap away.** Under readiness, as round 3's H4 had it, a dashed box reads "To make it, add", with a chip per Ingredient: what's suggested in a part the basket leaves wanting, or what pairs best in an empty one. A tap adds it to the basket, and focus goes to its part. The box goes once the basket makes the dish. The author asked for it after the first build, where adding took two taps: open the part's line, then its chip.
- **The photo and name come first.** They don't change with the basket, so they're drawn before the address is read, and nothing above What goes in moves when the rest arrives.

## Found along the way

- **The prototype lost its variant on every add.** Adding an Ingredient to the basket rewrote the address without `?variant=`, so the page jumped back to the first layout. That happened in every round until round 3 fixed it. It affected only the prototype.
- **The test runner's hover is synthetic,** so a story can't see `:hover`. The still print's test is a Playwright test, which hovers with a real pointer. It goes red if the print loses `still`.
- **The tests' wait for animations could hang.** It awaited each running animation's `finished`, but an animation restarted midway gets a new one, and the old one never settles. With four tests at once, the dish page's toasts sometimes restarted that way. The wait now looks again every quarter second.
- **A line's name keeps its own words.** Hidden commas give a screen reader the pauses the layout gives the eye, and Chromium pads them with spaces ("Lemon , an acid"), which reads the same aloud. An `aria-label` with tidy commas broke axe's rule that a name contain the words shown.
