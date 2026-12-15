import { type Locator, type Page } from "@playwright/test";
import { expect, test } from "./test";

/** A dish's part, found by the heading that names its role. */
function part(page: Page, role: string) {
  return page
    .getByRole("main")
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { level: 3, name: role }) });
}

function ingredientLines(page: Page) {
  return page.getByRole("main").getByRole("list", { name: "Ingredients" }).getByRole("listitem");
}

test("with an empty basket, a dish with a recipe fills its parts from the recipe", async ({ page }) => {
  await page.goto("/formulas/pan-sauce");
  await expect(part(page, "something to sear")).toContainText("Chicken thigh");
  await expect(part(page, "something to sear").locator(".tag")).toHaveText(["Suggested"]);

  await expect(page.getByRole("main").getByRole("definition")).toHaveText([
    "2",
    "10 min",
    "30 min",
    "40 min",
  ]);
  await expect(ingredientLines(page).first()).toContainText("4 chicken thighs");

  const steps = page.getByRole("main").getByRole("list", { name: "Method" }).getByRole("listitem");
  const cooking = steps.filter({ hasText: "cooked through" });
  await expect(cooking).toContainText("Food safety");
  await expect(cooking).toContainText("165°F / 74°C");
  // Each source is a short link; its title is a tooltip, which screen readers hear as its description.
  const source = cooking.getByRole("link", { name: "Source 1", exact: true });
  await expect(source).toHaveAccessibleDescription(/^Safe Minimum Internal Temperature Chart/);
  await expect(cooking.getByRole("link", { name: "Source 2", exact: true })).toHaveAccessibleDescription(
    /^Chicken from Farm to Table/,
  );
  // What shows: the guidance, then just the words; the titles stay hidden until a tooltip opens.
  // innerText breaks lines around each link's inline-flex anchor; on screen they sit in the sentence.
  const shown = (await cooking.locator(".safety-note").innerText()).replace(/\s+/g, " ").replace(/ ,/g, ",").trim();
  expect(shown).toMatch(/raw\. Source 1, Source 2$/);
  await expect(source).not.toHaveAttribute("title");
});

test("a source's title shows in a tooltip on hover and on focus, and Escape closes it", async ({ page }) => {
  await page.goto("/formulas/pan-sauce");
  const cooking = page.getByRole("main").getByRole("list", { name: "Method" }).getByRole("listitem").filter({ hasText: "cooked through" });
  const source = cooking.getByRole("link", { name: "Source 1", exact: true });
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toHaveCount(0);

  await source.hover();
  await expect(tooltip).toHaveText(/^Safe Minimum Internal Temperature Chart/);
  await page.mouse.move(0, 0);
  await expect(tooltip).toHaveCount(0);

  await source.focus();
  await expect(tooltip).toHaveText(/^Safe Minimum Internal Temperature Chart/);
  await page.keyboard.press("Escape");
  await expect(tooltip).toHaveCount(0);
  await expect(source).toBeFocused();
});

test("food safety guidance stands out from the step around it, on its own background", async ({ page }) => {
  await page.goto("/formulas/pan-sauce");
  const steps = page.getByRole("main").getByRole("list", { name: "Method" }).getByRole("listitem");
  const background = (locator: ReturnType<typeof steps.first>) =>
    locator.evaluate((el) => {
      // The colour painted behind it: its own, or the nearest ancestor's.
      for (let node: Element | null = el; node; node = node.parentElement) {
        const colour = getComputedStyle(node).backgroundColor;
        if (colour !== "rgba(0, 0, 0, 0)") return colour;
      }
      return "";
    });
  const cooking = steps.filter({ hasText: "cooked through" });
  const note = cooking.locator(".safety-note");

  expect(await background(note)).not.toBe(await background(cooking));
});

test("the recipe follows the basket and every change, amounts included", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,lime");
  const acidLine = ingredientLines(page).filter({ has: page.getByRole("link", { name: /^(limes|lemon)$/ }) });
  await expect(acidLine).toHaveText(/^2 limes, juiced/);

  const acid = part(page, "an acid");
  await acid.getByRole("heading", { level: 3 }).getByRole("button").click();
  await acid.getByRole("checkbox", { name: "Lemon", exact: true }).check();
  await acid.getByRole("checkbox", { name: "Lime", exact: true }).uncheck();

  await expect(acidLine).toHaveText(/^1 lemon, juiced/);
  await expect(page.getByRole("main").getByRole("list", { name: "Method" })).toContainText("lemon juice");
});

