"use client";

import { useArrivalClass } from "./arrivals";
import { hueStyle, type IngredientColour, type IngredientLook } from "./IngredientMark";
import styles from "./Logo.module.css";

/** The basket's six places on the tray, in the order they fill: the top row, then the bottom, left to right. */
const PLACES = [0, 1].flatMap((row) => [0, 1, 2].map((column) => [29 + column * 21, 28 + row * 44] as const));
const BOWL = 8;
const LINE = 3.6;

/**
 * The part of a circle that another, offset by (dx, dy), doesn't cover: a crescent along the circle's edge
 * facing away from the offset, as shade lies along a hollow's wall.
 */
export function crescent(cx: number, cy: number, r: number, dx: number, dy: number, r2: number): string {
  const d = Math.hypot(dx, dy);
  const a = (r * r - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(r * r - a * a);
  const [ux, uy] = [dx / d, dy / d];
  const [bx, by] = [cx + a * ux, cy + a * uy];
  const p1 = [bx - h * uy, by + h * ux].map((n) => n.toFixed(2));
  const p2 = [bx + h * uy, by - h * ux].map((n) => n.toFixed(2));
  return `M${p1[0]} ${p1[1]} A${r} ${r} 0 1 1 ${p2[0]} ${p2[1]} A${r2} ${r2} 0 0 0 ${p1[0]} ${p1[1]}Z`;
}

type Props = {
  /** What's in the basket, in the order it was added; the first six fill the tray. */
  ingredients: Pick<IngredientLook, "id" | "colour">[];
  /** The knife's handle takes an Ingredient's colours, as a bowl does: cumin's, for wood. Without it, it's ink. */
  handle?: IngredientColour;
};

/**
 * The chef's knife across the tray between its rows, its handle out over the rim to the left (journal 0036). Its
 * blade is the page's colour, so the tray's lines don't show through, with a bevel along its edge like the rim.
 */
function Knife({ handle }: { handle?: IngredientColour }) {
  return (
    <g transform="translate(2 50)">
      <path
        className={styles.blade}
        d="M27.6 -6 L63.23 -6 Q76.86 -5.52 80 -1.68 Q69.52 6 53.8 6 L27.6 6 Z"
        strokeWidth={LINE}
      />
      <path className={styles.bevel} d="M29.7 2.4 L53.8 2.4 Q68.47 2.4 76.33 -1.68" strokeWidth={LINE / 2} />
      <rect
        className={handle ? `hue ${styles.handle}` : styles.handle}
        style={handle && hueStyle(handle)}
        y="-5.52"
        width="24"
        height="7.2"
        rx="3.6"
      />
      <circle className={styles.rivet} cx="7.2" cy="-1.92" r="0.9" />
      <circle className={styles.rivet} cx="14.88" cy="-1.92" r="0.9" />
      <rect className={styles.bolster} x="23.2" y="-6" width="4.56" height="8.64" rx="0.72" />
    </g>
  );
}

/**
 * MySous's mark: the basket as a tray of six, with a chef's knife across it between the rows. Each Ingredient in it
 * fills a bowl in its own colour, in the order it was added, and one added after first paint grows in; the places
 * still empty are wells. Lit from the left, as the app's photos are (see the depth tokens). Decorative: the name
 * beside it says what it is.
 */
export function LogoTray({ ingredients, handle }: Props) {
  const arriving = useArrivalClass(ingredients.map(({ id }) => id));
  return (
    <svg className={styles.tray} viewBox="1 8 92 84" aria-hidden="true" focusable="false">
      <rect x="10" y="10" width="80" height="80" rx="16" className={styles.edge} strokeWidth={LINE} />
      <rect x="15.5" y="15.5" width="69" height="69" rx="11" className={styles.rim} strokeWidth={LINE / 2} />
      {PLACES.map(([x, y], i) => {
        const ingredient = ingredients[i];
        if (!ingredient)
          return (
            <g key={`well-${i}`} className={styles.well}>
              <path className={styles.near} d={crescent(x, y, BOWL, 3, 3.4, 8.2)} />
              <path className={styles.far} d={crescent(x, y, BOWL, -3, -3.4, 8.2)} />
              <circle cx={x} cy={y} r={BOWL} strokeWidth={LINE * 0.6} />
            </g>
          );
        return (
          <g
            key={ingredient.id}
            className={["hue", styles.bowl, arriving(ingredient.id)].filter(Boolean).join(" ")}
            style={hueStyle(ingredient.colour)}
          >
            <circle className={styles.shadow} cx={x + 1.8} cy={y + 2.2} r={BOWL + 0.4} />
            <circle cx={x} cy={y} r={BOWL} strokeWidth={LINE} />
          </g>
        );
      })}
      <Knife handle={handle} />
    </svg>
  );
}

type LogoProps = Props & {
  /** A class for the name, for a container that hides it where there's no room; the name still names the logo. */
  nameClassName?: string;
};

/** The logo: the tray, the height of the name's capitals, beside "MySous". Its name is the word, whatever the tray holds. */
export function Logo({ ingredients, handle, nameClassName }: LogoProps) {
  return (
    <span className={styles.logo}>
      <LogoTray ingredients={ingredients} handle={handle} />
      <span className={[styles.name, nameClassName].filter(Boolean).join(" ")}>MySous</span>
    </span>
  );
}
