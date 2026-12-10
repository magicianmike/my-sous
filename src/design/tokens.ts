/**
 * MySous's design tokens: the one source of every colour, type, spacing, radius, elevation,
 * motion and focus value. `themeCss()` turns them into CSS custom properties; dark is a swap of
 * the colour tokens, chosen by the device's setting unless the Cook picks a theme (see ./theme).
 */

export type Palette = {
  /** Page background. */
  bg: string;
  /** Cards and panels on the page. */
  surface: string;
  /** What floats above the page, such as the docked tray bar; lighter than `surface` in dark. */
  floating: string;
  /** Recessed areas, such as a segmented control's track. */
  sunk: string;
  /** Hairlines and dividers (decorative, not needed to see a control). */
  line: string;
  /** Body text, headings and links. */
  ink: string;
  /** Secondary text; also the border of controls, which must stand out from the page. */
  inkMuted: string;
  /** A link under the pointer; an Ingredient's link takes the Ingredient's own colour instead. */
  linkHover: string;
  /** Something that removes or undoes, under the pointer, such as the tray's bin. */
  danger: string;
  /** Behind guidance the Cook mustn't miss, such as food safety in a recipe's method. */
  caution: string;
  /** The rule beside `caution` guidance, and its label's ground. */
  cautionLine: string;
  /** Text on `cautionLine`, such as the "Food safety" label. */
  cautionInk: string;
  /** Primary actions. */
  accent: string;
  /** Text on `accent`. */
  accentInk: string;
  /** The focus ring. */
  focus: string;
  /** Where the reader is: the Case Study chapter being read, its text and the bar beside it. The bar's shape says so; this echoes it. */
  current: string;
};

export const palettes: Record<"light" | "dark", Palette> = {
  light: {
    bg: "#f8f7f2",
    surface: "#ffffff",
    floating: "#ffffff",
    sunk: "#efeee6",
    line: "#d6d8cd",
    ink: "#1f2620",
    inkMuted: "#4d574f",
    linkHover: "#2f6a3a",
    danger: "#b3261e",
    caution: "#fbefd3",
    cautionLine: "#c98a1b",
    cautionInk: "#1f2620",
    accent: "#1f2620",
    accentInk: "#ffffff",
    focus: "#1f2620",
    current: "#2f6a3a",
  },
  dark: {
    bg: "#121412",
    surface: "#1b1e1b",
    floating: "#2b302b",
    sunk: "#252925",
    line: "#343a35",
    ink: "#ebefe9",
    inkMuted: "#aab3ab",
    linkHover: "#9dd4a6",
    danger: "#ff8f85",
    caution: "#33291a",
    cautionLine: "#d9a03a",
    cautionInk: "#121412",
    accent: "#ebefe9",
    accentInk: "#121412",
    focus: "#ebefe9",
    current: "#9dd4a6",
  },
};

/** Every foreground/background pairing used for text; each must meet WCAG 2.2 AA (4.5:1). */
export const textPairings: [keyof Palette, keyof Palette][] = [
  ["ink", "bg"],
  ["ink", "surface"],
  ["ink", "floating"],
  ["ink", "sunk"],
  ["inkMuted", "bg"],
  ["inkMuted", "surface"],
  ["inkMuted", "floating"],
  ["inkMuted", "sunk"],
  ["linkHover", "bg"],
  ["linkHover", "surface"],
  ["linkHover", "floating"],
  ["linkHover", "sunk"],
  ["danger", "bg"],
  ["danger", "surface"],
  ["danger", "floating"],
  ["danger", "sunk"],
  ["ink", "caution"],
  ["inkMuted", "caution"],
  ["linkHover", "caution"],
  ["cautionInk", "cautionLine"],
  ["accentInk", "accent"],
  ["current", "bg"],
];

/** Pairings that make a control or its state visible; each must meet 3:1 (SC 1.4.11). */
export const nonTextPairings: [keyof Palette, keyof Palette][] = [
  ["inkMuted", "bg"],
  ["inkMuted", "surface"],
  ["focus", "bg"],
  ["focus", "surface"],
  ["focus", "sunk"],
  ["accent", "bg"],
  ["accent", "surface"],
  ["accent", "floating"],
  ["focus", "floating"],
  ["current", "bg"],
  ["focus", "caution"],
];

