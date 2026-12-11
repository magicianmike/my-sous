import styles from "./BasketSpread.module.css";

/** Linen, as a table's cloth: the page's colour with a thread through it, and a faint weave. */
export const linenClass = () => styles.linen;

/**
 * A screen of its own for the basket: its heading, its table, then its one action, together in the middle.
 * It's a size container that tells a BasketTable inside how much of the screen its heading and action take,
 * so all six places show at once with no room left over.
 */
export function BasketSpread({
  heading,
  action,
  children,
}: {
  heading: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.spread}>
      <div className={styles.heading}>{heading}</div>
      {children}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}

/** The spread's one action, made big enough to read as the way on: add to a link's or button's class. */
export const spreadActionClass = () => styles.cta;
