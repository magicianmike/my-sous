import { type Locator, type Page } from "@playwright/test";
import { expect, test } from "./test";
import { readFileSync } from "node:fs";

/** The Combination sits in a sheet opened from the bar, except on What to make and a dish's page, which show it in the page. */
function inSheet(page: Page) {
  const { pathname } = new URL(page.url());
  return !pathname.startsWith("/suggestions") && !pathname.startsWith("/formulas/");
}

/** The tray: on What to make, the basket beside the board; on a dish's page, across its top; elsewhere the sheet, opened from its bar. */
async function tray(page: Page) {
  if (new URL(page.url()).pathname.startsWith("/formulas/")) return page.getByRole("main").getByRole("region", { name: /Your basket/ });
  if (!inSheet(page)) return page.getByRole("main").getByRole("complementary", { name: /Your basket/ });
  const sheet = page.getByRole("dialog", { name: /Your basket/ });
  if (!(await sheet.isVisible())) await page.getByRole("button", { name: /^Your basket/ }).click();
  return sheet;
}

/** A Formula's Slot, found by the heading that names its role. */
function slotItem(page: Page, role: string) {
  return page
    .getByRole("main")
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { level: 3, name: role }) });
}

/** What a Formula's Slot is filled with. */
function slot(page: Page, role: string) {
  return slotItem(page, role).locator(".slot-fill");
}

/** What to make's dishes, column by column: Ready now, One away, A few away; each column best first. */
function dishes(page: Page) {
  return page.getByRole("main").getByRole("article");
}

/** Checks the Combination without moving focus: from the bar's name, or on What to make, its basket. */
async function expectCombination(page: Page, names: string[]) {
  if (inSheet(page)) {
    await expect(page.getByRole("button", { name: /^Your basket/ })).toHaveAccessibleName(
      `Your basket ${names.length} of 6${names.length > 0 ? `: ${names.join(", ")}` : ""}`,
    );
    return;
  }
  const shown = await tray(page);
  await expect(shown.getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText(names.map((name) => new RegExp(`^${name}`)));
  await expect(shown.getByLabel(`${names.length} of 6`, { exact: true })).toBeVisible();
}

/** The names of the first few dishes, once they're drawn: the closest, and within each column the best-paired, first. */
async function topSuggestions(page: Page, count: number) {
  const names = dishes(page).getByRole("link");
  await expect(names.nth(count - 1)).toBeVisible();
  return (await names.allTextContents()).slice(0, count);
}

test("a Cook builds a Combination, sees Suggestions and opens a Formula", async ({
  page,
  context,
}) => {
  await page.goto("/ingredients/chicken-thigh");
  await page.getByRole("button", { name: "Add Chicken thigh to your basket" }).click();
  await expectCombination(page, ["Chicken thigh"]);
  await page.getByRole("tab", { name: "by tradition" }).click();
  await page.getByRole("button", { name: "Add Garlic to your basket" }).click();
  await expectCombination(page, ["Chicken thigh", "Garlic"]);
  await expect(page).toHaveURL(/\/ingredients\/chicken-thigh\?with=chicken-thigh,garlic$/);

  await (await tray(page)).getByRole("link", { name: "See what to make" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "What to make" })).toBeVisible();
  expect(await topSuggestions(page, 2)).toEqual(["Pan sauce", "Sheet-pan roast"]);

  await page.getByRole("link", { name: "Pan sauce", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Pan sauce" })).toBeVisible();
  await expect(slot(page, "something to sear")).toHaveText("Chicken thigh");
  await expect(slot(page, "an aromatic")).toHaveText("Garlic");
  await expect(slot(page, "an acid")).toHaveText("Lemon");
  await expect(page.getByRole("listitem").filter({ hasText: /^Pat each piece of chicken thigh dry/ })).toBeVisible();
  const formulaUrl = page.url();

  // Back and forward step through the Combination's history.
  await page.goBack();
  await expect(page).toHaveURL(/\/suggestions\?with=chicken-thigh,garlic$/);
  await page.goBack();
  await expectCombination(page, ["Chicken thigh", "Garlic"]);
  await page.goBack();
  await expectCombination(page, ["Chicken thigh"]);
  await page.goForward();
  await expectCombination(page, ["Chicken thigh", "Garlic"]);

  // A copied link reopens the exact Combination.
  const reopened = await context.newPage();
  await reopened.goto(formulaUrl);
  await expect(slot(reopened, "something to sear")).toHaveText("Chicken thigh");
  await expectCombination(reopened, ["Chicken thigh", "Garlic"]);
});

test("Suggestions are ranked by how well their Ingredients pair", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic,tomato");
  // The best-paired come first; the rest follow.
  expect(await topSuggestions(page, 3)).toEqual(["Sheet-pan roast", "One-pot braise", "Fried rice"]);
});

test("a Combination where not everything pairs still gets the dishes it fits", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,basil,ginger");
  expect(await topSuggestions(page, 3)).toEqual(["Red wine braise", "Pan sauce", "Sheet-pan roast"]);
  await expect(page.getByRole("heading", { name: "Not everything pairs yet" })).toHaveCount(0);
});

