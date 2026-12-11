"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useState } from "react";
import { linenClass } from "@/components/BasketSpread";
import { DishTable, type DishLook } from "@/components/DishTable";
import { cardActionClass, CardBack } from "@/components/FlipCard";
import { Tabs } from "@/components/Tabs";
import type { PairingReasonCategory } from "@/kitchen/categories";
import { commonIn, inSentence, type Cuisine, type PairingGroup, type PairingView } from "@/kitchen/kitchen";
import { AddToCombination, useKitchen } from "../../combination";
import { IngredientLink } from "../../ingredient-link";

/** The Cuisine filter lives in the URL beside the basket: a filtered view can be linked; Back clears it. */
const CUISINE = "cuisine";

/** The reason whose Pairings a Cuisine filters: a Pairing common in a Cuisine is one by tradition. */
const FILTERED: PairingReasonCategory = "tradition";

/**
 * An Ingredient's Pairings, under a question ("What goes with lemon?") whose answers are its Pairing Reasons, as
 * tabs. Each reason's Pairings are prints on linen, as the Dishes page's, Add on each face, turning over to say why
 * the two go together. Those by tradition can be narrowed to a Cuisine, kept in the URL; a link with one opens
 * there. The page as first sent is the page once live, so the prints settle in once; only reading the Cuisine
 * from the URL waits for the browser.
 */
export function Pairings({ ingredientId }: { ingredientId: string }) {
  const { kitchen } = useKitchen();
  const router = useRouter();
  const pathname = usePathname();
  const ingredient = kitchen.ingredient(ingredientId)!;
  const groups = kitchen.pairingsByReason(ingredientId);
  // The Cuisine in the URL, or null for none; undefined until the browser takes over, when every Pairing shows,
  // unfiltered, with no Cuisine control.
  const [requested, setRequested] = useState<string | null>();
  // The reason chosen; until one is, those a Cuisine narrows when a link brings one, else the first.
  const [chosen, setChosen] = useState<PairingReasonCategory>();
  // Prints settle in on first paint only; choosing shows them as they are.
  const [settled, setSettled] = useState(false);
  const cuisines = kitchen.pairingCuisines(ingredientId);
  const cuisine = cuisines.find(({ id }) => id === requested);
  const question = `What goes with ${inSentence(ingredient)}?`;
  const shown = chosen ?? (requested ? FILTERED : undefined);
  const group = groups.find(({ category }) => category === shown) ?? groups[0];

  const shelf = group && (
    <Shelf
      key={group.category}
      group={group}
      about={inSentence(ingredient)}
      settling={!settled}
      cuisines={group.category === FILTERED ? cuisines : []}
      cuisine={group.category === FILTERED ? cuisine : undefined}
      onCuisine={
        requested !== undefined
          ? (id) => {
              setSettled(true);
              // Choosing any cuisine keeps to the Pairings a Cuisine narrows, though the URL no longer says one.
              setChosen(FILTERED);
              const next = new URLSearchParams(window.location.search);
              if (id) next.set(CUISINE, id);
              else next.delete(CUISINE);
              const query = next.toString();
              router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
            }
          : undefined
      }
    />
  );

  return (
    <>
      <Suspense>
        <CuisineParam onRead={setRequested} />
      </Suspense>
      <h2 id="pairings-question">{question}</h2>
      {groups.length > 1 ? (
        <Tabs
          label={question}
          options={groups.map(({ category, heading }) => ({ value: category, label: answer(heading) }))}
          value={group.category}
          onChange={(category) => {
            setSettled(true);
            setChosen(category);
          }}
        >
          {shelf}
        </Tabs>
      ) : (
        // One reason has nothing to choose between: it stands as the only answer.
        group && (
          <section aria-labelledby="pairings-answer" className="pairings-one">
            <h3 id="pairings-answer">{answer(group.heading)}</h3>
            {shelf}
          </section>
        )
      )}
    </>
  );
}

