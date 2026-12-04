"use client";

import { CombinationLink, useCombination, useKitchen, withSearchParams } from "../../combination";
import { byReadiness } from "../../suggestions/suggestion-board";

/**
 * The next dish the basket matches, in the order What to make shows them: ready first, then one away,
 * then the rest. After the last it comes round to the first; from a dish the basket doesn't match, it's
 * the first. With nothing else matched, there's no link.
 */
export const NextDish = withSearchParams(function NextDish({ formulaId }: { formulaId: string }) {
  const { kitchen } = useKitchen();
  const { combination } = useCombination();
  const { ready, one, more } = byReadiness(kitchen.suggest(combination.ingredients));
  const matched = [...ready, ...one, ...more].map(({ formula }) => formula);
  const next = matched[(matched.findIndex(({ id }) => id === formulaId) + 1) % matched.length];
  if (!next || next.id === formulaId) return null;
  return (
    <CombinationLink href={`/formulas/${next.id}`} className="next-link">
      Next: {next.name}
    </CombinationLink>
  );
});