test("a Cook swaps a Slot by ticking one Ingredient and unticking another, sees the method follow, and undoes it", async ({
  page,
}) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const acid = slotItem(page, "an acid");
  await expect(slot(page, "an acid")).toHaveText("Lemon");
  await expect(acid).toContainText(
    "Pairs with chicken thigh: Lemon juice goes into the tandoori marinade for chicken thighs",
  );
  await expect(acid.locator(".tag")).toHaveText(["Suggested"]);
  await expect(slotItem(page, "a soft herb")).toContainText("a soft herb, optional");
  await expect(page.locator(".formula-readiness")).toContainText("Also needs an acid (lemon pairs best).");

  await acid.getByRole("heading", { level: 3 }).getByRole("button").click();
  const choices = await acid.getByRole("checkbox").count();
  await acid.getByRole("checkbox", { name: "Lime", exact: true }).check();
  await expect(page.getByRole("status")).toHaveText("Lime is now also an acid. Undo takes it out.");
  await expect(acid.getByRole("checkbox", { name: "Lime", exact: true })).toBeFocused();
  await acid.getByRole("checkbox", { name: "Lemon", exact: true }).uncheck();

  await expect(slot(page, "an acid")).toHaveText("Lime");
  await expect(acid.locator(".tag")).toHaveText(["Added"]);
  await expect(page.getByRole("status")).toHaveText("Lemon taken out of an acid. Undo puts it back.");
  await expect(page.getByText(/then lime juice a little at a time/)).toBeVisible();
  await expect(page.locator(".formula-readiness")).toContainText("Also needs an acid (you chose lime).");
  // The list stays open, in the same order, for the next change.
  await expect(acid.getByRole("checkbox")).toHaveCount(choices);
  await expect(acid.getByRole("checkbox", { name: "Lemon", exact: true })).toBeFocused();

  const undo = acid.getByRole("button", { name: "Undo change to an acid" });
  await undo.click();
  await expect(slot(page, "an acid")).toHaveText(["Lemon", "Lime"]);
  await expect(page.getByRole("status")).toHaveText("Undone: Lemon is back in an acid.");
  await expect(undo).toBeFocused();
  await undo.click();
  await expect(slot(page, "an acid")).toHaveText("Lemon");
  await expect(page.getByRole("status")).toHaveText("Undone: Lime taken out of an acid.");
  await expect(page.getByText(/then lemon juice a little at a time/)).toBeVisible();
  await expect(acid.getByRole("button", { name: /^Undo/ })).toHaveCount(0);
  await expect(acid.getByRole("heading", { name: "an acid" })).toBeFocused();
});

test("a Cook can take out a part's only Ingredient, and the part says it needs one", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const aromatic = slotItem(page, "an aromatic");
  await aromatic.getByRole("heading", { level: 3 }).getByRole("button").click();
  await aromatic.getByRole("checkbox", { name: "Garlic", exact: true }).uncheck();

  await expect(slot(page, "an aromatic")).toHaveCount(0);
  await expect(aromatic.getByRole("heading", { level: 3 })).toHaveAccessibleName(/^Choose one ?, an aromatic$/);
  await expect(aromatic).toContainText("Empty for now. Garlic pairs best with the rest of the dish.");
  await expect(page.getByRole("status")).toHaveText("Garlic taken out of an aromatic. Undo puts it back.");
  await expect(page.locator(".formula-readiness")).toContainText("Also needs an aromatic (garlic pairs best) and an acid");
  await expect(aromatic.getByRole("checkbox", { name: "Garlic", exact: true })).toBeFocused();

  await aromatic.getByRole("checkbox", { name: "Ginger" }).check();
  await expect(slot(page, "an aromatic")).toHaveText("Ginger");
  await expect(page.getByRole("status")).toHaveText("Ginger is now an aromatic. Undo takes it out.");
});

