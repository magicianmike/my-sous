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

/** Heads a page of its own, as the Dishes page: its sign in a ring, and the label under the title, in line with it. */
export const Page: Story = {
  args: { eyebrow: "À la carte", title: "Dishes", count: undefined, limit: undefined, size: "page", level: 1 },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("heading", { level: 1, name: "Dishes" });
    const label = canvas.getByText("À la carte");
    // The label comes after the title, under it, and starts where its words do.
    await expect(title.compareDocumentPosition(label) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const [t, l] = [title.getBoundingClientRect(), label.getBoundingClientRect()];
    await expect(l.top).toBeGreaterThanOrEqual(t.bottom - 1);
    await expect(Math.abs(l.left - t.left)).toBeLessThan(2);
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
