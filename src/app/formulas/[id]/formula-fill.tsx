"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { AddChip } from "@/components/AddChip";
import { Button } from "@/components/Button";
import { EmptyMark } from "@/components/EmptyMark";
import { IngredientMark } from "@/components/IngredientMark";
import { Readiness } from "@/components/Readiness";
import {
  inSentence,
  isCooksOwn,
  joinWithAnd,
  type FilledSlot,
  type FillSource,
  type Ingredient,
  type Suggestion,
} from "@/kitchen/kitchen";
import { useCombination, useKitchen, withSearchParams } from "../../combination";
import { IngredientLink } from "../../ingredient-link";
import { Leaf } from "../../page-turn";
import { ReadinessSentence } from "../../readiness";
import { DishPager } from "./dish-pager";
import { DishPrint, NestedRecipeLink, RecipeBody, RecipeFacts } from "./recipe";

/**
 * The dish as an open cookbook, filled from the current Combination: on the left page its name (`title`,
 * drawn by the page) above its photo, how long it takes and whether the basket makes it, then its parts;
 * on the right, the recipe. The name and photo don't change with the basket, so they're drawn before the
 * URL is read, and stay put once it is.
 */
export function FormulaFill({ formulaId, title }: { formulaId: string; title: React.ReactNode }) {
  const { kitchen } = useKitchen();
  const asWritten = kitchen.suggestion(formulaId, [])!;
  return (
    <article className="dish-spread">
      <Leaf side="verso" name="lead" className="dish-spread-lead">
        <DishPager formulaId={formulaId} turn="back" />
        {title}
        <DishPrint suggestion={asWritten} recipe={kitchen.recipe(asWritten)} />
      </Leaf>
      <FormulaParts formulaId={formulaId} />
    </article>
  );
}

const FormulaParts = withSearchParams(function FormulaParts({ formulaId }: { formulaId: string }) {
  const { kitchen } = useKitchen();
  const { combination, add } = useCombination();
  // The part whose Ingredient was just added to the basket, so focus can return to it after the reset.
  const [added, setAdded] = useState<string>();
  const suggestion = kitchen.suggestion(formulaId, combination.ingredients)!;
  // A new Combination starts a fresh history of changes.
  const combinationKey = combination.ingredients.map(({ id }) => id).join(",");
  return (
    <SlotEditor
      key={combinationKey}
      initial={suggestion}
      initialFocus={added}
      onAdd={(slotId, ingredient) => {
        setAdded(slotId);
        add(ingredient);
      }}
    />
  );
});

/** A Suggestion as it stood after one of the Cook's changes, the Slot it changed, and what undoing it says. */
type Step = { suggestion: Suggestion; changed?: { slotId: string; undone: string } };

/** Where focus goes after an undo; a fresh object each time, so it moves even to the same place. */
type FocusTarget = { undo: true } | { slot: string };

/** Where an Ingredient in a part came from, in a word; never left to colour. */
const SOURCE_TAG: Record<FillSource, string> = {
  combination: "Yours",
  pairing: "Suggested",
  recipe: "Suggested",
  added: "Added",
};

/** The Cook's changes to a part, each with what it changed. */
type PartActions = {
  add: (filled: FilledSlot, ingredient: Ingredient) => void;
  remove: (filled: FilledSlot, ingredient: Ingredient) => void;
  addToBasket: (slotId: string, ingredient: Ingredient) => void;
  undo: () => void;
};

