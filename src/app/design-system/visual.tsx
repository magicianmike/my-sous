import { getKitchen } from "../kitchen";
import { ClientVisual, type VisualData, type VisualName } from "./visuals";

/** A rule of the design system, shown as it renders: real components with real Ingredients, from props alone. */
export async function Visual({ of }: { of: VisualName }) {
  const kitchen = await getKitchen();
  const ingredients = ["lemon", "garlic", "basil"].flatMap((id) => {
    const ingredient = kitchen.ingredient(id);
    return ingredient ? [{ id, name: ingredient.name, colour: ingredient.colour, drawing: ingredient.drawing, image: ingredient.image }] : [];
  });
  const [best] = kitchen.suggest(kitchen.combination(["chicken-thigh", "garlic", "lemon"]).ingredients);
  const data: VisualData = {
    ingredients,
    handle: kitchen.ingredient("cumin")?.colour,
    dish: { id: best.formula.id, name: best.formula.name, image: kitchen.dishImage(best)?.image },
  };
  return <ClientVisual of={of} data={data} />;
}
