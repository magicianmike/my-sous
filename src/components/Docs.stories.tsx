import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { Docs, DocsIntro, DocsSection } from "./Docs";

const meta = {
  component: Docs,
  args: {
    name: "Design system",
    children: (
      <>
        <DocsIntro>
          <h1>Design system</h1>
          <p>How MySous looks and behaves, so every screen reads as one product.</p>
        </DocsIntro>
        <DocsSection id="idea" number={1} title="The idea" lead="Prints on linen, and photos where there's room." visual={<p>A picture of it</p>}>
          <p>Each part has one job.</p>
        </DocsSection>
        <DocsSection id="type" number={2} title="Type" lead="Fraunces for names, Nunito for the rest." visual={<p>Aa</p>} />
      </>
    ),
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof Docs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each section is a region named by its title, numbered, and listed: beside the page, or under its intro. */
export const Page: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "The idea" })).toHaveTextContent("01");
    await waitFor(() => expect(canvas.getAllByRole("link", { name: /Type/ }).length).toBeGreaterThan(0));
    // One shows at a time: beside the page on a wide screen, under its intro on a narrow one.
    const lists = canvas.getAllByRole("navigation", { hidden: true });
    await expect(lists.map((list) => list.getAttribute("aria-label"))).toEqual(["Sections", "Contents"]);
  },
};
