import { type Page } from "@playwright/test";
import { expect, test } from "./test";
import { animationsSettled } from "./tray";

const sheet = (page: Page) => page.getByRole("dialog", { name: /Your basket/ });
const opener = (page: Page) => page.getByRole("button", { name: /^Your basket/ });
// Opens the sheet and waits for it to finish sliding in, for tests that measure it.
const openSettled = async (page: Page) => {
  await opener(page).click();
  await animationsSettled(page);
};

test.describe("on a phone, the tray is a bar that opens a sheet", () => {
  test.skip(({ isMobile }) => !isMobile, "the sheet is the phone layout");

  test("the bar shows the Combination at a glance", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await expect(opener(page)).toHaveAccessibleName("Your basket 2 of 6: Lemon, Garlic");
    await expect(page.getByRole("link", { name: "See what to make" })).toBeVisible();
    await expect(sheet(page)).toBeHidden();
  });

  test("the bar fans a card for each Ingredient, with See what to make beside it", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await expect(page.locator(".tray-bar [class*=hand] > *")).toHaveCount(2);
    await expect(page.getByRole("link", { name: "See what to make" })).toBeVisible();
  });

  test("an empty basket's bar invites the Cook to start one, and either part opens the tray", async ({ page }) => {
    await page.goto("/ingredients/lemon");
    await expect(opener(page)).toHaveAccessibleName(/^Your basket is empty/);
    await page.getByRole("button", { name: "Start a basket" }).click();
    await expect(sheet(page)).toBeVisible();
  });

  test("opening moves focus in, contains it, and closing returns it", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();

    await expect(sheet(page)).toBeVisible();
    await expect(sheet(page).getByRole("heading", { name: /Your basket/ })).toBeFocused();
    await expect(sheet(page).getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText([/^Lemon/, /^Garlic/]);

    // The page behind is inert, and Tab and Shift+Tab cycle within the sheet.
    for (const key of [...Array(8).fill("Tab"), ...Array(8).fill("Shift+Tab")]) {
      await page.keyboard.press(key);
      const inside = await page.evaluate(() => !!document.activeElement?.closest("dialog"));
      expect(inside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(sheet(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();

    await opener(page).click();
    await sheet(page).getByRole("button", { name: "Close" }).click();
    await expect(sheet(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
  });

  test("every control in the sheet is big enough to tap", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await openSettled(page);
    for (const control of await sheet(page).locator("a, button").all()) {
      // A card's back is out of reach, and part of it hidden on a small card, until it's turned over.
      if (await control.evaluate((el) => !!el.closest("[inert]"))) continue;
      const box = (await control.boundingBox())!;
      // Rounded: a control can still sit a sub-pixel short of its 44px.
      expect(Math.round(box.height), (await control.textContent()) ?? "").toBeGreaterThanOrEqual(44);
    }
    const bar = (await opener(page).boundingBox())!;
    expect(bar.height).toBeGreaterThanOrEqual(44);
  });

  test("changes made in the open sheet are announced from within it", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();
    await sheet(page).getByRole("button", { name: "Remove Garlic" }).click();

    // The page behind a modal is inert, so the sheet needs its own live region.
    await expect(sheet(page).getByRole("status")).toHaveText("Garlic removed from your basket, 1 of 6.");
    await expect(sheet(page).getByRole("heading", { name: /Your basket/ })).toBeFocused();
  });

  test("a change made in the open sheet shows as a toast on top of it, at the foot of the screen", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();
    await sheet(page).getByRole("button", { name: "Remove Garlic" }).click();

    const toast = sheet(page).locator(".toast-spot p");
    await expect(toast).toHaveText("Garlic removed from your basket, 1 of 6.");
    const placement = () =>
      toast.evaluate((el) => {
        const { left, top, width, height, bottom } = el.getBoundingClientRect();
        const hit = document.elementFromPoint(left + width / 2, top + height / 2);
        return { onTop: el.contains(hit), atFoot: innerHeight - bottom <= 32 };
      });
    await expect.poll(placement).toEqual({ onTop: true, atFoot: true });
  });

  test("an empty basket opens on starter baskets; one tap fills it, and the tray stays open", async ({ page }) => {
    await page.goto("/ingredients/lemon");
    await opener(page).click();
    await sheet(page).getByRole("button", { name: /^Chicken thigh · Garlic · Lemon/ }).click();
    await expect(page).toHaveURL(/with=chicken-thigh,garlic,lemon$/);
    await expect(sheet(page)).toBeVisible();
    await expect(sheet(page).getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveCount(3);
    await expect(sheet(page).getByRole("status")).toHaveText("Chicken thigh, Garlic, Lemon in your basket, 3 of 6.");
  });

  test("a card turns over in place, rather than leaving the tray", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();
    const garlic = sheet(page).getByRole("button", { name: /^Garlic/ });
    await garlic.click();
    await expect(garlic).toHaveAttribute("aria-expanded", "true");
    await expect(sheet(page)).toBeVisible();
    await expect(page).toHaveURL(/\/ingredients\/lemon\?with=lemon,garlic$/);
  });

  test("room for one more adds an Ingredient without leaving the tray", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();
    await sheet(page).getByRole("button", { name: /Room for one more/ }).click();
    const search = sheet(page).getByRole("searchbox", { name: "Find an ingredient" });
    await expect(search).toBeFocused();
    await search.fill("basil");
    await search.press("Enter");
    await expect(page).toHaveURL(/with=lemon,garlic,basil$/);
    await expect(sheet(page)).toBeVisible();
    // Escape in the search turns the card back; it doesn't close the tray.
    await sheet(page).getByRole("button", { name: /Room for one more/ }).click();
    await sheet(page).getByRole("searchbox", { name: "Find an ingredient" }).press("Escape");
    await expect(sheet(page)).toBeVisible();
  });

  test("the page behind the open sheet is dimmed and blurred", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon");
    await opener(page).click();
    const backdrop = await sheet(page).evaluate((el) => getComputedStyle(el, "::backdrop").backdropFilter);
    expect(backdrop).toMatch(/^blur\(/);
  });

  test("changes made with the sheet closed are announced", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon");
    await page.getByRole("tab", { name: "by tradition" }).click();
    await page.getByRole("button", { name: "Add Garlic to your basket" }).click();
    await expect(page.getByRole("status")).toHaveText("Garlic added to your basket, 2 of 6.");
    await expect(opener(page)).toHaveAccessibleName("Your basket 2 of 6: Lemon, Garlic");
  });

  test("following a link from the sheet closes it", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await opener(page).click();
    const garlic = sheet(page).getByRole("listitem").filter({ hasText: /^Garlic/ });
    await garlic.getByRole("button", { name: /^Garlic/ }).click();
    await garlic.getByRole("link", { name: "Open page →" }).click();

    await expect(page.getByRole("heading", { level: 1, name: "Garlic" })).toBeVisible();
    await expect(sheet(page)).toBeHidden();
  });
});