function SlotEditor({
  initial,
  initialFocus,
  onAdd,
}: {
  initial: Suggestion;
  /** A part to focus on arrival: the one whose Ingredient was just added to the basket. */
  initialFocus?: string;
  /** Adds a part's Ingredient to the basket, which starts the page afresh. */
  onAdd: (slotId: string, ingredient: Ingredient) => void;
}) {
  const { kitchen, announce } = useKitchen();
  const [history, setHistory] = useState<Step[]>([{ suggestion: initial }]);
  const [focus, setFocus] = useState<FocusTarget | undefined>(initialFocus ? { slot: initialFocus } : undefined);
  const undoButton = useRef<HTMLButtonElement>(null);
  const headings = useRef(new Map<string, HTMLHeadingElement>());
  // The part whose line is open, one at a time.
  const [open, setOpen] = useState<string | null>(null);
  const partsHeading = useId();
  const current = history.at(-1)!;
  const recipe = kitchen.recipe(current.suggestion);
  // Only the latest change can be undone, so only its part offers Undo.
  const undoable = current.changed?.slotId;

  useEffect(() => {
    if (!focus) return;
    if ("undo" in focus) undoButton.current?.focus();
    else headings.current.get(focus.slot)?.focus();
  }, [focus]);

  function record(slotId: string, suggestion: Suggestion, done: string, undone: string) {
    setHistory([...history, { suggestion, changed: { slotId, undone } }]);
    // Focus stays on the checkbox the Cook just changed, ready for the next.
    announce(done);
  }

  const actions: PartActions = {
    add({ slot, fills }, ingredient) {
      record(
        slot.id,
        kitchen.addToSlot(current.suggestion, slot.id, ingredient.id),
        `${ingredient.name} is now ${fills.length > 0 ? "also " : ""}${slot.role}. Undo takes it out.`,
        `${ingredient.name} taken out of ${slot.role}`,
      );
    },
    remove({ slot }, ingredient) {
      record(
        slot.id,
        kitchen.removeFromSlot(current.suggestion, slot.id, ingredient.id),
        `${ingredient.name} taken out of ${slot.role}. Undo puts it back.`,
        `${ingredient.name} is back in ${slot.role}`,
      );
    },
    addToBasket: onAdd,
    undo() {
      const { slotId, undone } = current.changed!;
      const rest = history.slice(0, -1);
      setHistory(rest);
      announce(`Undone: ${undone}.`);
      // To the change before, if there is one, so the Cook can keep undoing; otherwise back to the part.
      setFocus(rest.length > 1 ? { undo: true } : { slot: slotId });
    },
  };

  // The rest of the left page, under the name and photo, and the right page.
  return (
    <>
      <Leaf side="verso" name="parts" className="dish-spread-parts">
        {recipe && <RecipeFacts recipe={recipe} />}
        <div className="formula-readiness">
          <Readiness missing={current.suggestion.needs.length} />
          <p>
            <ReadinessSentence suggestion={current.suggestion} />
          </p>
        </div>
        <StillNeeded suggestion={current.suggestion} onAdd={onAdd} />
        <h2 id={partsHeading}>What goes in</h2>
        <ul className="part-list" aria-labelledby={partsHeading}>
          {current.suggestion.slots.map((filled) => (
            <PartLine
              key={filled.slot.id}
              filled={filled}
              actions={actions}
              open={open === filled.slot.id}
              onToggle={() => setOpen(open === filled.slot.id ? null : filled.slot.id)}
              headingRef={(heading) => {
                if (heading) headings.current.set(filled.slot.id, heading);
              }}
              undoRef={undoable === filled.slot.id ? undoButton : undefined}
            />
          ))}
        </ul>
      </Leaf>
      <Leaf side="recto" name="recipe" className="dish-spread-recipe">
        <DishPager formulaId={current.suggestion.formula.id} turn="forward" />
        {recipe ? (
          <RecipeBody recipe={recipe} />
        ) : (
          <>
            <h2>Method</h2>
            <ol className="method">
              {current.suggestion.method.map((step, i) => (
                // Steps can repeat once filled in, and their order never changes.
                <li key={i}>{step}</li>
              ))}
            </ol>
          </>
        )}
      </Leaf>
    </>
  );
}

/**
 * What the dish still needs, one tap each into the basket: what's suggested in a part the basket leaves
 * wanting, or, in an empty one, what pairs best. Nothing, once the basket makes it.
 */
