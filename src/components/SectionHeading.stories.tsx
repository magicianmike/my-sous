import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { BasketIcon } from "./BasketIcon";
import { SectionHeading } from "./SectionHeading";

const meta = {
  component: SectionHeading,
  args: { id: "your-basket", eyebrow: "Mise en place", title: "Your basket", Icon: BasketIcon, count: 3, limit: 6 },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Heads part of a page, as What to make's basket and Suggestions. The count reads as words. */
export const Section: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Your basket" })).toHaveAttribute("tabindex", "-1");
    await expect(canvas.getByLabelText("3 of 6")).toBeVisible();
  },
};

/** Opens a screen of its own, as the open tray. */
export const Spread: Story = { args: { size: "spread" } };

/** A count with no most. */
export const CountAlone: Story = {
  args: { eyebrow: "À la carte", title: "Suggestions", Icon: undefined, count: 5, limit: undefined, countLabel: "5 dishes" },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("5 dishes")).toHaveTextContent("5");
  },
};