test.describe("on desktop, the tray is the same bar, docked at the foot", () => {
  test.skip(({ isMobile }) => isMobile, "the desktop layout");

  for (const path of ["/ingredients/lemon", "/cuisines", "/"]) {
    test(`on ${path}, the bar opens the sheet, with no side panel`, async ({ page }) => {
      await page.goto(`${path}?with=lemon,garlic`);
      await expect(opener(page)).toHaveAccessibleName("Your basket 2 of 6: Lemon, Garlic");
      await expect(page.getByRole("complementary", { name: /Your basket/ })).toHaveCount(0);
      // At the window's foot: the opener ends within the bar's own padding of the bottom edge.
      const [bar, viewport] = [await opener(page).boundingBox(), page.viewportSize()!];
      expect(bar!.y + bar!.height).toBeGreaterThan(viewport.height - 32);

      await opener(page).click();
      await expect(sheet(page).getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText([/^Lemon/, /^Garlic/]);
    });
  }

  test("a dish's page has no bar: its basket is across the top of the page, with the way back to What to make", async ({ page }) => {
    await page.goto("/formulas/pan-sauce?with=lemon,garlic");
    const basket = page.getByRole("main").getByRole("region", { name: /Your basket/ });
    await expect(basket.getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText([/^Lemon/, /^Garlic/]);
    await expect(basket.getByRole("link", { name: "Back to what to make", exact: true })).toBeVisible();
    await expect(opener(page)).toHaveCount(0);
  });

  test("the open sheet is a screen of its own: all six places in one row, the action below, Close in the corner", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    await openSettled(page);
    const [first, place, action, close] = await Promise.all([
      sheet(page).getByRole("listitem").first().boundingBox(),
      sheet(page).getByRole("button", { name: /Room for one more/ }).boundingBox(),
      sheet(page).getByRole("link", { name: "See what to make" }).boundingBox(),
      sheet(page).getByRole("button", { name: "Close" }).boundingBox(),
    ]);
    const viewport = page.viewportSize()!;
    expect(Math.abs(place!.y - first!.y)).toBeLessThan(16);
    expect(action!.y).toBeGreaterThan(first!.y + first!.height);
    expect(action!.y + action!.height).toBeLessThanOrEqual(viewport.height);
    expect(close!.x + close!.width).toBeGreaterThan(viewport.width - 64);
    expect(close!.y).toBeLessThan(64);
  });

  test("See what to make sits at the bar's right end", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    const [action, bar] = await Promise.all([
      page.getByRole("link", { name: "See what to make" }).boundingBox(),
      opener(page).boundingBox(),
    ]);
    expect(action!.x).toBeGreaterThan(bar!.x + bar!.width);
  });

  test("See what to make is outlined, not filled", async ({ page }) => {
    await page.goto("/ingredients/lemon?with=lemon,garlic");
    const action = page.getByRole("link", { name: "See what to make" });
    await expect(action).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });
});

