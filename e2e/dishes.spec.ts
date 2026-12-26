import { type Locator } from "@playwright/test";
import { expect, test } from "./test";

/** The dish turned over: the one print whose face says it's expanded. Every other back is inert. */
const turnedOver = (dishes: Locator) => dishes.locator(":scope > li").filter({ has: dishes.page().locator('button[aria-expanded="true"]') });

test("from Home, a Cook browses dishes, turns one over and opens its recipe, keeping the basket", async ({ page }) => {
  await page.goto("/?with=garlic");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Dishes" }).click();
  await expect(page).toHaveURL(/\/dishes\?with=garlic$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dishes");

  const dishes = page.getByRole("list", { name: "Dishes" });
  await dishes.getByRole("button", { name: /^Pan sauce.*turn over for its parts$/ }).click();
  await turnedOver(dishes).getByRole("link", { name: "Open the recipe →" }).click();
  await expect(page).toHaveURL(/\/formulas\/pan-sauce\?with=garlic$/);
  await expect(page.getByRole("heading", { level: 1, name: "Pan sauce" })).toBeVisible();
});

test("each dish's face gives its time and the parts it needs; its back says what it is and lists each part", async ({ page }) => {
  await page.goto("/dishes");
  const dishes = page.getByRole("list", { name: "Dishes" });
  await expect(dishes.locator(":scope > li")).toHaveCount(52);

  const face = dishes.getByRole("button", { name: /^Pan sauce/ });
  await expect(face).toContainText("40 min · 3 parts needed");
  await face.click();
  const panSauce = turnedOver(dishes);
  await expect(panSauce).toContainText("40 min · serves 2");
  await expect(panSauce).toContainText("Sear something, then turn the browned bits left in the pan");
  const parts = panSauce.getByRole("list", { name: "Parts" });
  await expect(parts.getByRole("listitem")).toHaveText([
    "something to sear",
    "an aromatic",
    "an acid",
    "a soft herb (optional)",
    "some heat (optional)",
  ]);
  await expect(panSauce.getByRole("link", { name: "Open the recipe →" })).toHaveAttribute("href", "/formulas/pan-sauce");
});

test("with a basket, a dish's face says how close it is, and its back which parts the basket fills", async ({ page }) => {
  await page.goto("/dishes?with=chicken-thigh,garlic,lemon");
  const dishes = page.getByRole("list", { name: "Dishes" });
  await expect(dishes.getByRole("button", { name: /^Pan sauce/ })).toContainText("Ready");
  await expect(dishes.getByRole("button", { name: /^Sheet-pan roast/ })).toContainText("needs 1 more");

  await dishes.getByRole("button", { name: /^Pan sauce/ }).click();
  const parts = turnedOver(dishes).getByRole("list", { name: "Parts" });
  await expect(parts.getByRole("listitem").first()).toHaveText("something to sear: your Chicken thigh");
});

test("the Cook sorts the dishes by time or by parts needed, and hears the new order", async ({ page }) => {
  await page.goto("/dishes?with=chicken-thigh,garlic,lemon");
  const dishes = page.getByRole("list", { name: "Dishes" });
  const first = () => dishes.locator(":scope > li").first().getByRole("button").first();
  const sort = page.getByRole("radiogroup", { name: "Sort dishes" });
  await expect(sort.getByRole("radio", { name: "As listed" })).toBeChecked();
  await expect(first()).toHaveAccessibleName(/^Pan sauce/);

  await sort.getByRole("radio", { name: "Quickest" }).check();
  await expect(first()).toHaveAccessibleName(/^Dressed greens.*10 min/);
  await expect(page.getByText("Dishes sorted quickest first.").first()).toBeAttached();

  await sort.getByRole("radio", { name: "Fewest parts" }).check();
  await expect(first()).toHaveAccessibleName(/^Skewers.*Ready/);
  await expect(dishes.locator(":scope > li").nth(1).getByRole("button").first()).toHaveAccessibleName(/^Pan sauce.*Ready/);
  await expect(dishes.locator(":scope > li").nth(2).getByRole("button").first()).toHaveAccessibleName(/needs 1 more/);
});

test("Escape on a dish's back turns it face up, with focus back on it", async ({ page }) => {
  await page.goto("/dishes");
  const dishes = page.getByRole("list", { name: "Dishes" });
  const face = dishes.getByRole("button", { name: /^Frittata/ });
  await face.click();
  await turnedOver(dishes).getByRole("link", { name: "Open the recipe →" }).focus();
  await page.keyboard.press("Escape");
  await expect(face).toHaveAttribute("aria-expanded", "false");
  await expect(face).toBeFocused();
});

test("the top nav marks Dishes as current on the Dishes page and on a dish's page", async ({ page }) => {
  for (const path of ["/dishes", "/formulas/pan-sauce"]) {
    await page.goto(path);
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Dishes" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Ingredients" })).not.toHaveAttribute("aria-current");
  }
});
