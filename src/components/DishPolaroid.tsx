import styles from "./DishPolaroid.module.css";
import { Polaroid } from "./Polaroid";
import { tiltOf } from "./tilt";

type Props = {
  /** Gives the card its own tilt. */
  id: string;
  /** The dish's photo; a Photo. */
  photo: React.ReactNode;
  /** The dish's name, as a link to its page the container provides, with `className`: the whole card is its target. */
  renderName: (className: string) => React.ReactNode;
  /** Under the name: what it still needs, one tap each. Above the card's link, so each is its own target. */
  children?: React.ReactNode;
};

/**
 * A dish as a polaroid, taped down askew: its photo, its name in italics, and what it still needs. An Ingredient,
 * on the Ingredients page's shelves, takes the same print, with Add under its name.
 */
export function DishPolaroid({ id, photo, renderName, children }: Props) {
  return (
    <Polaroid as="article" tilt={tiltOf(id, 3)} className={styles.card}>
      <span className={styles.photo}>{photo}</span>
      {renderName(styles.name)}
      {children && <span className={styles.adds}>{children}</span>}
    </Polaroid>
  );
}
