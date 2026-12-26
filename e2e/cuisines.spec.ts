import { type Page } from "@playwright/test";
import { expect, test } from "./test";

test("from Home, a Cook explores a Cuisine, opens an Ingredient and filters its Pairings to it", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Cuisines" }).click();
  await expect(page).toHaveURL(/\/cuisines$/);
  await page.getByRole("link", { name: "Southern Italian" }).click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Southern Italian");
  const common = page.getByRole("list", { name: "Ingredients common in Southern Italian cooking" });
  await expect(common.getByRole("link", { name: "Garlic" })).toBeVisible();
  // Its Pairings gathered under what it leans on, garlic first.
  const garlicGroup = page.getByRole("region", { name: "With garlic" });
  await expect(garlicGroup.getByRole("listitem").first()).toContainText(/\w+/);

  // Each Ingredient opens on its Pairings by tradition, narrowed to the Cuisine.
  await common.getByRole("link", { name: "Garlic" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Garlic" })).toBeVisible();
  await expect(page).toHaveURL(/\/ingredients\/garlic\?cuisine=southern-italian$/);
  await expect(page.getByRole("tab", { name: "by tradition" })).toHaveAttribute("aria-selected", "true");
  const filter = page.getByRole("group", { name: "Show Pairings common in" });
  await expect(filter.getByRole("button", { name: /^Southern Italian/ })).toHaveAttribute("aria-pressed", "true");
  const prints = page.locator(".pairing-shelf li");
  const filtered = await prints.count();

  await filter.getByRole("button", { name: /^Any cuisine/ }).click();
  await expect(page).toHaveURL(/\/ingredients\/garlic$/);
  await expect.poll(() => prints.count()).toBeGreaterThan(filtered);
  const all = await prints.count();
  await filter.getByRole("button", { name: /^Southern Italian/ }).click();
  await expect(page).toHaveURL(/\/ingredients\/garlic\?cuisine=southern-italian$/);
  const status = page.locator(".filter-status");
  await expect(status).toHaveText(new RegExp(`^${filtered} of ${all} common in Southern Italian cooking\\. Show all$`));
  await expect(status).toHaveAttribute("aria-live", "polite");
  await expect(prints).toHaveCount(filtered);
  expect(filtered).toBeGreaterThan(0);
  expect(filtered).toBeLessThan(all);

  // Clearing, by Show all or by going Back.
  await status.getByRole("button", { name: "Show all" }).click();
  await expect(page).toHaveURL(/\/ingredients\/garlic$/);
  await expect(prints).toHaveCount(all);
  await page.goBack();
  await expect(filter.getByRole("button", { name: /^Southern Italian/ })).toHaveAttribute("aria-pressed", "true");
  await expect(prints).toHaveCount(filtered);
});

test("a filtered Ingredient keeps the basket, and opens filtered from a link", async ({ page }) => {
  await page.goto("/ingredients/garlic?with=lemon&cuisine=cantonese");
  const filter = page.getByRole("group", { name: "Show Pairings common in" });
  await expect(filter.getByRole("button", { name: /^Cantonese/ })).toHaveAttribute("aria-pressed", "true");
  await filter.getByRole("button", { name: /^Any cuisine/ }).click();
  await expect(page).toHaveURL(/\/ingredients\/garlic\?with=lemon$/);
});

test("an Ingredient's Cuisines lead to their pages", async ({ page }) => {
  await page.goto("/ingredients/lemon");
  await page.getByRole("list", { name: "Common in" }).getByRole("link", { name: "Southern Italian" }).click();
  await expect(page).toHaveURL(/\/cuisines\/southern-italian$/);
});

/** A Cuisine's row in the index, found by its name's link. */
const row = (page: Page, name: string) =>
  page
    .getByRole("list", { name: "Cuisines" })
    .getByRole("listitem")
    .filter({ has: page.getByRole("link", { name, exact: true }) });

test("the Cuisines index gives each Cuisine a row: where it is, what it leans on, and its counts", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/cuisines");
  await expect(page.getByRole("list", { name: "Cuisines" }).getByRole("listitem")).toHaveCount(19);
  const sichuan = row(page, "Sichuan");
  await expect(sichuan).toContainText(/The cooking of Sichuan province/);
  await expect(sichuan).toContainText("Leans on sichuan pepper, black vinegar and doubanjiang");
  await expect(sichuan).toContainText("20 ingredients");
  await expect(sichuan).toContainText(/\d+ pairings/);
  // A fan of three prints, decorative: the row names what it leans on in words.
  await expect(sichuan.locator(".cuisine-fan img, .cuisine-fan .ingredient-mark")).toHaveCount(3);
  await expect(sichuan.locator(".cuisine-fan")).toHaveAttribute("aria-hidden", "true");
  await sichuan.getByRole("link", { name: "Sichuan" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Sichuan" })).toBeVisible();
});

test("a Cuisine's row counts its Ingredients and Pairings", async ({ page }) => {
  await page.goto("/cuisines");
  const ligurian = row(page, "Ligurian");
  await expect(ligurian.locator(".cuisine-counts > *")).toHaveText(["18 ingredients", "15 pairings"]);
});

test("no two Cuisines in the index lead with the same photo", async ({ page }) => {
  await page.goto("/cuisines");
  // The lead print is the last in each fan, lying on top.
  const leads = await page
    .locator(".cuisine-fan > :last-child img")
    .evaluateAll((images) => images.map((image) => (image as HTMLImageElement).src));
  expect(leads).toHaveLength(19);
  expect(new Set(leads).size).toBe(19);
});

test("on a narrow screen, the Cuisines index keeps each name, where it is and its counts", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/cuisines");
  const sichuan = row(page, "Sichuan");
  await expect(sichuan.getByRole("link", { name: "Sichuan" })).toBeVisible();
  await expect(sichuan.getByText(/The cooking of Sichuan province/)).toBeVisible();
  await expect(sichuan.getByText("ingredients")).toBeVisible();
  await expect(sichuan.locator(".cuisine-number")).toBeHidden();
});

test("a Cuisine's page keeps the basket on its links, and the Cuisine's filter after it", async ({ page }) => {
  await page.goto("/cuisines/southern-italian?with=lemon");
  const common = page.getByRole("list", { name: "Ingredients common in Southern Italian cooking" });
  await expect(common.getByRole("link", { name: "Garlic" })).toHaveAttribute(
    "href",
    "/ingredients/garlic?with=lemon&cuisine=southern-italian",
  );
});

test("a Cuisine's Pairings are each listed once, under the first of the two it leans on", async ({ page }) => {
  await page.goto("/cuisines/southern-italian");
  const groups = page.locator(".cuisine-group");
  await expect(groups.first().getByRole("heading")).toHaveText(/^With garlic\s*13$/);
  const partners = await groups.locator("li").count();
  expect(partners).toBe(58);
});
