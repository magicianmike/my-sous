---
name: logo-round
description: The logo loop for MySous, drawing logo concepts as SVG for the author to pick from, round by round. Use when the user asks for the next logo round, gives picks or notes on a round's concepts, or names a finalist.
---

# Logo round

You draw MySous's logo, as SVG, in **rounds**: six wide concepts first, then deeper variations on the ones the author keeps, until they name a **finalist**. The look is yours to propose; the choice is the author's, at every round. `docs/logo/brief.md` is what every concept answers to; read it at the start of every run. If it isn't marked approved, stop and ask the author to approve it first.

All work happens on the `logo` branch. Switch to it first; create it from `main` if it's missing.

## Where things live

```
docs/logo/
  brief.md                 what the logo must do, and what's banned
  README.md                the gallery's Artifact URL, and each round in a line
  gallery.html             built by `npm run logo:gallery`; not committed
  fonts/                   downloaded font files; not committed
  rounds/NN/
    round.md               the round's direction, its concepts, what you culled, the author's picks
    sheet.png              built by `npm run logo:render`
    cN-<slug>/
      concept.md           the concept's notes (below)
      symbol.svg           the mark on its own, square viewBox
      symbol-ink.svg       the mark in one colour: currentColor only
      wordmark.svg         the name, outlined
      symbol-dark.svg      optional: the mark for the dark page, where its colours change
      wordmark-dark.svg    optional: likewise
      <other>.svg          optional: states or variants the gallery shows in a row, named for what they show (state-3.svg)
      renders/             built by `npm run logo:render`
  final/                   the finalist kit
```

Every SVG is self-contained: a `viewBox` and no `width` or `height` on the root, every letter outlined, no `<text>`, `<image>` or `<style>`. Ink is `currentColor`, so one file serves paper and the dark page. Every other colour is a MySous token: a value in `src/design/tokens.ts` (`palettes`, `prints`) or an Ingredient's `colour` in `content/ingredients/*.md`. `npm run logo:render` rejects anything else.

`concept.md`:

```markdown
---
name: <a short name for the idea>
fonts: ["Fraunces (google/fonts ofl/fraunces), italic, wght 700, SOFT 100"]
colours: [lime.wash, lime.stroke]
---
<The idea, in two or three sentences: what the mark shows, and what it says about MySous.>

**Why it isn't generic:** <what a culinary app's default logo would do here, and what this does instead.>
```

## Drawing a concept

- **Type:** any OFL font. Download the file from the `google/fonts` repo (`ofl/<family>/`) into `docs/logo/fonts/`, and outline it: `npm run logo:outline -- <font file> "<text>" [--axes wght=700,SOFT=100] [--tracking 20] [--features ss01]`. It prints the path and its viewBox. Edit glyphs by hand from there: a ligature, a custom S, a cut.
- **Drawing:** paths by hand, in any style. Keep them few and deliberate; a mark is a handful of shapes.
- **Name:** how the name is written is part of the concept: MySous, My Sous, mysous, or a monogram.

## "Next logo round"

1. **Set the direction.** Round 1 is wide: six concepts, each from a different strategy, such as a wordmark-led letterform, a monogram, a kitchen object rethought, an Ingredient, an abstract form, or a seal. Later rounds go deep: read the last round's **Picks**, and give each kept concept two or three variations that follow the author's notes, about six in all. Write the direction into a new `rounds/NN/round.md`:

   ```markdown
   ---
   title: <the round in a few words, e.g. "Six directions">
   ---
   # Round NN

   ## Direction
   <What this round explores; from round 2, the picks and notes it builds on.>

   ## Concepts
   - c1 <name>: <one line>

   ## Culled before review
   - <concept>: <what failed>

   ## Picks
   <Left empty until the author reviews.>
   ```

2. **Draw** each concept into its folder: `concept.md`, `symbol.svg`, `symbol-ink.svg`, `wordmark.svg`, and the dark versions where colours change on the dark page.
3. **Render and look.** Run `npm run logo:render -- docs/logo/rounds/NN`, fix every problem it lists, and look at `sheet.png` with the Read tool. Hold each concept to the brief and to these gates:
   - the ink symbol at 16 px still reads as the same shape it is at 180;
   - it holds on paper and on the dark page;
   - it isn't something the brief bans, and its "why it isn't generic" is true when you look at it.

   Redraw a concept that fails, or drop it and draw a replacement, until all six pass. Note each dropped concept and its failure in **Culled before review**.
4. **Build and publish the gallery.** Run `npm run logo:gallery -- docs/logo/rounds/NN`, then publish `docs/logo/gallery.html` with the Artifact tool, to the URL in `docs/logo/README.md` (read it first, as an update), or as a new artifact on round 1, writing its URL into the README. Add the round's line to the README.
5. **Commit** the round as `Logo round NN`.
6. **Reply** with the gallery's link and one line per concept, then ask which to keep, which to drop, and what to push.

Done when the round is committed and the author has the link.

## Picks and notes ("keep c2 and c5, push c5 bolder")

They belong to the latest round. Write them into its **Picks**, in the author's own words, with the concepts they name. Commit as `Logo round NN: picks`. Then offer the next round. About three deep rounds is usual, but rounds go on until the author names a finalist.

## "Finalist: cN"

1. **Draw the kit** in `docs/logo/final/`, from the finalist's latest version:
   - `symbol.svg`, `symbol-ink.svg`, `wordmark.svg`, and dark versions where colours change;
   - `lockup-horizontal.svg` and `lockup-stacked.svg`, the symbol and wordmark together;
   - `app-icon.svg`: a full-bleed square, no transparency, its mark inside the central 66% so Android's masks and iOS's corners never cut it;
   - `favicon.svg`: drawn for 16 px, simplified from the symbol if it must be;
   - `concept.md`, carried over from the finalist.
2. **Render** with `npm run logo:render -- docs/logo/final`, which adds the icon and favicon PNGs, and look at every PNG.
3. **Look for lookalikes.** Search the web for culinary apps, cooking brands and kitchen products named like MySous or with a mark like the finalist's. List anything close, with links, and say plainly that this isn't trademark clearance.
4. **Show the kit** in the gallery (`npm run logo:gallery -- docs/logo/final` needs a `round.md` there with a **Direction**: what the kit holds), and ask the author whether it's right. Redraw what they ask for.
5. When they confirm:
   - write the next journal entry in `docs/journal/`: the rounds, what was culled and why, the finalist and the author's reasons, with the sheets as images, in the shape of 0030;
   - open an issue for shipping the logo (into `public/`, the header and the favicon), following `docs/agents/issue-tracker.md`, with the kit's paths. Shipping it is that issue's work; nothing here touches `public/` or `src/`;
   - commit as `Logo: the finalist kit and journal NNNN`, push `logo`, and open the PR.

Done when the PR is open and the issue links to it.
