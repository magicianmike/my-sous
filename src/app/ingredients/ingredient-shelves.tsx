"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { linenClass } from "@/components/BasketSpread";
import { DishPolaroid } from "@/components/DishPolaroid";
import { FilterField } from "@/components/FilterField";
import { IngredientPhoto } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { INGREDIENT_CATEGORY_ROLES } from "@/kitchen/categories";
import type { Ingredient } from "@/kitchen/kitchen";
import { AddToCombination, useCombination, useKitchen, withSearchParams } from "../combination";
import { IngredientLink } from "../ingredient-link";
import { FIND_AN_INGREDIENT, notInMySous } from "../ingredient-search";

/**
 * Every Ingredient, a shelf for each kind, headed by what that kind does in a dish: a row of prints on linen that
 * scrolls sideways, so every kind is a glance down the page. A search above narrows the shelves in place, leaving out kinds with nothing that
 * matches; Enter opens the one Ingredient that matches.
 */
export const IngredientShelves = withSearchParams(
  function IngredientShelves() {
    const { kitchen } = useKitchen();
    const { href } = useCombination();
    const router = useRouter();
    const [query, setQuery] = useState("");
    const typed = query.trim();
    const matches = typed ? kitchen.search(typed) : undefined;
    return (
      <Shelves
        field={
          <FilterField
            label={FIND_AN_INGREDIENT}
            value={query}
            onChange={setQuery}
            onEnter={() => matches?.length === 1 && router.push(href(`/ingredients/${matches[0].id}`))}
            status={
              !matches
                ? ""
                : matches.length === 0
                  ? notInMySous(typed)
                  : `${matches.length} ${matches.length === 1 ? "ingredient matches" : "ingredients match"}.`
            }
            hint={matches?.length === 0 && "Try another spelling, or clear the search to see every ingredient."}
          />
        }
        matching={matches}
      />
    );
  },
  // Before the browser takes over, every shelf, under the same field, disabled so nothing typed is lost.
  function IngredientShelvesLoading() {
    return <Shelves field={<FilterField label={FIND_AN_INGREDIENT} value="" onChange={() => {}} status="" disabled />} />;
  },
);

/** The search, then a shelf for each kind with any Ingredients `matching`, when given, each with only those. */
function Shelves({ field, matching }: { field: React.ReactNode; matching?: Ingredient[] }) {
  const { kitchen } = useKitchen();
  const groups = kitchen
    .ingredientsByCategory()
    .map((group) => ({ ...group, ingredients: group.ingredients.filter((i) => !matching || matching.includes(i)) }))
    .filter(({ ingredients }) => ingredients.length > 0);
  return (
    <div className="ingredient-shelves">
      <div className="ingredient-shelves-field">{field}</div>
      {groups.map(({ category, heading, ingredients }) => (
        <section key={category} aria-labelledby={`category-${category}`}>
          <SectionHeading
            id={`category-${category}`}
            eyebrow={INGREDIENT_CATEGORY_ROLES[category]}
            title={heading}
            count={ingredients.length}
          />
          <ul className={`ingredient-shelf ${linenClass()}`}>
            {ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                <DishPolaroid
                  id={ingredient.id}
                  photo={<IngredientPhoto ingredient={ingredient} width={480} noted />}
                  renderName={(className) => <IngredientLink ingredient={ingredient} className={className} />}
                >
                  <span className="shelf-add">
                    <AddToCombination ingredientId={ingredient.id} emphasis="secondary" />
                  </span>
                </DishPolaroid>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
