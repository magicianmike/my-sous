import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { basil, chickenThigh, garlic } from "../../.storybook/fixtures";
import { IngredientPrintPicker } from "./IngredientPrintPicker";
import type { IngredientPhotoLook } from "./Photo";

const all = [basil, chickenThigh, garlic];

const meta = {
  component: IngredientPrintPicker<IngredientPhotoLook>,
  args: {
    query: "",
    onQuery: fn(),
    choices: all,
    label: "Pairs well",
    eyebrow: "Crème de la crème",
    none: "Nothing by that name in MySous yet.",
    onPick: fn(),
    renderBrowse: (className) => (
      <a href="#ingredients" className={className}>
        Browse all →
      </a>
    ),
  },
  // Filters by what's typed, as its container does; on paper, as in the basket's popover.
  render: function Render(args) {
    const [query, setQuery] = useState(args.query);
    const choices = all.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()));
    return (
      <div style={{ width: "16.75rem", padding: "var(--space-3)", borderRadius: "var(--radius-md)", background: "var(--paper)" }}>
        <IngredientPrintPicker
          {...args}
          query={query}
          onQuery={(next) => {
            args.onQuery(next);
            setQuery(next);
          }}
          choices={choices}
        />
      </div>
    );
  },
} satisfies Meta<typeof IngredientPrintPicker<IngredientPhotoLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Focus starts on the first print; a tap picks it. */
export const PickAPrint: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole("button", { name: "Add Basil to your basket" });
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.click(first);
    await expect(args.onPick).toHaveBeenCalledWith(basil);
  },
};

/** The search waits behind its button; Enter picks the first match, and Escape clears it, then goes back to what pairs. */
export const Search: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Find an ingredient" }));
    const search = canvas.getByRole("searchbox", { name: "Find an ingredient" });
    await waitFor(() => expect(search).toHaveFocus());
    await userEvent.type(search, "gar{Enter}");
    await expect(args.onPick).toHaveBeenCalledWith(garlic);
    await userEvent.keyboard("{Escape}{Escape}");
    await expect(canvas.getByText("Crème de la crème")).toBeVisible();
  },
};
