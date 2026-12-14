import { type Page } from "@playwright/test";
import { expect, test } from "./test";

/** Scrolls whatever scrolls: the page above the basket bar on a phone, the window wider. */
const scrollBy = (page: Page, y: number) =>
  page.evaluate((y) => {
    document.querySelector(".page")!.scrollBy(0, y);
    window.scrollBy(0, y);
  }, y);

/** The bar's row: the bar itself takes no room, so it hangs from a line at the top. */
const bar = (page: Page) => page.locator(".site-bar-row");

/** Scrolls down until the bar has taken the masthead's place, which it does once the page is live. */
const scrollToBar = (page: Page) =>
  expect(async () => {
    await scrollBy(page, 1200);
    await expect(bar(page)).toBeVisible({ timeout: 1000 });
  }).toPass();

test("the masthead scrolls away, and a bar of one line takes its place with the logo, the sections and the theme", async ({
  page,
  isMobile,
}) => {
  await page.goto("/ingredients?with=garlic");
  // While the masthead shows, there's no bar: one Main nav, one logo.
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(1);
  await expect(bar(page)).toHaveCount(0);

  await scrollToBar(page);
  await expect.poll(async () => (await bar(page).boundingBox())?.y).toBe(0);
  await expect(bar(page).getByRole("link", { name: "MySous", exact: true })).toBeVisible();
  const nav = bar(page).getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link")).toHaveText(["Ingredients", "Cuisines", "Dishes"]);
  await expect(nav.getByRole("link", { name: "Ingredients" })).toHaveAttribute("aria-current", "page");

  // The theme: the switch wider, one button on a phone, and the Case Study's link only where there's room.
  if (isMobile) {
    await expect(bar(page).getByRole("link", { name: "How MySous was made" })).toBeHidden();
    await bar(page).getByRole("button", { name: "Dark theme" }).click();
    await expect(bar(page).getByRole("button", { name: "Light theme" })).toBeVisible();
  } else {
    await expect(bar(page).getByRole("link", { name: "How MySous was made" })).toBeVisible();
    await bar(page).getByRole("radio", { name: "Dark" }).check();
  }
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  // The masthead's switch follows the choice.
  await expect(page.getByRole("banner").getByRole("radio", { name: "Dark" })).toBeChecked();

  await scrollBy(page, -5000);
  await expect(bar(page)).toHaveCount(0);
});

test("headings that stick to the top stop under the bar while it shows", async ({ page }) => {
  await page.goto("/ingredients?with=garlic");
  await scrollToBar(page);

  const row = bar(page);
  const finder = page.locator(".ingredient-finder-bar");
  // Under the bar's hairline, once it has slid in.
  await expect
    .poll(async () => {
      const [above, below] = [await row.boundingBox(), await finder.boundingBox()];
      return above && below ? Math.abs(below.y - (above.y + above.height)) : Infinity;
    })
    .toBeLessThanOrEqual(2);
});

test("the Case Study keeps its own header, with no bar", async ({ page }) => {
  await page.goto("/case-study");
  await scrollBy(page, 2000);
  await expect(bar(page)).toHaveCount(0);
});

test("a new screen opens at its top, its masthead in view", async ({ page }) => {
  await page.goto("/ingredients?with=garlic");
  await scrollToBar(page);
  await bar(page).getByRole("link", { name: "Dishes" }).click();
  await expect(page).toHaveURL(/\/dishes/);

  await expect(page.getByRole("banner")).toBeInViewport({ ratio: 1 });
  await expect(bar(page)).toHaveCount(0);
});
