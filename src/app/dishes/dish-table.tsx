"use client";

import { useState } from "react";
import { DishParts } from "@/components/DishParts";
import { DishTable, type DishLook } from "@/components/DishTable";
import { cardActionClass, CardBack } from "@/components/FlipCard";
import { linenClass } from "@/components/BasketSpread";
import { SegmentedControl } from "@/components/SegmentedControl";
import { isCooksOwn, type Formula, type Ingredient, type Recipe, type Suggestion } from "@/kitchen/kitchen";
import { CombinationLink, useCombination, useKitchen, withSearchParams } from "../combination";
import { sortDishes, type DishSort } from "./sort";

const SORTS: { value: DishSort; label: string; said: string }[] = [
  { value: "listed", label: "As listed", said: "as listed" },
  { value: "time", label: "Quickest", said: "quickest first" },
  { value: "parts", label: "Fewest parts", said: "fewest parts needed first" },
];

type Dish = DishLook & { formula: Formula; recipe?: Recipe; forBasket?: Suggestion; minutes?: number; partsNeeded: number };

/**
 * Every dish as a print on linen, turning over to show its parts and which the basket fills, sorted as the Cook
 * chooses. Read from the URL in the browser; until then, the dishes as written, with no basket.
 */
export const KitchenDishTable = withSearchParams(
  function KitchenDishTableWithBasket() {
    const { combination } = useCombination();
    return <Dishes basket={combination.ingredients} />;
  },
  () => <Dishes basket={[]} />,
);

function Dishes({ basket }: { basket: Ingredient[] }) {
  const { kitchen, announce } = useKitchen();
  const [sort, setSort] = useState<DishSort>("listed");
  const [turned, setTurned] = useState<string | null>(null);

  const dishes: Dish[] = kitchen.formulas().map((formula) => {
    // The dish as written: its picture and recipe, before the basket changes anything.
    const asWritten = kitchen.suggestion(formula.id, [])!;
    const recipe = kitchen.recipe(asWritten);
    const forBasket = basket.length > 0 ? kitchen.suggestion(formula.id, basket) : undefined;
    // With a basket, the parts it leaves empty; without one, every part the dish needs.
    const partsNeeded = forBasket?.needs.length ?? formula.slots.filter(({ required }) => required).length;
    const parts = forBasket ? (partsNeeded === 0 ? "Ready" : `needs ${partsNeeded} more`) : `${partsNeeded} parts needed`;
    return {
      id: formula.id,
      name: formula.name,
      image: kitchen.dishImage(asWritten)?.image,
      facts: [...(recipe ? [{ key: "time", text: `${recipe.time.total} min` }] : []), { key: "parts", text: parts }],
      formula,
      recipe,
      forBasket,
      minutes: recipe?.time.total,
      partsNeeded,
    };
  });

  return (
    <>
      <div className="dish-table-bar">
        <p className="lede">Turn a dish over to see its parts, and which ones your basket fills.</p>
        <div className="dish-table-sort">
          <span className="dish-table-sort-label" aria-hidden="true">
            Sort
          </span>
          <SegmentedControl
            label="Sort dishes"
            options={SORTS}
            value={sort}
            onChange={(next) => {
              setSort(next);
              announce(`Dishes sorted ${SORTS.find(({ value }) => value === next)!.said}.`);
            }}
          />
        </div>
      </div>
      <div className={`dish-table ${linenClass()}`}>
        <DishTable
          label="Dishes"
          dishes={sortDishes(dishes, sort)}
          turned={turned}
          onTurn={setTurned}
          emphasis={sort === "time" ? "time" : sort === "parts" ? "parts" : undefined}
          renderBack={(dish) => <DishBack dish={dish} onTurnBack={() => setTurned(null)} />}
        />
      </div>
    </>
  );
}

/** A dish's back: how long it takes and whom it serves, what it is, its parts, and the way to its recipe. */
function DishBack({ dish: { formula, recipe, forBasket }, onTurnBack }: { dish: Dish; onTurnBack: () => void }) {
  const yours = new Map(
    (forBasket?.slots ?? []).map(({ slot, fills }) => [
      slot.id,
      fills.filter(({ source }) => isCooksOwn(source)).map(({ ingredient }) => ingredient),
    ]),
  );
  return (
    <CardBack
      label={recipe ? `${recipe.time.total} min · serves ${recipe.serves}` : "Dish"}
      title={formula.name}
      onTurnBack={onTurnBack}
      action={
        <CombinationLink href={`/formulas/${formula.id}`} className={cardActionClass()}>
          Open the recipe →
        </CombinationLink>
      }
    >
      <p>{formula.description}</p>
      <DishParts
        parts={formula.slots.map(({ id, role, required }) => ({ id, role, required, yours: yours.get(id) ?? [] }))}
      />
    </CardBack>
  );
}
