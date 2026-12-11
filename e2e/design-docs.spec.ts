import { expect, test } from "@playwright/test";
import { motion, palettes, prints, scales } from "../src/design/tokens";

const SECTIONS = [
  "The idea: a kitchen table",
  "Type",
  "Colour and surfaces",
  "Components",
  "Layout",
  "Interaction",
  "Motion",
  "Images on screen",
  "The logo",
  "Before it ships",
];

const kebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

test("each section of the design system has its number and its gist, and a picture where one makes the rule clear", async ({ page }) => {
  await page.goto("/design-system");
  await expect(page.getByRole("heading", { level: 1, name: "Design system" })).toBeVisible();
  const sections = page.locator("[data-docs-section]");
  await expect(sections.getByRole("heading", { level: 2 })).toHaveText(SECTIONS);
  // The pictures illustrate rules; the components themselves, every state, are in Storybook.
  await expect(page.locator("#components > :first-child")).not.toHaveClass(/visual/);
  await expect(page.locator("#interaction").getByRole("button", { name: /Garlic.*turn over/ })).toBeVisible();
});

test("on a wide screen the sections are listed beside the design system, marking the one being read", async ({ page, isMobile }) => {
  test.skip(isMobile, "the list beside is for a wide screen");
  await page.goto("/design-system");
  const list = page.getByRole("navigation", { name: "Sections" });
  await expect(list.locator("ol").getByRole("link")).toHaveText(SECTIONS);
  await expect(page.getByRole("navigation", { name: "Contents" })).toBeHidden();

  await list.getByRole("link", { name: "Motion" }).click();
  await expect(page).toHaveURL(/#motion$/);
  await expect(list.getByRole("link", { name: "Motion" })).toHaveAttribute("aria-current", "location");
  await expect(list).toBeInViewport();
});

test("on a phone the sections are listed under the intro", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the contents list is for a narrow screen");
  await page.goto("/design-system");
  const contents = page.getByRole("navigation", { name: "Contents" });
  await expect(contents.locator("ol").getByRole("link")).toHaveText(SECTIONS.map((title, i) => `${String(i + 1).padStart(2, "0")}${title}`));
  await expect(page.getByRole("navigation", { name: "Sections" })).toBeHidden();
  await contents.getByRole("link", { name: /Interaction/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Interaction" })).toBeInViewport();
});

test("a picture stays beside its rules only where the window can show it whole", async ({ page, isMobile }) => {
  test.skip(isMobile, "pictures sit beside their rules on a wide screen");
  const stickiness = () => page.locator("#surfaces > :first-child").evaluate((el) => getComputedStyle(el).position);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/design-system");
  expect(await stickiness()).toBe("sticky");
  const fits = await page.locator("[data-docs-section] > :first-child").evaluateAll((pictures) => {
    const dock = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tray-dock-height")) || 0;
    return pictures.every((el) => getComputedStyle(el).position !== "sticky" || el.getBoundingClientRect().height <= innerHeight - dock);
  });
  expect(fits).toBe(true);

  await page.setViewportSize({ width: 1280, height: 720 });
  expect(await stickiness()).toBe("static");
});

test("the design tokens page shows every token in tokens.ts, by name", async ({ page }) => {
  await page.goto("/design-tokens");
  await expect(page.getByRole("heading", { level: 1, name: "Design tokens" })).toBeVisible();
  const shown = new Set(await page.locator("main table code").allTextContents());
  const every = [...Object.keys(scales), ...Object.keys(motion), ...Object.keys(palettes.light), ...Object.keys(prints)].map(
    (key) => `--${kebab(key)}`,
  );
  expect(every.filter((name) => !shown.has(name))).toEqual([]);
});

test("the design tokens page renders no components: only tokens, and code", async ({ page }) => {
  await page.goto("/design-tokens");
  const sections = page.locator("[data-docs-section]");
  await expect(sections.getByRole("button")).toHaveCount(0);
  await expect(sections.getByRole("article")).toHaveCount(0);
  await expect(sections.locator("img")).toHaveCount(0);
});

test("every link into Storybook from the design pages opens a docs page that exists", async ({ page, request }) => {
  const index = await (await request.get("/storybook/index.json")).json();
  const ids = new Set(Object.keys(index.entries));
  for (const path of ["/design-system", "/design-tokens"]) {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href^='/storybook?path=']")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
    expect(hrefs.length, path).toBeGreaterThan(0);
    for (const href of hrefs) {
      const id = new URLSearchParams(href.split("?")[1]).get("path")!.replace(/^\/(docs|story)\//, "");
      expect(ids.has(id), `${path}: ${href}`).toBe(true);
    }
  }
});

test("each design page's See also links the other, Storybook and the code", async ({ page }) => {
  for (const [path, other] of [
    ["/design-system", { name: "Design tokens", href: "/design-tokens" }],
    ["/design-tokens", { name: "Design system", href: "/design-system" }],
  ] as const) {
    await page.goto(path);
    // Beside the sections on a wide screen, under the contents on a phone: the one showing.
    const seeAlso = page.getByRole("navigation", { name: "See also" });
    await expect(seeAlso.getByRole("link")).toHaveText([other.name, /^Storybook/, /^GitHub/]);
    await expect(seeAlso.getByRole("link", { name: other.name, exact: true })).toHaveAttribute("href", other.href);
    await expect(seeAlso.getByRole("link", { name: "GitHub (opens in a new tab)" })).toHaveAttribute("target", "_blank");
  }
});
