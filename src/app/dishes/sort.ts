export type DishSort = "listed" | "time" | "parts";

/** What a dish is sorted by: how long it takes, and how many of its parts are still to fill. */
export type Sortable = { minutes?: number; partsNeeded: number };

/**
 * Dishes in the chosen order: as listed; quickest first; or fewest parts needed first. Each breaks a tie with the
 * other, then keeps the listed order; a dish with no time goes last when sorting by time.
 */
export function sortDishes<T extends Sortable>(dishes: T[], by: DishSort): T[] {
  if (by === "listed") return dishes;
  const time = ({ minutes }: T) => minutes ?? Infinity;
  const byTime = (a: T, b: T) => (time(a) === time(b) ? 0 : time(a) - time(b));
  const byParts = (a: T, b: T) => a.partsNeeded - b.partsNeeded;
  return dishes.toSorted(by === "time" ? (a, b) => byTime(a, b) || byParts(a, b) : (a, b) => byParts(a, b) || byTime(a, b));
}