/** Every token that isn't a colour or a duration: type, spacing, sizes, radii, borders, shadows, easing. */
export const scales = {
  // Type sizes: Nunito for text, Fraunces for headings; a display heading scales with the window.
  "text-xs": "0.8125rem",
  "text-sm": "0.875rem",
  "text-base": "1.0625rem",
  "text-lg": "1.1875rem",
  "text-xl": "1.5rem",
  "text-2xl": "1.75rem",
  "text-display": "clamp(2.875rem, 2rem + 3vw, 4rem)",

  // The Case Study's sticky title: smaller than a display heading, since it stays on screen.
  "text-title": "clamp(1.875rem, 1.5rem + 1.25vw, 2.5rem)",

  // A heading set large, to open a screen of its own, as the open basket's is.
  "text-spread": "clamp(2rem, 5vw, 3.5rem)",

  // Line height: tight for headings, open for reading.
  "leading-tight": "1.1",
  "leading-body": "1.55",

  // Weights: regular text, display headings, bold labels, and the heaviest for the header's links and Home's cues.
  "weight-regular": "400",
  "weight-display": "600",
  "weight-bold": "700",
  "weight-heavy": "800",

  // Letter spacing: a little tighter for large headings, wider for small capitals.
  "tracking-tight": "-0.01em",
  "tracking-caps": "0.08em",

  // How far a link's underline sits below its text.
  "underline-offset": "3px",

  // Spacing, on a 4px rhythm.
  "space-1": "0.25rem",
  "space-2": "0.5rem",
  "space-3": "0.75rem",
  "space-4": "1rem",
  "space-5": "1.5rem",
  "space-6": "2rem",
  "space-7": "3rem",
  "space-8": "4rem",

  // A comfortable line of text, and the page's width: wider where columns sit side by side (an Ingredient and its
  // Pairings, a basket beside a board, documentation).
  "measure": "40rem",
  "page-width": "66rem",
  "page-width-wide": "78rem",

  // A sidebar beside a page's main column, as the basket is beside What to make's board.
  "sidebar-width": "22rem",

  // A list of sections beside documentation or the Case Study's text, on a wide screen.
  "chapter-nav-width": "14rem",

  // The Case Study's top row, where Back to MySous and the theme switch sit in the window's corners.
  "case-study-top-row": "3.5rem",

  // The Case Study's sticky title, so a chapter scrolled to lands below it. The title measures itself once the page
  // is live; this is its height on a wide screen until then.
  "case-study-title-height": "6rem",

  // How tall a sidebar layout's headings stand while they stay in view at the top of the window.
  "sticky-heads": "5.5rem",

  // The least a card in a grid takes before the grid drops a column: Case Study screenshots, Home's browse cards,
  // and the Dishes page's prints on their table.
  "shot-min-width": "18rem",
  "door-min": "16rem",
  "dish-card-min": "18rem",

  // A board's columns, side by side; narrower than this and the board scrolls across.
  "board-column-min": "14rem",

  // Borders: hairlines for decoration, a heavier line for controls.
  "border-hairline": "1px",
  "border-control": "2px",

  // Corners, from a checkbox's (any rounder and it reads as a radio) to a pill's.
  "radius-xs": "0.25rem",
  "radius-sm": "0.625rem",
  "radius-md": "0.875rem",
  "radius-lg": "1.25rem",
  "radius-pill": "999px",

  // Elevation: a card raised a little off the page, and what floats above it.
  "shadow-raised": "0 1px 3px rgb(0 0 0 / 0.12)",
  "shadow-floating": "0 10px 40px -8px rgb(0 0 0 / 0.35)",

  // Cast upward, by what's docked to the foot of the screen.
  "shadow-docked": "0 -8px 28px -4px rgb(0 0 0 / 0.4), 0 -1px 2px rgb(0 0 0 / 0.16)",

  // A print's shadow on the table, and deeper once it's picked up.
  "shadow-print": "0 1px 2px rgb(0 0 0 / 0.15), 0 14px 28px -14px rgb(0 0 0 / 0.45)",
  "shadow-print-lifted": "0 1px 2px rgb(0 0 0 / 0.15), 0 28px 44px -16px rgb(0 0 0 / 0.5)",

  // A small card in the hand, and a button set on a photo.
  "shadow-small": "0 2px 6px rgb(0 0 0 / 0.25)",

  // Darkens a photo under words set on it: from the left, where they start, and from the foot.
  "photo-shade": "linear-gradient(90deg, rgb(0 0 0 / 0.65), rgb(0 0 0 / 0.15) 70%), linear-gradient(transparent 50%, rgb(0 0 0 / 0.4))",

  // Dims and blurs the page behind a modal, and anything frosted over a photo.
  "scrim": "rgb(0 0 0 / 0.45)",
  "scrim-blur": "6px",

  // Touch targets: the smallest a tappable control may be, and a denser one for a precise pointer.
  "target": "2.75rem",
  "target-dense": "2rem",

  // A chip's height.
  "chip-height": "2rem",

  // The box a checkbox draws; the whole row around it is the target.
  "check-size": "1.25rem",

  // The focus ring: one width and offset everywhere.
  "focus-width": "3px",
  "focus-offset": "2px",

  // Ingredient marks: the drawing's plate, and the drawing on it, at each size.
  "mark-sm": "2.25rem",
  "mark-sm-drawing": "1.75rem",
  "mark-md": "4.25rem",
  "mark-md-drawing": "2.875rem",
  "mark-lg": "11rem",
  "mark-lg-drawing": "8rem",

  // Content images: the most a banner (an Ingredient's, a dish's header) stands.
  "hero-image-height": "24rem",

  // A photo banner across the top of a page: a strip, not a poster, so the page below stays in view.
  "banner-height": "clamp(9.5rem, 15vw, 12.5rem)",

  // The strip of tape that holds a print down.
  "tape-width": "4.5rem",
  "tape-height": "1.4rem",

  // The basket bar's hand of cards, fanned.
  "hand-width": "5.5rem",
  "hand-height": "3.5rem",
  "hand-card-width": "2.5rem",
  "hand-card-height": "3.25rem",

  // The basket's table: its widest, and the height its heading and action take, so all six places fit the screen
  // below them (less on a phone, least on a short one, where the cards stay big enough to read).
  "basket-table-width": "110rem",
  "basket-chrome": "17.5rem",
  "basket-chrome-phone": "15.5rem",
  "basket-chrome-short": "12rem",

  // The basket's one action, big enough to read as the way on, and a little less tall on a short phone.
  "cta-hero-height": "4.25rem",
  "cta-hero-height-short": "3.25rem",
  "cta-hero-width": "26rem",

  // Starter baskets: each a bundle of small prints, as many across as fit at the narrowest; each print, and how far
  // apart they fan.
  "starter-min": "13rem",
  "starter-stack-height": "8rem",
  "starter-card": "6rem",
  "starter-fan": "2.2rem",

  // The docked tray bar's height; the tray measures and sets it while the bar shows.
  "tray-dock-height": "0px",

  // How long a toast stays before it fades; not motion, so reduced motion keeps it.
  "toast-hold": "5s",

  // Easing: calm, for motion on first paint or on the thing that changed.
  "ease-out": "cubic-bezier(0.2, 0.7, 0.2, 1)",

  // A slight overshoot, for something arriving or lifting.
  "ease-overshoot": "cubic-bezier(0.34, 1.4, 0.64, 1)",

  // How small an arriving Ingredient starts before it grows in.
  "scale-arrive": "0.6",
};

