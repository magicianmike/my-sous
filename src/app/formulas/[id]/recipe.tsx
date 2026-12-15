import { ContentImage } from "@/components/ContentImage";
import { IngredientMark } from "@/components/IngredientMark";
import { Polaroid } from "@/components/Polaroid";
import { Tooltip } from "@/components/Tooltip";
import { inSentence, joinWithAnd, type Citation, type Ingredient, type Recipe, type Suggestion } from "@/kitchen/kitchen";
import { CombinationLink, useKitchen } from "../../combination";
import { IngredientLink } from "../../ingredient-link";

/** A source, linked when it's online. */
function Source({ citation: { title, url }, label }: { citation: Citation; label: string }) {
  // Just the word, so the guidance reads first; the title is its tooltip, and its description.
  return (
    <Tooltip label={title} describes>
      {url ? <a href={url}>{label}</a> : <cite tabIndex={0}>{label}</cite>}
    </Tooltip>
  );
}

/**
 * The dish's photo as a print taped across the page: its Recipe's, captioned as the dish as written, since what
 * fills it now may differ; or its Formula's, a typical one. Nothing is on its back, so it lies still under the
 * pointer. Without a photo, a dish with a Recipe keeps its frame, with the drawings of what's in it, and one
 * without has none.
 */
export function DishPrint({ suggestion, recipe }: { suggestion: Suggestion; recipe?: Recipe }) {
  const { kitchen } = useKitchen();
  const dish = kitchen.dishImage(suggestion);
  if (dish) {
    const caption = dish.asWritten
      ? `As written: ${joinWithAnd(dish.asWritten.map(inSentence))}.`
      : `A typical ${suggestion.formula.name.toLowerCase()}.`;
    return (
      <Polaroid tilt={-1} still className="dish-print">
        <ContentImage image={dish.image} sizes={PAGE_SIZES} priority caption={caption} />
      </Polaroid>
    );
  }
  if (!recipe) return null;
  return (
    <div className="recipe-image" aria-hidden="true">
      {suggestion.slots.flatMap(({ fills }) =>
        fills.map(({ ingredient }) => <IngredientMark key={ingredient.id} ingredient={ingredient} />),
      )}
    </div>
  );
}

/** A page of the open book: the wide page's half from 56rem, all of it below. */
const PAGE_SIZES = "(min-width: 56rem) 40rem, 100vw";

/** Whom a Recipe serves and how long it takes, in one ruled line. */
export function RecipeFacts({ recipe: { serves, time } }: { recipe: Recipe }) {
  const facts = [
    ["Serves", String(serves)],
    ["Prep", minutes(time.prep)],
    ["Cook", minutes(time.cook)],
    ["In all", minutes(time.total)],
  ];
  return (
    <dl className="recipe-facts">
      {facts.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A time as a cook says it: "40 min", "1 h 10 min". */
function minutes(total: number): string {
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/**
 * A link to the dish page of the Formula that makes an Ingredient, such as béchamel in a croque monsieur: a
 * nested Formula. Its words are the link's own, or, as "recipe" alone, named for the dish, so it reads the same
 * out of its line.
 */
export function NestedRecipeLink({ ingredient, children }: { ingredient: Ingredient; children?: React.ReactNode }) {
  const { kitchen } = useKitchen();
  const formula = kitchen.formula(ingredient.formula!)!;
  return (
    <CombinationLink href={`/formulas/${formula.id}`} aria-label={children ? undefined : `${formula.name} recipe`}>
      {children ?? "recipe →"}
    </CombinationLink>
  );
}

/** How much of each Ingredient, then the full method, written for what fills the dish now. */
export function RecipeBody({ recipe }: { recipe: Recipe }) {
  return (
    <>
      <h2 id="ingredients-heading">Ingredients</h2>
      <ul className="recipe-ingredients" aria-labelledby="ingredients-heading">
        {recipe.ingredients.map(({ amount, name, ingredient, note }, i) => (
          <li key={i}>
            {/* The space keeps the amount and name apart when read aloud or copied. */}
            <span className="recipe-amount">{amount}</span>{" "}
            <span>
              {ingredient ? <IngredientLink ingredient={ingredient}>{name}</IngredientLink> : name}
              {note && <span className="muted">, {note}</span>}
              {ingredient?.formula && (
                <span className="muted">
                  , <NestedRecipeLink ingredient={ingredient} />
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <h2 id="method-heading">Method</h2>
      <ol className="method" aria-labelledby="method-heading">
        {recipe.steps.map(({ text, safety }, i) => (
          // Steps never change order.
          <li key={i}>
            {text}
            {/* Each Ingredient's guidance, then the step's own; the list never reorders. */}
            {safety.map(({ guidance }, j) => (
              <p key={j} className="safety-note">
                {/* Validation gives all safety guidance at least one citation. */}
                <span className="tag">Food safety</span> {guidance.note}{" "}
                {guidance.citations.map((citation, j, { length }) => (
                  <span key={j}>
                    {j > 0 && ", "}
                    <Source citation={citation} label={length > 1 ? `Source ${j + 1}` : "Source"} />
                  </span>
                ))}
              </p>
            ))}
          </li>
        ))}
      </ol>
    </>
  );
}
