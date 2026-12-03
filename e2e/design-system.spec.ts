import { expect, test, type Page } from "@playwright/test";
import { screenShown, trayShown } from "./tray";

const screens = [
  "/",
  "/ingredients/lemon?with=lemon,garlic",
  "/ingredients/gremolata",
  "/suggestions?with=chicken-thigh,basil",
  "/formulas/pan-sauce?with=chicken-thigh,garlic",
  "/design",
  "/style-guide",
  "/case-study",
  "/cuisines/southern-italian",
  "/ingredients",
  "/ingredients/garlic?cuisine=southern-italian",
];

/** Waits for the parts that render in the browser (the tray) to be there. */
async function open(page: Page, path: string) {
  await page.goto(path);
  await expect(screenShown(page, path)).toBeVisible();
}

test.describe("touch targets on a phone", () => {
  test.skip(({ isMobile }) => !isMobile, "touch targets are checked at phone width");

  for (const path of screens) {
    test(`${path}: every control is big enough to tap`, async ({ page }) => {
      await open(page, path);
      // Open every disclosure, so the controls inside are measured too.
      for (const summary of await page.locator("summary").all()) await summary.click();

      const tooSmall = await page.evaluate(() => {
        const describe = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 30)}"`;
        const visible = (el: Element) => {
          const box = el.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && getComputedStyle(el).visibility !== "hidden";
        };
        const failures: string[] = [];
        // Layout lands on fractions of a pixel, so a 44px control can measure 43.9998px.
        const under = (size: number, minimum: number) => size < minimum - 0.01;
        for (const el of document.querySelectorAll("button, summary, input, [role=option]")) {
          const { width, height } = el.getBoundingClientRect();
          if (visible(el) && (under(width, 44) || under(height, 44))) failures.push(`${describe(el)} ${width}×${height}`);
        }
        // Links in running text are exempt (WCAG 2.5.8): in a paragraph, or in a list item that's a sentence
        // around them. Standalone links, such as a list item that's only a link, aren't.
        const inSentence = (el: Element) => {
          const item = el.closest("li");
          return !!el.closest("p") || (!!item && item.textContent!.trim() !== el.textContent!.trim());
        };
        for (const el of document.querySelectorAll("a")) {
          if (inSentence(el)) continue;
          const { width, height } = el.getBoundingClientRect();
          if (visible(el) && (under(width, 24) || under(height, 44))) failures.push(`${describe(el)} ${width}×${height}`);
        }
        return failures;
      });

      expect(tooSmall).toEqual([]);
    });
  }
});

// Each theme as the device sets it, and each as the Cook chooses it over the device's.
for (const [colorScheme, chosen] of [
  ["light", undefined],
  ["dark", undefined],
  ["light", "dark"],
  ["dark", "light"],
] as const) {
  test.describe(`focus in the ${chosen ? `${chosen} theme, chosen on a ${colorScheme} device` : `${colorScheme} theme`}`, () => {
    test.skip(({ isMobile }) => isMobile, "keyboard focus is checked at desktop width");
    test.use({ colorScheme });

    for (const path of screens) {
      test(`${path}: every focused control shows the same ring, in the focus colour`, async ({ page }) => {
        if (chosen) await page.addInitScript((theme) => localStorage.setItem("theme", theme), chosen);
        await open(page, path);
        const focusColour = await page.evaluate(() => {
          // Resolve the --focus token to the browser's rgb() form, as outlines report it.
          const probe = document.createElement("span");
          probe.style.color = "var(--focus)";
          document.body.append(probe);
          const colour = getComputedStyle(probe).color;
          probe.remove();
          return colour;
        });
        const rings = new Set<string>();
        for (let i = 0; i < 40; i++) {
          await page.keyboard.press("Tab");
          const ring = await page.evaluate(() => {
            const el = document.activeElement;
            if (!el || el === document.body) return null;
            const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(el);
            return `${outlineStyle} ${outlineWidth} ${outlineColor}`;
          });
          if (ring) rings.add(ring);
        }
        expect([...rings]).toEqual([`solid 3px ${focusColour}`]);
      });
    }
  });
}

test.describe("motion", () => {
  const motionBase = (page: Page) =>
    page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--motion-base").trim());

  test("motion tokens have their durations by default", async ({ page }) => {
    await page.goto("/");
    expect(await motionBase(page)).toBe("200ms");
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("every motion token is 0ms", async ({ page }) => {
      await page.goto("/");
      expect(await motionBase(page)).toBe("0ms");
    });
  });
});

test("the specimen renders components from props alone, without the URL", async ({ page }) => {
  await open(page, "/design");
  const tray = page.getByRole("main").getByRole("region", { name: /Your basket/ });
  await expect(tray.getByLabel("2 of 6", { exact: true })).toBeVisible();
  const remove = tray.getByRole("button", { name: /^Remove / }).first();
  const name = (await remove.innerText()).trim().replace(/^Remove /, "");
  await remove.click();
  await expect(tray.getByLabel("1 of 6", { exact: true })).toBeVisible();
  await expect(tray.getByRole("button", { name: `Remove ${name}` })).toHaveCount(0);
  await expect(page).toHaveURL(/\/design$/);
});

test("an outlined button fills and darkens its outline under the pointer", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover is for a pointer");
  await page.goto("/ingredients/lemon?with=lemon");
  const remove = page.getByRole("button", { name: "Remove Lemon from your basket" });
  const look = () => remove.evaluate((el) => getComputedStyle(el).backgroundColor);
  const before = await look();
  await remove.hover();
  await expect.poll(look).not.toBe(before);
});

test("a solid button eases its fill and lifts under the pointer", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover is for a pointer");
  await page.goto("/ingredients/lemon?with=garlic");
  const add = page.getByRole("button", { name: "Add Lemon to your basket" });
  const look = () => add.evaluate((el) => `${getComputedStyle(el).backgroundColor} ${getComputedStyle(el).boxShadow}`);
  const before = await look();
  await add.hover();
  await expect.poll(look).not.toBe(before);
});
