import type { Metadata } from "next";
import { GlobeIcon } from "@/components/GlobeIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { inSentence, joinWithAnd, type CuisineView, type Ingredient } from "@/kitchen/kitchen";
import { CombinationLink } from "../combination";
import { getKitchen } from "../kitchen";
import { CuisineFan, photographed, photosFirst } from "./cuisine-fan";

export const metadata: Metadata = { title: "Cuisines" };

/** How many of what a Cuisine leans on its row names, and fans out as prints. */
const GLIMPSE = 3;

const plural = (n: number, one: string) => (n === 1 ? one : `${one}s`);

/**
 * Each Cuisine's prints: what it leans on with a photo, most first, led by a photo no Cuisine above it leads with,
 * so no two rows open on the same one; its drawings stand in where it has too few photos.
 */
function prints(views: CuisineView[]): Map<string, Ingredient[]> {
  const used = new Set<string>();
  return new Map(
    views.map(({ cuisine, mostPaired }) => {
      const ordered = photosFirst(mostPaired);
      const lead = ordered.find((i) => photographed(i) && !used.has(i.id)) ?? ordered[0];
      used.add(lead.id);
      return [cuisine.id, [lead, ...ordered.filter((i) => i !== lead)].slice(0, GLIMPSE)];
    }),
  );
}

/**
 * Every Cuisine, named regionally: a second way into the same Ingredients and Pairings, as an index on paper to
 * compare at a glance. Each row is told apart by a fan of prints of what it leans on, rather than by a flag, since
 * a regional Cuisine isn't a country's; then its name, where it is, what it leans on, and its counts. Its heading is
 * the Dishes page's, as every index page's is.
 */
export default async function CuisinesPage() {
  const kitchen = await getKitchen();
  const views = kitchen.cuisines().map(({ id }) => kitchen.cuisine(id)!);
  const fans = prints(views);
  return (
    <div className="index-page">
      <SectionHeading
        id="cuisines"
        eyebrow="Cuisine du monde"
        title="Cuisines"
        Icon={GlobeIcon}
        size="page"
        aside="What’s common in a cooking tradition, and what pairs in it."
        level={1}
      />
      <ol className="cuisine-index" aria-labelledby="cuisines">
        {views.map(({ cuisine, ingredients, mostPaired, pairings }, i) => (
          <li key={cuisine.id}>
            <span className="cuisine-number" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <CuisineFan ingredients={fans.get(cuisine.id)!} />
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
        ))}
      </ol>
    </div>
  );
}
