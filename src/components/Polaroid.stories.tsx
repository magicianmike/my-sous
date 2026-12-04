import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { panSauceImage } from "../../.storybook/fixtures";
import { FlipCard, CardBack } from "./FlipCard";
import { Photo } from "./Photo";
import { Polaroid } from "./Polaroid";
import { useState } from "react";

const meta = {
  component: Polaroid,
  args: {
    tilt: -3,
    children: (
      <>
        <span style={{ display: "block", aspectRatio: "4 / 3" }}>
          <Photo image={panSauceImage} width={480} />
        </span>
        <span style={{ textAlign: "center", fontStyle: "italic" }}>Pan sauce</span>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ maxWidth: "14rem", padding: "2rem" }}>{Story()}</div>],
} satisfies Meta<typeof Polaroid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Askew and taped down; it straightens and lifts under the pointer. */
export const Print: Story = {
  play: async ({ canvasElement }) => {
    const print = canvasElement.querySelector<HTMLElement>("[class*=polaroid]")!;
    await expect(print.style.getPropertyValue("--tilt")).toBe("-3deg");
  },
};

/** A photo that only shows, with nothing on its back: it keeps its tilt under the pointer (see e2e/recipe.spec.ts). */
export const Still: Story = {
  args: { still: true },
  play: async ({ canvasElement }) => {
    const print = canvasElement.querySelector<HTMLElement>("[class*=polaroid]")!;
    await expect(print.className).toMatch(/still/);
  },
};

/** Picked up: straight, and the tape peeled off. */
export const Lifted: Story = { args: { lifted: true } };

/** A print that turns over, its faces its own paper. */
export const TurnsOver: Story = {
  args: { paper: false, children: null },
  render: function Render(args) {
    const [turned, setTurned] = useState(false);
    return (
      <Polaroid {...args} lifted={turned} style={{ height: "16rem" }}>
        <FlipCard
          turned={turned}
          onTurn={setTurned}
          front={
            <>
              <Photo image={panSauceImage} width={480} />
              <span style={{ textAlign: "center", padding: "0.5rem" }}>Pan sauce</span>
              <span className="visually-hidden">, turn over for more</span>
            </>
          }
          back={
            <CardBack label="Dish" title="Pan sauce" onTurnBack={() => setTurned(false)}>
              <p>The fond, loosened with wine and finished with butter.</p>
            </CardBack>
          }
        />
      </Polaroid>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const front = canvas.getByRole("button", { name: /^Pan sauce.*turn over for more$/ });
    await userEvent.click(front);
    await expect(front).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByText("The fond, loosened with wine and finished with butter."));
    await expect(canvas.getByRole("button", { name: /^Pan sauce.*turn over for more$/ })).toHaveAttribute("aria-expanded", "false");
  },
};
