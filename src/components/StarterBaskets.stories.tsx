import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { basil, chickenThigh, garlic, lemon } from "../../.storybook/fixtures";
import type { IngredientPhotoLook } from "./Photo";
import { StarterBaskets } from "./StarterBaskets";

const meta = {
  component: StarterBaskets<IngredientPhotoLook>,
  args: {
    baskets: [
      { ingredients: [chickenThigh, garlic, lemon], dishes: 5 },
      { ingredients: [basil, garlic], dishes: 1 },
    ],
    onPick: fn(),
    renderBrowse: (className) => (
      <a href="#ingredients" className={className}>
        Or start from scratch: browse every Ingredient →
      </a>
    ),
  },
} satisfies Meta<typeof StarterBaskets<IngredientPhotoLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each basket is one button, named by what's in it and what it makes. */
export const Starters: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Chicken thigh · Garlic · Lemon\s*Makes 5 dishes/ }));
    await expect(args.onPick).toHaveBeenCalledWith([chickenThigh, garlic, lemon]);
    await expect(canvas.getByRole("button", { name: /Makes 1 dish$/ })).toBeInTheDocument();
  },
};

/** Under a heading of its own, as Home has it: the baskets alone, with no line above or link below. */
export const BasketsAlone: Story = {
  args: { lead: null, renderBrowse: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Start from a basket, then make it yours.")).toBeNull();
    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.getAllByRole("button")).toHaveLength(2);
  },
};
