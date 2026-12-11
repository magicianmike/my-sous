"use client";

import { AddChip } from "@/components/AddChip";
import { DishPolaroid } from "@/components/DishPolaroid";
import { Photo } from "@/components/Photo";
import { ReadinessBoard } from "@/components/ReadinessBoard";
import type { Suggestion } from "@/kitchen/kitchen";
import { CombinationLink, useCombination, useKitchen } from "../combination";
import { partsOf } from "./suggestion-card";

/** Ready first, then those needing one more, then the rest. */
export function byReadiness(suggestions: Suggestion[]) {
  return {
    ready: suggestions.filter(({ needs }) => needs.length === 0),
    one: suggestions.filter(({ needs }) => needs.length === 1),
    more: suggestions.filter(({ needs }) => needs.length > 1),
  };
}

/** The Suggestions as a board, in columns by how close each is; each one tap from closer. */
export function SuggestionBoard({ suggestions }: { suggestions: Suggestion[] }) {
  const { ready, one, more } = byReadiness(suggestions);
  return (
    <ReadinessBoard
      columns={[
        { id: "board-ready", title: "Ready now", hint: "Your basket covers every part.", items: ready },
        { id: "board-one", title: "One away", hint: "Add one Ingredient.", items: one },
        { id: "board-more", title: "A few away", hint: "Worth a shop.", items: more },
      ]}
      itemKey={({ formula }) => formula.id}
      renderItem={(suggestion) => <DishCard suggestion={suggestion} />}
    />
  );
}

/** A dish as a polaroid: its photo, its name, and each Ingredient it still needs, one tap to add. */
function DishCard({ suggestion }: { suggestion: Suggestion }) {
  const { kitchen } = useKitchen();
  const { combination, add } = useCombination();
  const inBasket = new Set(combination.ingredients.map(({ id }) => id));
  const toAdd = partsOf(suggestion).suggested.filter(({ id }) => !inBasket.has(id));
  return (
    <DishPolaroid
      id={suggestion.formula.id}
      photo={<Photo image={kitchen.dishImage(suggestion)?.image} width={480} noted />}
      renderName={(className) => <DishLink suggestion={suggestion} className={className} />}
    >
      {toAdd.length > 0 && toAdd.map((ingredient) => <AddChip key={ingredient.id} ingredient={ingredient} onAdd={() => add(ingredient)} />)}
    </DishPolaroid>
  );
}

/** A link to a Suggestion's Formula, its basket kept. */
export function DishLink({ suggestion, className, children }: { suggestion: Suggestion; className?: string; children?: React.ReactNode }) {
  return (
    <CombinationLink href={`/formulas/${suggestion.formula.id}`} className={className}>
      {children ?? suggestion.formula.name}
    </CombinationLink>
  );
}