/** A reason as it follows its question: "for contrast". */
function answer(heading: string): string {
  return heading.charAt(0).toLowerCase() + heading.slice(1);
}

/**
 * Reads the Cuisine from the URL, once the browser has it and whenever it changes; shows nothing. Before
 * paint, so Back and Forward never show a frame of the old filter.
 */
function CuisineParam({ onRead }: { onRead: (id: string | null) => void }) {
  const requested = useSearchParams().get(CUISINE);
  useLayoutEffect(() => onRead(requested), [onRead, requested]);
  return null;
}

type ShelfProps = {
  group: PairingGroup;
  /** The Ingredient they pair with, as it reads in a sentence: "lemon". */
  about: string;
  settling: boolean;
  /** The Cuisines its Pairings can be narrowed to; none for a reason a Cuisine doesn't narrow. */
  cuisines: Cuisine[];
  cuisine?: Cuisine;
  /** Without it (before the page is live), the Cuisine control is hidden. */
  onCuisine?: (id: string | undefined) => void;
};

type Print = DishLook & { pairing: PairingView };

/** One reason's Pairings as prints on linen, narrowed to a Cuisine as given, with the Cuisines to choose above. */
function Shelf({ group, about, settling, cuisines, cuisine, onCuisine }: ShelfProps) {
  const [turned, setTurned] = useState<string | null>(null);
  const { heading, pairings } = group;
  const shown = cuisine ? pairings.filter(({ cuisines }) => cuisines.includes(cuisine)) : pairings;
  const choices = onCuisine
    ? cuisines
        .map((option) => ({ option, count: pairings.filter(({ cuisines }) => cuisines.includes(option)).length }))
        .filter(({ count }) => count > 0)
    : [];
  const prints: Print[] = shown.map((pairing) => ({
    id: pairing.ingredient.id,
    name: pairing.ingredient.name,
    image: pairing.ingredient.image,
    facts: [],
    pairing,
  }));

  return (
    <div className={`pairing-shelf ${linenClass()} ${settling ? "settling" : ""}`}>
      {choices.length > 0 && (
        <div className="pairing-cuisines">
          <div role="group" aria-label="Show Pairings common in">
            <button type="button" aria-pressed={!cuisine} onClick={() => onCuisine!(undefined)}>
              Any cuisine <span>{pairings.length}</span>
            </button>
            {choices.map(({ option, count }) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={cuisine === option}
                onClick={() => onCuisine!(cuisine === option ? undefined : option.id)}
              >
                {option.name} <span>{count}</span>
              </button>
            ))}
          </div>
          {/* A polite live region rather than a second status, so the page keeps one status for the basket. */}
          <p aria-live="polite" className="filter-status">
            {cuisine ? (
              <>
                {shown.length} of {pairings.length} common in {cuisine.name} cooking.{" "}
                <button type="button" onClick={() => onCuisine!(undefined)}>
                  Show all
                </button>
              </>
            ) : (
              "Pick a cuisine to see only what's common in its cooking."
            )}
          </p>
        </div>
      )}
      <DishTable
        label={`What goes with ${about}, ${answer(heading)}`}
        dishes={prints}
        turned={turned}
        onTurn={setTurned}
        turnOverFor={`why it goes with ${about}`}
        renderAdds={({ id }) => <AddToCombination ingredientId={id} emphasis="secondary" />}
        renderBack={({ pairing: { ingredient, reasons, cuisines } }) => (
          <CardBack
            label={heading}
            title={ingredient.name}
            onTurnBack={() => setTurned(null)}
            action={
              <IngredientLink ingredient={ingredient} className={cardActionClass()}>
                Open page →
              </IngredientLink>
            }
          >
            {/* Why, and how, together: a small card's back shows only its first words, and scrolls them. */}
            <p>{reasons.flatMap(({ note, detail }) => (detail ? [note, detail] : [note])).join(" ")}</p>
            {cuisines.length > 0 && <p>{commonIn(cuisines)}</p>}
          </CardBack>
        )}
      />
    </div>
  );
}
