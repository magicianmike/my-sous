"use client";

import { useArrivalClass } from "./arrivals";
import { hueStyle, type IngredientLook } from "./IngredientMark";
import styles from "./Logo.module.css";

/** The basket's six places on the tray, in the order they fill: the top row, then the bottom, left to right. */
const PLACES = [0, 1].flatMap((row) => [0, 1, 2].map((column) => [29 + column * 21, 37 + row * 26] as const));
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
};

/**
 * MySous's mark: the basket as a tray of six. Each Ingredient in it fills a bowl in its own colour, in the order
 * it was added, and one added after first paint grows in; the places still empty are wells. Lit from the left, as
 * the app's photos are (see the depth tokens). Decorative: the name beside it says what it is.
 */
export function LogoTray({ ingredients }: Props) {
  const arriving = useArrivalClass(ingredients.map(({ id }) => id));
  return (
    <svg className={styles.tray} viewBox="8 16 84 68" aria-hidden="true" focusable="false">
      <rect x="10" y="18" width="80" height="64" rx="16" className={styles.edge} strokeWidth={LINE} />
      <rect x="15.5" y="23.5" width="69" height="53" rx="11" className={styles.rim} strokeWidth={LINE / 2} />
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
    </svg>
  );
}

type LogoProps = Props & {
  /** A class for the name, for a container that hides it where there's no room; the name still names the logo. */
  nameClassName?: string;
};

/** The logo: the tray, the height of the name's capitals, beside "MySous". Its name is the word, whatever the tray holds. */
export function Logo({ ingredients, nameClassName }: LogoProps) {
  return (
    <span className={styles.logo}>
      <LogoTray ingredients={ingredients} />
      <span className={[styles.name, nameClassName].filter(Boolean).join(" ")}>MySous</span>
    </span>
  );
}
