import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { linenClass } from "@/components/BasketSpread";
import { Chip } from "@/components/Chip";
import { ContentImage } from "@/components/ContentImage";
import { Disclosure } from "@/components/Disclosure";
import { DishPolaroid } from "@/components/DishPolaroid";
import { hueStyle, IngredientMark } from "@/components/IngredientMark";
import { ListRow } from "@/components/ListRow";
import { Photo } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { SectionHeading } from "@/components/SectionHeading";
import { INGREDIENT_CATEGORY_ROLES, type PairingReasonCategory } from "@/kitchen/categories";
import { commonIn, inSentence, type Ingredient, type Kitchen } from "@/kitchen/kitchen";
import { AddToCombination, CombinationLink } from "../../combination";
import { IngredientLink, IngredientMarkLink } from "../../ingredient-link";
import { getKitchen } from "../../kitchen";
import { PairingFilter } from "./pairing-filter";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const kitchen = await getKitchen();
  return kitchen.ingredients().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: (await getKitchen()).ingredient(id)?.name };
}

export default async function IngredientPage({ params }: Props) {
  const { id } = await params;
  const kitchen = await getKitchen();
  const ingredient = kitchen.ingredient(id);
  if (!ingredient) notFound();
  const components = kitchen.blendComponents(id);

  return (
    <>
      {/* An open book: the Ingredient on the left page, what pairs with it on the right, the spine between. */}
      <div className="ingredient">
        <section className="ingredient-lead hue" aria-labelledby="ingredient-name" style={hueStyle(ingredient.colour)}>
          <div className="ingredient-title">
            <p className="dish-eyebrow">{INGREDIENT_CATEGORY_ROLES[ingredient.category]}</p>
            <h1 id="ingredient-name">{ingredient.name}</h1>
          </div>
          {/* Its photo as a print, its drawing on the print's corner; or the drawing alone, large, until it has one. */}
          <div className="ingredient-print">
            {ingredient.image ? (
              <Polaroid tilt={-1} still className="dish-print">
                <ContentImage image={ingredient.image} sizes={PAGE_SIZES} priority noteOnImage />
              </Polaroid>
            ) : null}
            <div className="hero-mark">
              <IngredientMark ingredient={ingredient} size={ingredient.image ? "md" : "lg"} drawIn />
            </div>
          </div>
          <div className="ingredient-actions">
            <AddToCombination ingredientId={ingredient.id} />
            {ingredient.cuisines.length > 0 && (
              <div className="common-in">
                <span id="common-in-label" className="dish-eyebrow">
                  Common in
                </span>
                <ul className="chips" aria-labelledby="common-in-label">
                  {ingredient.cuisines.map((cuisine) => (
                    <li key={cuisine.id}>
                      <Chip colour={ingredient.colour}>
                        <CombinationLink href={`/cuisines/${cuisine.id}`}>{cuisine.name}</CombinationLink>
                      </Chip>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="about">
            {ingredient.essay.split(/\n\s*\n/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {ingredient.culturalContext && (
              <>
                <h2>Cultural context</h2>
                <p className="context">{ingredient.culturalContext}</p>
              </>
            )}
          </div>
          {/* The tip, on a slip of paper taped to the page. */}
          <Polaroid tilt={-1.5} still className="tip">
            <h2>Tip</h2>
            <p>{ingredient.tip}</p>
          </Polaroid>
          {components.length > 0 && (
            <div className="components">
              <h2>Typically includes</h2>
              <ul className="chips">
                {components.map(({ name, ingredient: component }) => (
                  <li key={name}>
                    {component ? (
                      <Chip colour={component.colour} leading={<IngredientMarkLink ingredient={component} />}>
                        <IngredientLink ingredient={component}>{name}</IngredientLink>
                      </Chip>
                    ) : (
                      <Chip>{name}</Chip>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <div className="ingredient-pairings">
          <h2>Pairs well with</h2>
          <PairingFilter
            cuisines={kitchen.pairingCuisines(id)}
            groups={kitchen.pairingsByReason(id).map(({ category, heading, pairings }) => ({
              category,
              heading,
              rows: pairings.map(({ ingredient: paired, reasons, cuisines }) => ({
                key: paired.id,
                cuisineIds: cuisines.map(({ id }) => id),
                node: (
                  <ListRow
                    mark={<IngredientMarkLink ingredient={paired} size="md" />}
                    title={<IngredientLink ingredient={paired} />}
                    action={<AddToCombination ingredientId={paired.id} emphasis="secondary" />}
                  >
                    {reasons.map((reason) => (
                      <div key={reason.note}>
                        <p>{reason.note}</p>
                        {(reason.detail || cuisines.length > 0) && (
                          <Disclosure summary="More" hiddenSummary={moreAbout(ingredient, paired, category)}>
                            {reason.detail && <p>{reason.detail}</p>}
                            {cuisines.length > 0 && <p className="muted">{commonIn(cuisines)}</p>}
                          </Disclosure>
                        )}
                      </div>
                    ))}
                  </ListRow>
                ),
              })),
            }))}
          />
        </div>
      </div>

      <Dishes kitchen={kitchen} ingredient={ingredient} />
    </>
  );
}

/** A page of the open book: the wide page's left, from 56rem; all of it below. */
const PAGE_SIZES = "(min-width: 56rem) 30rem, 100vw";

/** The dishes the Ingredient goes into, as prints on linen: each opens the dish with what's in the basket. */
function Dishes({ kitchen, ingredient }: { kitchen: Kitchen; ingredient: Ingredient }) {
  const dishes = kitchen
    .formulas()
    .map((formula) => kitchen.suggestion(formula.id, [ingredient])!)
    .filter(({ slots }) => slots.some(({ fills }) => fills.some((fill) => fill.ingredient.id === ingredient.id)));
  if (dishes.length === 0) return null;
  return (
    <section className="ingredient-dishes" aria-labelledby="ingredient-dishes">
      <SectionHeading
        id="ingredient-dishes"
        eyebrow="À la carte"
        title={`Dishes with ${inSentence(ingredient)}`}
        count={dishes.length}
      />
      <ul className={`ingredient-shelf ${linenClass()}`}>
        {dishes.map((suggestion) => (
          <li key={suggestion.formula.id}>
            <DishPolaroid
              id={suggestion.formula.id}
              photo={<Photo image={kitchen.dishImage(suggestion)?.image} width={480} noted />}
              renderName={(className) => (
                <CombinationLink href={`/formulas/${suggestion.formula.id}`} className={className}>
                  {suggestion.formula.name}
                </CombinationLink>
              )}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Finishes "More" for assistive technology, so each one says which Pairing it opens. */
function moreAbout(ingredient: Ingredient, paired: Ingredient, category: PairingReasonCategory): string {
  return `about ${inSentence(ingredient)} and ${inSentence(paired)}, ${category}`;
}
