---
approved: true
---

# Logo brief

What MySous's logo has to do, for every round of the `logo-round` skill. Drafted from the design system (`/design-system`), the voice guide and journal 0002; the author approves it once (set `approved: true`), and changes it only on purpose.

## What MySous is

A calm, well-travelled sous chef beside the Cook. It shows what goes with what, and why, so the Cook can make something good from what they have. It explains rather than orders, and never makes the Cook feel slow. The app is a kitchen table: prints laid on linen, a menu's headings, and photos where there's room.

## What the logo says

- **Beside you, not above you.** A sous chef is the second in the kitchen: skilled, steady, at your elbow. The mark is a quiet partner rather than a chef's emblem of authority.
- **Editorial, with a cookbook's credibility.** The author chose a serif for the headings because it "lends credibility and gives it an editorial authority" (0002). The logo can keep that authority or argue against it, but it can't look like a utility app.
- **Calm.** Nothing shouts, no exclamation in the shapes, as the voice guide has none in the words.
- **Many kitchens.** MySous cooks across Cuisines (Oaxacan, Punjabi, Levantine, Sichuan). The logo belongs to no single tradition, and borrows none as decoration.

## The name

The product is **MySous**, one word, capital M and S, in the app and the voice guide. How the logo writes it is open to each concept: MySous, My Sous, mysous, or a monogram, so long as it still reads as the product's name. "Sous" is French ("under"), read as "sous chef"; a concept may play on either.

## Where it lives

Every concept has to hold in all of these:

- **The app's header:** the wordmark at about 28 px high, beside the navigation, in light and dark (today it's the word "MySous" set in Fraunces italic 700: `Wordmark` in `src/app/site-chrome.tsx`).
- **The browser tab:** the favicon at 16 and 32 px.
- **A phone's home screen:** the app icon at 60 pt, under iOS's rounded corners and Android's masks.
- **Paper, linen and the dark page:** the three grounds of the design system.
- **Link previews and the Case Study:** large, beside the editorial headings.

## Type

Any typeface under the SIL Open Font License, outlined to paths, so whatever wins can ship. Fraunces and Nunito, the app's faces, are a natural starting point but not a requirement: the logo's type is open.

## Colour

Only MySous's tokens: the interface's palettes and prints' colours (`src/design/tokens.ts`), and the Ingredients' washes and strokes (`content/ingredients/*.md`). Ink is `currentColor`. Every concept also works in one colour: its ink version must read at 16 px.

## Banned

These are culinary logos' defaults. A concept uses one only when it explicitly reworks it, and says how in its "why it isn't generic":

- a chef's toque;
- a crossed fork and knife;
- a whisk;
- steam curling over a bowl or pot;
- a spoon or fork standing in for a letter;
- a generic leaf or sprig;
- a chef's face or mascot.

As in the voice guide, no claim to the one right version of a tradition: no flag, and no script, pattern or motif borrowed from one Cuisine.
