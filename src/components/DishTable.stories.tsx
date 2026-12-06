import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import { panSauceImage, whiteWineVinegarImage } from "../../.storybook/fixtures";
import { linenClass } from "./BasketSpread";
import { DishTable, type DishLook } from "./DishTable";
import { cardActionClass, CardBack } from "./FlipCard";

const dishes: DishLook[] = [
  {
    id: "pan-sauce",
    name: "Pan sauce",
    image: panSauceImage,
    facts: [
      { key: "time", text: "40 min" },
      { key: "parts", text: "Ready" },
    ],
  },
  {
    id: "quick-pickle",
    name: "Quick pickle",
    image: whiteWineVinegarImage,
    facts: [
      { key: "time", text: "15 min" },
      { key: "parts", text: "needs 2 more" },
    ],
  },
];

const meta = {
  component: DishTable<DishLook>,
  args: { label: "Dishes", dishes, turned: null, onTurn: fn(), renderBack: () => null },
  // Holds which dish is turned over, as its container does.
  render: function Render(args) {
    const [turned, setTurned] = useState(args.turned);
    return (
      <div className={linenClass()} style={{ maxWidth: "44rem", borderRadius: "1rem" }}>
        <DishTable
          {...args}
          turned={turned}
          onTurn={(id) => {
            args.onTurn(id);
            setTurned(id);
          }}
          renderBack={({ id, name }) => (
            <CardBack
              label="40 min · serves 2"
              title={name}
              onTurnBack={() => setTurned(null)}
              action={
                <a href={`#${id}`} className={cardActionClass()}>
                  Open the recipe →
                </a>
              }
            >
              <p>What {name.toLowerCase()} is, and its parts.</p>
            </CardBack>
          )}
        />
      </div>
    );
  },
} satisfies Meta<typeof DishTable<DishLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A print per dish, its name and facts on its face, which says it turns over. */
export const Table: Story = {
  play: async ({ canvas }) => {
    const list = canvas.getByRole("list", { name: "Dishes" });
    await expect(list.querySelectorAll(":scope > li")).toHaveLength(2);
    await expect(canvas.getByRole("button", { name: /^Pan sauce.*40 min.*Ready.*turn over for its parts$/ })).toBeVisible();
  },
};

/** Sorted by a fact, that fact is set in ink on every face. */
export const Emphasis: Story = {
  args: { emphasis: "time" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("40 min")).toHaveAttribute("data-emphasis");
    await expect(canvas.getByText(/Ready/)).not.toHaveAttribute("data-emphasis");
  },
};

/** A dish turns over in place; its back says more and leads to its recipe. */
export const TurnOver: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const face = canvas.getByRole("button", { name: /^Pan sauce/ });
    const print = within(face.closest("li")!);
    await expect(print.getByRole("link", { name: "Open the recipe →" }).closest("[inert]")).not.toBeNull();
    await userEvent.click(face);
    await expect(args.onTurn).toHaveBeenLastCalledWith("pan-sauce");
    await expect(print.getByRole("link", { name: "Open the recipe →" }).closest("[inert]")).toBeNull();
    await userEvent.click(print.getByRole("button", { name: "Turn back" }));
    await expect(print.getByRole("link", { name: "Open the recipe →" }).closest("[inert]")).not.toBeNull();
  },
};

/** Escape on a dish's back turns it face up, and puts focus back on its face. */
export const Escape: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const face = canvas.getByRole("button", { name: /^Pan sauce/ });
    await userEvent.click(face);
    within(face.closest("li")!).getByRole("link", { name: "Open the recipe →" }).focus();
    await userEvent.keyboard("{Escape}");
    await expect(args.onTurn).toHaveBeenLastCalledWith(null);
    await waitFor(() => expect(face).toHaveFocus());
  },
};

/**
 * Ingredients take the same prints, with Add on each face, its own target above the face. Turned over, the card
 * shows its back and Add is gone, so it's never reached through the back.
 */
export const Adds: Story = {
  args: {
    label: "Pairings",
    turnOverFor: "why it goes with lemon",
    renderAdds: ({ name }) => <button type="button">Add {name} to your basket</button>,
  },
  play: async ({ canvas, userEvent }) => {
    const face = canvas.getByRole("button", { name: /^Pan sauce.*turn over for why it goes with lemon$/ });
    const print = within(face.closest("li")!);
    const add = print.getByRole("button", { name: "Add Pan sauce to your basket" });
    await userEvent.click(add);
    await expect(face).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(face);
    await expect(print.queryByRole("button", { name: "Add Pan sauce to your basket" })).toBeNull();
  },
};
