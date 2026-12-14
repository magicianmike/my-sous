import { type Locator, type Page } from "@playwright/test";
import { beforeLive, expect, test } from "./test";

/** The page's background, as the browser paints it. */
const background = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const LIGHT = "rgb(248, 247, 242)";
const DARK = "rgb(18, 20, 18)";

const theme = (page: Page) => page.getByRole("banner").getByRole("radiogroup", { name: "Theme" });

test.describe("with the device set to light", () => {
  test.use({ colorScheme: "light" });

  test("the page follows it until the Cook chooses, and says which is on", async ({ page }) => {
    await page.goto("/");

    await expect(theme(page).getByRole("radio", { name: "Light" })).toBeChecked();
    await expect(theme(page).getByRole("radio", { name: "Dark" })).not.toBeChecked();
    expect(await background(page)).toBe(LIGHT);
  });

  test("choosing Dark switches the whole page, and holds across pages and visits", async ({ page }) => {
    await page.goto("/ingredients/lemon");
    await theme(page).getByRole("radio", { name: "Dark" }).check();

    expect(await background(page)).toBe(DARK);
    // An Ingredient's own colours follow, as they do under the device's setting.
    const hero = page.getByRole("region", { name: "Lemon", exact: true });
    await expect(hero.locator(".hero-mark > *")).toHaveCSS("background-color", "rgb(54, 49, 26)");

    await page.getByRole("banner").getByRole("link", { name: "Cuisines" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Cuisines" })).toBeVisible();
    expect(await background(page)).toBe(DARK);

    await page.reload();
    expect(await background(page)).toBe(DARK);
    await expect(theme(page).getByRole("radio", { name: "Dark" })).toBeChecked();
  });

  test("a chosen Dark dims images, as the device's dark setting does", async ({ page }) => {
    await page.goto("/ingredients/lemon");
    const image = page.getByRole("region", { name: "Lemon", exact: true }).locator("picture img");
    await expect(image).toHaveCSS("filter", "none");

    await theme(page).getByRole("radio", { name: "Dark" }).check();

    await expect(image).toHaveCSS("filter", "brightness(0.85)");
  });

  test("a chosen theme is there before the page is live, so it never flashes the other", async ({ page }) => {
    await page.goto("/");
    await theme(page).getByRole("radio", { name: "Dark" }).check();
    // Without the app's scripts (its styles still load), only what the page carries in its head can apply the choice.
    await page.route(/\/_next\/static\/.*\.js$/, (route) => route.abort());

    await beforeLive(page).reload();

    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
    expect(await background(page)).toBe(DARK);
  });

  test("by keyboard, the arrow keys move the choice", async ({ page }) => {
    await page.goto("/");
    await theme(page).getByRole("radio", { name: "Light" }).focus();

    await page.keyboard.press("ArrowRight");

    await expect(theme(page).getByRole("radio", { name: "Dark" })).toBeChecked();
    expect(await background(page)).toBe(DARK);
  });
});

test.describe("with the device set to dark", () => {
  test.use({ colorScheme: "dark" });

  test("the page follows it, and choosing Light wins over it, across a reload", async ({ page }) => {
    await page.goto("/");
    await expect(theme(page).getByRole("radio", { name: "Dark" })).toBeChecked();
    expect(await background(page)).toBe(DARK);

    await theme(page).getByRole("radio", { name: "Light" }).check();
    expect(await background(page)).toBe(LIGHT);

    await page.reload();
    expect(await background(page)).toBe(LIGHT);
  });
});

test("the switch ends the masthead's first row, at the page's edge, level with the logo", async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto("/");
  // Polled: a bounding box doesn't wait for the page as expect does, and is null while the page goes live.
  const box = async (locator: Locator) => {
    let found: Awaited<ReturnType<Locator["boundingBox"]>> = null;
    await expect.poll(async () => (found = await locator.boundingBox())).not.toBeNull();
    return found!;
  };
  const control = await box(theme(page));
  const logo = await box(page.getByRole("banner").getByRole("link", { name: "MySous", exact: true }));
  const header = await box(page.getByRole("banner"));

  expect(Math.abs(control.x + control.width - (header.x + header.width))).toBeLessThan(2);
  expect(Math.abs(control.y + control.height / 2 - (logo.y + logo.height / 2))).toBeLessThan(8);
});
