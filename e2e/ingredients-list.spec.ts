import { type Page } from "@playwright/test";
import { expect, test } from "./test";

/** An Ingredient's print on its kind's shelf, found by its link. */
function print(page: Page, name: string) {
  return page
    .locator(".ingredient-shelf > li")
    .filter({ has: page.getByRole("link", { name, exact: true }) });
}

const opener = (page: Page) => page.getByRole("button", { name: /^Your basket/ });

/** How far the stuck search sits from the foot of the header's bar, which takes the masthead's place once it has gone. */
const underHeaderBar = async (page: Page) => {
  const [search, bar] = await Promise.all([
    page.locator(".ingredient-finder-bar").boundingBox(),
    page.locator(".site-bar-row").boundingBox(),
  ]);
  return search && bar ? Math.abs(search.y - (bar.y + bar.height)) : Infinity;
};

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

test("each index page opens with the Dishes page's heading: its title, a label under it, and what it holds", async ({ page }) => {
  for (const [path, title, eyebrow] of [
    ["/dishes", "Dishes", "À la carte"],
    ["/ingredients", "Ingredients", "Garde-manger"],
    ["/cuisines", "Cuisines", "Cuisine du monde"],
  ]) {
    await page.goto(path);
    const heading = page.getByRole("main").locator("header").filter({ has: page.getByRole("heading", { level: 1, name: title }) });
    await expect(heading.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(heading).toContainText(eyebrow);
  }
});

test("each kind's prints wrap to rows, two to a row on a phone, and nothing scrolls sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ingredients");
  const herbs = page.getByRole("region", { name: "Herbs" }).getByRole("list");
  await expect(herbs.getByRole("listitem")).toHaveCount(15);
  // Polled: on a slow machine the prints can be measured before they've wrapped into rows.
  const rows = () =>
    herbs
      .getByRole("listitem")
      .evaluateAll((prints) => new Set(prints.map((print) => Math.round(print.getBoundingClientRect().top))).size);
  await expect.poll(rows).toBe(8);
  const [scrolls, page_] = await Promise.all([
    herbs.evaluate((list) => list.scrollWidth > list.clientWidth),
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ]);
  expect(scrolls).toBe(false);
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

test("typing in the Ingredients page's search narrows the list below it, with a count", async ({ page, isMobile }) => {
  await page.goto("/ingredients");
  await filter(page).fill("ba");
  const main = page.getByRole("main");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(main.locator(".ingredient-shelf-section h2")).toHaveText(["Herbs", "Produce", "Meat", "Fish and seafood", "Condiments"]);
  // The kinds, where there are any (a phone has the search alone), narrow with the shelves.
  if (!isMobile) await expect(main.getByRole("navigation", { name: "Kinds" }).getByRole("link")).toHaveText(["Herbs", "Produce", "Meat", "Fish and seafood", "Condiments"]);
  await expect(main.locator(".ingredient-shelf").getByRole("link")).toHaveText(["Basil", "Bay leaf", "Thai basil", "Cabbage", "Rutabaga", "Bacon", "Sea bass", "Doubanjiang"]);
  await expect(page.getByText("8 ingredients match.")).toBeVisible();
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
  await filter(page).fill("cumi");
  await filter(page).press("Enter");
  await expect(page).toHaveURL(/\/ingredients\/cumin\?with=garlic$/);
  await expect(page.getByRole("heading", { level: 1, name: "Cumin" })).toBeVisible();
});

test("in the dark theme, a print's Add and Remove are written in paper's ink, as the print stays paper", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/ingredients?with=basil");
  // Paper's ink, and the light theme's danger, which paper keeps.
  await expect(print(page, "Mint").getByRole("button", { name: "Add Mint to your basket" })).toHaveCSS("color", "rgb(31, 38, 32)");
  await expect(print(page, "Basil").getByRole("button", { name: "Remove Basil from your basket" })).toHaveCSS("color", "rgb(179, 38, 30)");
});

test("the kinds under the search jump to their shelf, stay at the top with it as the shelves scroll by, and mark the one in view", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "a phone has the search alone");
  await page.goto("/ingredients");
  const kinds = page.getByRole("navigation", { name: "Kinds" });
  await kinds.getByRole("link", { name: "Condiments", exact: true }).click();
  await expect(page).toHaveURL(/#shelf-condiment$/);
  await expect(kinds.getByRole("link", { name: "Condiments", exact: true })).toHaveAttribute("aria-current", "location");
  await expect(kinds.locator("[aria-current]")).toHaveCount(1);
  // The search and the kinds stuck to the top, under the header's bar, and the shelf jumped to just below them, its
  // heading in sight.
  await expect(filter(page)).toBeInViewport();
  await expect.poll(() => underHeaderBar(page)).toBeLessThanOrEqual(2);
  const [bar, heading] = [
    await kinds.boundingBox(),
    await page.getByRole("heading", { level: 2, name: "Condiments" }).boundingBox(),
  ];
  expect(heading!.y).toBeGreaterThan(bar!.y + bar!.height);
  expect(heading!.y).toBeLessThan(bar!.y + bar!.height + 100);
});

test("on a phone, the search alone stays at the top as the shelves scroll by, with no kinds or ideas", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "the phone layout");
  await page.goto("/ingredients");
  // Live, so the shelves are the page's own and stay put while it scrolls.
  await expect(filter(page)).toBeEnabled();
  await expect(page.getByRole("navigation", { name: "Kinds" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: /^Pairs/ })).toHaveCount(0);
  await page.getByRole("heading", { level: 2, name: "Condiments" }).scrollIntoViewIfNeeded();
  await expect(filter(page)).toBeInViewport();
  await expect.poll(() => underHeaderBar(page)).toBeLessThanOrEqual(2);
});

test("beside the search, a few to add in a tap: those that pair with the most, then those that pair well with the basket", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "a phone has the search alone");
  await page.goto("/ingredients");
  const ideas = page.getByRole("region", { name: "Pairs with the most" });
  await expect(ideas.getByRole("button")).toHaveCount(8);
  await ideas.getByRole("button", { name: "Add Garlic to your basket" }).click();
  await expect(page).toHaveURL(/\?with=garlic$/);
  const pairs = page.getByRole("region", { name: "Pairs well with your basket" });
  await expect(pairs.getByRole("button").first()).toBeVisible();
  await expect(pairs.getByRole("button", { name: "Add Garlic to your basket" })).toHaveCount(0);
});

test("with a full basket, the finder offers none to add", async ({ page }) => {
  await page.goto("/ingredients?with=lemon,garlic,basil,tomato,onion,rice");
  await expect(filter(page)).toBeEnabled();
  await expect(page.getByRole("region", { name: /^Pairs/ })).toHaveCount(0);
});
