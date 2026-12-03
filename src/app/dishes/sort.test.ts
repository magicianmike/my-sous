import { describe, expect, it } from "vitest";
import { sortDishes } from "./sort";

const dishes = [
  { id: "braise", minutes: 135, partsNeeded: 1 },
  { id: "pickle", minutes: 15, partsNeeded: 2 },
  { id: "sauce", minutes: 40, partsNeeded: 0 },
  { id: "rice", minutes: 30, partsNeeded: 1 },
  { id: "plate", minutes: 30, partsNeeded: 2 },
  { id: "untimed", partsNeeded: 0 },
];
const ids = (sorted: { id: string }[]) => sorted.map(({ id }) => id);

describe("sortDishes", () => {
  it("keeps the listed order", () => {
    expect(ids(sortDishes(dishes, "listed"))).toEqual(["braise", "pickle", "sauce", "rice", "plate", "untimed"]);
  });

  it("puts the quickest first, fewer parts first among equal times, and a dish with no time last", () => {
    expect(ids(sortDishes(dishes, "time"))).toEqual(["pickle", "rice", "plate", "sauce", "braise", "untimed"]);
  });

  it("puts the fewest parts needed first, quickest first among equals", () => {
    expect(ids(sortDishes(dishes, "parts"))).toEqual(["sauce", "untimed", "rice", "braise", "pickle", "plate"]);
  });

  it("leaves what it's given as it was", () => {
    const given = [...dishes];
    sortDishes(given, "time");
    expect(given).toEqual(dishes);
  });
});
