import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IngredientMark } from "@/components/IngredientMark";
import { IngredientPhoto } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { inSentence, joinWithAnd, type CuisineView, type Ingredient } from "@/kitchen/kitchen";
import { CombinationLink } from "../../combination";
import { IngredientLink, IngredientMarkLink } from "../../ingredient-link";
import { getKitchen } from "../../kitchen";
import { CuisineFan, photographed, photosFirst } from "../cuisine-fan";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKitchen()).cuisines().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: (await getKitchen()).cuisine(id)?.cuisine.name };
}

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;

/** One of what a Cuisine leans on, and the Pairings it leads: each partner, and why the two go together. */
type Group = { lead: Ingredient; partners: { partner: Ingredient; note: string }[] };

/**
 * A Cuisine's Pairings gathered under what it leans on, most first: each Pairing once, under the first of its two
 * Ingredients to lead, so what carries the Cuisine (garlic, tomato) gathers the most.
 */
function byLead({ mostPaired, pairings }: CuisineView): Group[] {
  const placed = new Set<(typeof pairings)[number]>();
  return mostPaired
    .map((lead) => {
      const led = pairings.filter((pairing) => !placed.has(pairing) && pairing.ingredients.includes(lead));
      led.forEach((pairing) => placed.add(pairing));
      return {
        lead,
        partners: led.map(({ ingredients: [a, b], reasons }) => ({ partner: a === lead ? b : a, note: reasons[0].note })),
      };
    })
    .filter(({ partners }) => partners.length > 0);
}

/**
 * A Cuisine as an open book, as an Ingredient's page is: on the left page, what it is (a fan of prints of what it
 * leans on, where it is, its counts) and every Ingredient common in it; on the right, its Pairings gathered under
 * what it leans on. Each Ingredient opens with its Pairings filtered to the Cuisine. The other Cuisines below.
 */
export default async function CuisinePage({ params }: Props) {
  const { id } = await params;
  const kitchen = await getKitchen();
  const view = kitchen.cuisine(id);
  if (!view) notFound();
  const { cuisine, ingredients, mostPaired, pairings } = view;
  const groups = byLead(view);
  const others = kitchen.cuisines().filter((other) => other.id !== id);

  return (
    <>
      <div className="cuisine">
        <section className="cuisine-lead" aria-labelledby="cuisine-name">
          <CombinationLink href="/cuisines" className="back-link">
            All cuisines
          </CombinationLink>
          <div className="ingredient-title">
            <p className="dish-eyebrow">Cuisine du monde</p>
            <h1 id="cuisine-name">{cuisine.name}</h1>
          </div>
          <CuisineFan ingredients={photosFirst(mostPaired)} large />
          <p className="lede">{cuisine.description}</p>
          <p className="cuisine-counts">
            <span>
              <strong>{ingredients.length}</strong> {ingredients.length === 1 ? "ingredient" : "ingredients"}
            </span>
            <span>
              <strong>{pairings.length}</strong> {pairings.length === 1 ? "pairing" : "pairings"}
            </span>
          </p>
          <h2>Common in {cuisine.name} cooking</h2>
          <ul className="cuisine-pantry" aria-label={`Ingredients common in ${cuisine.name} cooking`}>
            {mostPaired.map((ingredient) => (
              <li key={ingredient.id}>
                <IngredientMarkLink ingredient={ingredient} />
                <IngredientLink ingredient={ingredient} cuisineId={id} />
              </li>
            ))}
          </ul>
        </section>

        <section className="cuisine-pairings" aria-labelledby="cuisine-pairings">
          <h2 id="cuisine-pairings">Pairings</h2>
          {groups.length === 0 ? (
            <p className="muted">No Pairings in MySous are common in {cuisine.name} cooking yet.</p>
          ) : (
            <>
              <p className="muted">
                {plural(pairings.length, "pairing")}, gathered under what it leans on:{" "}
                {joinWithAnd(groups.slice(0, 3).map(({ lead }) => inSentence(lead)))} first.
              </p>
              {groups.map(({ lead, partners }) => (
                <section key={lead.id} className="cuisine-group" aria-labelledby={`with-${lead.id}`}>
                  {/* The lead as a print: its photo, or its drawing until it has one. Its name is the heading beside it. */}
                  <Polaroid tilt={-2} still className="cuisine-group-print">
                    <span aria-hidden="true">
                      {photographed(lead) ? <IngredientPhoto ingredient={lead} width={240} /> : <IngredientMark ingredient={lead} />}
                    </span>
                  </Polaroid>
                  <h3 id={`with-${lead.id}`}>
                    <span>
                      With <IngredientLink ingredient={lead} cuisineId={id}>{inSentence(lead)}</IngredientLink>
                    </span>
                    <span className="cuisine-group-count">{partners.length}</span>
                  </h3>
                  <ul>
                    {partners.map(({ partner, note }) => (
                      <li key={partner.id}>
                        <IngredientMarkLink ingredient={partner} />
                        <span>
                          <IngredientLink ingredient={partner} cuisineId={id} className="cuisine-partner" />
                          <span className="muted">{note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </>
          )}
        </section>
      </div>

      {others.length > 0 && (
        <section className="cuisine-others" aria-labelledby="other-cuisines">
          <h2 id="other-cuisines">Other cuisines</h2>
          <ul>
            {others.map((other) => {
              const lead = photosFirst(kitchen.cuisine(other.id)!.mostPaired)[0];
              return (
                <li key={other.id}>
                  <span className="cuisine-other-photo" aria-hidden="true">
                    {lead && <IngredientPhoto ingredient={lead} width={240} />}
                  </span>
                  <CombinationLink href={`/cuisines/${other.id}`} className="cuisine-other-name">
                    {other.name}
                  </CombinationLink>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
