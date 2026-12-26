import { type Page } from "@playwright/test";
import { expect, test } from "./test";

/** A column of What to make's board: "Ready now", "One away" or "A few away". */
function column(page: Page, name: string) {
  return page.getByRole("region", { name });
}

/** A dish on What to make's board, found by its Formula's name. */
function card(page: Page, formula: string) {
  return page.getByRole("main").getByRole("article").filter({ has: page.getByRole("link", { name: formula, exact: true }) });
}

/** The basket beside the board. */
function basket(page: Page) {
  return page.getByRole("main").getByRole("complementary", { name: /Your basket/ });
}

/** A Formula's Slot, found by the heading that names its role. */
function slotItem(page: Page, role: string) {
  return page
    .getByRole("main")
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { level: 3, name: role }) });
}

test("a dish the basket fills sits under Ready now, with nothing to add", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic,lemon");
  const panSauce = column(page, "Ready now").getByRole("article").filter({ hasText: "Pan sauce" });
  await expect(panSauce).toBeVisible();
  await expect(panSauce.getByRole("button")).toHaveCount(0);
});

test("a dish one Ingredient away offers it, one tap to add, and moves to Ready now", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const panSauce = column(page, "One away").getByRole("article").filter({ hasText: "Pan sauce" });
  // Only the acid is needed; optional extras aren't offered.
  await expect(panSauce.getByRole("button")).toHaveText([/Add Lemon to your basket$/]);
  await panSauce.getByRole("button", { name: "Add Lemon to your basket" }).click();
  await expect(page).toHaveURL(/with=chicken-thigh,garlic,lemon$/);
  await expect(page.getByRole("status")).toHaveText("Lemon added to your basket, 3 of 6.");
  await expect(column(page, "Ready now").getByRole("link", { name: "Pan sauce", exact: true })).toBeVisible();
});

test("the banner pictures the best match and counts the dishes by how close they are", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic,lemon");
  const banner = page.getByRole("heading", { level: 1, name: "What to make" }).locator("xpath=ancestor::header[1]");
  await expect(banner).toContainText("2 ready now");
  await banner.getByRole("link", { name: /^Pictured: / }).click();
  await expect(page).toHaveURL(/\/formulas\/[\w-]+\?with=chicken-thigh,garlic,lemon$/);
});

