"use client";

import { Photo } from "@/components/Photo";
import { PhotoBanner } from "@/components/PhotoBanner";
import { useCombination, useKitchen, withSearchParams } from "../combination";
import { byReadiness, DishLink } from "./suggestion-board";

const TITLE = "What to make";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * The top of What to make: the best match's photo as a banner, with how many dishes the basket makes over it.
 * With nothing to suggest, there's nothing to dress the heading with.
 */
export const SuggestionsBanner = withSearchParams(
  function SuggestionsBanner() {
    const { kitchen } = useKitchen();
    const { combination } = useCombination();
    const basket = combination.ingredients;
    const suggestions = basket.length > 0 ? kitchen.suggest(basket) : [];
    if (suggestions.length === 0) return <h1>{TITLE}</h1>;
    const [best] = suggestions;
    const { ready, one, more } = byReadiness(suggestions);
    const summary = [
      ready.length > 0 && `${ready.length} ready now`,
      one.length > 0 && `${one.length} one away`,
      more.length > 0 && `${more.length} a few away`,
    ]
      .filter(Boolean)
      .join(" · ");
    return (
      <PhotoBanner
        photo={<Photo image={kitchen.dishImage(best)?.image} width={1600} priority noted />}
        eyebrow={`From ${plural(basket.length, "ingredient")}`}
        title={TITLE}
        deck={`${plural(suggestions.length, "dish", "dishes")} · ${summary}`}
        renderTag={(className) => (
          <DishLink suggestion={best} className={className}>
            Pictured: {best.formula.name} →
          </DishLink>
        )}
      />
    );
  },
  () => <h1>{TITLE}</h1>,
);
