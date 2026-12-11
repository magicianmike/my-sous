import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { basil, chickenThigh, chile, cumin, garlic, lemon, tomato } from "../../.storybook/fixtures";
import { Logo } from "./Logo";

const meta = {
  component: Logo,
  // The knife's handle is wood, as the header has it: cumin's colours.
  args: { handle: cumin.colour },
  // At the size the header sets it.
  decorators: [(Story) => <div style={{ fontSize: "var(--text-2xl)" }}><Story /></div>],
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

const bowls = (canvas: HTMLElement) => canvas.querySelectorAll("svg g.hue");

/** A new Cook's basket: six empty wells, and the knife across the tray. The tray is decorative, so the logo's only text is its name. */
export const Empty: Story = {
  args: { ingredients: [] },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await expect(within(canvasElement).getByText("MySous")).toBeVisible();
    await expect(bowls(canvasElement)).toHaveLength(0);
  },
};

/** Three in: a bowl for each, in its own colour, in the order added; the rest wait as wells. */
export const Three: Story = {
  args: { ingredients: [garlic, lemon, chile] },
  play: async ({ canvasElement }) => {
    await expect(bowls(canvasElement)).toHaveLength(3);
  },
};

/** A full basket: all six bowls filled. */
export const Full: Story = {
  args: { ingredients: [garlic, lemon, chile, basil, tomato, chickenThigh] },
  play: async ({ canvasElement }) => {
    await expect(bowls(canvasElement)).toHaveLength(6);
  },
};
