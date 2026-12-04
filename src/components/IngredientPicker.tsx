import { useEffect, useRef } from "react";
import { cardActionClass, CardBack } from "./FlipCard";
import styles from "./IngredientPicker.module.css";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";

type Props<T extends IngredientPhotoLook> = {
  query: string;
  onQuery: (query: string) => void;
  /** What to pick from: what pairs with the basket, or, once something's typed, what matches. */
  choices: T[];
  /** What the choices are, as the card's label and the list's name: "Pairs well", "Matches". */
  label: string;
  /** A label in the kitchen's own words to show in place of `label`, as "Crème de la crème" for what pairs best; the list keeps `label`. */
  eyebrow?: string;
  /** Said when there are no choices, such as that nothing by that name is in MySous. */
  none: string;
  onPick: (ingredient: T) => void;
  /** Turns the card face up again, as Escape does with nothing typed. */
  onCancel: () => void;
  /** A way to every Ingredient, as a link the container provides, with `linkClassName`. */
  renderBrowse: (linkClassName: string) => React.ReactNode;
};

/**
 * Add an Ingredient without leaving the basket, on the back of the place for one more: a search, and a short list
 * to pick from. Enter picks the first; Escape clears what's typed, then turns the card back rather than closing
 * what it's in.
 */
export function IngredientPicker<T extends IngredientPhotoLook>({
  query,
  onQuery,
  choices,
  label,
  eyebrow,
  none,
  onPick,
  onCancel,
  renderBrowse,
}: Props<T>) {
  const input = useRef<HTMLInputElement>(null);
  // Focus moves in once the card has turned.
  useEffect(() => {
    const timer = setTimeout(() => input.current?.focus({ preventScroll: true }), 350);
    return () => clearTimeout(timer);
  }, []);
  return (
    <CardBack label={eyebrow ?? label} onTurnBack={onCancel} action={renderBrowse(cardActionClass())}>
      <input
        ref={input}
        className={styles.search}
        type="search"
        placeholder="Find an ingredient"
        aria-label="Find an ingredient"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && choices[0]) onPick(choices[0]);
          if (event.key === "Escape") {
            event.preventDefault();
            if (query) onQuery("");
            else onCancel();
          }
        }}
      />
      <ul className={styles.choices} aria-label={label}>
        {choices.map((ingredient) => (
          <li key={ingredient.id}>
            <button type="button" className={styles.choice} onClick={() => onPick(ingredient)}>
              <IngredientPhoto ingredient={ingredient} width={480} className={styles.thumb} />
              <span className={styles.name}>
                <span className="visually-hidden">Add </span>
                {ingredient.name}
                <span className="visually-hidden"> to your basket</span>
              </span>
              <span aria-hidden="true">+</span>
            </button>
          </li>
        ))}
        {choices.length === 0 && <li className={styles.none}>{none}</li>}
      </ul>
    </CardBack>
  );
}
