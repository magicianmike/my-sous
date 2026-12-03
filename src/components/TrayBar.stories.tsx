import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { COMBINATION_LIMIT } from "@/kitchen/kitchen";
import { garlic, lemon } from "../../.storybook/fixtures";
import { buttonClass } from "./Button";
import type { IngredientPhotoLook } from "./Photo";
import { TrayBar } from "./TrayBar";

const meta = {
  component: TrayBar<IngredientPhotoLook>,
  args: {
    ingredients: [lemon, garlic],
    limit: COMBINATION_LIMIT,
    onOpen: fn(),
    action: (
      <a href="#suggestions" className={buttonClass()}>
        See what to make
      </a>
    ),
  },
} satisfies Meta<typeof TrayBar<IngredientPhotoLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A hand of its Ingredients, fanned. Its name starts with the words on screen, for voice control, then names what's in it. */
export const Glance: Story = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const opener = canvas.getByRole("button", { name: `Your basket 2 of ${COMBINATION_LIMIT}: Lemon, Garlic` });
    await expect(opener).toHaveAttribute("aria-haspopup", "dialog");
    await expect(canvasElement.querySelectorAll("[class*=card]")).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "See what to make" })).toBeVisible();

    await userEvent.click(opener);
    await expect(args.onOpen).toHaveBeenCalledOnce();
  },
};

/** Empty, it's an invitation: either part opens the tray, where starter baskets wait. */
export const Empty: Story = {
  args: { ingredients: [] },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("button", { name: /^Your basket is empty/ })).toBeVisible();
    await expect(canvas.queryByRole("link", { name: "See what to make" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Start a basket" }));
    await expect(args.onOpen).toHaveBeenCalledOnce();
  },
};