/**
 * A print's colours: a polaroid's white border and what's written on it, the tape that holds it down, the
 * table it lies on, and words set over a photo. A print is the same in both themes, as a photo on a table is.
 */
export const prints = {
  /** A print's white border. */
  paper: "#fffdf8",
  /** Words written on a print. */
  paperInk: "#1f2620",
  /** Quieter words on a print, such as a card's label, and a control's edge on paper. */
  paperInkMuted: "#5a615a",
  /** Under the pointer, on paper. */
  paperSunk: "#efece4",
  /** Taking something away, on paper, such as Remove on a print: the light theme's danger, since paper stays light. */
  paperDanger: "#b3261e",
  /** A button set on a photo, frosted so the photo shows through. */
  paperGlass: "rgb(255 255 255 / 0.85)",
  /** The strip of tape that holds a print down. */
  tape: "rgb(240 230 200 / 0.75)",
  /** Linen: the page's colour with this thread through it, and a faint weave over it. */
  linenThread: "#c8b89a",
  /** Linen's weave: faint lines across and down. */
  weave: "rgb(0 0 0 / 0.018)",
  /** Words set on a photo, over its shade. */
  onPhoto: "#ffffff",
  /** Quieter words on a photo, such as a banner's line under its title. */
  onPhotoMuted: "rgb(255 255 255 / 0.88)",
  /** A small label over a photo, such as a banner's eyebrow. */
  onPhotoAccent: "#e9cf8b",
  /** A tag on a photo, such as what a banner pictures. */
  photoTag: "rgb(0 0 0 / 0.45)",
  /** A tag on a photo, under the pointer. */
  photoTagHover: "rgb(0 0 0 / 0.65)",
};

