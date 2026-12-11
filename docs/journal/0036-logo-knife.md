# 0036 · The logo, with a knife

No ticket. After Rim and wells shipped ([0034](0034-logo.md), #155), the author asked for "another logo run incorporating some sort of kitchen implement, a chef's knife is not ruled out". Two more rounds of the `logo-round` skill followed (`.claude/skills/logo-round/`), against the same brief (`docs/logo/brief.md`), with every concept shown on paper, linen and the dark page, at 16 px and in the header. The author chose at each round.

**Status: shipped (#161).** The kit is in `docs/logo/final/`; Rim and wells's kit moved to `docs/logo/final-rim-and-wells/`. The header's tray draws the knife in code (`LogoTray`), and the favicon, app icons and link preview are rendered from the kit by `npm run logo-assets`.

**Final mark: Divider (round 8, c1).** Rim and wells's tray, made square to hold a chef's knife laid across it between its two rows, its wooden handle out over the rim to the left. The bowls the Cook has added sit above the knife and the empty wells wait below. Beside it, "MySous" in book-weight Fraunces, as shipped.

![The final kit: the symbol at 16 and 32 px, on paper and on the dark page, and the wordmark](../logo/final/sheet.png)
![Shipped: the masthead on desktop, the tray with its knife beside MySous, three Ingredients in](0036-logo-knife/shipped-masthead-desktop-light.png)
![Shipped: the scrolled bar on desktop in the dark theme](0036-logo-knife/shipped-bar-desktop-dark.png)
![Shipped: the scrolled bar on a phone, the tray alone beside the sections](0036-logo-knife/shipped-bar-phone-light.png)

## Decisions

The author chose each of these from options, and asked for the one refinement.

- **A kitchen implement, and it's the chef's knife (round 7, c1 Station).** Of six tools and ways of using them, the author kept the shipped tray with a chef's knife set down in front of it.
- **The knife is part of the tray, not beside it (round 8).** The author's note on Station: "incorporate the knife into the design instead of just putting it next to the board". Of three ways, the author chose Divider: the knife lies inside the tray, so it gives the two rows a meaning, between what's ready and what's still to come.

Carried over from Rim and wells, not asked again:

- **The logo is still alive.** A new Cook sees six empty wells, and the bowls fill in the order Ingredients are added (`state-0.svg` to `state-6.svg`). Where the logo can't know the basket, it shows garlic, lemon and chile.
- **The same light, line and colours.** Light from the left, the dark page lit on each well's far wall, and colour only from MySous's tokens. The knife's handle is cumin's stroke, wood on paper, and cumin's dark stroke on the dark page; its blade is filled with the page's colour, so the tray's lines don't show through the steel, with a fine bevel along the edge like the tray's rim.

Defaults, not asked:

- **The tray is square now** (80 by 80, against Rim and wells's 80 by 64), to make room for the knife between the rows. In the horizontal lockup it still stands at the capitals' height, so it's narrower beside the name than before, and the handle reaches out to the left of it.
- **The favicon draws the knife as one solid shape** across a heavier rim, with the bowls solid in their strokes. At 16 px the mark reads as a tray with a bar across it.
- **The app icon keeps the mark inside the central 66%,** as the skill asks; Rim and wells's used 78%.

## The rounds

| Round | What | Concepts | Kept |
| --- | --- | --- | --- |
| 7 | A kitchen implement | c1 Station · c2 Under · c3 Mortar · c4 Sliced · c5 Mezzaluna · c6 Chef and sous | c1 |
| 8 | The knife in the tray | c1 Divider · c2 On the knife · c3 Slot | c1 (finalist) |

Each round's notes, including the drafts redrawn or culled before the author saw them, are in `docs/logo/rounds/07/round.md` and `08/round.md`.

![Round 7](../logo/rounds/07/sheet.png)
![Round 8](../logo/rounds/08/sheet.png)

## Rejected variants

The author's one reason is quoted. The rest were **drafted by Claude from the renders** and are waiting for the author's review.

**Round 7.** The author kept Station and asked for its knife to be part of the design. *Draft reasons:* Under (the name standing on a long knife) was a good pun but put the knife in the wordmark, where the header's 28 px makes it a rule. Mortar read clearly only once drawn as solid stone, heavier than the app's light line. Sliced kept the italic wordmark the tray had replaced. Mezzaluna was close to a boat at 16 px. Chef and sous, two knives, lost the basket, which is what makes the logo MySous's.

**Round 8.** *Draft reasons:* On the knife, where the blade's spine is the tray's floor, made the knife structural, but the blade overhung the tray to the left and the mark was no longer square. Slot gave the knife its own well, but at 16 px it was a third row of the tray rather than a knife. One more was culled before review: On the blade, three bowls carried on a knife with no tray, whose blade had to be as deep as a cleaver and read as a USB stick.

## Consequences

- **Shipped in #161:** the header's `LogoTray` (`src/components/Logo.tsx`) draws the square tray, the new places and the knife, whose handle takes cumin's colours as a bowl takes its Ingredient's; `npm run logo-assets` rendered the favicon, app icons and link preview from the new kit. The tray is the same height beside the name as before, and narrower in proportion.
- **0034 stays as the record of Rim and wells.** Its links now point at `docs/logo/final-rim-and-wells/`.
- **The accessible name doesn't change:** still "MySous", whatever the tray holds.
- **The name still needs checking,** and so does one mark: a web search found a US trademark filing for a knife with three shapes along its blade (`docs/logo/final/lookalikes.md`). That search isn't trademark clearance; a professional should check the name and mark before commercial use.

## Primary sources

- `docs/logo/brief.md`, the brief every round answered to.
- `docs/logo/rounds/07` and `08`, every concept's SVGs, renders and notes, and each round's `round.md`.
- `docs/logo/final/`, the kit, and `lookalikes.md`.
- The gallery, a private Artifact updated in place each round; its link is in `docs/logo/README.md`.