function StillNeeded({ suggestion, onAdd }: { suggestion: Suggestion; onAdd: (slotId: string, ingredient: Ingredient) => void }) {
  const wanted = suggestion.needs.flatMap(({ slot, fills, choices: [best] }) => {
    const missing = fills.filter(({ source }) => !isCooksOwn(source)).map(({ ingredient }) => ingredient);
    const ingredients = missing.length > 0 ? missing : best?.pairsWith.length ? [best.ingredient] : [];
    return ingredients.map((ingredient) => ({ slot, ingredient }));
  });
  if (wanted.length === 0) return null;
  return (
    <div className="still-needed">
      <p id="still-needed">To make it, add</p>
      <ul aria-labelledby="still-needed">
        {wanted.map(({ slot, ingredient }) => (
          <li key={`${slot.id}-${ingredient.id}`}>
            <AddChip ingredient={ingredient} onAdd={() => onAdd(slot.id, ingredient)} />
            <span className="muted">for {slot.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Every Ingredient that could be in a part, ticked while it's in it: ticking adds one, unticking takes
 * one out, so a swap is one of each. Unticking the last leaves the part empty.
 */
function Checklist({ filled, actions }: { filled: FilledSlot; actions: PartActions }) {
  const { slot, fills, choices } = filled;
  const id = useId();
  return (
    <fieldset className="checklist">
      <legend className="visually-hidden">Ingredients for {slot.role}</legend>
      <ul>
        {choices.map(({ ingredient, pairsWith }) => {
          const ticked = fills.some((fill) => fill.ingredient === ingredient);
          const hint = `${id}-${ingredient.id}`;
          return (
            <li key={ingredient.id}>
              <label className="check">
                <input
                  type="checkbox"
                  checked={ticked}
                  aria-describedby={pairsWith.length > 0 ? hint : undefined}
                  onChange={() => (ticked ? actions.remove(filled, ingredient) : actions.add(filled, ingredient))}
                />
                <span className="check-box" aria-hidden="true" />
                <IngredientMark ingredient={ingredient} size="sm" />
                {ingredient.name}
              </label>
              {pairsWith.length > 0 && (
                <span id={hint} className="muted check-hint">
                  pairs with {joinWithAnd(pairsWith.map(inSentence))}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

/**
 * One part of the dish as a line of a cookbook's ingredient list: what's in it, a dotted leader, its role,
 * and where each Ingredient came from. The line opens below itself to say why each is there, add a suggested
 * one to the basket, tick what's in it, and open an Ingredient's page; Undo follows the Cook's latest change here.
 */
function PartLine({
  filled,
  actions,
  open,
  onToggle,
  headingRef,
  undoRef,
}: {
  filled: FilledSlot;
  actions: PartActions;
  open: boolean;
  onToggle: () => void;
  headingRef: (heading: HTMLHeadingElement | null) => void;
  /** Set on the part whose change can be undone. */
  undoRef?: React.Ref<HTMLButtonElement>;
}) {
  const { slot, fills, emptyReason } = filled;
  const panel = useId();
  const tags = [...new Set(fills.map(({ source }) => SOURCE_TAG[source]))];
  const toAdd = fills.filter(({ source }) => !isCooksOwn(source));
  return (
    <li className="part-line">
      {/* The heading is the line, so focus can come back to it, and its button opens it. */}
      <h3 className="part-line-heading" tabIndex={-1} ref={headingRef}>
        <button type="button" className="part-line-toggle" aria-expanded={open} aria-controls={panel} onClick={onToggle}>
          {fills.length > 0 ? <IngredientMark ingredient={fills[0].ingredient} size="sm" /> : <EmptyMark size="sm" />}
          <span className="part-line-name">
            {fills.length === 0 ? (
              <span className="part-line-empty">{slot.required ? "Choose one" : "None yet"}</span>
            ) : (
              fills.map(({ ingredient }, i) => (
                <Fragment key={ingredient.id}>
                  {i > 0 && (i === fills.length - 1 ? " and " : ", ")}
                  <span className="slot-fill">{ingredient.name}</span>
                </Fragment>
              ))
            )}
            {/* Pauses for a screen reader where the layout gives the eye one. */}
            <span className="visually-hidden">,</span>
          </span>
          <span className="part-line-leader" aria-hidden="true" />
          <span className="part-line-role">
            {slot.role}
            {!slot.required && ", optional"}
            {tags.length > 0 && <span className="visually-hidden">,</span>}
          </span>
          {tags.length > 0 && (
            <span className="part-line-tags">
              {tags.map((tag, i) => (
                <Fragment key={tag}>
                  {i > 0 && <span className="visually-hidden">,</span>}
                  <span className="tag">{tag}</span>
                </Fragment>
              ))}
            </span>
          )}
          <span className="part-line-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div id={panel} className="part-line-panel" hidden={!open}>
        {fills.length === 0 ? <p>{emptyReason}</p> : fills.map(({ ingredient, reason }) => <p key={ingredient.id}>{reason}</p>)}
        {toAdd.length > 0 && (
          <div className="part-line-adds">
            {toAdd.map(({ ingredient }) => (
              <AddChip key={ingredient.id} ingredient={ingredient} onAdd={() => actions.addToBasket(slot.id, ingredient)} />
            ))}
          </div>
        )}
        <Checklist filled={filled} actions={actions} />
        {fills.length > 0 && (
          <p className="part-line-links">
            {fills.map(({ ingredient }) => (
              <Fragment key={ingredient.id}>
                <IngredientLink ingredient={ingredient}>Open {ingredient.name} →</IngredientLink>
                {ingredient.formula && <NestedRecipeLink ingredient={ingredient}>Make {ingredient.name} →</NestedRecipeLink>}
              </Fragment>
            ))}
          </p>
        )}
      </div>
      {undoRef && (
        <div className="part-line-undo">
          <Button ref={undoRef} onClick={actions.undo}>
            Undo<span className="visually-hidden"> change to {slot.role}</span>
          </Button>
        </div>
      )}
    </li>
  );
}
