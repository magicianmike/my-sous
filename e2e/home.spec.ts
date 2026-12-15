import { type Locator } from "@playwright/test";
import { expect, test } from "./test";

test("Home is a table: the three steps as notes, then one large print with the headline, the search and what a basket makes", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  const steps = main.getByRole("list", { name: "How it works" }).getByRole("listitem");
  await expect(steps.locator("strong")).toHaveText(["Find an ingredient", "Fill your basket", "See what to make"]);
  await expect(steps.nth(2).getByRole("link", { name: /^Pan sauce and \d+ more →$/ })).toHaveAttribute("href", "/formulas/pan-sauce");
  const card = main.locator(".home-card");
  await expect(card.getByRole("heading", { level: 1 })).toHaveText("Find what goes with what, and why.");
  await expect(card.getByRole("combobox", { name: "Find an ingredient" })).toBeVisible();
  await expect(card).toContainText("Chicken thigh · Garlic · Lemon → Pan sauce");
  // The notes lie above the card, the headline above the search, the search above the photo.
  const [notes, title, search, photo] = await Promise.all(
    [main.locator(".home-notes"), card.getByRole("heading", { level: 1 }), card.getByRole("combobox"), card.locator(".home-card-photo")].map(
      async (locator) => (await locator.boundingBox())!,
    ),
  );
  expect(notes.y + notes.height).toBeLessThan(title.y);
  expect(title.y + title.height).toBeLessThanOrEqual(search.y + 1);
  expect(search.y + search.height).toBeLessThan(photo.y);
});

test("Home offers the starter baskets, as the empty basket does, each filling the basket and going on to What to make", async ({ page }) => {
  await page.goto("/");
  const starters = page.getByRole("region", { name: "Start from a basket" });
  const baskets = starters.getByRole("button");
  await expect(baskets).toHaveCount(4);
  await expect(baskets.first()).toContainText("Chicken thigh · Garlic · Lemon");
  await expect(starters.getByRole("link")).toHaveCount(0);
  // A pick fills the basket and goes on to What to make with it.
  await baskets.first().click();
  await expect(page).toHaveURL(/\/suggestions\?with=chicken-thigh,garlic,lemon$/);
  await expect(page.getByRole("main").getByRole("link", { name: "Pan sauce", exact: true })).toBeVisible();
});

test("on a wide screen, Home's notes sit side by side and the search's label beside its field; nothing leaves its note or the card", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const notes = page.locator(".home-notes > li");
  await expect(notes).toHaveCount(3);
  const boxes = await Promise.all([0, 1, 2].map(async (i) => (await notes.nth(i).boundingBox())!));
  // Each note lies askew, so a row's tops differ by a few pixels; a stack's by a note's height.
  if (!isMobile) {
    expect(Math.max(...boxes.map(({ y }) => y)) - Math.min(...boxes.map(({ y }) => y))).toBeLessThan(boxes[0].height / 2);
    const [label, field] = await Promise.all([
      page.locator(".home-card label").boundingBox(),
      page.getByRole("combobox", { name: "Find an ingredient" }).boundingBox(),
    ]);
    expect(Math.abs(label!.y + label!.height / 2 - (field!.y + field!.height / 2))).toBeLessThan(10);
  } else expect(boxes[1].y).toBeGreaterThan(boxes[0].y + boxes[0].height / 2);
  // The basket's six places in step 2 among them.
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll(".home-notes > li, .home-card")].flatMap((box) => {
      const edge = box.getBoundingClientRect().right;
      return [...box.querySelectorAll("*")].filter((el) => el.getBoundingClientRect().right > edge + 1).map((el) => el.className);
    }),
  );
  expect(overflow).toEqual([]);
});

test("from Home, a Cook browses ingredients, fills the basket and sees what to make", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Ingredients" }).click();
  await expect(page).toHaveURL(/\/ingredients$/);
  await page.getByRole("main").getByRole("link", { name: "Lemon", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Lemon" })).toBeVisible();

  await page.getByRole("button", { name: "Add Lemon to your basket" }).click();
  await expect(page).toHaveURL(/with=lemon$/);
  await page.getByRole("tab", { name: "by tradition" }).click();
  await page.getByRole("button", { name: "Add Garlic to your basket" }).first().click();
  await expect(page).toHaveURL(/with=lemon,garlic$/);
  await page.getByRole("link", { name: "See what to make" }).first().click();

  await expect(page).toHaveURL(/\/suggestions\?with=lemon,garlic$/);
  await expect(page.getByRole("main").getByRole("article").first()).toBeVisible();
});

test("the Ingredients page lists every Ingredient by kind", async ({ page }) => {
  await page.goto("/ingredients");
  const main = page.getByRole("main");
  await expect(main.locator(".ingredient-shelf-section h2").first()).toHaveText("Herbs");
  const herbs = main.getByRole("region", { name: "Herbs" });
  await expect(herbs.getByRole("link")).toHaveText(["Basil", "Bay leaf", "Cilantro", "Culantro", "Dill", "Epazote", "Huacatay", "Marjoram", "Mint", "Parsley", "Perilla", "Shiso", "Tarragon", "Thai basil", "Thyme"]);
});

test("the top nav reaches Ingredients, Cuisines and Dishes on app screens, marks the current one, keeps the basket", async ({
  page,
}) => {
  for (const path of ["/", "/ingredients/lemon?with=garlic", "/suggestions?with=garlic", "/formulas/pan-sauce"]) {
    await page.goto(path);
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link")).toHaveText(["Ingredients", "Cuisines", "Dishes"]);
  }
  // The Case Study keeps a quiet header: the logo and its label.
  await page.goto("/case-study");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await page.goto("/cuisines/ligurian?with=garlic");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Cuisines" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Ingredients" })).not.toHaveAttribute("aria-current");
  // The static page's link has no basket; once the browser has read the URL, it does.
  await expect(nav.getByRole("link", { name: "Ingredients" })).toHaveAttribute("href", "/ingredients?with=garlic");
  await nav.getByRole("link", { name: "Ingredients" }).click();
  await expect(page).toHaveURL(/\/ingredients\?with=garlic$/);
  await expect(nav.getByRole("link", { name: "Ingredients" })).toHaveAttribute("aria-current", "page");
});

test("the masthead spans the page's content, its logo centred wider than a phone, with room before the content", async ({
  page,
  isMobile,
}) => {
  for (const path of ["/", "/suggestions?with=garlic", "/ingredients/lemon?with=garlic", "/formulas/pan-sauce"]) {
    await page.goto(path);
    // Polled: a bounding box doesn't wait for the page as expect does, and is null while the page goes live.
    const box = async (locator: Locator) => {
      let found: Awaited<ReturnType<Locator["boundingBox"]>> = null;
      await expect.poll(async () => (found = await locator.boundingBox())).not.toBeNull();
      return found!;
    };
    const logo = await box(page.getByRole("link", { name: "MySous", exact: true }));
    const heading = await box(page.getByRole("main").getByRole("heading", { level: 1 }));
    const content = await box(page.getByRole("main"));
    const header = await box(page.locator(".site-header"));
    expect(Math.abs(header.x - content.x)).toBeLessThan(2);
    // Set like a menu's: the logo over the middle of the page; on a phone, at the start of its row.
    if (isMobile) expect(Math.abs(logo.x - content.x)).toBeLessThan(2);
    else expect(Math.abs(logo.x + logo.width / 2 - (header.x + header.width / 2))).toBeLessThan(2);
    const first = Math.min(heading.y, content.y);
    expect(first - (header.y + header.height)).toBeGreaterThanOrEqual(24);
  }
});
