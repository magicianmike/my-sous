import styles from "./DishParts.module.css";
import { IngredientMark, type IngredientLook } from "./IngredientMark";

export type DishPart<T extends IngredientLook = IngredientLook> = {
  id: string;
  /** What the part asks for, such as "an acid". */
  role: string;
  required: boolean;
  /** The Cook's own Ingredients in it. */
  yours: T[];
};

const joinWithAnd = new Intl.ListFormat("en", { type: "conjunction" });

/**
 * A dish's parts, as a print's back lists them: a dot for a part it needs, a ring for one it can do without, and the
 * Cook's own Ingredients' drawings, named, where their basket fills it. Set in a print's paper colours.
 */
export function DishParts<T extends IngredientLook>({ parts }: { parts: DishPart<T>[] }) {
  return (
    <ul className={styles.parts} aria-label="Parts">
      {parts.map(({ id, role, required, yours }) => (
        <li key={id} data-yours={yours.length > 0 || undefined}>
          {yours.length > 0 ? (
            <span className={styles.marks}>
              {yours.map((ingredient) => (
                <IngredientMark key={ingredient.id} ingredient={ingredient} size="sm" />
              ))}
            </span>
          ) : (
            <span className={styles.dot} data-optional={!required || undefined} aria-hidden="true" />
          )}
          <span>
            {role}
            {!required && <span className={styles.muted}> (optional)</span>}
            {yours.length > 0 && <span className={styles.muted}>: your {joinWithAnd.format(yours.map(({ name }) => name))}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
