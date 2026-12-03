# 0030 · The basket, redesigned

No ticket yet. The author asked for a more sophisticated design for the basket drawer, with options that varied in layout and in how much they move. The redesign grew to cover What to make too. It was settled the way the visual direction was ([0002](0002-visual-direction.md)): by looking at real renders and choosing, not from descriptions. It took seven prototype rounds, built into the running app, with a floating switcher that swapped variants on the real page, with real Ingredients, dishes and images. The author chose at every round and asked for each refinement below.

**Status: decided, not built.** The prototype lives only in the working tree. Nothing here has shipped, and MySous still has the bar and sheet that [0009](0009-ingredient-and-tray.md) describes.

**Final design: D2 Table tray · P4 Board · C2 Polaroid cards · H2 Photo banner · E2 Starter baskets · K2 Invitation.**

![The basket as chosen, open on desktop: four taped polaroids on linen, the empty place to add one more, and a large See what to make button](0030-basket-redesign/after-tray-desktop-light.png)
![The basket as chosen, open on a phone in the dark theme: polaroids two across](0030-basket-redesign/after-tray-phone-dark.png)
![What to make as chosen: the photo banner, the basket in a sidebar, and the board of dishes as polaroids](0030-basket-redesign/after-suggestions-desktop-light.png)
![What to make as chosen, on a phone in the dark theme](0030-basket-redesign/after-suggestions-phone-dark.png)
![The empty basket as chosen, open on desktop: four starter baskets, each a fan of polaroids with how many dishes it makes](0030-basket-redesign/after-empty-desktop-light.png)
![The empty basket as chosen, on a phone in the dark theme](0030-basket-redesign/after-empty-phone-dark.png)
![The empty bar as chosen, on a phone in the dark theme: Your basket is empty, and a Start a basket button](0030-basket-redesign/after-empty-bar-phone-dark.png)

Before, for comparison:

![The basket sheet as it ships, open on desktop](0030-basket-redesign/before-tray-desktop-light.png) ![The basket sheet as it ships, on a phone in the dark theme](0030-basket-redesign/before-tray-phone-dark.png)
![What to make as it ships, on desktop](0030-basket-redesign/before-suggestions-desktop-light.png) ![What to make as it ships, on a phone in the dark theme](0030-basket-redesign/before-suggestions-phone-dark.png)
![The redesigned basket, empty, before its own rounds: six empty places](0030-basket-redesign/before-empty-desktop-light.png) ![The empty bar before its own round: one dashed card and 0/6](0030-basket-redesign/before-empty-bar-desktop-light.png)

## Decisions

The author chose each of these from options, and asked for each refinement.

- **The tray: D2 Table.** The bar at the foot of the screen shows the basket as a fanned hand of photo cards. It opens a full-screen basket, headed "Mise en place · Your basket", with each Ingredient a taped polaroid on a linen table, at a tilt of its own.
  - All six places fit on one screen at every size: one row of six where each card can still be at least 9rem wide, otherwise two rows of three, and three rows of two on a phone. The gaps are equal across and down.
  - Clicking an Ingredient doesn't close the basket. Its card turns over to show its kind, tip and cultural context, with "Open page →" for going to its page.
  - "Room for one more" doesn't leave the basket either. The empty place turns over to add an Ingredient: what pairs with the basket, or a search.
  - A basket icon before "Your basket", sized past the letters and centred on them. A larger "See what to make" button. The space around the cards was tuned twice.
- **What to make: P4 Board.** The basket sits in a sidebar, as the drawer shows it. The dishes sit in three columns: Ready now, One away, A few away. Each dish that needs something offers it as one tap: "+ Rice".
  - The sidebar came from P2, and the author asked for it in every variant before choosing P4.
  - The basket's heading sits outside its table, so the table lines up with the board's columns. The basket has no border.
  - The Suggestions heading matches the basket's, with a label above it ("À la carte") and an icon. Both headings stay at the top of the window while the page scrolls.
