import { linenClass } from "@/components/BasketSpread";
import { BasketIcon } from "@/components/BasketIcon";
import { EmptyMark } from "@/components/EmptyMark";
import { GlobeIcon } from "@/components/GlobeIcon";
import { IngredientMark } from "@/components/IngredientMark";
import { IngredientPhoto, Photo } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { SprigIcon } from "@/components/SprigIcon";
import { tiltOf } from "@/components/tilt";
import { COMBINATION_LIMIT, type Ingredient } from "@/kitchen/kitchen";
import { CombinationLink } from "./combination";
import { PanIcon } from "./combination-tray";
import { photographed, photosFirst } from "./cuisines/cuisine-fan";
import { IngredientSearch } from "./ingredient-search";
import { getKitchen } from "./kitchen";

/** The basket the hero shows filled, and the dish it makes in the photo. */
const EXAMPLE_BASKET = ["chicken-thigh", "garlic", "lemon"];

/** The Ingredient step 1 shows what goes with. */
const EXAMPLE_LEAD = "garlic";

/** How many prints lie on the table behind the notes and the card: ingredients, then dishes. */
const SCATTERED = { ingredients: 18, dishes: 6 };

/** How many drawings each way in shows of what it holds. */
const WAY_MARKS = 5;

/** The scattered prints lie on a grid this many across, each nudged off its place so they look dropped. */
const SCATTER_COLUMNS = 6;

/**
 * Home is a table spread from edge to edge of the window: prints scattered across linen, blurred behind, and on
 * them the three steps as notes, each with a glimpse of itself, then one large print: the headline, the search, and
 * a dish's photo, said on it to be what a basket makes. Below, the three ways in by the numbers: how many of each,
 * large, its name the link, a line, and a glimpse of what it holds.
 */
