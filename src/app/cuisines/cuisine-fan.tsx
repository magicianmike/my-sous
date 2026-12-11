import { IngredientPhoto } from "@/components/Photo";
import { fanOf } from "@/components/tilt";
import type { Ingredient } from "@/kitchen/kitchen";

/** Whether an Ingredient has a photo of its own, not one standing in. */
export const photographed = ({ image }: Ingredient) => !!image && image.made !== "placeholder";

/** Those with a photo of their own first, in the order given; the drawings stand in after. */
export const photosFirst = (ingredients: Ingredient[]) => [
  ...ingredients.filter(photographed),
  ...ingredients.filter((ingredient) => !photographed(ingredient)),
];

/**
 * A Cuisine's prints, fanned from their foot like a hand of cards: up to three of what it leans on, the first on
 * top. Decorative: what it leans on is named in words beside it. `large` heads a Cuisine's own page.
 */
export function CuisineFan({ ingredients, large = false }: { ingredients: Ingredient[]; large?: boolean }) {
  const fan = ingredients.slice(0, 3).reverse();
  const tilt = fanOf(fan.length, 9);
  return (
    <span className={`cuisine-fan ${large ? "cuisine-fan-large" : ""}`} aria-hidden="true">
      {fan.map((ingredient, i) => (
        <span key={ingredient.id} style={{ "--fan": `${tilt(i)}deg` } as React.CSSProperties}>
          <IngredientPhoto ingredient={ingredient} width={large ? 480 : 240} />
        </span>
      ))}
    </span>
  );
}
