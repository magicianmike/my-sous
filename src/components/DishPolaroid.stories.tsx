import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { lemon, panSauceImage } from "../../.storybook/fixtures";
import { AddChip } from "./AddChip";
import { DishPolaroid } from "./DishPolaroid";
import { Photo } from "./Photo";

const add = fn();

const meta = {
  component: DishPolaroid,
  args: {
    id: "pan-sauce",
    photo: <Photo image={panSauceImage} width={480} noted />,
    renderName: (className) => (
      <a href="#pan-sauce" className={className}>
        Pan sauce
      </a>
    ),
  },
  decorators: [(Story) => <div style={{ maxWidth: "16rem", padding: "1.5rem" }}>{Story()}</div>],
} satisfies Meta<typeof DishPolaroid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The name is the card's link. */
export const Ready: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Pan sauce" })).toBeVisible();
  },
};

/** What it still needs, one tap each, above the card's link. */
export const OneAway: Story = {
  args: { children: <AddChip ingredient={lemon} onAdd={add} /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add Lemon to your basket" }));
    await expect(add).toHaveBeenCalledOnce();
  },
};

/** No photo yet. */
export const NoPhoto: Story = {
  args: { photo: <Photo width={480} /> },
};
