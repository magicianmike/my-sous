import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { chickenThigh, garlic, lemon } from "../../.storybook/fixtures";
import { DishParts } from "./DishParts";

const meta = {
  component: DishParts,
  args: {
    parts: [
      { id: "protein", role: "something to sear", required: true, yours: [] },
      { id: "aromatic", role: "an aromatic", required: true, yours: [] },
      { id: "acid", role: "an acid", required: true, yours: [] },
      { id: "herb", role: "a soft herb", required: false, yours: [] },
    ],
  },
  // On a print's back, in its paper colours.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "18rem", padding: "1rem", background: "var(--paper)", color: "var(--paper-ink)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DishParts>;

export default meta;
type Story = StoryObj<typeof meta>;

/** With no basket: each part, and which the dish can do without. */
export const Parts: Story = {
  play: async ({ canvas }) => {
    const parts = canvas.getByRole("list", { name: "Parts" });
    await expect(parts.querySelectorAll("li")).toHaveLength(4);
    await expect(canvas.getByText("(optional)")).toBeVisible();
  },
};

/** The parts the basket fills show its Ingredients' drawings, and name them. */
export const FromYourBasket: Story = {
  args: {
    parts: [
      { id: "protein", role: "something to sear", required: true, yours: [chickenThigh] },
      { id: "aromatic", role: "an aromatic", required: true, yours: [garlic] },
      { id: "acid", role: "an acid", required: true, yours: [lemon] },
      { id: "herb", role: "a soft herb", required: false, yours: [] },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(": your Chicken thigh")).toBeVisible();
    await expect(canvas.getByText(": your Lemon")).toBeVisible();
  },
};

/** Paper stays light in the dark theme, so the drawings on it keep their light washes. */
export const OnPaperInDark: Story = {
  args: FromYourBasket.args,
  play: async ({ canvasElement }) => {
    const root = document.documentElement;
    const theme = root.dataset.theme;
    root.dataset.theme = "dark";
    try {
      const mark = canvasElement.querySelector(".hue")!;
      await expect(getComputedStyle(mark).getPropertyValue("--wash").trim()).toBe(chickenThigh.colour.wash);
    } finally {
      if (theme === undefined) delete root.dataset.theme;
      else root.dataset.theme = theme;
    }
  },
};