- **The board's cards: C2 Polaroid.** Each dish is a taped polaroid at a tilt of its own, like the basket's, with its "+ add" chips under its name.
- **The empty basket: E2 Starter baskets.** Opened with nothing in it, the basket offers four baskets to start from, each a fan of polaroids with how many dishes it makes ("Makes 5 dishes"). One tap fills the basket, and it stays open. "Or start from scratch" leads to every Ingredient.
- **The empty bar: K2 Invitation.** Collapsed and empty, the bar says "Your basket is empty", what a basket is for, and offers a solid "Start a basket" button. On a phone the button takes a row of its own.
- **The top of the page: H2 Photo banner.** The best match's photo as a banner, with "What to make" over it and a tag naming the dish. The author asked for it shorter; it's about 200px tall on desktop.

Defaults, not asked:

- "Room for one more" offers what pairs with the basket first, from the same Kitchen query What to make already uses.
- The label over Suggestions reads "À la carte", to sit beside "Mise en place". The Suggestions icon is the pan from "See what to make".
- The basket's table and the board's column names stay in view under the two headings. These came from a misreading: the author asked for the column headings to stay in view, meaning "Your basket" and "Suggestions". Both are kept, and the board's names can go back to scrolling.
- On a short phone the basket keeps its tighter spacing and a smaller button, so its cards stay over 100px wide.
- On a phone the banner drops its "From 5 ingredients" line, which ran into the dish's tag.
- The starter baskets: chicken thigh, garlic and lemon; ginger, soy sauce, scallion and garlic; tomato, basil, garlic and chile; lamb, mint, yogurt and cumin. They're labelled by their Ingredients, not as dishes, and their counts come from the Kitchen.
- Where an empty basket offers single Ingredients (E1, E4), they're the ones with the most Pairings. The bar's fans of photos (K1, K5) pass over Ingredients still waiting for a real image.
- Every settled choice is fixed: earlier browsing saved in the browser no longer overrides it, and no switcher is left. The author found choices "lost" because a saved switcher, or a stray arrow key, had brought back another variant.

## The rounds

| Round | What | Variants | Winner |
| --- | --- | --- | --- |
| 1 | The tray | A Shelf · B Side drawer · C Island · D Spread | D |
| 2 | Riffs on D | D1 Deck · D2 Table · D3 Index · D4 Lift · D5 Strips | D2 |
| 3 | What to make's layout | P1 Menu · P2 Sidebar · P3 Cover story · P4 Board · P5 Index and detail | P2's sidebar for all, then P4 |
| 4 | The top of the page | H1 Masthead · H2 Photo banner · H3 The sentence · H4 Scoreboard · H5 Collage | H2 |
| 5 | The board's cards | C1 Photo top · C2 Polaroid · C3 Compact · C4 Overlay · C5 Index card | C2 |
| 6 | The basket, empty | E1 First place open · E2 Starter baskets · E3 A clear table · E4 Ghost polaroids · E5 Browse the shelves | E2 |
| 7 | The bar, empty | K1 Starter peek · K2 Invitation · K3 Six places · K4 Pill · K5 Ghost hand | K2 |

The variants differ in structure, not colour, and in how much they move: Shelf barely moves, Island morphs in place, Lift flies the bar's cards into the open basket with a view transition.

## Rejected variants

The author chose each winner without giving reasons. The reasons below were **drafted by Claude from the renders** and are waiting for the author's review.

### Round 1 · The tray

**A · Shelf.** A slim bar with six slots and a progress strip; the sheet is a grid of photo tiles. *Draft reason:* the calmest, but the closest to what ships, so it answered "more sophisticated" least.

![A · Shelf, open](0030-basket-redesign/r1-a-shelf-desktop-light.png)

**B · Side drawer.** A floating basket button with a ring that fills, and a drawer from the right with each Ingredient's tip. *Draft reason:* familiar from shops, which reads as a cart rather than a cook's basket. The floating button also covers the page's corner on a phone.

