import { expect, test, type Locator } from "@playwright/test";

test("Home is one large print on a table: what a basket makes, the headline, the search, and how it works", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  const card = main.locator(".home-card");
  await expect(card.getByRole("heading", { level: 1 })).toHaveText("Find what goes with what, and why.");
  await expect(card).toContainText("Chicken thigh · Garlic · Lemon → Pan sauce");
  await expect(card.getByRole("combobox", { name: "Find an ingredient" })).toBeVisible();
  const steps = card.getByRole("list", { name: "How it works" }).getByRole("listitem");
  await expect(steps.locator("strong")).toHaveText(["Find an ingredient", "Fill your basket", "See what to make"]);
  await expect(steps.nth(2).getByRole("link", { name: /^Pan sauce and \d+ more →$/ })).toHaveAttribute("href", "/formulas/pan-sauce");
});

test("Home's ways in lead to Ingredients, Cuisines and Dishes, each row its link", async ({ page }) => {
  await page.goto("/");
  const ways = page.getByRole("list", { name: "Ways in" });
  await expect(ways.getByRole("link")).toHaveText(["Ingredients", "Cuisines", "Dishes"]);
  for (const [name, href] of [["Ingredients", "/ingredients"], ["Cuisines", "/cuisines"], ["Dishes", "/dishes"]]) {
    await expect(ways.getByRole("link", { name })).toHaveAttribute("href", href);
  }
});

test("on a wide screen, Home's three steps sit side by side; on any, the card stays on the page", async ({ page, isMobile }) => {
  await page.goto("/");
  const steps = page.locator(".home-how li");
  await expect(steps).toHaveCount(3);
  const boxes = await Promise.all([0, 1, 2].map(async (i) => (await steps.nth(i).boundingBox())!));
  // The card lies a degree askew, so a row's tops differ by a few pixels; a stack's by a step's height.
  if (!isMobile) {
    expect(Math.max(...boxes.map(({ y }) => y)) - Math.min(...boxes.map(({ y }) => y))).toBeLessThan(boxes[0].height / 2);
    expect(boxes[1].x).toBeGreaterThan(boxes[0].x + boxes[0].width / 2);
  } else expect(boxes[1].y).toBeGreaterThan(boxes[0].y + boxes[0].height / 2);
  const overflow = await page.evaluate(() => {
    const card = document.querySelector(".home-card")!.getBoundingClientRect();
    return [...document.querySelectorAll(".home-card *")].filter((el) => el.getBoundingClientRect().right > card.right + 1).length;
  });
  expect(overflow).toBe(0);
});

test("from Home, a Cook browses ingredients, fills the basket and sees what to make", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("list", { name: "Ways in" }).getByRole("link", { name: "Ingredients" }).click();
  await expect(page).toHaveURL(/\/ingredients$/);
  await page.getByRole("main").getByRole("link", { name: "Lemon" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Lemon" })).toBeVisible();

  await page.getByRole("button", { name: "Add Lemon to your basket" }).click();
  await expect(page).toHaveURL(/with=lemon$/);
  await page.getByRole("tab", { name: "by tradition" }).click();
  await page.getByRole("button", { name: "Add Garlic to your basket" }).first().click();
  await page.getByRole("link", { name: "See what to make" }).first().click();

  await expect(page).toHaveURL(/\/suggestions\?with=lemon,garlic$/);
  await expect(page.getByRole("main").getByRole("article").first()).toBeVisible();
});

test("the Ingredients page lists every Ingredient by kind", async ({ page }) => {
  await page.goto("/ingredients");
  const main = page.getByRole("main");
  await expect(main.locator(".ingredient-shelf-section h2").first()).toHaveText("Herbs");
  const herbs = main.getByRole("region", { name: "Herbs" });
  await expect(herbs.getByRole("link")).toHaveText(["Basil", "Cilantro", "Epazote", "Mint", "Parsley", "Shiso"]);
});

test("the top nav reaches Ingredients, Cuisines and Dishes on app screens, marks the current one, keeps the basket", async ({
  page,
}) => {
  for (const path of ["/", "/ingredients/lemon?with=garlic", "/suggestions?with=garlic", "/formulas/pan-sauce"]) {
    await page.goto(path);
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link")).toHaveText(["Ingredients", "Cuisines", "Dishes"]);
  }
  // The Case Study keeps a quiet header: the wordmark and its label.
  await page.goto("/case-study");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await page.goto("/cuisines/ligurian?with=garlic");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Cuisines" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Ingredients" })).not.toHaveAttribute("aria-current");
  await nav.getByRole("link", { name: "Ingredients" }).click();
  await expect(page).toHaveURL(/\/ingredients\?with=garlic$/);
  await expect(nav.getByRole("link", { name: "Ingredients" })).toHaveAttribute("aria-current", "page");
});

test("the header starts where the page's content does, with room before it", async ({ page }) => {
  for (const path of ["/", "/suggestions?with=garlic", "/ingredients/lemon?with=garlic", "/formulas/pan-sauce"]) {
    await page.goto(path);
    // Polled: a bounding box doesn't wait for the page as expect does, and is null while the page goes live.
    const box = async (locator: Locator) => {
      let found: Awaited<ReturnType<Locator["boundingBox"]>> = null;
      await expect.poll(async () => (found = await locator.boundingBox())).not.toBeNull();
      return found!;
    };
    const wordmark = await box(page.getByRole("link", { name: "MySous", exact: true }));
    const heading = await box(page.getByRole("main").getByRole("heading", { level: 1 }));
    const content = await box(page.getByRole("main"));
    // The ingredient page's first column holds its drawing; elsewhere the title leads the content.
    expect(Math.abs(wordmark.x - content.x)).toBeLessThan(2);
    const header = await box(page.locator(".site-header"));
    const first = Math.min(heading.y, content.y);
    expect(first - (header.y + header.height)).toBeGreaterThanOrEqual(24);
  }
});