test("with no Combination, What to make shows six open Slots and one way forward", async ({ page }) => {
  await page.goto("/suggestions");
  const nothing = page.getByRole("region", { name: "Nothing to suggest yet" });
  await expect(nothing).toBeVisible();
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(0);
  await nothing.getByRole("link", { name: "Find an Ingredient" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("What to make lists only the dishes the basket fits", async ({ page }) => {
  // Chicken thigh and garlic cover at least half of what these eleven need, and too little of the rest.
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const links = page.getByRole("main").getByRole("article").getByRole("link");
  await expect(links).toHaveCount(11);
  const names = await links.allTextContents();
  expect(names.sort()).toEqual(["Aloo gobi", "Creamy chile stew", "Fried rice", "Hotdish", "One-pot braise", "Pan sauce", "Red wine braise", "Sheet-pan roast", "Sizzling garlic", "Skewers", "Stir-fry"]);
});

test("when no dish fits, What to make names the closest and what to add, and adding one brings a dish in", async ({
  page,
}) => {
  await page.goto("/suggestions?with=lamb,mint");
  const nothing = page.getByRole("list", { name: "Closest dishes" });
  await expect(nothing).toBeVisible();
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(0);
  await expect(page.getByText(/at least half/)).toHaveCount(0);
  const closest = nothing.getByRole("listitem").filter({ has: page.getByRole("heading", { level: 3 }) });
  await expect(closest.getByRole("heading", { level: 3 })).toHaveText(["Pan sauce", "Sheet-pan roast", "Seared plate"]);
  const panSauce = closest.filter({ has: page.getByRole("heading", { name: "Pan sauce" }) });
  await expect(panSauce).toContainText("Add one of these parts: an aromatic or an acid.");
  await panSauce.getByRole("button", { name: "Add Garlic to your basket" }).click();
  await expect(page).toHaveURL(/with=lamb%2Cmint%2Cgarlic|with=lamb,mint,garlic/);
  await expect(card(page, "Pan sauce")).toBeVisible();
  await expect(nothing).toHaveCount(0);
});

test("when no dish fits a full basket, What to make says to remove an Ingredient first", async ({ page }) => {
  // Soft herbs go only in optional parts, so six of them fit no dish.
  await page.goto("/suggestions?with=basil,mint,parsley,cilantro,shiso,epazote");
  await expect(page.getByText("Your basket is full, so remove an Ingredient before you add one.")).toBeVisible();
});

test("the basket's place for one more offers what pairs with it, one tap to add, and the dishes follow", async ({
  page,
}) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  await expect(card(page, "Grain bowl")).toHaveCount(0);
  await basket(page).getByRole("button", { name: /Room for one more/ }).click();
  const pairsWell = basket(page).getByRole("list", { name: "Pairs well with your basket" });
  // Each pairs with both; those that bring in the most dishes come first, and focus starts there.
  await expect(pairsWell.getByRole("button").first()).toHaveText(/Potato/);
  await expect(pairsWell.getByRole("button").first()).toBeFocused();

  await pairsWell.getByRole("button", { name: "Add Yogurt to your basket" }).click();
  await expect(page).toHaveURL(/with=chicken-thigh,garlic,yogurt$/);
  await expect(page.getByRole("status")).toHaveText("Yogurt added to your basket, 3 of 6.");
  await expect(card(page, "Grain bowl")).toBeVisible();
});

test("the place for one more finds any Ingredient by name, and Escape steps back out", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const place = basket(page).getByRole("button", { name: /Room for one more/ });
  await place.click();
  // The basket's column is too narrow for a card to hold the search, so it opens in a popover, behind its button.
  await basket(page).getByRole("button", { name: "Find an ingredient" }).click();
  const search = basket(page).getByRole("searchbox", { name: "Find an ingredient" });
  await search.fill("lem");
  await expect(basket(page).getByRole("list", { name: "Matches" }).getByRole("button").first()).toHaveText(/Lemon/);
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await search.press("Escape");
  await expect(basket(page).getByRole("list", { name: "Pairs well with your basket" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(place).toHaveAttribute("aria-expanded", "false");
  await expect(place).toBeFocused();
});

test("the basket offers what pairs with it when no dish fits too", async ({ page }) => {
  await page.goto("/suggestions?with=lamb,mint");
  await expect(page.getByRole("list", { name: "Closest dishes" })).toBeVisible();
  await basket(page).getByRole("button", { name: /Room for one more/ }).click();
  await expect(basket(page).getByRole("list", { name: "Pairs well with your basket" }).getByRole("button").first()).toBeVisible();
});

test("a full basket has no place for one more", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic,lemon,basil,mint,sumac");
  await expect(basket(page)).toBeVisible();
  await expect(basket(page).getByRole("button", { name: /Room for one more/ })).toHaveCount(0);
});

test("a dish opens for a basket it doesn't fit", async ({ page }) => {
  await page.goto("/formulas/frittata?with=chicken-thigh,garlic");
  await expect(page.getByRole("heading", { level: 1, name: "Frittata" })).toBeVisible();
  await expect(slotItem(page, "eggs")).toBeVisible();
});

test("removing the last Ingredient on What to make moves focus to what replaces it", async ({ page }) => {
  await page.goto("/suggestions?with=lemon");
  await page.getByRole("button", { name: "Remove Lemon" }).click();
  await expect(page.getByRole("heading", { name: "Nothing to suggest yet" })).toBeFocused();
});

test("a basket card turns over to say more, and leads to its Ingredient's page", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const garlic = basket(page).getByRole("listitem").filter({ hasText: /^Garlic/ });
  const face = garlic.getByRole("button", { name: /^Garlic/ });
  await face.click();
  await expect(face).toHaveAttribute("aria-expanded", "true");
  await expect(garlic).toContainText("Alliums");
  await garlic.getByRole("link", { name: "Open page →" }).click();
  await expect(page).toHaveURL(/\/ingredients\/garlic\?with=chicken-thigh,garlic$/);
});

test("a part's line opens below itself, and ends on its Ingredient's page", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const acid = slotItem(page, "an acid");
  const line = acid.getByRole("heading", { level: 3 }).getByRole("button");
  // Hidden commas pause a screen reader where the line's layout pauses the eye.
  await expect(line).toHaveAccessibleName(/^Lemon ?, an acid ?, Suggested$/);
  await expect(line).toHaveAttribute("aria-expanded", "false");
  const choices = acid.getByRole("group", { name: "Ingredients for an acid" });
  await expect(choices).toBeHidden();

  await line.click();
  await expect(line).toHaveAttribute("aria-expanded", "true");
  const [opened, list] = await Promise.all([line.boundingBox(), choices.boundingBox()]);
  expect(list!.y).toBeGreaterThan(opened!.y + opened!.height - 1);

  await acid.getByRole("link", { name: "Open Lemon →" }).click();
  await expect(page).toHaveURL(/\/ingredients\/lemon\?with=chicken-thigh,garlic$/);
});

test("a dish's name stands without an underline; the whole card is its link", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const panSauce = card(page, "Pan sauce");
  const title = panSauce.getByRole("link", { name: "Pan sauce" });
  expect(await title.evaluate((el) => getComputedStyle(el).textDecorationLine)).toBe("none");
  const [box, link] = await Promise.all([panSauce.boundingBox(), title.evaluate((el) => {
    const { width, height } = getComputedStyle(el, "::after");
    return { width: parseFloat(width), height: parseFloat(height) };
  })]);
  expect(link.width).toBeGreaterThan(box!.width * 0.9);
  expect(link.height).toBeGreaterThan(box!.height * 0.9);
});

test("where a part's Ingredient came from sits quietly at the end of its name's line", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const acid = slotItem(page, "an acid");
  const [tag, fill, row] = await Promise.all([
    acid.locator(".tag").boundingBox(),
    acid.locator(".slot-fill").boundingBox(),
    acid.boundingBox(),
  ]);
  expect(tag!.y + tag!.height / 2).toBeGreaterThan(fill!.y);
  expect(tag!.y + tag!.height / 2).toBeLessThan(fill!.y + fill!.height);
  expect(tag!.x + tag!.width).toBeGreaterThan(row!.x + row!.width * 0.75);
});

