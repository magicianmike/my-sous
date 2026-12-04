import { expect, test, type Page } from "@playwright/test";

/** An Ingredient's print on its kind's shelf, found by its link. */
function print(page: Page, name: string) {
  return page
    .locator(".ingredient-shelf > li")
    .filter({ has: page.getByRole("link", { name, exact: true }) });
}

const opener = (page: Page) => page.getByRole("button", { name: /^Your basket/ });

test("every print has an outlined add button, always showing, quieter than an Ingredient page's solid one", async ({
  page,
}) => {
  await page.goto("/ingredients");
  const add = print(page, "Basil").getByRole("button", { name: "Add Basil to your basket" });
  await expect(add).toBeVisible();
  await expect(add).toHaveCSS("opacity", "1");
  await expect(add).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("every print shows its photo, saying what it is, above its name, which links to it alone", async ({ page }) => {
  await page.goto("/ingredients");
  const basil = print(page, "Basil");
  const photo = basil.locator("img");
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("alt", "");
  await expect(basil.getByText("AI-generated image")).toBeVisible();
  await expect(basil.getByRole("link")).toHaveAccessibleName("Basil");
  const [photoBox, linkBox] = [await photo.boundingBox(), await basil.getByRole("link").boundingBox()];
  expect(photoBox!.y).toBeLessThan(linkBox!.y);
});

test("the page opens with a banner that says how many Ingredients there are", async ({ page }) => {
  await page.goto("/ingredients");
  const banner = page.getByRole("main").locator("header").filter({ has: page.getByRole("heading", { level: 1, name: "Ingredients" }) });
  await expect(banner).toContainText(/\d+ ingredients · \d+ kinds/);
  await expect(banner.getByRole("link", { name: "Pictured: Basil →" })).toHaveAttribute("href", "/ingredients/basil");
});

test("each kind is a shelf that scrolls sideways, while the page doesn't", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ingredients");
  const herbs = page.getByRole("region", { name: "Herbs" }).getByRole("list");
  await expect(herbs.getByRole("listitem")).toHaveCount(6);
  const [scrolls, page_] = await Promise.all([
    herbs.evaluate((list) => list.scrollWidth > list.clientWidth),
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ]);
  expect(scrolls).toBe(true);
  expect(page_).toBe(true);
});

test("one click adds an Ingredient from the list, and the Cook stays on it", async ({ page }) => {
  await page.goto("/ingredients?with=garlic");
  await page.getByRole("button", { name: "Add Basil to your basket" }).click();

  await expect(page).toHaveURL(/\/ingredients\?with=garlic,basil$/);
  await expect(page.locator(".toast-spot")).toHaveText("Basil added to your basket, 2 of 6.");
  await expect(opener(page)).toHaveAccessibleName("Your basket 2 of 6: Garlic, Basil");
  await expect(page.getByRole("button", { name: "Remove Basil from your basket" })).toBeFocused();
});

test("an Ingredient in the basket shows Remove, which takes it out", async ({ page }) => {
  await page.goto("/ingredients?with=garlic,basil");
  await page.getByRole("button", { name: "Remove Basil from your basket" }).click();

  await expect(opener(page)).toHaveAccessibleName("Your basket 1 of 6: Garlic");
  await expect(page.getByRole("button", { name: "Add Basil to your basket" })).toBeFocused();
});

test("adding from the list to a full basket says why nothing was added", async ({ page }) => {
  await page.goto("/ingredients?with=lemon,lime,garlic,tomato,mint,sumac");
  const add = page.getByRole("button", { name: "Add Basil to your basket" });
  await add.click();

  await expect(page.locator(".toast-spot")).toHaveText(/^Your basket already holds 6 Ingredients.*Remove one to add Basil\.$/);
  await expect(opener(page)).toHaveAccessibleName(/^Your basket 6 of 6/);
  await expect(add).toBeFocused();
});

const filter = (page: Page) => page.getByRole("searchbox", { name: "Find an ingredient" });

test("typing in the Ingredients page's search narrows the list below it, with a count", async ({ page }) => {
  await page.goto("/ingredients");
  await filter(page).fill("ba");
  const main = page.getByRole("main");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(main.getByRole("heading", { level: 2 })).toHaveText(["Herbs", "Condiments"]);
  await expect(main.locator(".ingredient-shelf").getByRole("link")).toHaveText(["Basil", "Doubanjiang"]);
  await expect(page.getByText("2 ingredients match.")).toBeVisible();
});

test("a name the Ingredients page doesn't have says so, and clearing shows every Ingredient", async ({ page }) => {
  await page.goto("/ingredients");
  await filter(page).fill("mango");
  await expect(page.getByText("“mango” isn’t in MySous yet.")).toBeVisible();
  await expect(page.getByText("Try another spelling, or clear the search to see every ingredient.")).toBeVisible();
  await expect(page.locator(".ingredient-shelf")).toHaveCount(0);

  await filter(page).fill("");
  await expect(page.getByRole("main").getByRole("region", { name: "Herbs" })).toBeVisible();
});

test("Enter opens the one Ingredient that matches", async ({ page }) => {
  await page.goto("/ingredients?with=garlic");
  await filter(page).fill("basi");
  await filter(page).press("Enter");
  await expect(page).toHaveURL(/\/ingredients\/basil\?with=garlic$/);
  await expect(page.getByRole("heading", { level: 1, name: "Basil" })).toBeVisible();
});

test("in the dark theme, a print's Add and Remove are written in paper's ink, as the print stays paper", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/ingredients?with=basil");
  // Paper's ink, and the light theme's danger, which paper keeps.
  await expect(print(page, "Mint").getByRole("button", { name: "Add Mint to your basket" })).toHaveCSS("color", "rgb(31, 38, 32)");
  await expect(print(page, "Basil").getByRole("button", { name: "Remove Basil from your basket" })).toHaveCSS("color", "rgb(179, 38, 30)");
});
