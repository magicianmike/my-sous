"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AddChip } from "@/components/AddChip";
import { linenClass } from "@/components/BasketSpread";
import { DishPolaroid } from "@/components/DishPolaroid";
import { FilterField } from "@/components/FilterField";
import { IngredientPhoto } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { INGREDIENT_CATEGORY_ROLES } from "@/kitchen/categories";
import { COMBINATION_LIMIT, type Ingredient, type IngredientGroup } from "@/kitchen/kitchen";
import { mostPaired } from "../basket";
import { AddToCombination, useCombination, useKitchen, withSearchParams } from "../combination";
import { IngredientLink } from "../ingredient-link";
import { FIND_AN_INGREDIENT, notInMySous } from "../ingredient-search";

/** How many ideas the finder offers beside the search. */
const IDEAS = 8;

/**
 * Every Ingredient, a shelf for each kind, headed by what that kind does in a dish: its prints on linen, in as
 * many rows as they take. Above them, on linen, a search that narrows the shelves in place (Enter opens the one
 * Ingredient that matches) beside a few to add in a tap; under it, the kinds, to jump between shelves, marking the
 * one in view. The search and the kinds stay at the top of the screen together. A phone has the search alone,
 * stuck to the top.
 */
export const IngredientShelves = withSearchParams(
  function IngredientShelves() {
    const { kitchen } = useKitchen();
    const { combination, add, href } = useCombination();
    const router = useRouter();
    const [query, setQuery] = useState("");
    const typed = query.trim();
    const matches = typed ? kitchen.search(typed) : undefined;
    return (
      <Shelves
        field={
          <FilterField
            label={FIND_AN_INGREDIENT}
            value={query}
            onChange={setQuery}
            onEnter={() => matches?.length === 1 && router.push(href(`/ingredients/${matches[0].id}`))}
            status={
              !matches
                ? ""
                : matches.length === 0
                  ? notInMySous(typed)
                  : `${matches.length} ${matches.length === 1 ? "ingredient matches" : "ingredients match"}.`
            }
            hint={matches?.length === 0 && "Try another spelling, or clear the search to see every ingredient."}
          />
        }
        ideas={<Ideas basket={combination.ingredients} onAdd={add} />}
        matching={matches}
      />
    );
  },
  // Before the browser takes over, every shelf, under the same field, disabled so nothing typed is lost.
  function IngredientShelvesLoading() {
    return (
      <Shelves
        field={<FilterField label={FIND_AN_INGREDIENT} value="" onChange={() => {}} status="" disabled />}
        ideas={<Ideas basket={[]} onAdd={() => {}} />}
      />
    );
  },
);

/**
 * A few to add in a tap, as the basket's picker offers them: those that pair with the most while the basket's
 * empty, then those that pair well with what's in it. None once it's full.
 */