test("only the latest change offers Undo, and undoing it moves Undo to the change before", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic");
  const acid = slotItem(page, "an acid");
  await acid.getByRole("heading", { level: 3 }).getByRole("button").click();
  await acid.getByRole("checkbox", { name: "Lime", exact: true }).check();
  const aromatic = slotItem(page, "an aromatic");
  // One line is open at a time: opening the aromatic's closes the acid's.
  await aromatic.getByRole("heading", { level: 3 }).getByRole("button").click();
  await expect(acid.getByRole("checkbox", { name: "Lime", exact: true })).toBeHidden();
  await aromatic.getByRole("checkbox", { checked: false }).first().check();

  await expect(page.getByRole("button", { name: /^Undo change/ })).toHaveCount(1);
  await aromatic.getByRole("button", { name: "Undo change to an aromatic" }).click();
  await expect(acid.getByRole("button", { name: "Undo change to an acid" })).toBeFocused();
});

test("a Formula ready with the Combination says so, in words", async ({ page }) => {
  await page.goto("/formulas/pan-sauce?with=chicken-thigh,garlic,lemon");
  await expect(page.locator(".formula-readiness")).toHaveText(/^Ready\s*Ready with your basket\.$/);
  await expect(slotItem(page, "an acid").locator(".tag")).toHaveText(["Yours"]);
});

test("unknown Ingredients in a link are dropped with a notice", async ({ page }) => {
  await page.goto("/suggestions?with=lemon,unicorn");
  await expectCombination(page, ["Lemon"]);
  await expect(await tray(page)).toContainText("aren’t in MySous yet, so they’re left out: unicorn.");
});

test("a full Combination says why nothing more can be added", async ({ page }) => {
  await page.goto("/ingredients/garlic?with=lemon,lime,basil,tomato,mint,sumac");
  await page.getByRole("button", { name: "Add Garlic to your basket" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Your basket already holds 6 Ingredients, the most it can, so Suggestions stay focused. Remove one to add Garlic.",
  );
  await expect(page.locator(".toast-spot")).toHaveText(/^Your basket already holds 6 Ingredients/);
  await expectCombination(page, ["Lemon", "Lime", "Basil", "Tomato", "Mint", "Sumac"]);
});

test("removing an Ingredient updates the Combination and announces it", async ({ page }) => {
  await page.goto("/ingredients/lemon?with=lemon,garlic");
  const shown = await tray(page);
  await shown.getByRole("button", { name: "Remove Lemon" }).click();
  await expectCombination(page, ["Garlic"]);
  // The change is made in the open sheet, so it's announced from there.
  await expect(shown.getByRole("status")).toHaveText("Lemon removed from your basket, 1 of 6.");
});

async function tabTo(page: Page, target: Locator) {
  for (let i = 0; i < 160; i++) {
    await page.keyboard.press("Tab");
    if (await target.evaluate((el) => el === document.activeElement)) return;
  }
  throw new Error(`Tab never reached ${target}`);
}

test("the whole journey works with the keyboard alone", async ({ page }) => {
  await page.goto("/ingredients/chicken-thigh");
  await tabTo(page, page.getByRole("button", { name: "Add Chicken thigh to your basket" }));
  await page.keyboard.press("Enter");
  await expectCombination(page, ["Chicken thigh"]);
  await expect(
    page.getByRole("button", { name: "Remove Chicken thigh from your basket" }),
  ).toBeFocused();
  await tabTo(page, page.getByRole("tab", { name: "for contrast" }));
  await page.keyboard.press("End");
  await tabTo(page, page.getByRole("button", { name: "Add Garlic to your basket" }));
  await page.keyboard.press("Enter");
  await expectCombination(page, ["Chicken thigh", "Garlic"]);
  await tabTo(page, page.getByRole("link", { name: "See what to make" }));
  await page.keyboard.press("Enter");
  await tabTo(page, page.getByRole("link", { name: "Pan sauce", exact: true }));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Pan sauce" })).toBeVisible();
  await expect(slot(page, "an aromatic")).toHaveText("Garlic");

  // A part's line and undo, still by keyboard.
  await tabTo(page, slotItem(page, "an acid").getByRole("heading", { level: 3 }).getByRole("button"));
  await page.keyboard.press("Enter");
  await tabTo(page, page.getByRole("checkbox", { name: "Lime", exact: true }));
  await page.keyboard.press("Space");
  await expect(slot(page, "an acid")).toHaveText(["Lemon", "Lime"]);
  await tabTo(page, page.getByRole("button", { name: "Undo change to an acid" }));
  await page.keyboard.press("Enter");
  await expect(slot(page, "an acid")).toHaveText("Lemon");
});

test("What to make shows the Combination beside the Suggestions, in place of the tray", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic,lemon");
  const shown = page.getByRole("main").getByRole("complementary", { name: /Your basket/ });
  await expect(shown.getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText([/^Chicken thigh/, /^Garlic/, /^Lemon/]);
  await expect(page.getByRole("complementary")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Your basket/ })).toHaveCount(0);

  await shown.getByRole("button", { name: "Remove Lemon" }).click();
  await expect(page.getByRole("status")).toHaveText("Lemon removed from your basket, 2 of 6.");
  await expect(shown.getByRole("heading", { name: /Your basket/ })).toBeFocused();
  await expect(dishes(page).first()).toBeVisible();
});

