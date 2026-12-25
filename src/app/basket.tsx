"use client";

import { useState } from "react";
import { BasketTable } from "@/components/BasketTable";
import { cardActionClass, CardBack } from "@/components/FlipCard";
import { IngredientPicker } from "@/components/IngredientPicker";
import { IngredientPrintPicker } from "@/components/IngredientPrintPicker";
import { StarterBaskets } from "@/components/StarterBaskets";
import { INGREDIENT_CATEGORY_HEADINGS } from "@/kitchen/categories";
import { COMBINATION_LIMIT, fillsNeeded, type Ingredient, type Kitchen } from "@/kitchen/kitchen";
import { CombinationLink, useCombination, useKitchen, withSearchParams } from "./combination";
import { IngredientLink } from "./ingredient-link";
import { notInMySous } from "./ingredient-search";

/** Ready-made baskets an empty one can start from, by Ingredient id. */
export const STARTER_BASKETS = [
  ["chicken-thigh", "garlic", "lemon"],
  ["ginger", "soy-sauce", "scallion", "garlic"],
  ["tomato", "basil", "garlic", "chile"],
  ["lamb", "mint", "yogurt", "cumin"],
];

/** What the place for one more calls its choices over a dish the basket doesn't make yet. */
export const FILLS_THIS_DISH = "Fills what this dish needs";

/** The Ingredients with the most Pairings, most first: where an empty basket might start. */
export function mostPaired(kitchen: Kitchen, count: number): Ingredient[] {
  return kitchen
    .ingredients()
    .map((ingredient) => ({ ingredient, pairings: kitchen.pairingsFor(ingredient.id).length }))
    .sort((a, b) => b.pairings - a.pairings)
    .slice(0, count)
    .map(({ ingredient }) => ingredient);
}

/**
 * The basket, from the URL, as polaroids on a table: each turns over to say more, and the place for one more
 * turns over to add one, so the Cook never leaves the basket to fill it. Over a dish (`formulaId`), what to add
 * leads with what fills the parts that dish still needs.
 */
export function KitchenBasketTable({
  fit,
  onRemove,
  formulaId,
}: {
  fit: React.ComponentProps<typeof BasketTable>["fit"];
  onRemove: (ingredient: Ingredient) => void;
  formulaId?: string;
}) {
  const { combination, add } = useCombination();
  const [turned, setTurned] = useState<string | null>(null);
  return (
    <BasketTable
      ingredients={combination.ingredients}
      limit={COMBINATION_LIMIT}
      fit={fit}
      turned={turned}
      onTurn={setTurned}
      onRemove={onRemove}
      renderBack={(ingredient) => (
        <CardBack
          label={INGREDIENT_CATEGORY_HEADINGS[ingredient.category]}
          title={ingredient.name}
          onTurnBack={() => setTurned(null)}
          action={
            <IngredientLink ingredient={ingredient} className={cardActionClass()}>
              Open page →
            </IngredientLink>
          }
        >
          <p>{ingredient.tip}</p>
          {ingredient.culturalContext && <p>{ingredient.culturalContext}</p>}
        </CardBack>
      )}
      renderAdd={(layout) => (
        <AddPicker
          layout={layout}
          basket={combination.ingredients}
          formulaId={formulaId}
          onAdd={(ingredient) => {
            add(ingredient);
            setTurned(null);
          }}
          onCancel={() => setTurned(null)}
        />
      )}
    />
  );
}

/**
 * What pairs with the basket, or, once something's typed, what matches; with nothing in, what pairs most.
 * Over a dish that the basket doesn't make yet, what fills the parts it still needs comes before all of these.
 */
function AddPicker({
  layout,
  basket,
  formulaId,
  onAdd,
  onCancel,
}: {
  /** On the back of the place for one more, or, where that's too small, in a popover hung from it, as a grid of prints. */
  layout: "card" | "popover";
  basket: Ingredient[];
  /** The dish the basket is shown over, if any. */
  formulaId?: string;
  onAdd: (ingredient: Ingredient) => void;
  onCancel: () => void;
}) {
  const { kitchen } = useKitchen();
  const [query, setQuery] = useState("");
  const inBasket = new Set(basket.map(({ id }) => id));
  const typed = query.trim();
  const forDish = formulaId && !typed ? fillsNeeded(kitchen.suggestion(formulaId, basket)!) : [];
  const choices = (
    typed
      ? kitchen.search(typed)
      : forDish.length > 0
        ? forDish
        : basket.length === 0
          ? mostPaired(kitchen, 8)
          : kitchen.couldAdd(basket).map(({ ingredient }) => ingredient)
  )
    .filter(({ id }) => !inBasket.has(id))
    .slice(0, 8);
  const label = typed
    ? "Matches"
    : forDish.length > 0
      ? FILLS_THIS_DISH
      : basket.length > 0
        ? "Pairs well with your basket"
        : "Pairs with the most";
  const none = typed ? notInMySous(typed) : "Type to find one.";
  const renderBrowse = (className: string) => (
    <CombinationLink href="/ingredients" className={className}>
      Browse all →
    </CombinationLink>
  );
  if (layout === "popover") {
    return (
      <IngredientPrintPicker query={query} onQuery={setQuery} choices={choices} label={label} none={none} onPick={onAdd} renderBrowse={renderBrowse} />
    );
  }
  return (
    <IngredientPicker
      query={query}
      onQuery={setQuery}
      choices={choices}
      label={label}
      none={none}
      onPick={onAdd}
      onCancel={onCancel}
      renderBrowse={renderBrowse}
    />
  );
}

/** The starter baskets, each with how many dishes it makes. */
function useStarterBaskets() {
  const { kitchen } = useKitchen();
  return STARTER_BASKETS.map((ids) => kitchen.combination(ids).ingredients)
    .filter((ingredients) => ingredients.length > 0)
    .map((ingredients) => ({ ingredients, dishes: kitchen.suggest(ingredients).length }));
}

const browseEveryIngredient = (className: string) => (
  <CombinationLink href="/ingredients" className={className}>
    Or start from scratch: browse every Ingredient →
  </CombinationLink>
);

/** An empty basket's starters, each filling the basket in one tap, which stays open. */
export function KitchenStarterBaskets() {
  const { fill } = useCombination();
  return <StarterBaskets baskets={useStarterBaskets()} onPick={fill} renderBrowse={browseEveryIngredient} />;
}

/**
 * The starters on a page of their own rather than in the open basket, as Home has them under its own heading: the
 * baskets alone, each filling the basket and going on to What to make with it. Once the page can read the basket
 * from the URL; until then, shown, but with nothing to do yet.
 */
export const PageStarterBaskets = withSearchParams(
  function PageStarterBaskets() {
    const { fill } = useCombination();
    return <StarterBaskets baskets={useStarterBaskets()} onPick={(ingredients) => fill(ingredients, "/suggestions")} lead={null} />;
  },
  function StarterBasketsLoading() {
    return <StarterBaskets baskets={useStarterBaskets()} onPick={() => {}} lead={null} />;
  },
);
