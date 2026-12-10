# 0035 · The header, a masthead that hands over to a bar

No ticket. The author asked for the app's header to stay with the page as it scrolls, and for five layouts to choose from. It was settled as the basket was ([0030](0030-basket-redesign.md)): variants built into the running app on every screen, with a floating switcher, over two rounds. Both rounds are on the branch `prototype/app-header`.

**Final design: D's masthead at the top, and D1's bar of one line once it has scrolled away.**

![The masthead on desktop: the logo centred, the Case Study's link and the theme in the corner, and the three sections in italic between two rules](0035-site-header/after-masthead-desktop-light.png)
![Scrolled on desktop: a bar of one line at the top of the window, the logo at the left, the sections in the middle, the Case Study's link and the theme at the right, over a hairline and a soft shadow](0035-site-header/after-bar-desktop-light.png)
![The masthead on a phone in the dark theme](0035-site-header/after-masthead-phone-dark.png)
![Scrolled on a phone in the dark theme: the tray, the sections and the theme as one button](0035-site-header/after-bar-phone-dark.png)

## Decisions

The author chose each of these from options, and asked for each refinement.

- **The top of the page is a menu's masthead (round 1, D).** The logo is centred and larger. The Case Study's link and the theme sit in the corner. Under the logo, the three sections are set in Fraunces italic with a dot between each, between two rules that run from edge to edge. On a phone the logo moves to the start of its row and the dots go.
- **It scrolls away, and a bar of one line takes its place (round 2, D1).** The author liked D's masthead but not D's own sticky version, where the masthead tucked away and left its row of sections pinned. In the bar, the logo sits at the left, the sections in the middle in the same italic, and the Case Study's link and the theme at the right, on the page's colour, over a hairline.
- **The bar keeps the Case Study's link and the theme.** On desktop the bar has the theme's switch. On a phone it has room only for the tray and the sections, so the theme becomes one button, which shows and is named for the theme it changes to ("Dark theme"). The Case Study's link stays in the masthead there. The author chose this over keeping both in the masthead only, and over a bar of two rows.
- **A soft shadow under the bar,** as well as the hairline, asked for after the bar was built.

Defaults, not asked:

- The bar is in the page only while the masthead is out of sight, so the page never has two logos, two Main navs or two theme switches. It slides down as it arrives (`@starting-style`), and not under reduced motion.
- Headings that stick to the top (the Ingredients search and kinds, What to make's two headings, the docs' sections) stop under the bar while it shows, through `--header-offset`. A shelf jumped to always leaves room for the bar, since the bar is there by the time it lands.
- A new screen opens at its top, with its masthead in view. Next.js brings only the new page's content into view, and on a phone, where the page scrolls above the basket bar, that had always left the header just above the screen; with a masthead it showed. Back and Forward, and links to a part of a page, keep their place.
- The theme's switches follow one another: choosing in one moves the other.
- On the narrowest phones (under 360px), the masthead's theme is one button too, and the bar's sections go down a size.
- The Case Study keeps its own header, with no bar.
- The switch moved from the window's top-right corner into the masthead's corner, at the page's edge, so the bar can hold it too.

## The rounds

| Round | What | Variants | Winner |
| --- | --- | --- | --- |
| 1 | The sticky header's layout | A Hairline bar · B Folds to the tray · C Island · D Menu masthead · E Tabs that step aside | D's masthead |
| 2 | What takes the masthead's place once it has gone | D1 One line · D2 Running head · D3 Menu pill · D4 Miniature, on the way back up · D5 Corner chip | D1 |

![Round 1, A: the header as it was, stuck, with a hairline once scrolled](0035-site-header/r1-a-desktop-light.png)
![Round 1, B: the name folds away and the tray stays](0035-site-header/r1-b-desktop-light.png)
![Round 1, C: the header gathers into a floating pill](0035-site-header/r1-c-desktop-light.png)
![Round 1, D: the masthead tucks away and its menu row stays](0035-site-header/r1-d-desktop-light.png)
![Round 1, E: tabs that slide away while reading down](0035-site-header/r1-e-desktop-light.png)
![Round 2, D1: one line](0035-site-header/r2-d1-desktop-light.png)
![Round 2, D2: a running head, the sections as small capitals](0035-site-header/r2-d2-desktop-light.png)
![Round 2, D3: a floating pill of the menu](0035-site-header/r2-d3-desktop-light.png)
![Round 2, D4: a miniature masthead, only on the way back up](0035-site-header/r2-d4-desktop-light.png)
![Round 2, D5: a chip in the corner that opens to the sections](0035-site-header/r2-d5-desktop-light.png)

## Rejected variants

- **A Hairline bar** kept the old header and only stuck it.
- **B Folds to the tray** folded the name away to leave the living tray as the home link.
- **C Island** gathered the header into a floating pill.
- **D's own sticky row** tucked the masthead away and pinned its rules and sections, with the tray fading in at their start. The author liked the masthead but not this.
- **E Tabs that step aside** set the sections as a tab track that slid away while reading down and came back on the way up.
- **D2 Running head** set the sections in small bold capitals at the right, like a book's running head.
- **D3 Menu pill** floated the tray and the sections in a pill, with no bar across the page.
- **D4 Miniature** showed nothing while reading down, and a small copy of the masthead on the way back up.
- **D5 Corner chip** left only a chip at the top left, the tray and the section you're in, which opened to the others.

## Code

- `src/app/site-header.tsx`: `SiteHeader`, the masthead and the bar, which shows once an `IntersectionObserver` sees the masthead gone; new screens open at the top.
- `src/app/theme-switch.tsx`: `useTheme`, shared by the switch and `ThemeToggle`, the one-button theme; each follows the other.
- `src/components/Logo.tsx`: `nameClassName`, so the bar can hide the name on a phone while it still names the link.
- `src/app/globals.css`: the masthead, the bar, the italic sections, and `--header-offset` and `--site-bar-height`; the sticky headings in `globals.css`, `SidebarLayout` and `Docs` stop under the bar.
- Tests: `e2e/header.spec.ts`, and the header's place in `home.spec.ts`, `theme.spec.ts`, `ingredients-list.spec.ts` and `combination.spec.ts`.
