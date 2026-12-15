import { describe, expect, it } from "vitest";
import { expectErrors, expectKitchen, writeContent } from "./test-content";

/** A sauce with a Formula of its own, nested in a dish that takes a sauce. */
const sauceFormula = {
  id: "white-sauce",
  name: "White sauce",
  description: "Milk thickened with butter and flour.",
  slots: [{ id: "milk", role: "milk", ingredients: ["milk"] }],
  method: ["Whisk {milk} into a roux."],
};
const dishFormula = {
  id: "toastie",
  name: "Toastie",
  description: "Bread under a sauce, baked.",
  slots: [{ id: "sauce", role: "a sauce", accepts: "sauce" }],
  method: ["Spread {sauce} on bread and bake."],
};
const ingredients = {
  milk: { name: "Milk" },
  "white-sauce": { name: "White sauce", slotTypes: ["sauce"], formula: "white-sauce" },
};

describe("a nested Formula", () => {
  it("is named by the Ingredient it makes, wherever that Ingredient fills a part", async () => {
    const kitchen = await expectKitchen(
      writeContent({
        ingredients,
        pairings: [],
        formulas: [sauceFormula, dishFormula],
        recipes: {
          toastie: {
            serves: 2,
            time: { prep: 5, cook: 10 },
            fills: { sauce: "white-sauce" },
            ingredients: [{ slot: "sauce", amount: "1 cup" }],
            steps: [{ text: "Spread {sauce} on bread and bake." }],
          },
        },
      }),
    );

    expect(kitchen.ingredient("white-sauce")!.formula).toBe("white-sauce");
    expect(kitchen.ingredient("milk")!.formula).toBeUndefined();
    const toastie = kitchen.suggestion("toastie", [])!;
    expect(toastie.slots[0].fills[0].ingredient.formula).toBe("white-sauce");
    expect(kitchen.recipe(toastie)!.ingredients[0].ingredient!.formula).toBe("white-sauce");
  });

  describe("rejects content", () => {
    it("when an Ingredient names a Formula that doesn't exist", async () => {
      const errors = await expectErrors(
        writeContent({ ingredients, pairings: [], formulas: [dishFormula] }),
      );
      expect(errors).toContain('Ingredient white-sauce is made by unknown Formula "white-sauce".');
    });

    it("when a Formula could hold the Ingredient it makes", async () => {
      const errors = await expectErrors(
        writeContent({
          ingredients,
          pairings: [],
          formulas: [{ ...sauceFormula, slots: [...sauceFormula.slots, { id: "more", role: "more sauce", accepts: "sauce" }] }],
        }),
      );
      expect(errors).toContain("Formula white-sauce nests in itself: white-sauce → white-sauce.");
    });

    it("when two Formulas nest in each other", async () => {
      const errors = await expectErrors(
        writeContent({
          ingredients: {
            ...ingredients,
            toast: { name: "Toast", slotTypes: ["base"], formula: "toastie" },
          },
          pairings: [],
          formulas: [
            { ...sauceFormula, slots: [...sauceFormula.slots, { id: "base", role: "a base", accepts: "base" }] },
            dishFormula,
          ],
        }),
      );
      expect(errors).toContain("Formula toastie nests in itself: toastie → white-sauce → toastie.");
    });
  });
});