![B · Side drawer, open](0030-basket-redesign/r1-b-drawer-desktop-light.png)

**C · Island.** A dark pill that grows, in place, into a card of six round plates, with no dimmed page behind it. *Draft reason:* playful, but small plates showed less of each Ingredient than the others.

![C · Island, open](0030-basket-redesign/r1-c-island-desktop-light.png)

D, the round's winner, for reference:

![D · Spread, open](0030-basket-redesign/r1-d-spread-desktop-light.png)

### Round 2 · Riffs on D

**D1 · Deck.** One card at a time from a stack you flick through, with its words beside it. *Draft reason:* shows one Ingredient at a time, when the basket is about all of them together.

![D1 · Deck](0030-basket-redesign/r2-d1-deck-desktop-light.png)

**D3 · Index.** A contents page, with the photo of the Ingredient you're on beside it. *Draft reason:* elegant, but one large photo per basket hides the others.

![D3 · Index](0030-basket-redesign/r2-d3-index-desktop-light.png)

**D4 · Lift.** The bar's cards fly up into a dark sheet. *Draft reason:* the most cinematic, but a dark sheet in the light theme breaks with the rest of the app, and the flight needs a browser feature not yet everywhere.

![D4 · Lift](0030-basket-redesign/r2-d4-lift-desktop-light.png)

**D5 · Strips.** Full-height photo panels, the one you're on opening wide. *Draft reason:* striking, but the narrow strips crop the photos to slivers.

![D5 · Strips](0030-basket-redesign/r2-d5-strips-desktop-light.png)

D2, the round's winner, for reference:

![D2 · Table](0030-basket-redesign/r2-d2-table-desktop-light.png)

### Round 3 · What to make's layout

**P1 · Menu.** A printed menu card, set in type, with a photo tilting in beside the dish you're on. *Draft reason:* the most charming, but text-only rows hide the dishes' photos.

![P1 · Menu](0030-basket-redesign/r3-p1-menu-desktop-light.png)

**P2 · Grid.** Dish cards, photo first. Its sidebar won; its grid didn't. *Draft reason:* the grid treats every dish alike, when the board sorts them by what each still needs.

![P2 · Grid](0030-basket-redesign/r3-p2-grid-desktop-light.png)

**P3 · Cover story.** The best match as a feature, the rest in a row to scroll. *Draft reason:* one pick up front hides the others behind a sideways scroll. Its photo came back as the H2 banner.

![P3 · Cover story](0030-basket-redesign/r3-p3-cover-desktop-light.png)

**P5 · Index and detail.** A numbered list beside the dish you're on, in full. *Draft reason:* the most to read in one place, but only one dish at a time.

![P5 · Index and detail](0030-basket-redesign/r3-p5-index-desktop-light.png)

P4, the round's winner, for reference:

![P4 · Board](0030-basket-redesign/r3-p4-board-desktop-light.png)

### Round 4 · The top of the page

**H1 · Masthead.** A newspaper's front page, with the date and a huge centred title. *Draft reason:* type alone, on a page whose subject is food.

![H1 · Masthead](0030-basket-redesign/r4-h1-masthead-desktop-light.png)

**H3 · The sentence.** "With garlic, ginger, soy sauce, scallion and pork, you could make…", each Ingredient on its own colour. *Draft reason:* the most original, but it repeats what the basket and board beside it already say.

![H3 · The sentence](0030-basket-redesign/r4-h3-sentence-desktop-light.png)

**H4 · Scoreboard.** The heading beside three counts, each a way to its column. *Draft reason:* useful, but it repeats the board's column counts a screen above them.

![H4 · Scoreboard](0030-basket-redesign/r4-h4-scoreboard-desktop-light.png)

**H5 · Collage.** The heading beside a scatter of dish polaroids. *Draft reason:* close to the chosen cards, so the page would say "polaroid" twice in one screen.

![H5 · Collage](0030-basket-redesign/r4-h5-collage-desktop-light.png)