test("removing from the Combination is an icon, still named in words", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const remove = page.getByRole("button", { name: "Remove Garlic" });
  await expect(remove.locator("svg")).toHaveCount(1);
  await expect(remove.getByText("Remove Garlic")).toHaveClass(/visually-hidden/);
});

test("a drawing shown beside its name doesn't ring under the pointer", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover is for a pointer");
  const ring = (target: ReturnType<Page["locator"]>) =>
    target.locator(".ingredient-mark").evaluate((el) => getComputedStyle(el).boxShadow);
  await page.goto("/cuisines/southern-italian");
  const target = () => page.getByRole("main").locator("a.mark-link").first();
  // Polled: read while the page is still going live, the element can be replaced and read as "".
  await expect.poll(() => ring(target())).toBe("none");
  await target().hover();
  await page.waitForTimeout(300);
  expect(await ring(target())).toBe("none");
});

test("What to make shows the basket as cards side by side, the same size", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const items = basket(page).getByRole("list", { name: "In your basket" }).getByRole("listitem");
  // Measured untilted: each card lies a little askew.
  const place = (i: number) => items.nth(i).evaluate((el: HTMLElement) => ({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth }));
  const [first, second] = await Promise.all([place(0), place(1)]);
  expect(second.y).toBe(first.y);
  expect(second.x).toBeGreaterThan(first.x + first.width - 1);
  expect(second.width).toBe(first.width);
});

