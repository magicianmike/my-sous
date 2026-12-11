import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { COMBINATION_LIMIT } from "@/kitchen/kitchen";
import { basil, garlic, lemon } from "../../.storybook/fixtures";
import { BasketIcon } from "./BasketIcon";
import { BasketSpread, linenClass, spreadActionClass } from "./BasketSpread";
import { BasketTable } from "./BasketTable";
import { buttonClass } from "./Button";
import { SectionHeading } from "./SectionHeading";

const meta = {
  component: BasketSpread,
  args: {
    heading: (
      <SectionHeading id="your-basket" eyebrow="Mise en place" title="Your basket" Icon={BasketIcon} count={3} limit={COMBINATION_LIMIT} size="spread" />
    ),
    action: (
      <a href="#suggestions" className={`${buttonClass()} ${spreadActionClass()}`}>
        See what to make
      </a>
    ),
    children: (
      <BasketTable
        ingredients={[lemon, garlic, basil]}
        limit={COMBINATION_LIMIT}
        fit="screen"
        turned={null}
        onTurn={() => {}}
        onRemove={() => {}}
        renderBack={() => null}
        renderAdd={() => null}
      />
    ),
  },
  // A screen of its own, on linen, as the open tray is.
  decorators: [(Story) => <div className={linenClass()} style={{ height: "40rem" }}>{Story()}</div>],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BasketSpread>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Its heading, all six places at once, and its one action, big enough to read as the way on. */
export const Spread: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Your basket" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "See what to make" })).toBeVisible();
  },
};
