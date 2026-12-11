import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";
import styles from "./StarterBaskets.module.css";

type Props<T extends IngredientPhotoLook> = {
  /** Ready-made baskets, each with how many dishes it makes. */
  baskets: { ingredients: T[]; dishes: number }[];
  onPick: (ingredients: T[]) => void;
  /** A way to start from scratch instead, as a link the container provides, with `linkClassName`. None where the page has its own. */
  renderBrowse?: (linkClassName: string) => React.ReactNode;
  /** Above the baskets, what they're for; none where a heading already says it. */
  lead?: string | null;
};

/** Where an empty basket starts: a few ready-made baskets, each a bundle of prints, one tap to fill it. */
export function StarterBaskets<T extends IngredientPhotoLook>({
  baskets,
  onPick,
  renderBrowse,
  lead = "Start from a basket, then make it yours.",
}: Props<T>) {
  return (
    <div className={styles.starters}>
      {lead && <p className={styles.lead}>{lead}</p>}
      <ul className={styles.bundles}>
        {baskets.map(({ ingredients, dishes }, i) => {
          const names = ingredients.map(({ name }) => name);
          return (
            <li key={names.join()} className={styles.bundle} style={{ "--i": i } as React.CSSProperties}>
              <button type="button" className={styles.button} onClick={() => onPick(ingredients)}>
                <span className={styles.stack} aria-hidden="true">
                  {ingredients.map((ingredient, j) => (
                    <span
                      key={ingredient.id}
                      className={styles.card}
                      style={{ "--j": j, "--n": ingredients.length } as React.CSSProperties}
                    >
                      <IngredientPhoto ingredient={ingredient} />
                    </span>
                  ))}
                </span>
                <span className={styles.names}>{names.join(" · ")}</span>
                <span className={styles.meta}>
                  Makes {dishes} {dishes === 1 ? "dish" : "dishes"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {renderBrowse?.(styles.browse)}
    </div>
  );
}
