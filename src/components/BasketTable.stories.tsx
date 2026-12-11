import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import { COMBINATION_LIMIT } from "@/kitchen/kitchen";
import { basil, garlic, lemon } from "../../.storybook/fixtures";
import { ADD_PLACE, BasketTable } from "./BasketTable";
import { linenClass } from "./BasketSpread";
import { cardActionClass, CardBack } from "./FlipCard";
import type { IngredientPhotoLook } from "./Photo";

const meta = {
  component: BasketTable<IngredientPhotoLook>,
  args: {
    ingredients: [lemon, garlic, basil],
    limit: COMBINATION_LIMIT,
    fit: "column",
    turned: null,
    onTurn: fn(),
    onRemove: fn(),
    renderBack: () => null,
    renderAdd: () => null,
  },
  // Holds which card is turned over and what's in the basket, as its container does.
  render: function Render(args) {
    const [ingredients, setIngredients] = useState(args.ingredients);
    const [turned, setTurned] = useState(args.turned);
    return (
      <div className={linenClass()} style={{ maxWidth: "24rem", padding: "1rem" }}>
        <BasketTable
          {...args}
          ingredients={ingredients}
          turned={turned}
          onTurn={(id) => {
            args.onTurn(id);
            setTurned(id);
          }}
          onRemove={(removed) => {
            args.onRemove(removed);
            setIngredients(ingredients.filter(({ id }) => id !== removed.id));
          }}
          renderBack={({ id, name }) => (
            <CardBack
              label="Ingredient"
              title={name}
              onTurnBack={() => setTurned(null)}
              action={
                <a href={`#${id}`} className={cardActionClass()}>
                  Open page →
                </a>
              }
            >
              <p>What to know about {name.toLowerCase()}.</p>
            </CardBack>
          )}
          renderAdd={() => (
            <CardBack label="Pairs well" onTurnBack={() => setTurned(null)}>
              <p>A way to add one goes here.</p>
            </CardBack>
          )}
        />
      </div>
    );
  },
} satisfies Meta<typeof BasketTable<IngredientPhotoLook>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A print per Ingredient, then the place for one more, then the places still free. Only the prints are a list. */
export const Table: Story = {
  play: async ({ canvas }) => {
    const list = canvas.getByRole("list", { name: "In your basket" });
    await expect(list.querySelectorAll("li")).toHaveLength(3);
    await expect(canvas.getByRole("button", { name: /Room for one more/ })).toBeVisible();
  },
};

/** A card turns over to say more, and back again; only the face showing can be reached. */
export const TurnOver: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const garlicCard = canvas.getByRole("button", { name: /^Garlic.*turn over for more$/ });
    const print = within(garlicCard.closest("li")!);
    await expect(garlicCard).toHaveAttribute("aria-expanded", "false");
    await expect(print.getByRole("link", { name: "Open page →" }).closest("[inert]")).not.toBeNull();

    await userEvent.click(garlicCard);
    await expect(args.onTurn).toHaveBeenLastCalledWith("garlic");
    await expect(garlicCard).toHaveAttribute("aria-expanded", "true");
    await expect(garlicCard).toHaveAttribute("inert");
    await expect(print.getByRole("link", { name: "Open page →" }).closest("[inert]")).toBeNull();

    // A tap on the back, away from its link, turns it face up; a small card has no room for "Turn back".
    await userEvent.click(print.getByText("What to know about garlic."));
    await expect(args.onTurn).toHaveBeenLastCalledWith(null);
    await expect(garlicCard).toHaveAttribute("aria-expanded", "false");
  },
};

/** The place for one more turns over to add one, without leaving the basket. */
export const RoomForOneMore: Story = {
  args: { turned: ADD_PLACE },
  play: async ({ canvas }) => {
    // Waited for, as the cards are measured once they're on the page, and what's on its back may move into a popover.
    await waitFor(() => expect(canvas.getByText("A way to add one goes here.")).toBeVisible());
  },
};

export const Remove: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove Garlic" }));
    await expect(args.onRemove).toHaveBeenCalledWith(garlic);
    await expect(canvas.queryByRole("button", { name: /^Garlic/ })).toBeNull();
  },
};

/** Full: no place for one more. */
export const Full: Story = {
  args: { limit: 3 },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button", { name: /Room for one more/ })).toBeNull();
  },
};
