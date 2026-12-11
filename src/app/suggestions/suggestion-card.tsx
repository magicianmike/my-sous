"use client";

import { ContentImage } from "@/components/ContentImage";
import { ListRow } from "@/components/ListRow";
import { MarkGroup } from "@/components/MarkGroup";
import { Readiness } from "@/components/Readiness";
import { isCooksOwn, type Ingredient, type Suggestion } from "@/kitchen/kitchen";
import { CombinationLink, useKitchen } from "../combination";
import { IngredientMarkLink } from "../ingredient-link";
import { ReadinessSentence } from "../readiness";

/**
 * A Suggestion's Ingredients: the Cook's own; what a required part still needs (suggested); extras, which never
 * block Ready (optional); and how many parts nothing pairs with yet (open).
 */
export function partsOf({ slots, needs }: Suggestion) {
  const fills = slots.flatMap(({ slot, fills }) => fills.map((fill) => ({ ...fill, required: slot.required })));
  return {
    yours: fills.flatMap(({ ingredient, source }) => (isCooksOwn(source) ? [ingredient] : [])),
    suggested: fills.flatMap(({ ingredient, source, required }) => (!isCooksOwn(source) && required ? [ingredient] : [])),
    optional: fills.flatMap(({ ingredient, source, required }) => (!isCooksOwn(source) && !required ? [ingredient] : [])),
    open: needs.filter(({ fills }) => fills.length === 0).length,
  };
}

/** One Suggestion: whether it's ready, what fills it and from where, why it ranks here. */
export function SuggestionCard({ suggestion }: { suggestion: Suggestion }) {
  const { kitchen } = useKitchen();
  const { formula, rankReason, needs } = suggestion;
  // The card's heading names the dish, so its image is decorative.
  const image = kitchen.dishImage(suggestion)?.image;
  const { yours, suggested, optional, open } = partsOf(suggestion);
  // Nothing else on the card names these Ingredients, so each drawing carries its name, and shows it on hover.
  const markLink = (ingredient: Ingredient) => <IngredientMarkLink ingredient={ingredient} named alone />;
  return (
    <ListRow
      media={
        image && (
          <ContentImage image={image} sizes="(min-width: 50rem) 40rem, 100vw" decorative noteOnImage className="card-image" />
        )
      }
      title={
        <h3>
          <CombinationLink href={`/formulas/${formula.id}`}>{formula.name}</CombinationLink>
        </h3>
      }
      action={<Readiness missing={needs.length} />}
    >
      <div className="mark-groups">
        {yours.length > 0 && <MarkGroup label="Yours" ingredients={yours} renderMark={markLink} />}
        {(suggested.length > 0 || open > 0) && (
          <MarkGroup
            label="Suggested"
            ingredients={suggested}
            empty={{ count: open, label: `${open} part${open === 1 ? "" : "s"} nothing pairs with yet` }}
            renderMark={markLink}
          />
        )}
        {optional.length > 0 && <MarkGroup label="Optional" ingredients={optional} renderMark={markLink} />}
      </div>
      {/* Why it ranks here: whether the basket fills it, then how well its Ingredients pair. */}
      <p>
        <ReadinessSentence suggestion={suggestion} /> {rankReason}
      </p>
      <p className="muted">{formula.description}</p>
    </ListRow>
  );
}
