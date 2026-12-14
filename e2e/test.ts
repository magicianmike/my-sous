import { test as base, type Page } from "@playwright/test";

export { expect } from "@playwright/test";

/**
 * Playwright's `test`, whose page waits after each `goto` and `reload` until React has taken over the page
 * (src/app/hydrated-mark.tsx). The static HTML is there first, and a press before React takes over does
 * nothing; on a slow CI runner that can be seconds after the page loads.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    const goto = page.goto.bind(page);
    const reload = page.reload.bind(page);
    unwaited.set(page, { goto, reload });
    page.goto = async (...args) => {
      const response = await goto(...args);
      await hydrated(page);
      return response;
    };
    page.reload = async (...args) => {
      const response = await reload(...args);
      await hydrated(page);
      return response;
    };
    await use(page);
  },
});

const unwaited = new WeakMap<Page, Pick<Page, "goto" | "reload">>();

/** The page's own `goto` and `reload`, which don't wait for React: for a test of the page before it's live. */
export function beforeLive(page: Page): Pick<Page, "goto" | "reload"> {
  return unwaited.get(page)!;
}

/** Waits until React has taken over the page. */
export async function hydrated(page: Page) {
  await page.locator("html[data-hydrated]").waitFor({ state: "attached" });
}
