"use client";

import Link from "next/link";
import { useRef } from "react";
import { BasketIcon } from "@/components/BasketIcon";
import { BasketTable } from "@/components/BasketTable";
import { linenClass } from "@/components/BasketSpread";
import { SectionHeading } from "@/components/SectionHeading";
import { COMBINATION_LIMIT } from "@/kitchen/kitchen";
import { KitchenBasketTable } from "../../basket";
import { CombinationLink, useCombination, withSearchParams } from "../../combination";
import { PanIcon } from "../../combination-tray";

/**
 * The basket across the top of a dish's page, in place of the tray, as What to make has it beside the board:
 * on linen, its heading and the way back to What to make, then its Ingredients in a row, each turning over
 * to say more, and a place to add one more, which offers first what fills the parts the dish still needs.
 */
export const DishBasket = withSearchParams(
  function DishBasket({ formulaId }: { formulaId: string }) {
    const { combination, remove } = useCombination();
    const heading = useRef<HTMLHeadingElement>(null);
    return (
      <section className={`dish-basket ${linenClass()}`} aria-labelledby="dish-basket-heading">
        <div className="dish-basket-head">
          <SectionHeading
            id="dish-basket-heading"
            eyebrow="Mise en place"
            title="Your basket"
            Icon={BasketIcon}
            count={combination.ingredients.length}
            limit={COMBINATION_LIMIT}
            titleRef={heading}
            className="dish-basket-heading"
          />
          <WayBack Link={CombinationLink} />
        </div>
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
          fit="row"
          formulaId={formulaId}
          onRemove={(ingredient) => {
            remove(ingredient);
            heading.current?.focus();
          }}
        />
      </section>
    );
  },
  // Until the URL is read, the same panel with its places empty, so the page beneath doesn't move once it is.
  () => (
    <section className={`dish-basket ${linenClass()}`} aria-labelledby="dish-basket-heading">
      <div className="dish-basket-head">
        <SectionHeading id="dish-basket-heading" eyebrow="Mise en place" title="Your basket" Icon={BasketIcon} className="dish-basket-heading" />
        <WayBack Link={Link} />
      </div>
      <BasketTable
        ingredients={[]}
        limit={COMBINATION_LIMIT}
        fit="row"
        turned={null}
        onTurn={() => {}}
        onRemove={() => {}}
        renderBack={() => null}
        renderAdd={() => null}
      />
    </section>
  ),
);

/** Back to What to make, with its pan in place of the arrow, as See what to make has; by a link that keeps the basket, once it can. */
function WayBack({ Link }: { Link: React.ComponentType<{ href: string; className: string; children: React.ReactNode }> }) {
  return (
    <Link href="/suggestions" className="back-link back-link-pan">
      <PanIcon className="back-link-icon" />
      Back to what to make
    </Link>
  );
}