test("an Ingredient's remove button always shows, on its card's corner", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const remove = page.getByRole("button", { name: "Remove Garlic" });
  await expect(remove).toBeVisible();
  expect(await remove.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
});

test("an Ingredient's bin turns red under the pointer", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover is for a pointer");
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  const remove = page.getByRole("button", { name: "Remove Garlic" });
  await remove.hover();
  // The danger token: #b3261e in the light theme.
  await expect.poll(() => remove.evaluate((el) => getComputedStyle(el).color)).toBe("rgb(179, 38, 30)");
});

test("a suggested Ingredient on a dish can be added to the basket, and its part becomes the Cook's own", async ({
  page,
}) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const acid = slotItem(page, "an acid");
  // The Cook's own parts have nothing to add.
  await expect(slotItem(page, "an aromatic").getByRole("button", { name: /^Add / })).toHaveCount(0);

  await acid.getByRole("heading", { level: 3 }).getByRole("button").click();
  await acid.getByRole("button", { name: "Add Lemon to your basket" }).click();
  await expect(page).toHaveURL(/with=chicken-thigh,garlic,lemon$/);
  await expect(page.getByRole("status")).toHaveText("Lemon added to your basket, 3 of 6.");
  await expect(acid.locator(".tag")).toHaveText(["Yours"]);
  await expect(acid.getByRole("button", { name: /^Add / })).toHaveCount(0);
  await expect(acid.getByRole("heading", { name: "an acid" })).toBeFocused();
});

test("what a dish still needs is one tap away, under whether the basket makes it", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const needed = page.getByRole("list", { name: "To make it, add" });
  await expect(needed.getByRole("listitem")).toHaveText([/^\+Add Lemon to your basket\s*for an acid$/]);
  await needed.getByRole("button", { name: "Add Lemon to your basket" }).click();

  await expect(page).toHaveURL(/with=chicken-thigh,garlic,lemon$/);
  await expect(page.locator(".formula-readiness")).toContainText("Ready with your basket.");
  await expect(needed).toHaveCount(0);
  await expect(slotItem(page, "an acid").getByRole("heading", { name: "an acid" })).toBeFocused();
});

test("over a dish, the basket's place for one more offers first what fills the parts the dish still needs", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const basket = page.getByRole("main").getByRole("region", { name: /Your basket/ });
  const place = basket.getByRole("button", { name: /Room for one more/ });
  await place.click();
  const popover = page.locator(`#${await place.getAttribute("aria-controls")}`);
  const fills = popover.getByRole("list", { name: "Fills what this dish needs" }).getByRole("button");
  // What the dish still needs comes first, as "To make it, add" has it.
  await expect(fills.first()).toHaveText(/Lemon/);
  await fills.first().click();
  await expect(page).toHaveURL(/with=chicken-thigh,garlic,lemon$/);
  await expect(page.locator(".formula-readiness")).toContainText("Ready with your basket.");

  // Once the basket makes the dish, it offers what pairs with the basket again.
  await place.click();
  await expect(popover.getByRole("list", { name: "Pairs well with your basket" })).toBeVisible();
});

test("an emptied part offers what pairs best back, one tap away", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const aromatic = slotItem(page, "an aromatic");
  await aromatic.getByRole("heading", { level: 3 }).getByRole("button").click();
  await aromatic.getByRole("checkbox", { name: "Garlic", exact: true }).uncheck();
  // Garlic still pairs best, so it's offered back.
  await expect(page.getByRole("list", { name: "To make it, add" }).getByRole("listitem")).toHaveText([
    /^\+Add Garlic to your basket\s*for an aromatic$/,
    /^\+Add Lemon to your basket\s*for an acid$/,
  ]);
});