H2, the round's winner, for reference:

![H2 · Photo banner](0030-basket-redesign/r4-h2-banner-desktop-light.png)

### Round 5 · The board's cards

**C1 · Photo top.** A wide photo over the dish's name. *Draft reason:* clean, but generic beside the polaroid basket.

![C1 · Photo top](0030-basket-redesign/r5-c1-photo-top-desktop-light.png)

**C3 · Compact.** Text only: the name, what it needs, what you have. *Draft reason:* the densest, but it drops the photos that make the board appetising.

![C3 · Compact](0030-basket-redesign/r5-c3-compact-desktop-light.png)

**C4 · Overlay.** The photo fills the card, with the name over it. *Draft reason:* the most appetising, but dishes still waiting for a real photo look empty under a dark fade.

![C4 · Overlay](0030-basket-redesign/r5-c4-overlay-desktop-light.png)

**C5 · Index card.** A lined recipe card with a photo clipped to its corner. *Draft reason:* homely, but a third look beside the polaroid basket and the photo banner.

![C5 · Index card](0030-basket-redesign/r5-c5-index-card-desktop-light.png)

C2, the round's winner, for reference:

![C2 · Polaroid](0030-basket-redesign/r5-c2-polaroid-desktop-light.png)

### Round 6 · The basket, empty

**E1 · First place open.** The six empty places, the first already turned over to a search and the Ingredients with the most Pairings. *Draft reason:* the turned-over card is small, cramped on a phone, for the screen's one task.

![E1 · First place open](0030-basket-redesign/r6-e1-first-place-desktop-light.png)

**E3 · A clear table.** A basket drawn in line by line, "The table's clear", and a large search. *Draft reason:* calm, but it asks the Cook to know what to type before showing anything to start from.

![E3 · A clear table](0030-basket-redesign/r6-e3-clear-table-desktop-light.png)

**E4 · Ghost polaroids.** The six places set with faint suggestions, each one tap to keep. *Draft reason:* single Ingredients picked by Pairing count, with no sense of what they'd make together.

![E4 · Ghost polaroids](0030-basket-redesign/r6-e4-ghosts-desktop-light.png)

**E5 · Browse the shelves.** A search, and each kind of Ingredient a shelf to open. *Draft reason:* the Ingredients page already does this; inside the basket it repeats it.

![E5 · Browse the shelves](0030-basket-redesign/r6-e5-shelves-desktop-light.png)

E2, the round's winner, for reference:

![E2 · Starter baskets](0030-basket-redesign/r6-e2-starters-desktop-light.png)

### Round 7 · The bar, empty

**K1 · Starter peek.** A fan of the starter baskets' photos, "Start from a basket". *Draft reason:* inviting, but it names the starters before the Cook knows what a basket is for.

![K1 · Starter peek](0030-basket-redesign/r7-k1-starter-peek-desktop-light.png)

**K3 · Six places.** Six empty card outlines, "0 of 6: room for six". *Draft reason:* says how much room there is, not what to do with it.

![K3 · Six places](0030-basket-redesign/r7-k3-six-places-desktop-light.png)

**K4 · Pill.** No bar, a small floating "+ Start a basket". *Draft reason:* the least in the way, but it floats over the page's own controls, and the bar's place changes once the basket fills.

![K4 · Pill](0030-basket-redesign/r7-k4-pill-desktop-light.png)

**K5 · Ghost hand.** A faint hand of photos that breathes. *Draft reason:* the quietest, and it never says what to do.

![K5 · Ghost hand](0030-basket-redesign/r7-k5-ghost-hand-desktop-light.png)

K2, the round's winner, for reference:

![K2 · Invitation](0030-basket-redesign/r7-k2-invitation-desktop-light.png)

### The chosen basket, in detail

