import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { PhotoBanner } from "@/components/PhotoBanner";
import { IngredientLink } from "../ingredient-link";
import { getKitchen } from "../kitchen";
import { IngredientShelves } from "./ingredient-shelves";

export const metadata: Metadata = { title: "Ingredients" };

/** The Ingredient the banner shows. */
const PICTURED = "basil";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Every Ingredient, a shelf for each kind, under a banner that says how many there are; a search above narrows them. */
export default async function IngredientsPage() {
  const kitchen = await getKitchen();
  const pictured = kitchen.ingredient(PICTURED)!;
  return (
    <>
      <PhotoBanner
        photo={<Photo image={pictured.image} width={1600} priority noted />}
        eyebrow="Garde-manger"
        title="Ingredients"
        deck={`${plural(kitchen.ingredients().length, "ingredient")} · ${plural(kitchen.ingredientsByCategory().length, "kind")} · open one to see what pairs with it`}
        renderTag={(className) => (
          <IngredientLink ingredient={pictured} className={className}>
            Pictured: {pictured.name} →
          </IngredientLink>
        )}
      />
      <IngredientShelves />
    </>
  );
}
