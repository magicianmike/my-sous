import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { PanIcon } from "../combination-tray";
import { getKitchen } from "../kitchen";
import { KitchenDishTable } from "./dish-table";

export const metadata: Metadata = { title: "Dishes" };

/**
 * Every dish, the third way in, as prints on a linen table: each turns over to show its parts, and which the Cook's
 * basket fills, with the way to its recipe. The Cook can sort them by how long they take or how many parts they need.
 */
export default async function DishesPage() {
  const count = (await getKitchen()).formulas().length;
  return (
    <div className="dishes-page">
      <SectionHeading
        id="dishes-heading"
        eyebrow="À la carte"
        title="Dishes"
        Icon={PanIcon}
        count={count}
        countLabel={`${count} dishes`}
        size="spread"
        level={1}
      />
      <KitchenDishTable />
    </div>
  );
}
