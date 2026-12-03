import styles from "./BasketTable.module.css";
import { FlipCard } from "./FlipCard";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";
import { Polaroid } from "./Polaroid";
import { tiltOf } from "./tilt";

/** The place turned over to add one more, in `turned`. */
export const ADD_PLACE = "add";

type Props<T extends IngredientPhotoLook> = {
  ingredients: T[];
  limit: number;
  /**
   * "screen": every place in view at once, inside a BasketSpread, which says how much of the screen is left;
   * "column": sized by the column's width alone, for a page that scrolls.
   */
  fit: "screen" | "column";
  /** The id of the card turned over, ADD_PLACE for the place to add one, or null. */
  turned: string | null;
  onTurn: (id: string | null) => void;
  onRemove: (ingredient: T) => void;
  /** A card's back, which says more about its Ingredient: see CardBack. */
  renderBack: (ingredient: T) => React.ReactNode;
  /** The back of the place for one more: a way to add one without leaving. Shown only while it's turned over. */
  renderAdd: () => React.ReactNode;
};

/**
 * The basket as polaroids on a linen table: a print per Ingredient, each turning over to say more; then a place
 * to add one more, turning over to find one; then the places still free, up to the limit.
 */
export function BasketTable<T extends IngredientPhotoLook>({
  ingredients,
  limit,
  fit,
  turned,
  onTurn,
  onRemove,
  renderBack,
  renderAdd,
}: Props<T>) {
  const free = Math.max(limit - ingredients.length, 0);
  const place = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <div className={`${styles.table} ${styles[fit]}`}>
      <div className={styles.places}>
        <ul className={styles.prints} aria-label="In your basket">
          {ingredients.map((ingredient, i) => (
            <Polaroid
              key={ingredient.id}
              as="li"
              paper={false}
              tilt={tiltOf(ingredient.id)}
              lifted={turned === ingredient.id}
              className={styles.place}
              style={place(i)}
            >
              <FlipCard
                turned={turned === ingredient.id}
                onTurn={(over) => onTurn(over ? ingredient.id : null)}
                front={
                  <>
                    <IngredientPhoto ingredient={ingredient} />
                    <span className={styles.name}>{ingredient.name}</span>
                    <span className="visually-hidden">, turn over for more</span>
                  </>
                }
                back={renderBack(ingredient)}
              />
              <button type="button" className={styles.remove} onClick={() => onRemove(ingredient)}>
                <CloseIcon />
                <span className="visually-hidden">Remove {ingredient.name}</span>
              </button>
            </Polaroid>
          ))}
        </ul>
        {free > 0 && (
          <Polaroid
            paper={false}
            taped={turned === ADD_PLACE}
            lifted={turned === ADD_PLACE}
            className={styles.place}
            style={place(ingredients.length)}
          >
            <FlipCard
              place
              turned={turned === ADD_PLACE}
              onTurn={(over) => onTurn(over ? ADD_PLACE : null)}
              frontClassName={styles.add}
              front={
                <>
                  <span aria-hidden="true">+</span> Room for one more
                </>
              }
              back={turned === ADD_PLACE && renderAdd()}
            />
          </Polaroid>
        )}
        {Array.from({ length: Math.max(free - 1, 0) }, (_, i) => (
          <span key={i} className={`${styles.place} ${styles.free}`} style={place(ingredients.length + 1 + i)} />
        ))}
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
