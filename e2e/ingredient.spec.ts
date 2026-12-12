import { expect, test } from "@playwright/test";

test("a Cook opens an Ingredient, turns a Pairing over and follows it to the other Ingredient", async ({ page }) => {
  await page.goto("/ingredients");
  await page.getByRole("main").getByRole("link", { name: "Lemon", exact: true }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Lemon" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "What goes with lemon?" })).toBeVisible();
  await page.getByRole("tab", { name: "by tradition" }).click();
  const garlic = page.getByRole("tabpanel", { name: "by tradition" }).getByRole("listitem").filter({ hasText: "Garlic" });
  await garlic.getByRole("button", { name: /^Garlic.*turn over for why it goes with lemon$/ }).click();
  await expect(garlic.getByText(/Garlic and lemon juice season the tahini sauces/)).toBeVisible();

  await garlic.getByRole("link", { name: "Open page →" }).click();

  await expect(page).toHaveURL(/\/ingredients\/garlic$/);
  await expect(page.getByRole("heading", { level: 1, name: "Garlic" })).toBeVisible();
});

test("a Cook chooses why things go with an Ingredient, from its tabs", async ({ page }) => {
  await page.goto("/ingredients/chicken-thigh");
  const tabs = page.getByRole("tablist", { name: "What goes with chicken thigh?" }).getByRole("tab");
  await expect(tabs).toHaveText(["for contrast", "through shared aromas", "by tradition"]);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("list", { name: "What goes with chicken thigh, for contrast" })).toBeVisible();

  await tabs.first().press("End");
  await expect(tabs.last()).toBeFocused();
  await expect(page.getByRole("list", { name: "What goes with chicken thigh, by tradition" })).toBeVisible();
  await expect(page.getByRole("list", { name: "What goes with chicken thigh, for contrast" })).toHaveCount(0);
});

test("a Pairing's Add is on its face, and adds it without turning it over", async ({ page }) => {
  await page.goto("/ingredients/chicken-thigh");
  const shelf = page.getByRole("list", { name: "What goes with chicken thigh, for contrast" });
  await shelf.getByRole("button", { name: /^Add .* to your basket$/ }).first().click();
  await expect(shelf.getByRole("button", { name: /^Remove .* from your basket$/ })).toHaveCount(1);
  await expect(shelf.getByRole("button", { expanded: true })).toHaveCount(0);
});

test("an Ingredient with one Pairing Reason has nothing to choose between", async ({ page }) => {
  await page.goto("/ingredients/basil");
  await expect(page.getByRole("heading", { level: 3, name: "by tradition" })).toBeVisible();
  await expect(page.getByRole("tablist")).toHaveCount(0);
});

test.describe("on desktop", () => {
  test.skip(({ isMobile }) => isMobile, "two columns are the desktop layout");

  test("the Ingredient sits beside its Pairings, with the first Pairings on the first screen", async ({
    page,
  }) => {
    await page.goto("/ingredients/chicken-thigh");
    const name = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
    const pairings = (await page.getByRole("heading", { level: 2, name: "What goes with chicken thigh?" }).boundingBox())!;
    const firstPairing = (await page.locator(".pairing-shelf li").first().boundingBox())!;
    expect(pairings.x).toBeGreaterThan(name.x + name.width);
    expect(firstPairing.y + firstPairing.height).toBeLessThan(page.viewportSize()!.height);
  });
});

test("a chosen Cuisine is a solid pill; the others are white", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/ingredients/garlic?cuisine=sichuan");
  const cuisines = page.getByRole("group", { name: "Show Pairings common in" });
  // Ink, and the surface colour, white in the light theme.
  await expect(cuisines.getByRole("button", { name: /^Sichuan/ })).toHaveCSS("background-color", "rgb(31, 38, 32)");
  await expect(cuisines.getByRole("button", { name: /^Ligurian/ })).toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("at a laptop width, the Ingredient and its Pairings sit side by side, each with room", async ({ page, isMobile }) => {
  test.skip(isMobile, "the laptop layout");
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/ingredients/garlic");
  const [hero, pairings] = await Promise.all([
    page.locator(".ingredient > :first-child").boundingBox(),
    page.locator(".ingredient-pairings").boundingBox(),
  ]);
  expect(pairings!.y).toBeCloseTo(hero!.y, -1);
  expect(hero!.width).toBeGreaterThanOrEqual(360);
  expect(pairings!.width).toBeGreaterThanOrEqual(560);
});
