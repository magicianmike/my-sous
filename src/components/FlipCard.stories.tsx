import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, fn } from "storybook/test";
import { cardActionClass, CardBack, FlipCard } from "./FlipCard";

const meta = {
  component: FlipCard,
  args: {
    turned: false,
    onTurn: fn(),
    front: (
      <>
        <span aria-hidden="true" style={{ display: "grid", placeItems: "center", background: "var(--sunk)" }}>Photo</span>
        <span style={{ textAlign: "center", padding: "0.5rem" }}>Garlic</span>
        <span className="visually-hidden">, turn over for more</span>
      </>
    ),
    back: null,
  },
  // Holds whether it's turned, as its container does; sized by what holds it.
  render: function Render(args) {
    const [turned, setTurned] = useState(args.turned);
    const turn = (over: boolean) => {
      args.onTurn(over);
      setTurned(over);
    };
    return (
      <div style={{ width: "12rem", height: "15rem" }}>
        <FlipCard
          {...args}
          turned={turned}
          onTurn={turn}
          back={
            <CardBack
              label="Alliums"
              title="Garlic"
              onTurnBack={() => turn(false)}
              action={
                <a href="#garlic" className={cardActionClass()}>
                  Open page →
                </a>
              }
            >
              <p>Cook it gently, until it colours lightly.</p>
            </CardBack>
          }
        />
      </div>
    );
  },
} satisfies Meta<typeof FlipCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Its face is a button that says it turns over; its back can't be reached until it has. */
export const TurnOver: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const face = canvas.getByRole("button", { name: /^Garlic.*turn over for more$/ });
    await expect(face).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(face);
    await expect(args.onTurn).toHaveBeenLastCalledWith(true);
    await expect(face).toHaveAttribute("inert");
    await userEvent.click(canvas.getByText("Cook it gently, until it colours lightly."));
    await expect(args.onTurn).toHaveBeenLastCalledWith(false);
  },
};

/** An empty place: dashed on the table until it's turned over. */
export const Place: Story = {
  args: {
    place: true,
    front: (
      <>
        <span aria-hidden="true">+</span> Room for one more
      </>
    ),
  },
};
