import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { lemon } from "../../.storybook/fixtures";
import { AddChip } from "./AddChip";

const meta = {
  component: AddChip,
  args: { ingredient: lemon, onAdd: fn() },
} satisfies Meta<typeof AddChip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Dashed, since it isn't in the basket yet; named in full for a screen reader. */
export const Chip: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add Lemon to your basket" }));
    await expect(args.onAdd).toHaveBeenCalledOnce();
  },
};

/** On a print, it takes the paper's colours from the print's custom properties. */
export const OnPaper: Story = {
  decorators: [
    (Story) => (
      <div
        style={
          {
            padding: "1rem",
            background: "var(--paper)",
            "--chip-ink": "var(--paper-ink)",
            "--chip-line": "var(--paper-ink-muted)",
            "--chip-hover": "var(--paper-sunk)",
          } as React.CSSProperties
        }
      >
        {Story()}
      </div>
    ),
  ],
};