test.describe("when the screen changes size", () => {
  test.skip(({ isMobile }) => isMobile, "each test sets its own viewport");

  // 320px wide, and a 1280×720 screen at 200% zoom.
  for (const viewport of [
    { width: 320, height: 640 },
    { width: 640, height: 360 },
  ]) {
    const size = `${viewport.width}×${viewport.height}`;
    test(`the open sheet fits and every control is reachable at ${size}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/ingredients/lemon?with=lemon,garlic,basil,tomato");
      await opener(page).click();
      await expect(sheet(page)).toBeVisible();

      const overflow = await sheet(page).evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      // The sheet scrolls within itself, so its last control comes into view.
      const close = sheet(page).getByRole("button", { name: "Close" });
      await close.scrollIntoViewIfNeeded();
      await expect(close).toBeInViewport();
      await close.click();
      await expect(sheet(page)).toBeHidden();
    });
  }
});

test("where the cards are too small to hold it, the place for one more opens a popover of prints to pick from", async ({ page }) => {
  await page.goto("/formulas/sheet-pan-roast?with=chicken-thigh,garlic");
  const basket = page.getByRole("main").getByRole("region", { name: /Your basket/ });
  const place = basket.getByRole("button", { name: /Room for one more/ });
  await place.click();
  await expect(place).toHaveAttribute("aria-expanded", "true");
  const popover = page.locator(`#${await place.getAttribute("aria-controls")}`);
  const prints = popover.getByRole("list", { name: "Pairs well with your basket" }).getByRole("button");
  await expect(prints.first()).toBeFocused();
  // Hung just below the place, over the page rather than pushing it down.
  const [at, hung] = [await place.boundingBox(), await popover.boundingBox()];
  expect(hung!.y).toBeGreaterThan(at!.y + at!.height);
  expect(hung!.y).toBeLessThan(at!.y + at!.height + 24);

  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(place).toHaveAttribute("aria-expanded", "false");
  await expect(place).toBeFocused();

  await place.click();
  await popover.getByRole("button", { name: "Find an ingredient" }).click();
  const search = popover.getByRole("searchbox", { name: "Find an ingredient" });
  await expect(search).toBeFocused();
  await search.fill("pota");
  await popover.getByRole("button", { name: "Add Potato to your basket" }).click();
  await expect(popover).toBeHidden();
  await expect(basket.getByRole("list", { name: "In your basket" }).getByRole("listitem")).toHaveText([/^Chicken thigh/, /^Garlic/, /^Potato/]);
});