export default async function Home() {
  const kitchen = await getKitchen();
  const ingredients = kitchen.ingredients();
  const basket = kitchen.combination(EXAMPLE_BASKET).ingredients;
  const makes = kitchen.suggest(basket);
  const dishImage = (formulaId: string) => kitchen.dishImage(kitchen.suggestion(formulaId, [])!)?.image;
  const pictured = kitchen.formulas().flatMap((formula) => {
    const image = dishImage(formula.id);
    return image?.made === "ai-generated" ? [{ formula, image }] : [];
  });
  // The dish the basket makes, with its photo; else the first with one.
  const hero = pictured.find(({ formula }) => formula === makes[0]?.formula) ?? pictured[0];
  const lead = kitchen.ingredient(EXAMPLE_LEAD)!;
  const partners = [
    ...new Map(
      kitchen
        .pairingsByReason(lead.id)
        .flatMap(({ pairings }) => pairings)
        .map(({ ingredient }) => [ingredient.id, ingredient]),
    ).values(),
  ].slice(0, 3);
  const photos = ingredients.filter(photographed);
  const scattered = [
    ...photos.slice(0, SCATTERED.ingredients).map((ingredient) => ({
      key: ingredient.id,
      photo: <IngredientPhoto ingredient={ingredient} width={240} />,
    })),
    ...pictured
      .filter((dish) => dish !== hero)
      .slice(0, SCATTERED.dishes)
      .map(({ formula, image }) => ({ key: formula.id, photo: <Photo image={image} width={240} /> })),
  ];
  const others = makes.length - 1;
  // Each Cuisine's lead: a photo no Cuisine before it leads with, as the Cuisines page picks, so no two repeat.
  const cuisineLeads = kitchen.cuisines().reduce<Ingredient[]>((leads, cuisine) => {
    const ordered = photosFirst(kitchen.cuisine(cuisine.id)!.mostPaired);
    const lead = ordered.find((ingredient) => photographed(ingredient) && !leads.includes(ingredient)) ?? ordered[0];
    return lead ? [...leads, lead] : leads;
  }, []);
  const glimpse = (shown: Ingredient[]) =>
    shown.slice(0, WAY_MARKS).map((ingredient) => <IngredientMark key={ingredient.id} ingredient={ingredient} size="sm" />);
  const ways = [
    {
      href: "/ingredients",
      Icon: SprigIcon,
      title: "Ingredients",
      count: ingredients.length,
      line: `All ${ingredients.length}, on ${kitchen.ingredientsByCategory().length} shelves, each with what goes with it.`,
      art: glimpse(photos),
    },
    {
      href: "/cuisines",
      Icon: GlobeIcon,
      title: "Cuisines",
      count: kitchen.cuisines().length,
      line: `${kitchen.cuisines().length} cooking traditions, and what's common and pairs in each.`,
      art: glimpse(cuisineLeads),
    },
    {
      href: "/dishes",
      Icon: PanIcon,
      title: "Dishes",
      count: kitchen.formulas().length,
      line: `${kitchen.formulas().length} dishes, each with the parts your basket fills.`,
      art: pictured[2] && (
        <span className="home-way-dish">
          <Photo image={pictured[2].image} width={240} />
        </span>
      ),
    },
  ];
  const rows = Math.ceil(scattered.length / SCATTER_COLUMNS);

  return (
    <div className="home">
      <section className={`home-table ${linenClass()}`} aria-labelledby="home-title">
        <ul className="home-scatter" aria-hidden="true">
          {scattered.map(({ key, photo }, i) => {
            // Its place on the grid, nudged by up to a third of a cell either way, the same every time.
            const nudge = (range: number) => tiltOf(key + range, 3) / 9;
            const x = ((i % SCATTER_COLUMNS) + 0.5 + nudge(1)) / SCATTER_COLUMNS;
            const y = (Math.floor(i / SCATTER_COLUMNS) + 0.5 + nudge(2)) / rows;
            return (
              <li key={key} style={{ "--x": `${x * 100}%`, "--y": `${y * 100}%` } as React.CSSProperties}>
                <Polaroid tilt={tiltOf(key, 8)} still>
                  <span className="home-scatter-photo">{photo}</span>
                </Polaroid>
              </li>
            );
          })}
        </ul>
        <ol className="home-notes" aria-label="How it works">
          <Polaroid as="li" tilt={-3} still>
            <span className="home-step-number">1</span>
            <strong>Find an ingredient</strong>
            <span className="home-step-line">See what goes with it, and why.</span>
            <span className="home-step-art" aria-hidden="true">
              <IngredientMark ingredient={lead} size="sm" />
              <span className="home-step-arrow">→</span>
              <span className="home-step-art home-step-hand">
                {partners.map((ingredient) => (
                  <IngredientMark key={ingredient.id} ingredient={ingredient} size="sm" />
                ))}
              </span>
            </span>
          </Polaroid>
          <Polaroid as="li" tilt={2} still>
            <span className="home-step-number">2</span>
            <strong>Fill your basket</strong>
            <span className="home-step-line">Up to six to cook around.</span>
            <span className="home-step-art home-step-hand" aria-hidden="true">
              <BasketIcon className="home-step-basket" />
              {basket.map((ingredient) => (
                <IngredientMark key={ingredient.id} ingredient={ingredient} size="sm" />
              ))}
              {Array.from({ length: COMBINATION_LIMIT - basket.length }, (_, i) => (
                <EmptyMark key={i} />
              ))}
            </span>
          </Polaroid>
          <Polaroid as="li" tilt={-1.5} still>
            <span className="home-step-number">3</span>
            <strong>See what to make</strong>
            <span className="home-step-line">Each dish with a recipe.</span>
            {hero && (
              <CombinationLink href={`/formulas/${hero.formula.id}`} className="home-step-dish">
                {hero.formula.name}
                {others > 0 && ` and ${others} more`} →
              </CombinationLink>
            )}
          </Polaroid>
        </ol>
        <Polaroid tilt={-1} still className="home-card">
          <h1 id="home-title">Find what goes with what, and why.</h1>
          <IngredientSearch />
          <span className="home-card-photo">
            <Photo image={hero?.image} width={960} priority noted />
            {hero && (
              <span className="home-card-pill">
                {basket.map(({ name }) => name).join(" · ")} → {hero.formula.name}
              </span>
            )}
          </span>
        </Polaroid>
      </section>
      <ul className="home-ways" aria-label="Ways in">
        {ways.map(({ href, Icon, title, count, line, art }) => (
          <li key={href}>
            <span className="home-way-count">{count}</span>
            <CombinationLink href={href} className="home-way-title">
              <Icon />
              {title}
            </CombinationLink>
            <span className="home-way-line">{line}</span>
            <span className="home-way-art" aria-hidden="true">
              {art}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
