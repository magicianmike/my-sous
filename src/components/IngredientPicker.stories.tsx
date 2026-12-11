import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { basil, chickenThigh, garlic } from "../../.storybook/fixtures";
import { IngredientPicker } from "./IngredientPicker";
import type { IngredientPhotoLook } from "./Photo";

const all = [basil, chickenThigh, garlic];

const meta = {
  component: IngredientPicker<IngredientPhotoLook>,
  args: {
    query: "",
    onQuery: fn(),
    choices: all,
    label: "Pairs well with your basket",
    none: "Nothing by that name in MySous yet.",
    onPick: fn(),
    onCancel: fn(),
    renderBrowse: (className) => (
      <a href="#ingredients" className={className}>
        Browse all →
      </a>
    ),
  },
  // Filters by what's typed, as its container does; set on a card's back, as in the basket.
  render: function Render(args) {
    const [query, setQuery] = useState(args.query);
    const choices = all.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()));
    return (
      <div style={{ display: "grid", gridTemplateRows: "auto auto minmax(0, 1fr) auto", width: "15rem", height: "20rem" }}>
        <IngredientPicker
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
} satisfies Meta<typeof IngredientPicker<IngredientPhotoLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Focus moves to the search once the card has turned; Enter picks the first match. */
export const TypeAndPick: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const search = canvas.getByRole("searchbox", { name: "Find an ingredient" });
    await waitFor(() => expect(search).toHaveFocus());
    await userEvent.type(search, "gar{Enter}");
    await expect(args.onPick).toHaveBeenCalledWith(garlic);
  },
};

/** Escape clears what's typed, then turns the card back, rather than closing what the basket's in. */
export const Escape: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const search = canvas.getByRole("searchbox", { name: "Find an ingredient" });
    await userEvent.type(search, "zz");
    await expect(canvas.getByText("Nothing by that name in MySous yet.")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(search).toHaveValue("");
    await expect(args.onCancel).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await expect(args.onCancel).toHaveBeenCalledOnce();
  },
};

/** Each choice is one tap to add. */
export const Pick: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add Basil to your basket" }));
    await expect(args.onPick).toHaveBeenCalledWith(basil);
  },
};
