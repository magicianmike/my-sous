import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn } from "storybook/test";
import { Tabs } from "./Tabs";

type Reason = "contrast" | "aromatic bridge" | "tradition";

const options: { value: Reason; label: string }[] = [
  { value: "contrast", label: "for contrast" },
  { value: "aromatic bridge", label: "through shared aromas" },
  { value: "tradition", label: "by tradition" },
];

const meta = {
  component: Tabs<Reason>,
  args: { label: "What goes with lemon?", options, value: "contrast", onChange: fn(), children: null },
  // Holds the choice, as its container does, and shows which panel is open.
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return (
      <Tabs
        {...args}
        value={value}
        onChange={(chosen) => {
          args.onChange(chosen);
          setValue(chosen);
        }}
      >
        <p>What goes with lemon {options.find((option) => option.value === value)!.label}.</p>
      </Tabs>
    );
  },
} satisfies Meta<typeof Tabs<Reason>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A click chooses a tab and shows its panel, named by it. */
export const Choose: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("tablist", { name: "What goes with lemon?" })).toBeVisible();
    await expect(canvas.getByRole("tab", { name: "for contrast" })).toHaveAttribute("aria-selected", "true");

    await userEvent.click(canvas.getByRole("tab", { name: "by tradition" }));
    await expect(args.onChange).toHaveBeenCalledWith("tradition");
    await expect(canvas.getByRole("tab", { name: "by tradition" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "by tradition" })).toHaveTextContent("What goes with lemon by tradition.");
  },
};

/** Only the chosen tab is in the Tab order; the arrow keys move between tabs, round from the last to the first. */
export const Keys: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("tab", { name: "for contrast" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "through shared aromas" })).toHaveFocus();
    await expect(canvas.getByRole("tab", { name: "through shared aromas" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{End}");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "for contrast" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("tab", { name: "by tradition" })).toHaveAttribute("aria-selected", "true");
    // Tab leaves the tabs for the panel's content, not the next tab.
    await userEvent.tab();
    await expect(canvas.getByRole("tab", { name: "for contrast" })).not.toHaveFocus();
  },
};
