import { expect, test } from "@playwright/test";

const SECTIONS = [
  "The idea: a kitchen table",
  "Type",
  "Colour and surfaces",
  "Components",
  "Layout",
  "Interaction",
  "Motion",
  "Images on screen",
  "Before it ships",
];

test("each section of the style guide has its number, its gist and a picture of it as it renders", async ({ page }) => {
  await page.goto("/style-guide");
  await expect(page.getByRole("heading", { level: 1, name: "Style guide" })).toBeVisible();
  const sections = page.locator("[data-guide-section]");
  await expect(sections.getByRole("heading", { level: 2 })).toHaveText(SECTIONS);
  for (const section of await sections.all()) {
    await expect(section.locator(":scope > :first-child > *").first()).toBeAttached();
  }
  // The Components section shows real components: a dish as a print, named by its link.
  await expect(page.locator("#components").getByRole("article")).toHaveCount(1);
});

test("on a wide screen the sections are listed beside the guide, marking the one being read", async ({ page, isMobile }) => {
  test.skip(isMobile, "the list beside is for a wide screen");
  await page.goto("/style-guide");
  const list = page.getByRole("navigation", { name: "Sections" });
  await expect(list.getByRole("link")).toHaveText(SECTIONS);
  await expect(page.getByRole("navigation", { name: "Contents" })).toBeHidden();

  await list.getByRole("link", { name: "Motion" }).click();
  await expect(page).toHaveURL(/#motion$/);
  await expect(list.getByRole("link", { name: "Motion" })).toHaveAttribute("aria-current", "true");
  // The list stays in view as the page scrolls.
  await expect(list).toBeInViewport();
});

test("on a phone the sections are listed under the intro", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the contents list is for a narrow screen");
  await page.goto("/style-guide");
  const contents = page.getByRole("navigation", { name: "Contents" });
  await expect(contents.getByRole("link")).toHaveText(SECTIONS.map((title, i) => `${String(i + 1).padStart(2, "0")}${title}`));
  await expect(page.getByRole("navigation", { name: "Sections" })).toBeHidden();
  await contents.getByRole("link", { name: /Interaction/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Interaction" })).toBeInViewport();
});

test("a picture stays beside its rules only where the window can show it whole", async ({ page, isMobile }) => {
  test.skip(isMobile, "pictures sit beside their rules on a wide screen");
  const stickiness = () =>
    page.locator("#components > :first-child").evaluate((el) => getComputedStyle(el).position);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/style-guide");
  expect(await stickiness()).toBe("sticky");
  const fits = await page.locator("[data-guide-section] > :first-child").evaluateAll((pictures) => {
    const dock = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tray-dock-height")) || 0;
    return pictures.every((el) => el.getBoundingClientRect().height <= innerHeight - dock);
  });
  expect(fits).toBe(true);

  await page.setViewportSize({ width: 1280, height: 720 });
  expect(await stickiness()).toBe("static");
});
