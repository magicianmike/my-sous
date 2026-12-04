"use client";

import { Photo } from "@/components/Photo";
import type { Suggestion } from "@/kitchen/kitchen";
import { CombinationLink, useCombination, useKitchen, withSearchParams } from "../../combination";
import { turns, type Turn } from "../../page-turn";
import { byReadiness } from "../../suggestions/suggestion-board";

/**
 * The dish to one side of this one among those the basket matches, in the order What to make shows
 * them: ready first, then one away, then the rest. Past the last comes the first, and before the first
 * the last; from a dish the basket doesn't match, next is the first and previous the last. A dish that
 * would be both is only next, and with nothing else matched there's neither, only the corner kept for one.
 */
export const DishPager = withSearchParams(
  function DishPager({ formulaId, turn }: { formulaId: string; turn: Turn }) {
    const { kitchen } = useKitchen();
    const { combination } = useCombination();
    const { ready, one, more } = byReadiness(kitchen.suggest(combination.ingredients));
    const matched = [...ready, ...one, ...more];
    const at = matched.findIndex(({ formula }) => formula.id === formulaId);
    const next = matched[(at + 1) % matched.length];
    const previous = matched[(Math.max(at, 0) - 1 + matched.length) % matched.length];
    const dish = turn === "forward" ? next : previous !== next ? previous : undefined;
    if (!dish || dish.formula.id === formulaId) return <PagerSlot />;
    return <PagerLink suggestion={dish} turn={turn} />;
  },
  () => <PagerSlot />,
);

/** The corner kept for a dish to one side, even with none there, so each page's heading starts at the same height. */
function PagerSlot() {
  return <span className="pager-slot" />;
}

/** A dish either side, by its photo and name, that turns the page its way. */
function PagerLink({ suggestion, turn }: { suggestion: Suggestion; turn: Turn }) {
  const { kitchen } = useKitchen();
  const thumb = <Photo image={kitchen.dishImage(suggestion)?.image} width={96} className="pager-thumb" />;
  const side = turn === "back" ? "Previous" : "Next";
  return (
    <CombinationLink
      href={`/formulas/${suggestion.formula.id}`}
      className={`pager-link pager-${turn}`}
      transitionTypes={turns(turn)}
    >
      {turn === "back" && thumb}
      <span className="pager-words">
        <span className="pager-label">{side}</span>
        <span className="pager-name">{suggestion.formula.name}</span>
      </span>
      {turn === "forward" && thumb}
    </CombinationLink>
  );
}
