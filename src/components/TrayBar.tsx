import { useArrivalClass } from "./arrivals";
import { BasketIcon } from "./BasketIcon";
import { buttonClass } from "./Button";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";
import { fanOf } from "./tilt";
import styles from "./TrayBar.module.css";

type Props<T extends IngredientPhotoLook> = {
  ingredients: T[];
  limit: number;
  /** Opens the full tray. */
  onOpen: () => void;
  openerRef?: React.Ref<HTMLButtonElement>;
  /** "See what to make", as a link the container provides. */
  action?: React.ReactNode;
};

/**
 * The basket at a glance, docked to the foot of the screen: a hand of its Ingredients' photos, fanned, beside its
 * name and count; it opens the full tray. Empty, it's an invitation to start one.
 */
export function TrayBar<T extends IngredientPhotoLook>({ ingredients, limit, onOpen, openerRef, action }: Props<T>) {
  const names = ingredients.map(({ name }) => name).join(", ");
  const fan = fanOf(ingredients.length);
  const arrivalClass = useArrivalClass(ingredients.map(({ id }) => id));
  if (ingredients.length === 0) {
    return (
      <div className={`${styles.bar} ${styles.empty}`}>
        <button ref={openerRef} type="button" className={styles.opener} aria-haspopup="dialog" onClick={onOpen}>
          <BasketIcon className={styles.icon} />
          <span className={styles.label}>
            <span className={styles.title}>Your basket is empty</span>
            <span className={styles.count}>Add up to {limit} Ingredients to see what they make.</span>
          </span>
        </button>
        <button type="button" className={buttonClass("primary")} aria-haspopup="dialog" onClick={onOpen}>
          Start a basket
        </button>
      </div>
    );
  }
  return (
    <div className={styles.bar}>
      <button
        ref={openerRef}
        type="button"
        className={styles.opener}
        aria-haspopup="dialog"
        // Starts with the visible text, so voice control can say what it sees; then the names.
        aria-label={`Your basket ${ingredients.length} of ${limit}: ${names}`}
        onClick={onOpen}
      >
        <span className={styles.hand} aria-hidden="true">
          {ingredients.map((ingredient, i) => (
            // The slot grows in when its Ingredient arrives; the card in it keeps its place in the fan.
            <span key={ingredient.id} className={[styles.slot, arrivalClass(ingredient.id)].filter(Boolean).join(" ")}>
              <span className={styles.card} style={{ "--fan": `${fan(i)}deg` } as React.CSSProperties}>
                <IngredientPhoto ingredient={ingredient} />
              </span>
            </span>
          ))}
        </span>
        <span className={styles.label}>
          <span className={styles.title}>Your basket</span>{" "}
          <span className={styles.count}>
            <b>{ingredients.length}</b> of {limit}
          </span>
        </span>
      </button>
      {action}
    </div>
  );
}
