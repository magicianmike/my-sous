import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { lemon, panSauceImage, whiteWineVinegarImage } from "../../.storybook/fixtures";
import { IngredientPhoto, Photo } from "./Photo";

const meta = {
  component: Photo,
  args: { image: panSauceImage, width: 480 },
  decorators: [(Story) => <div style={{ width: "16rem", aspectRatio: "4 / 3" }}>{Story()}</div>],
} satisfies Meta<typeof Photo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** It fills its box, and has no alt text: the name beside it says what it is. */
export const Fills: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("img")).toHaveAttribute("alt", "");
  },
};

/** On a print or a banner, it says it's AI-generated, in its corner. */
export const Noted: Story = {
  args: { noted: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("AI-generated image", { exact: true })).toBeInTheDocument();
  },
};

/** A placeholder says so in words. */
export const Placeholder: Story = { args: { image: whiteWineVinegarImage, noted: true } };

/** No photo yet: its fallback, or an empty frame. */
export const NoPhoto: Story = { args: { image: undefined } };

/** An Ingredient with no photo falls back to its drawing. */
export const IngredientDrawing: Story = {
  render: () => <IngredientPhoto ingredient={lemon} />,
};