function Ideas({ basket, onAdd }: { basket: Ingredient[]; onAdd: (ingredient: Ingredient) => void }) {
  const { kitchen } = useKitchen();
  if (basket.length >= COMBINATION_LIMIT) return null;
  const inBasket = new Set(basket.map(({ id }) => id));
  const ideas = (basket.length === 0 ? mostPaired(kitchen, IDEAS) : kitchen.couldAdd(basket).map(({ ingredient }) => ingredient))
    .filter(({ id }) => !inBasket.has(id))
    .slice(0, IDEAS);
  if (ideas.length === 0) return null;
  return (
    <section className="ingredient-finder-ideas" aria-labelledby="ingredient-finder-ideas">
      <h2 id="ingredient-finder-ideas">{basket.length === 0 ? "Pairs with the most" : "Pairs well with your basket"}</h2>
      <ul>
        {ideas.map((ingredient) => (
          <li key={ingredient.id}>
            <AddChip ingredient={ingredient} onAdd={() => onAdd(ingredient)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The finder, the kinds, then a shelf for each kind with any Ingredients `matching`, when given, each with only those. */
function Shelves({ field, ideas, matching }: { field: React.ReactNode; ideas: React.ReactNode; matching?: Ingredient[] }) {
  const { kitchen } = useKitchen();
  const groups = kitchen
    .ingredientsByCategory()
    .map((group) => ({ ...group, ingredients: group.ingredients.filter((i) => !matching || matching.includes(i)) }))
    .filter(({ ingredients }) => ingredients.length > 0);
  const bar = useRef<HTMLDivElement>(null);
  const shelves = useRef<HTMLDivElement>(null);
  // How tall the finder stands at the top of the screen, so a shelf jumped to lands below it, as it grows and shrinks.
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      shelves.current?.style.setProperty("--finder-bar-height", `${entry.borderBoxSize[0].blockSize}px`),
    );
    observer.observe(bar.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={shelves} className="ingredient-shelves">
      {/* The finder and the kinds, stuck to the top of the screen together; on a phone, the search alone. */}
      <div ref={bar} className="ingredient-finder-bar">
        <div className={`ingredient-finder ${linenClass()}`}>
          <div className="ingredient-finder-field">{field}</div>
          {ideas}
        </div>
        <Kinds groups={groups} />
      </div>
      {groups.map(({ category, heading, ingredients }) => (
        <section key={category} id={`shelf-${category}`} className="ingredient-shelf-section" aria-labelledby={`category-${category}`}>
          <SectionHeading
            id={`category-${category}`}
            eyebrow={INGREDIENT_CATEGORY_ROLES[category]}
            title={heading}
            count={ingredients.length}
          />
          <ul className={`ingredient-shelf ${linenClass()}`}>
            {ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                <DishPolaroid
                  id={ingredient.id}
                  photo={<IngredientPhoto ingredient={ingredient} width={480} noted />}
                  renderName={(className) => <IngredientLink ingredient={ingredient} className={className} />}
                >
                  <span className="shelf-add">
                    <AddToCombination ingredientId={ingredient.id} emphasis="secondary" />
                  </span>
                </DishPolaroid>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** The kinds on the shelves, each a link to its shelf; at the top of the screen as they scroll by, marking the one in view. */
function Kinds({ groups }: { groups: IngredientGroup[] }) {
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const inView = useShelfInView(groups, nav);
  // The marked kind kept in sight in its row, which scrolls sideways when the kinds are wider than the screen.
  useEffect(() => {
    const row = list.current;
    const marked = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !marked) return;
    row.scrollTo({ left: marked.offsetLeft - (row.clientWidth - marked.offsetWidth) / 2 });
  }, [inView]);
  return (
    <nav ref={nav} className="ingredient-kinds" aria-label="Kinds">
      <ul ref={list}>
        {groups.map(({ category, heading }) => (
          <li key={category}>
            <a href={`#shelf-${category}`} aria-current={inView === category ? "location" : undefined}>
              {heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The kind whose shelf has reached the kinds stuck at the top of the screen, or where a jump lands it, if any has. */
function useShelfInView(groups: IngredientGroup[], nav: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState<string | null>(null);
  const shown = groups.map(({ category }) => category).join();
  useEffect(() => {
    const onScroll = () => {
      const foot = nav.current?.getBoundingClientRect().bottom ?? 0;
      let current: string | null = null;
      for (const category of shown.split(",")) {
        const shelf = document.getElementById(`shelf-${category}`);
        // Where a jump lands it, below the kinds, counts as reached.
        const lands = shelf ? Math.max(foot, parseFloat(getComputedStyle(shelf).scrollMarginTop)) : 0;
        if (shelf && shelf.getBoundingClientRect().top <= lands + 1) current = category;
      }
      setInView(current);
    };
    onScroll();
    // Captured, since on a phone the page, not the window, may be what scrolls.
    addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => removeEventListener("scroll", onScroll, { capture: true });
  }, [shown, nav]);
  return inView;
}
