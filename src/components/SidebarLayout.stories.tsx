import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { BasketIcon } from "./BasketIcon";
import { SectionHeading } from "./SectionHeading";
import { SidebarLayout } from "./SidebarLayout";

const box = (label: string, height: string) => (
  <div style={{ height, padding: "1rem", borderRadius: "1rem", background: "var(--sunk)" }}>{label}</div>
);

const meta = {
  component: SidebarLayout,
  args: {
    aside: {
      labelledBy: "aside-heading",
      heading: <SectionHeading id="aside-heading" eyebrow="Mise en place" title="Your basket" Icon={BasketIcon} count={3} limit={6} />,
      body: box("Stays in view as the page scrolls", "20rem"),
    },
    main: {
      heading: <SectionHeading id="main-heading" eyebrow="À la carte" title="Suggestions" count={5} />,
      body: box("The main column", "60rem"),
    },
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SidebarLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The sidebar is a complementary landmark, named by its heading. */
export const Layout: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("complementary", { name: "Your basket" })).toBeVisible();
  },
};
