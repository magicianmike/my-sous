import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CombinationLink } from "../../combination";
import { getKitchen } from "../../kitchen";
import { FormulaFill } from "./formula-fill";
import { NextDish } from "./next-dish";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKitchen()).formulas().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: (await getKitchen()).formula(id)?.name };
}

export default async function FormulaPage({ params }: Props) {
  const { id } = await params;
  const formula = (await getKitchen()).formula(id);
  if (!formula) notFound();

  return (
    <div className="dish-page">
      <nav className="dish-nav" aria-label="Dishes">
        <CombinationLink href="/suggestions" className="back-link">
          Back to what to make
        </CombinationLink>
        <NextDish formulaId={formula.id} />
      </nav>
      <FormulaFill
        formulaId={formula.id}
        title={
          <div className="dish-title">
            <p className="dish-eyebrow">À la carte</p>
            <h1>{formula.name}</h1>
            <p className="dish-deck">{formula.description}</p>
          </div>
        }
      />
    </div>
  );
}