test("a change shows as a toast, which fades after a few seconds", async ({ page }) => {
  await page.goto("/ingredients/lemon");
  await page.getByRole("button", { name: "Add Lemon to your basket" }).first().click();
  const toast = page.locator(".toast-spot");
  await expect(toast).toHaveText("Lemon added to your basket, 1 of 6.");
  await expect(toast).toBeVisible();
  // It's for the eye only; the live region announces it.
  await expect(toast.getByRole("status")).toHaveCount(0);
  await expect(toast.locator("p")).toBeHidden({ timeout: 8000 });
});

test("a Cook opens an Ingredient from the tray and keeps the Combination", async ({ page }) => {
  await page.goto("/suggestions?with=chicken-thigh,garlic");
  // Its card turns over, and its back leads to its page.
  const garlic = (await tray(page)).getByRole("listitem").filter({ hasText: /^Garlic/ });
  await garlic.getByRole("button", { name: /^Garlic/ }).click();
  await garlic.getByRole("link", { name: "Open page →" }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Garlic" })).toBeVisible();
  await expect(page).toHaveURL(/\/ingredients\/garlic\?with=chicken-thigh,garlic$/);
  await expectCombination(page, ["Chicken thigh", "Garlic"]);
});

test("Add shows a basket and a plus, with its words in a tooltip on hover or focus", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover and Tab are for a pointer and a keyboard");
  await page.goto("/ingredients/garlic");
  const add = page.getByRole("button", { name: "Add Garlic to your basket" });
  const tooltip = page.getByText("Add Garlic to your basket", { exact: true }).and(page.locator("[aria-hidden=true]"));
  await expect(add).toHaveText("Add Garlic to your basket");
  await expect(tooltip).toHaveCount(0);

  await add.hover();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip).toHaveCount(0);
  await page.mouse.move(0, 0);

  await add.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(tooltip).toBeVisible();
});

test("the logo's tray holds the basket, a bowl for each Ingredient in the order added, and keeps its name", async ({ page }) => {
  // The masthead's: adding scrolls the page, and the header's bar, with a logo of its own, may take its place.
  const logo = page.getByRole("banner").getByRole("link", { name: "MySous", exact: true });
  const bowls = logo.locator("g.hue");
  const wash = (id: string) => readFileSync(`content/ingredients/${id}.md`, "utf8").match(/\n\s+wash: "(#[0-9a-f]+)"/)![1];

  await page.goto("/ingredients/lemon");
  await expect(bowls).toHaveCount(0);
  await page.goto("/ingredients/lemon?with=garlic,chile");
  await expect(bowls).toHaveCount(2);
  await page.getByRole("button", { name: "Add Lemon to your basket" }).click();
  await expect(bowls).toHaveCount(3);
  for (const [i, id] of ["garlic", "chile", "lemon"].entries())
    await expect(bowls.nth(i)).toHaveAttribute("style", new RegExp(`--wash-light: ?${wash(id)}`));
  await expect(logo).toHaveAccessibleName("MySous");
});
