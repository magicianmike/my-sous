import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { ReadinessBoard } from "./ReadinessBoard";

const meta = {
  component: ReadinessBoard<string>,
  args: {
    columns: [
      { id: "ready", title: "Ready now", hint: "Your basket covers every part.", items: ["Pan sauce", "Gremolata"] },
      { id: "one", title: "One away", hint: "Add one Ingredient.", items: ["Stir-fry"] },
      { id: "more", title: "A few away", hint: "Worth a shop.", items: [] },
    ],
    itemKey: (item) => item,
    renderItem: (item) => <p style={{ margin: 0 }}>{item}</p>,
  },
} satisfies Meta<typeof ReadinessBoard<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each column is a region named by its heading, with its count; an empty one says so. */
export const Board: Story = {
  play: async ({ canvas }) => {
    const ready = canvas.getByRole("region", { name: "Ready now" });
    await expect(ready).toHaveAttribute("id", "ready");
    await expect(ready.querySelectorAll("li")).toHaveLength(2);
    await expect(canvas.getByRole("region", { name: "A few away" })).toHaveTextContent("Nothing here yet.");
  },
};
