import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { PanIcon } from "../combination-tray";
import { KitchenDishTable } from "./dish-table";

export const metadata: Metadata = { title: "Dishes" };

/**
 * Every dish, the third way in, as prints on a linen table: each turns over to show its parts, and which the Cook's
 * basket fills, with the way to its recipe. The Cook can sort them by how long they take or how many parts they need.
 */
export default function DishesPage() {
  return (
    <div className="dishes-page index-page">
      <SectionHeading
        id="dishes-heading"
        eyebrow="À la carte"
        title="Dishes"
        Icon={PanIcon}
        size="page"
        aside="Turn a dish over to see its parts, and which ones your basket fills."
        level={1}
      />
      <KitchenDishTable />
    </div>
  );
}
