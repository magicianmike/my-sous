# 0031 · Design docs: three pages, three jobs

After the basket redesign (0030), three places described MySous's design, and they overlapped. The style guide showed colour swatches, a type specimen and a gallery of components beside its rules. The design system page (`/design`) rendered every component and opened each with a line on when to use it. Storybook showed every component too. Colour and type were on all three, the components on two, and "when to use" on two. The author settled which concept lives where, in one grilling session, and the pages were rebuilt to match.

## Decisions

| Page | Address | Its job | Renders components |
| --- | --- | --- | --- |
| **Design system** (was the style guide) | `/design-system` | What to do and when, and why: the idea, type and surfaces as roles in words, which component to reach for, and the rules for layout, interaction, motion and images, with the design checks before anything ships | Only to illustrate a rule |
| **Design tokens** (was the design system page) | `/design-tokens` | Every token, generated from `tokens.ts`, with its CSS variable, value and a visual; how to use them in CSS; the CSS-level conventions and code checks | None: swatches, bars and tiles drawn from the tokens, and code |
| **Storybook** | `/storybook` | The complete component index: every state of every component, its props, and the Conventions page for how a component is written | Yes: most of the rendering |

- **The style guide is renamed the Design system,** and the old design system page **Design tokens**, so each name says what's there. The old addresses redirect (`vercel.json`). Each page, the Case Study too, ends its navigation with a "See also" list of the others, Storybook and the code on GitHub, and the Case Study's chapters use the same list as the docs' sections (`PageNav`). The image style guide keeps its name.
- **The Design system names roles, not values.** "An eyebrow is small bold capitals, muted", "linen goes under prints, and only there"; never `--tracking-caps` or `--sunk`. Its colour section is now "Colour and surfaces", a picture of each surface by its use. The values are a link away, on Design tokens.
- **Its "which component" table links each name to the component's docs page in Storybook.** A test reads the built Storybook's index and fails on any link from the design pages to a page that doesn't exist, since a story's address comes from its file name.
- **Design tokens is generated.** Each table reads `tokens.ts`, and its notes come from the comments beside the tokens, read at build time, so the page and the code can't disagree. `tokens.ts`'s scales were regrouped so each group's comment covers every token in it; every print and motion token got its own comment; `mini-print-min`, unused since the prototype, went. A test fails if any token isn't on the page.
- **Code conventions split by level.** The CSS and token conventions (tokens only, container queries, `minmax(0, 1fr)`, the page-width `:has()` rule, `--sticky-top`, `animation-fill-mode: backwards`, motion tokens for reduced motion) moved from the style guide to Design tokens' "In code". The component-level ones (props alone, render props, every story a test, sizing a child with a qualified selector) went to a Conventions page in Storybook.
- **Storybook gained the docs add-on** (`@storybook/addon-docs`): every component has a docs page with a prop table from its types and comments. `AddChip`, `FlipCard`, `Photo` and `BasketSpread` got stories, so every component is indexed.
- **The "from props alone" proof is Storybook's.** Every story renders its component from fixtures with no URL, so the end-to-end test that removed an Ingredient from `/design`'s specimen basket went, with `specimen.tsx`.
- **Both pages share one layout,** `Docs`: the sections listed beside the page, a picture or table beside each section's words.

## Found along the way

The motion samples on Design tokens first looped forever. That broke the design system's own rule (motion only on first paint or on the thing that changed), and hung every end-to-end test that waits for a page's animations to settle. A sample now moves only when the reader points at its row.

## Waiting for the author

- The Design system's role wording for type and surfaces, and the five design checks before shipping.
- The Conventions page in Storybook.
- Whether the old addresses should keep redirecting for good.