test("a part can hold two Ingredients from the basket, each with its full amount, and the Cook can take one out", async ({
  page,
}) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic,ginger");
  const aromatic = part(page, "an aromatic");
  await expect(aromatic.locator(".slot-fill")).toHaveText(["Garlic", "Ginger"]);
  await expect(ingredientLines(page).filter({ hasText: /^3 cloves garlic/ })).toHaveCount(1);
  await expect(ingredientLines(page).filter({ hasText: /^a thumb-sized piece ginger/ })).toHaveCount(1);
  await expect(page.getByRole("main").getByRole("list", { name: "Method" })).toContainText("add garlic and ginger");

  await aromatic.getByRole("heading", { level: 3 }).getByRole("button").click();
  await aromatic.getByRole("checkbox", { name: "Ginger" }).uncheck();
  await expect(aromatic.locator(".slot-fill")).toHaveText(["Garlic"]);
  await expect(page.getByRole("status")).toHaveText("Ginger taken out of an aromatic. Undo puts it back.");
  await aromatic.getByRole("button", { name: "Undo change to an aromatic" }).click();
  await expect(aromatic.locator(".slot-fill")).toHaveText(["Garlic", "Ginger"]);
});

test("the Cook can keep adding Ingredients to a part, with no limit", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const aromatic = part(page, "an aromatic");
  await aromatic.getByRole("heading", { level: 3 }).getByRole("button").click();
  await aromatic.getByRole("checkbox", { name: "Ginger" }).check();

  await expect(aromatic.locator(".slot-fill")).toHaveText(["Garlic", "Ginger"]);
  await expect(aromatic.locator(".tag")).toHaveText(["Yours", "Added"]);
  await expect(page.getByRole("status")).toHaveText("Ginger is now also an aromatic. Undo takes it out.");

  await aromatic.getByRole("checkbox", { name: "Scallion" }).check();
  await expect(aromatic.locator(".slot-fill")).toHaveText(["Garlic", "Ginger", "Scallion"]);
  await expect(page.getByRole("main").getByRole("list", { name: "Method" })).toContainText("garlic, ginger and scallion");
  // Every aromatic can go in.
  const rest = aromatic.getByRole("checkbox", { checked: false });
  const others = await rest.count();
  expect(others).toBeGreaterThan(0);
  for (let i = 0; i < others; i++) await rest.first().check();
  await expect(rest).toHaveCount(0);
  await expect(aromatic.locator(".slot-fill")).toHaveCount(3 + others);
});

test("a dish with a staple fills it from its list, and a step can carry its own cited safety guidance", async ({
  page,
}) => {
  await page.goto("/formulas/quick-pickle");
  // The vinegar part lists the vinegars a pickle can be made with, rather than every acid.
  const acid = part(page, "a vinegar of at least 5% acidity");
  await expect(acid).toContainText("Cider vinegar");
  await acid.getByRole("heading", { level: 3 }).getByRole("button").click();
  const vinegars = acid.getByRole("checkbox");
  await expect(vinegars).toHaveCount(2);
  await expect(vinegars.nth(0)).toHaveAccessibleName("Cider vinegar");
  await expect(vinegars.nth(1)).toHaveAccessibleName("White wine vinegar");

  const steps = page.getByRole("main").getByRole("list", { name: "Method" }).getByRole("listitem");
  const keeping = steps.filter({ hasText: "Lid the jar" });
  await expect(keeping.locator(".safety-note")).toContainText("isn't shelf-stable");
  await expect(keeping.getByRole("link", { name: "Source 2", exact: true })).toHaveAccessibleDescription(
    /^Let's Preserve: Quick Process Pickles/,
  );
});

test("fried rice shows the rice's own guidance on cooling and on reheating", async ({ page }) => {
  await page.goto("/formulas/fried-rice");
  const steps = page.getByRole("main").getByRole("list", { name: "Method" }).getByRole("listitem");
  await expect(steps.first().locator(".safety-note")).toContainText("refrigerate it within an hour");
  await expect(steps.filter({ hasText: "steaming hot" }).first().locator(".safety-note")).toContainText(
    "reheat rice only once",
  );
});

