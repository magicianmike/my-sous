import { type Page } from "@playwright/test";
import { expect, test } from "./test";

function search(page: Page) {
  return page.getByRole("combobox", { name: "Find an ingredient" });
}

test("a Cook finds an Ingredient by typing, opens it and turns a Pairing over", async ({ page }) => {
  await page.goto("/");
  await search(page).fill("lem");
  await expect(page.getByRole("listbox")).toBeVisible();
  await expect(page.getByRole("option")).toHaveText(["Lemon", "Lemongrass", "Preserved lemon", "Avgolemono"]);
  await expect(page.getByRole("status").first()).toHaveText("4 ingredients found.");

  await search(page).press("ArrowDown");
  await expect(page.getByRole("option", { name: "Lemon", exact: true })).toHaveAttribute("aria-selected", "true");
  await search(page).press("Enter");

  await expect(page).toHaveURL(/\/ingredients\/lemon$/);
  await expect(page.getByRole("heading", { level: 1, name: "Lemon" })).toBeVisible();
  const cuisines = page.getByRole("list", { name: "Common in" });
  await expect(cuisines.getByRole("link")).toHaveText(["Southern Italian", "Levantine", "Punjabi", "Japanese", "Persian", "Moroccan", "Greek", "French", "Southern US"]);
  await expect(page.getByText("Zest before you juice")).toBeVisible();

  // Turned over, a Pairing says why the two go together, and how.
  const contrast = page.getByRole("tabpanel", { name: "for contrast" });
  const parsley = contrast.getByRole("button", { name: /^Parsley.*turn over/ });
  await parsley.click();
  await expect(parsley).toHaveAttribute("aria-expanded", "true");
  await expect(contrast.getByText(/Dress it close to serving/)).toBeVisible();
});

test("arrow keys move through matches, and Escape closes then clears", async ({ page }) => {
  await page.goto("/");
  await search(page).fill("li");
  await expect(page.getByRole("option")).toHaveText(["Lime", "Dried lime", "Makrut lime leaves", "Alioli", "Broccoli", "Cauliflower", "Colatura di alici", "Garlic", "Garlic chives", "Olives", "Salmoriglio", "Scallion"]);
  for (let i = 0; i < 8; i++) await search(page).press("ArrowDown");
  const garlic = page.getByRole("option", { name: "Garlic", exact: true });
  await expect(garlic).toHaveAttribute("aria-selected", "true");
  await expect(search(page)).toHaveAttribute(
    "aria-activedescendant",
    (await garlic.getAttribute("id"))!,
  );
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Colatura di alici" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Cauliflower" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Broccoli" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Alioli" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Makrut lime leaves" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Dried lime" })).toHaveAttribute("aria-selected", "true");
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Lime", exact: true })).toHaveAttribute("aria-selected", "true");
  // Up from the first match wraps to the last.
  await search(page).press("ArrowUp");
  await expect(page.getByRole("option", { name: "Scallion" })).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await search(page).press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(search(page)).toHaveValue("li");
  // With the list closed, Enter doesn't navigate.
  await search(page).press("Enter");
  await expect(page).toHaveURL(/\/$/);
  await search(page).press("Escape");
  await expect(search(page)).toHaveValue("");
});

test("a name not in MySous says so, with a next step", async ({ page }) => {
  await page.goto("/");
  await search(page).fill("mango");
  await expect(page.getByRole("status").first()).toHaveText("“mango” isn’t in MySous yet.");
  await page.getByRole("link", { name: "browse every ingredient" }).click();
  await expect(page).toHaveURL(/\/ingredients$/);
});

test("a Blend lists what it typically includes, linking Ingredients in MySous", async ({ page }) => {
  await page.goto("/ingredients/gremolata");
  // The components list, not the Pairings below it, which have Add buttons.
  const components = page.getByRole("list").filter({ hasText: "Parsley", hasNot: page.getByRole("button") });
  await expect(components.getByRole("listitem")).toHaveText(["Lemon", "Garlic", "Parsley"]);
  await expect(components.getByRole("link")).toHaveText(["Lemon", "Garlic", "Parsley"]);
  await expect(page.getByText(/osso buco/)).toBeVisible();
});

test("an Ingredient that isn't in MySous gets a gentle page", async ({ page }) => {
  await page.goto("/ingredients/mango");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This isn’t in MySous yet");
  await page.getByRole("main").getByRole("link", { name: "Find an ingredient" }).click();
  await expect(search(page)).toBeVisible();
});