![A card turned over: Ginger's kind, tip and cultural context, with Open page](0030-basket-redesign/after-tray-flipped-desktop-light.png)
![The empty place turned over: a search and what pairs well, one tap to add](0030-basket-redesign/after-tray-add-desktop-light.png)
![The bar at the foot of the screen: the basket as a fanned hand of cards](0030-basket-redesign/after-tray-bar-desktop-light.png)
![What to make, scrolled: the two headings, the basket and the columns' names stay in view](0030-basket-redesign/after-suggestions-scrolled-desktop-light.png)

## Consequences

The rebuild has to settle these against what's recorded:

- **A side panel for the basket was rejected** in the Case Study: "it took a column from every page." P4 puts the basket in a sidebar on What to make only, where it already sat on the page in place of the bar. The Case Study now says so.
- **The basket's sheet becomes a full-screen dialog.** The Case Study's [One basket](../../src/app/case-study/page.mdx) chapter describes the bar and sheet as they ship. It changes when the redesign ships, not before.
- **Photos now lead.** The basket, the board and the banner show photos where drawings stood. Dishes and Ingredients still waiting for a real image show their placeholder drawings, which look sparse in a photo-first layout.
- **The stylesheet test fails on the prototype's CSS,** which uses raw colours and sizes. The rebuild has to take them from tokens: the linen, the polaroid paper, the tape, the deal and flip curves, the heading height that stays in view (5.5rem, fixed to the current type).
- **Accessibility to rebuild, not port.** The full-screen basket needs the shipping sheet's focus handling and its own live region. A card that turns over needs its state announced. Headings that stay in view take 5.5rem of a short or zoomed screen, which needs checking at 200% zoom. Every motion needs its reduced-motion path. In the prototype, the card's flip stops under reduced motion, but the cards' deal-in and drop use raw durations (700ms, 650ms), so they still play.

## The rebuild

On 2026-12-03 the settled design was rebuilt as production code, ahead of the Formula page, which can reuse it. Nothing from the prototype remains on `main`'s working tree; its last state is kept outside the repo, ready for a throwaway branch.

The design is in components that take props alone, each with stories:

| Component | What it is | Reused by |
|---|---|---|
| `Polaroid` | A print, tilted and taped, lifting under the pointer | `BasketTable`, `DishPolaroid` |
| `FlipCard`, `CardBack` | A card that turns over in place, and its back's layout | `BasketTable`, `IngredientPicker` |
| `Photo`, `IngredientPhoto` | A photo that fills its box, with the AI note when asked | Every print, thumbnail and banner |
| `SectionHeading` | Eyebrow, italic title with its sign, and a count | The tray, both sides of What to make |
| `BasketTable` | The basket as prints, "Room for one more", free places | The tray (`fit="screen"`), What to make (`fit="column"`) |
| `BasketSpread` | The tray's own screen; linen | The tray |
| `TrayBar` | The bar: a fanned hand, or the K2 invitation | The tray |
| `StarterBaskets`, `IngredientPicker`, `AddChip` | Ways to fill the basket without leaving it | The tray, What to make |
| `ReadinessBoard`, `DishPolaroid` | Columns by readiness; a dish as a print | What to make |
| `PhotoBanner`, `SidebarLayout` | A page's photo top; two columns with headings that stay in view | What to make |

The app's side only wires the Kitchen and the URL in: `basket.tsx` (the table, its card backs and add picker, the starter baskets), `suggestions/suggestion-board.tsx`, `suggestions/suggestions-banner.tsx`. `useCombination` gained `fill()`, for a starter basket. `SuggestionCard` moved to its own module, since the Case Study still shows it. `TrayView` and Pairs well are gone: the basket table and its add picker replace them.

Every value comes from a token now. The print colours (`prints` in `tokens.ts`) stay the same in both themes, as a photo on a table does, and their text pairs have their own contrast tests.

What changed from the prototype, found in the rebuild:

- **Accessibility.** The tray keeps the old sheet's focus handling, live region and toast. Remove buttons are full touch targets. The bar's name holds the words it shows. A card's face says it turns over and is `aria-expanded`; the face not showing is inert. Chips and choices are named "Add X to your basket", as everywhere else.
- **The AI note.** The prototype had dropped the sparkle from dish photos. The board's prints and the banner carry it again. The basket's own prints don't, since their photo sits inside the button that turns the card over, where the note's tooltip can't be reached.
- **The board** scrolls across until all three columns fit beside the basket (70rem), rather than spilling past the page on a laptop screen.
- **Dropped with the list:** each Suggestion's rank reason ("Every Ingredient here pairs with every other"), its Ready sentence, and its groups of drawings. C2 shows none of them; the Formula page still says how ready a dish is.

## Tests

The rebuild: TypeScript passes. Vitest: 305 passed (unit and components), the stylesheet test included. Playwright, against the production build: 617 passed, none failed. The specs for the old tray and list were rewritten for the new design; the rank-reason assertions went with the feature.

Port 4173 was held by an old `serve` from another checkout, so Playwright had been running against that site. The failures noted below as matching `main` came from it, not from `main`.

For the prototype, before the rebuild:

Prototype only, so no new tests. What ran:

- TypeScript: passes.
- Vitest, components: 60 passed.
- Vitest, unit: 218 passed, 1 failed. The stylesheet test flags the prototype's raw values, as above. Nothing outside the prototype is flagged.
- Playwright, against the production build (where the prototype is off), on the Case Study, What to make and basket specs: 103 passed, 8 failed, 7 skipped. The 8 are four tests on phone and desktop, and all four fail the same way on `main` with none of this work: two expect dish lists the current content no longer gives, one expects the closest dishes for a basket nothing fits, and one can't find the Case Study's link to Storybook.
- After every round: TypeScript passes, and Vitest components 60 passed.
- Each round was checked by screenshot at 1440 and 1280 desktop and 390 and 375 phone widths, for sideways scrolling, overlap and alignment. Fixed along the way: an invalid `calc` that stacked D1's cards flat; animations that held their end state and blocked hover; screen-reader-only labels that widened the page; a subgrid that layout containment switched off; inner columns in the empty basket that widened it past a phone's screen. Adding from each empty variant was tested: the basket stays open and takes the Ingredient.

## VoiceOver pass

**Status: not run.** The rebuild is ready for it: the tray, a card turning over, the add picker and the starter baskets.

## Waiting for the author

- The reasons each variant lost, to replace the drafts above.
- The Case Study's new paragraphs and captions.
- A go-ahead to commit the prototype to a throwaway branch, and the rebuild to a feature branch.
- Whether the rank reason belongs on the board's cards, now that C2 has dropped it.
- Whether the board's column names stay in view, or scroll with the page.
- Whether the four starter baskets are the right four. Ginger, soy sauce, scallion and garlic makes one dish today.
- The dev server flagged a known security issue in the installed Next.js (16.4.3) and recommended an upgrade.

## Also in this change

- **Remove is red.** The button that takes an Ingredient out of the basket (on the Ingredients list and an Ingredient's page) is outlined in the danger colour, through a new `danger` Button variant. This one isn't prototype code. It bends a rule from [0002](0002-visual-direction.md), that colour identifies an Ingredient and never a state, as the bin turning red under the pointer already did.

## Primary sources

The prototype is throwaway and never merges to `main`. It isn't committed yet. It's in the working tree:

- `src/app/tray-prototype.tsx` and its CSS module: every tray variant, the shared polaroid table, and the switcher.
- `src/app/suggestions/layout-prototype.tsx`, `hero-prototype.tsx` and their CSS modules: the layouts, banners and cards.
- Wired into `combination-tray.tsx`, `suggestions/suggestion-list.tsx` and `suggestions/page.tsx`, in development only.

Any variant opens from the address: `?tray=` (A to D, D1 to D5), `?layout=` (P1 to P5), `?hero=` (H1 to H5), `?card=` (C1 to C5), `?empty=` (E1 to E5) and `?collapsed=` (K1 to K5), or `now` for the page as it ships. Without them, the prototype shows the settled design.
