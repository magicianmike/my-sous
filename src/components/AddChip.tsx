import styles from "./AddChip.module.css";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";

/** One tap to put an Ingredient something needs into the basket: dashed, since it isn't in yet. */
export function AddChip({ ingredient, onAdd }: { ingredient: IngredientPhotoLook; onAdd: () => void }) {
  return (
    <button type="button" className={styles.chip} onClick={onAdd}>
      <IngredientPhoto ingredient={ingredient} width={480} className={styles.photo} />
      <span aria-hidden="true">+</span>
      <span>
        <span className="visually-hidden">Add </span>
        {ingredient.name}
        <span className="visually-hidden"> to your basket</span>
      </span>
    </button>
  );
}
