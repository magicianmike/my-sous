import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { PageNav } from "./PageNav";

const meta = {
  component: PageNav,
  args: {
    label: "Chapters",
    heading: "Case Study",
    items: [
      { href: "#in-60-seconds", title: "In 60 seconds" },
      { href: "#one-basket", title: "One basket" },
      { href: "#look-and-feel", title: "Look and feel" },
    ],
    current: "#one-basket",
  },
} satisfies Meta<typeof PageNav>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The part being read is marked for a screen reader as the current location, and by the bar beside it. */
export const Reading: Story = {
  play: async ({ canvas }) => {
    const nav = canvas.getByRole("navigation", { name: "Chapters" });
    await expect(nav).toBeVisible();
    await expect(canvas.getByRole("link", { name: "One basket" })).toHaveAttribute("aria-current", "location");
    await expect(canvas.getByRole("link", { name: "In 60 seconds" })).not.toHaveAttribute("aria-current");
  },
};
