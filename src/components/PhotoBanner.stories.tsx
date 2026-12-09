import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { panSauceImage } from "../../.storybook/fixtures";
import { Photo } from "./Photo";
import { PhotoBanner } from "./PhotoBanner";

const meta = {
  component: PhotoBanner,
  args: {
    photo: <Photo image={panSauceImage} width={1600} priority />,
    eyebrow: "From 3 ingredients",
    title: "What to make",
    deck: "5 dishes · 1 ready now · 3 one away",
    renderTag: (className) => (
      <a href="#pan-sauce" className={className}>
        Pictured: Pan sauce →
      </a>
    ),
  },
} satisfies Meta<typeof PhotoBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The page's one h1, over the photo; the tag says what the photo shows. */
export const Banner: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1, name: "What to make" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Pictured: Pan sauce →" })).toBeVisible();
  },
};

/** Just the title. */
export const Plain: Story = {
  args: { eyebrow: undefined, deck: undefined, renderTag: undefined },
};
