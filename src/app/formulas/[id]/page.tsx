import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CombinationLink } from "../../combination";
import { getKitchen } from "../../kitchen";
import { PageTurn } from "../../page-turn";
import { FormulaFill } from "./formula-fill";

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
    <PageTurn spread>
      <div className="dish-page">
        <CombinationLink href="/suggestions" className="back-link">
          Back to what to make
        </CombinationLink>
        <FormulaFill
          formulaId={formula.id}
          title={
            <div className="dish-title">
              <h1>{formula.name}</h1>
              <p className="dish-eyebrow">À la carte</p>
              <p className="dish-deck">{formula.description}</p>
            </div>
          }
        />
      </div>
    </PageTurn>
  );
}