/** Text on a print that must meet AA, as `textPairings` do; the last colour is what it's on. */
export const printTextPairings: [keyof typeof prints, keyof typeof prints][] = [
  ["paperInk", "paper"],
  ["paperInkMuted", "paper"],
  ["paperInk", "paperSunk"],
  ["paperInkMuted", "paperSunk"],
  ["paperDanger", "paper"],
  ["paperDanger", "paperSunk"],
];

/** Motion durations; all become 0ms when the Cook asks for reduced motion. */
export const motion = {
  // A control's change under the pointer, such as a chip's fill.
  "motion-fast": "150ms",

  // Something small settling, such as a card's tape peeling off.
  "motion-base": "200ms",

  // Something moving across the screen, such as a print lifting or a sheet unfolding.
  "motion-slow": "400ms",

  // A page turning over, as onto the next dish: half lifting, half coming down.
  "motion-turn": "700ms",

  // A drawing drawing itself in, on an Ingredient's page.
  "motion-draw": "1400ms",

  // The gap between one thing arriving and the next, such as Pairing rows settling in.
  "motion-stagger": "45ms",
};

/**
 * How a drawn object shows depth, lit from the left as the app's photos are: shade on a hollow's near wall, and
 * under whatever stands on the page. On the dark page, shade in its light ink would glow, so the light catches a
 * hollow's far wall instead and nothing casts a shadow. Each is an opacity of the ink. The logo's tray uses them.
 * `outlineStrength` is how much of an Ingredient's stroke colour a small outline lets through: in light the deep
 * strokes read as dark rings at header size, so half; on the dark page the strokes are already light, so all.
 */
export const lighting: Record<"light" | "dark", Record<string, string>> = {
  light: { shadeNear: "0.22", shadeFar: "0", shadeCast: "0.16", outlineStrength: "0.55" },
  dark: { shadeNear: "0", shadeFar: "0.22", shadeCast: "0", outlineStrength: "1" },
};

const kebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const declarations = (tokens: Record<string, string>) =>
  Object.entries(tokens)
    .map(([key, value]) => `--${kebab(key)}: ${value};`)
    .join(" ");

/**
 * The tokens as CSS custom properties, for the document head. The dark palette applies under the
 * device's dark setting unless the Cook chose Light, and whenever they chose Dark (`data-theme`).
 */
export function themeCss(): string {
  // The dark theme for whatever `root` selects, its Ingredient colours included. Content images are
  // a little less bright in it, so a light one doesn't glare from a dark page.
  const dark = (root: string) =>
    `${root} { color-scheme: dark; ${declarations(palettes.dark)} ${declarations(lighting.dark)} --image-filter: brightness(0.85); } ${root} .hue { --wash: var(--wash-dark); --stroke: var(--stroke-dark); }`;
  return [
    `:root { color-scheme: light; ${declarations(palettes.light)} ${declarations(scales)} ${declarations(prints)} ${declarations(motion)} ${declarations(lighting.light)} --image-filter: none; }`,
    // An Ingredient's colours arrive as --wash-light, --wash-dark and so on (see hueStyle);
    // .hue picks the pair for the theme, so dark stays a token swap.
    `.hue { --wash: var(--wash-light); --stroke: var(--stroke-light); }`,
    // Dark when the device is, unless the Cook chose Light; and whenever they chose Dark.
    `@media (prefers-color-scheme: dark) { ${dark(':root:not([data-theme="light"])')} }`,
    dark(':root[data-theme="dark"]'),
    `@media (prefers-reduced-motion: reduce) { :root { ${declarations(
      Object.fromEntries(Object.keys(motion).map((key) => [key, "0ms"])),
    )} } }`,
  ].join("\n");
}

/** WCAG 2.2 contrast ratio between two six-digit hex colours. */
export function contrastRatio(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
