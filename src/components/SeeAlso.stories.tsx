import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { SeeAlso } from "./SeeAlso";

const meta = {
  component: SeeAlso,
  args: {
    links: [
      { label: "Design tokens", href: "#design-tokens" },
      { label: "Storybook", href: "#storybook", newTab: true },
    ],
  },
} satisfies Meta<typeof SeeAlso>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A link that leaves for a page with no way back says it opens in a new tab. */
export const Links: Story = {
  play: async ({ canvas }) => {
    const list = canvas.getByRole("navigation", { name: "See also" });
    await expect(list).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Storybook (opens in a new tab)" })).toHaveAttribute("target", "_blank");
  },
};
