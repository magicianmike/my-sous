import type { Metadata } from "next";
import { IngredientPhoto } from "@/components/Photo";
import { fanOf } from "@/components/tilt";
import { inSentence, joinWithAnd, type CuisineView, type Ingredient } from "@/kitchen/kitchen";
import { CombinationLink } from "../combination";
import { getKitchen } from "../kitchen";

export const metadata: Metadata = { title: "Cuisines" };

/** How many of what a Cuisine leans on its row names, and fans out as prints. */
const GLIMPSE = 3;

const plural = (n: number, one: string) => (n === 1 ? one : `${one}s`);

/** Whether an Ingredient has a photo of its own, not one standing in. */
const photographed = ({ image }: Ingredient) => !!image && image.made !== "placeholder";

/**
 * Each Cuisine's prints: what it leans on with a photo, most first, led by a photo no Cuisine above it leads with,
 * so no two rows open on the same one; its drawings stand in where it has too few photos.
 */
function prints(views: CuisineView[]): Map<string, Ingredient[]> {
  const used = new Set<string>();
  return new Map(
    views.map(({ cuisine, mostPaired }) => {
      const ordered = [...mostPaired.filter(photographed), ...mostPaired.filter((i) => !photographed(i))];
      const lead = ordered.find((i) => photographed(i) && !used.has(i.id)) ?? ordered[0];
      used.add(lead.id);
      return [cuisine.id, [lead, ...ordered.filter((i) => i !== lead)].slice(0, GLIMPSE)];
    }),
  );
}

/**
 * Every Cuisine, named regionally: a second way into the same Ingredients and Pairings, as an index on paper to
 * compare at a glance. Each row is told apart by a fan of prints of what it leans on, rather than by a flag, since
 * a regional Cuisine isn't a country's; then its name, where it is, what it leans on, and its counts.
 */
export default async function CuisinesPage() {
  const kitchen = await getKitchen();
  const views = kitchen.cuisines().map(({ id }) => kitchen.cuisine(id)!);
  const fans = prints(views);
  return (
    <>
      <div className="cuisines-title">
        <p className="dish-eyebrow">Cuisine du monde</p>
        <h1 id="cuisines">Cuisines</h1>
        <p className="lede">What&rsquo;s common in a cooking tradition, and what pairs in it.</p>
      </div>
      <ol className="cuisine-index" aria-labelledby="cuisines">
        {views.map(({ cuisine, ingredients, mostPaired, pairings }, i) => {
          const fan = fans.get(cuisine.id)!;
          const tilt = fanOf(fan.length, 9);
          return (
            <li key={cuisine.id}>
              <span className="cuisine-number" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* The lead print last, so it lies on top. Decorative: the row names what it leans on in words. */}
              <span className="cuisine-fan" aria-hidden="true">
                {[...fan].reverse().map((ingredient, j) => (
                  <span key={ingredient.id} style={{ "--fan": `${tilt(j)}deg` } as React.CSSProperties}>
                    <IngredientPhoto ingredient={ingredient} width={240} />
                  </span>
                ))}
              </span>
              <span className="cuisine-about">
                <CombinationLink href={`/cuisines/${cuisine.id}`} className="cuisine-name">
                  {cuisine.name}
                </CombinationLink>
                <span className="cuisine-where">{cuisine.description}</span>
                <span className="cuisine-leans">
                  Leans on {joinWithAnd(mostPaired.slice(0, GLIMPSE).map(inSentence))}
                </span>
              </span>
              <span className="cuisine-counts">
                <span>
                  <strong>{ingredients.length}</strong> {plural(ingredients.length, "ingredient")}
                </span>
                <span>
                  <strong>{pairings.length}</strong> {plural(pairings.length, "pairing")}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
