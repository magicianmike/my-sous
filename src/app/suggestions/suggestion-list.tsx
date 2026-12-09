"use client";

import { useEffect, useRef } from "react";
import { BasketIcon } from "@/components/BasketIcon";
import { linenClass } from "@/components/BasketSpread";
import { buttonClass } from "@/components/Button";
import { EmptyMark } from "@/components/EmptyMark";
import { ListRow } from "@/components/ListRow";
import { SectionHeading } from "@/components/SectionHeading";
import { SidebarLayout } from "@/components/SidebarLayout";
import { COMBINATION_LIMIT, inSentence, joinWithAnd, type Ingredient } from "@/kitchen/kitchen";
import { KitchenBasketTable } from "../basket";
import { AddToCombination, CombinationLink, useCombination, useKitchen, withSearchParams } from "../combination";
import { PanIcon } from "../combination-tray";
import { IngredientLink, IngredientMarkLink } from "../ingredient-link";
import { SuggestionBoard } from "./suggestion-board";

export const SuggestionList = withSearchParams(
  function SuggestionList() {
    const { kitchen } = useKitchen();
    const { combination, remove } = useCombination();
    const combinationHeading = useRef<HTMLHeadingElement>(null);
    const emptyHeading = useRef<HTMLHeadingElement>(null);
    // Removing the last Ingredient takes its heading away, so focus moves to what replaces it.
    const removedLast = useRef(false);
    const empty = combination.ingredients.length === 0;
    useEffect(() => {
      if (empty && removedLast.current) emptyHeading.current?.focus();
      removedLast.current = false;
    }, [empty]);
    if (empty) {
      return (
        <section className="nothing-yet" aria-labelledby="nothing-yet-heading">
          <span className="nothing-yet-marks" aria-hidden="true">
            {Array.from({ length: COMBINATION_LIMIT }, (_, i) => (
              <EmptyMark key={i} />
            ))}
          </span>
          <h2 id="nothing-yet-heading" ref={emptyHeading} tabIndex={-1}>
            Nothing to suggest yet
          </h2>
          <p>Add an Ingredient or two to your basket, and MySous suggests what to make with them.</p>
          {combination.unknown.length > 0 && (
            <p className="muted">
              Some Ingredients in this link aren&rsquo;t in MySous yet, so they&rsquo;re left out:{" "}
              {combination.unknown.join(", ")}.
            </p>
          )}
          <CombinationLink href="/" className={buttonClass("primary")}>
            Find an Ingredient
          </CombinationLink>
        </section>
      );
    }

    const suggestions = kitchen.suggest(combination.ingredients);
    // Here the basket sits beside the Suggestions, in place of the tray, as the open tray shows it.
    return (
      <SidebarLayout
        className="suggestions-board"
        aside={{
          labelledBy: "combination-heading",
          heading: (
            <SectionHeading
              id="combination-heading"
              eyebrow="Mise en place"
              title="Your basket"
              Icon={BasketIcon}
              count={combination.ingredients.length}
              limit={COMBINATION_LIMIT}
              titleRef={combinationHeading}
            />
          ),
          body: (
            <div className={`suggestions-basket ${linenClass()}`}>
              {combination.unknown.length > 0 && (
                <p className="muted">
                  Some Ingredients in this link aren&rsquo;t in MySous yet, so they&rsquo;re left out:{" "}
                  {combination.unknown.join(", ")}.
                </p>
              )}
              {combination.overLimit.length > 0 && (
                <p className="muted">
                  A basket holds up to {COMBINATION_LIMIT} Ingredients, so these are left out:{" "}
                  {combination.overLimit.map(({ name }) => name).join(", ")}.
                </p>
              )}
              <KitchenBasketTable
                fit="column"
                onRemove={(ingredient) => {
                  removedLast.current = combination.ingredients.length === 1;
                  remove(ingredient);
                  combinationHeading.current?.focus();
                }}
              />
            </div>
          ),
        }}
        main={{
          heading: (
            <SectionHeading
              id="suggestions-heading"
              eyebrow="À la carte"
              title="Suggestions"
              Icon={PanIcon}
              count={suggestions.length}
              countLabel={`${suggestions.length} ${suggestions.length === 1 ? "dish" : "dishes"}`}
            />
          ),
          body:
            suggestions.length === 0 ? <NothingFits basket={combination.ingredients} /> : <SuggestionBoard suggestions={suggestions} />,
        }}
      />
    );
  },
  () => <p>Finding Suggestions…</p>,
);

const or = new Intl.ListFormat("en", { type: "disjunction" });
/** How many parts to add, in words, as far as a dish can need. */
const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six"];

/** For a basket no dish fits yet: the closest dishes, the parts each needs, and what to add for each. */
function NothingFits({ basket }: { basket: Ingredient[] }) {
  const { kitchen } = useKitchen();
  return (
    <div className="nothing-fits">
      {basket.length >= COMBINATION_LIMIT && (
        <p className="muted">Your basket is full, so remove an Ingredient before you add one.</p>
      )}
      <ul className="stack" aria-label="Closest dishes">
        {kitchen.closest(basket).map(({ suggestion: { formula, toFit }, toAdd }) => (
          <li key={formula.id} className="closest">
            <h3>
              <CombinationLink href={`/formulas/${formula.id}`}>{formula.name}</CombinationLink>
            </h3>
            <p>
              Add {NUMBER_WORDS[toFit] ?? toFit} of these parts: {or.format(toAdd.map(({ slot }) => slot.role))}.
            </p>
            <ul className="stack">
              {toAdd.map(({ slot, ingredient, pairsWith }) => (
                <li key={slot.id}>
                  <ListRow
                    mark={<IngredientMarkLink ingredient={ingredient} size="md" />}
                    title={<IngredientLink ingredient={ingredient} />}
                    action={<AddToCombination ingredientId={ingredient.id} />}
                  >
                    <p>
                      For {slot.role}.
                      {pairsWith.length > 0 && ` Pairs with ${joinWithAnd(pairsWith.map(inSentence))}.`}
                    </p>
                  </ListRow>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
