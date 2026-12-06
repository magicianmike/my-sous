import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { SprigIcon } from "@/components/SprigIcon";
import { getKitchen } from "../kitchen";
import { IngredientShelves } from "./ingredient-shelves";

export const metadata: Metadata = { title: "Ingredients" };

/**
 * Every Ingredient, a shelf for each kind, under the Dishes page's heading; a search above narrows them.
 */
export default async function IngredientsPage() {
  const kitchen = await getKitchen();
  const kinds = kitchen.ingredientsByCategory().length;
  return (
    <div className="index-page">
      <SectionHeading
        id="ingredients-heading"
        eyebrow="Garde-manger"
        title="Ingredients"
        Icon={SprigIcon}
        size="page"
        aside={`${kinds} kinds, on a shelf each. Open one to see what goes with it.`}
        level={1}
      />
      <IngredientShelves />
    </div>
  );
}