test("the way back is named in words alone; its arrow is for the eye", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  await page.getByRole("link", { name: "Back to what to make", exact: true }).click();
  await expect(page).toHaveURL(/\/suggestions\?with=chicken-thigh,garlic$/);
});

/**
 * Clicks a link scrolled to the middle of the screen. Playwright scrolls a link only as far as it must, which can
 * leave it under the sticky bar at the top of a phone screen on a long dish page.
 */
async function clickCentred(link: Locator) {
  await link.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await link.click();
}

test("the next dish is the one after it on What to make, and after the last comes the first", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  await expect(page.getByRole("main").locator("a[href^='/formulas/']").first()).toBeAttached();
  const hrefs = await page
    .getByRole("main")
    .locator("a[href^='/formulas/']")
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")!))]);
  expect(hrefs.length).toBeGreaterThan(1);

  await page.goto(hrefs[0]);
  const next = page.getByRole("main").getByRole("link", { name: /^Next / });
  await clickCentred(next);
  await expect(page).toHaveURL(hrefs[1]);

  await page.goto(hrefs.at(-1)!);
  await clickCentred(next);
  await expect(page).toHaveURL(hrefs[0]);
});

test("the previous dish is the one before it on What to make, and before the first comes the last", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  await expect(page.getByRole("main").locator("a[href^='/formulas/']").first()).toBeAttached();
  const hrefs = await page
    .getByRole("main")
    .locator("a[href^='/formulas/']")
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")!))]);
  expect(hrefs.length).toBeGreaterThan(2);

  await page.goto(hrefs[1]);
  const previous = page.getByRole("main").getByRole("link", { name: /^Previous / });
  await clickCentred(previous);
  await expect(page).toHaveURL(hrefs[0]);

  await clickCentred(previous);
  await expect(page).toHaveURL(hrefs.at(-1)!);
});

test("with nothing in the basket, there's no dish either side", async ({ page }) => {
  await page.goto("/formulas/pan-sauce");
  await expect(page.getByRole("link", { name: "Back to what to make", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /^(Next|Previous) / })).toHaveCount(0);
});

test("the next dish turns the page forward, the previous turns it back, and What to make doesn't turn it", async ({ page }) => {
  // The transition types each view transition starts with, as React hands them to the browser.
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    (window as unknown as { turns: string[][] }).turns = [];
    document.startViewTransition = ((options: StartViewTransitionOptions) => {
      (window as unknown as { turns: string[][] }).turns.push([...(options?.types ?? [])]);
      return start(options);
    }) as typeof document.startViewTransition;
  });
  const turns = () => page.evaluate(() => (window as unknown as { turns: string[][] }).turns.flat());

  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  await page.getByRole("link", { name: /^Next / }).click();
  await expect(page).not.toHaveURL(/pan-sauce/);
  await expect.poll(turns).toContain("page-turn-forward");

  await page.evaluate(() => ((window as unknown as { turns: string[][] }).turns = []));
  await page.getByRole("link", { name: /^Previous / }).click();
  await expect(page).toHaveURL(/pan-sauce/);
  await expect.poll(turns).toContain("page-turn-back");

  await page.evaluate(() => ((window as unknown as { turns: string[][] }).turns = []));
  await page.getByRole("link", { name: "Back to what to make", exact: true }).click();
  await expect(page).toHaveURL(/\/suggestions/);
  expect((await turns()).filter((type) => type.startsWith("page-turn"))).toEqual([]);
});

test("a part made by another dish links to that dish, from its line and from the part", async ({ page }) => {
  await page.goto("/formulas/croque-monsieur");
  const line = ingredientLines(page).filter({ hasText: "béchamel" });
  await expect(line).toContainText("1 cup / 250 ml");
  await line.getByRole("link", { name: "Béchamel recipe" }).click();
  await expect(page).toHaveURL(/\/formulas\/bechamel/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Béchamel");

  await page.goto("/formulas/croque-monsieur");
  await part(page, "béchamel").getByRole("button").click();
  await expect(part(page, "béchamel").getByRole("link", { name: "Make Béchamel →" })).toHaveAttribute("href", /\/formulas\/bechamel/);
  // A part filled by an Ingredient without a dish of its own has no such link.
  await part(page, "sliced ham").getByRole("button").click();
  await expect(part(page, "sliced ham").getByRole("link", { name: /^Make / })).toHaveCount(0);
});
