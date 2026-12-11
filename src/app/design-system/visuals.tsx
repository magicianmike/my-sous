"use client";

import { useState } from "react";
import { AddChip } from "@/components/AddChip";
import { BasketIcon } from "@/components/BasketIcon";
import { linenClass } from "@/components/BasketSpread";
import { Logo } from "@/components/Logo";
import { CardBack, FlipCard } from "@/components/FlipCard";
import { IngredientPhoto, Photo, type IngredientPhotoLook } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { tiltOf } from "@/components/tilt";
import type { IngredientColour } from "@/components/IngredientMark";
import type { Image } from "@/kitchen/kitchen";
import styles from "./visuals.module.css";

/*
 * The design system's rules, shown as they render: real components with real Ingredients, from props alone. Each
 * picture illustrates a rule; the components themselves, with every state, are in Storybook. Some can be used (a
 * card turns over, prints deal again), since how a thing behaves is part of the rule.
 */

/** What the pictures show: a few Ingredients, and a dish with its photo. */
export type VisualData = {
  ingredients: IngredientPhotoLook[];
  /** The logo's knife handle: cumin's colours. */
  handle?: IngredientColour;
  dish: { id: string; name: string; image?: Image };
};

export type VisualName = "idea" | "type" | "surfaces" | "layout" | "interaction" | "motion" | "images" | "logo" | "ship";

/** One section's picture. */
export function ClientVisual({ of, data }: { of: VisualName; data: VisualData }) {
  const [lemon, garlic, basil] = data.ingredients;
  if (of === "idea") return <Prints ingredients={[lemon, garlic, basil]} />;
  if (of === "type") return <TypeVisual />;
  if (of === "surfaces") return <SurfacesVisual dish={data.dish} lemon={lemon} />;
  if (of === "layout") return <LayoutVisual />;
  if (of === "interaction") return <InteractionVisual garlic={garlic} lemon={lemon} />;
  if (of === "motion") return <MotionVisual ingredients={[lemon, garlic, basil]} />;
  if (of === "images") return <ImagesVisual dish={data.dish} lemon={lemon} />;
  if (of === "logo") return <LogoVisual ingredients={[lemon, garlic, basil]} handle={data.handle} />;
  return <ShipVisual />;
}

function Prints({ ingredients }: { ingredients: IngredientPhotoLook[] }) {
  return (
    <div className={styles.prints}>
      {ingredients.map((ingredient) => (
        <Polaroid key={ingredient.id} tilt={tiltOf(ingredient.id)} still>
          <span className={styles.printPhoto}>
            <IngredientPhoto ingredient={ingredient} />
          </span>
          <span className={styles.printName}>{ingredient.name}</span>
        </Polaroid>
      ))}
    </div>
  );
}

function TypeVisual() {
  return (
    <div className={styles.typeSpecimen}>
      <div className={styles.specimenRow}>
        <span className={styles.specimenLabel}>Eyebrow</span>
        <span className={styles.eyebrow}>Mise en place</span>
      </div>
      <div className={styles.specimenRow}>
        <span className={styles.specimenLabel}>Heading</span>
        <span className={styles.specimenHeading}>
          <BasketIcon className={styles.specimenIcon} /> Your basket
        </span>
        <span className={styles.specimenCount}>
          3<span>/6</span>
        </span>
      </div>
      <div className={styles.specimenRow}>
        <span className={styles.specimenLabel}>On a print</span>
        <span className={styles.specimenPrintName}>Pan sauce</span>
      </div>
      <div className={styles.specimenRow}>
        <span className={styles.specimenLabel}>Column</span>
        <span className={styles.specimenColumn}>
          Ready now
          <span>Your basket covers every part.</span>
        </span>
      </div>
      <div className={styles.specimenRow}>
        <span className={styles.specimenLabel}>Body</span>
        <span>Lemon&rsquo;s sharpness cuts through garlic cooked in oil.</span>
      </div>
    </div>
  );
}

const SURFACES = [
  ["bg", "The page"],
  ["surface", "Cards"],
  ["floating", "Floats"],
  ["sunk", "Recessed"],
] as const;

/** Each surface by its use: the page and what sits on it; linen under a print; words on a photo; danger. */
function SurfacesVisual({ dish, lemon }: { dish: VisualData["dish"]; lemon: IngredientPhotoLook }) {
  return (
    <div className={styles.surfaces}>
      <div className={styles.layers}>
        {SURFACES.map(([token, label], i) => (
          <span key={token} className={styles.layer} style={{ background: `var(--${token})`, "--i": i } as React.CSSProperties}>
            {label}
          </span>
        ))}
      </div>
      <div className={`${styles.linenSample} ${linenClass()}`}>
        <Polaroid tilt={-3} still className={styles.surfacePrint}>
          <span className={styles.printPhoto}>
            <IngredientPhoto ingredient={lemon} />
          </span>
          <span className={styles.printName}>Paper on linen</span>
        </Polaroid>
      </div>
      <div className={styles.onPhoto}>
        <Photo image={dish.image} width={800} />
        <span className={styles.onPhotoText}>Words on a photo</span>
      </div>
      <p className={styles.danger}>
        <span aria-hidden="true">×</span> Danger only takes something away
      </p>
    </div>
  );
}

function LayoutVisual() {
  return (
    <div className={styles.wireframe} aria-hidden="true">
      <div className={styles.wireBanner}>Photo banner</div>
      <div className={styles.wireHead}>Heading · stays in view</div>
      <div className={styles.wireHead}>Heading · stays in view</div>
      <div className={styles.wireSide}>Sidebar · stays beside</div>
      <div className={styles.wireBoard}>
        <span>Ready now</span>
        <span>One away</span>
        <span>A few away</span>
      </div>
    </div>
  );
}

function InteractionVisual({ garlic, lemon }: { garlic: IngredientPhotoLook; lemon: IngredientPhotoLook }) {
  const [turned, setTurned] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  return (
    <div className={styles.interaction}>
      <Polaroid paper={false} tilt={tiltOf(garlic.id)} lifted={turned === "garlic"} className={styles.flipPrint}>
        <FlipCard
          turned={turned === "garlic"}
          onTurn={(over) => setTurned(over ? "garlic" : null)}
          front={
            <>
              <IngredientPhoto ingredient={garlic} />
              <span className={styles.printName}>{garlic.name}</span>
              <span className="visually-hidden">, turn over for more</span>
            </>
          }
          back={
            <CardBack label="Turns over" title={garlic.name} onTurnBack={() => setTurned(null)}>
              <p>It says more in place, rather than leaving.</p>
            </CardBack>
          }
        />
      </Polaroid>
      <Polaroid paper={false} taped={turned === "add"} lifted={turned === "add"} className={styles.flipPrint}>
        <FlipCard
          place
          turned={turned === "add"}
          onTurn={(over) => setTurned(over ? "add" : null)}
          front={
            <>
              <span aria-hidden="true" className={styles.plus}>
                +
              </span>
              <span className={styles.placeWords}>Room for one more</span>
            </>
          }
          back={
            <CardBack label="Pairs well" onTurnBack={() => setTurned(null)}>
              <p>Find one here, without leaving the basket.</p>
            </CardBack>
          }
        />
      </Polaroid>
      <div className={styles.chipDemo}>
        {added ? <p className={styles.added}>Lemon added to your basket, 3 of 6.</p> : <AddChip ingredient={lemon} onAdd={() => setAdded(true)} />}
        <p className={styles.specimenLabel}>One tap to act</p>
      </div>
    </div>
  );
}

function MotionVisual({ ingredients }: { ingredients: IngredientPhotoLook[] }) {
  const [deal, setDeal] = useState(0);
  return (
    <div className={styles.motion}>
      <div key={deal} className={styles.dealRow}>
        {ingredients.map((ingredient, i) => (
          <Polaroid key={ingredient.id} tilt={tiltOf(ingredient.id)} className={styles.dealt} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.printPhoto}>
              <IngredientPhoto ingredient={ingredient} />
            </span>
            <span className={styles.printName}>{ingredient.name}</span>
          </Polaroid>
        ))}
      </div>
      <button type="button" className={styles.replay} onClick={() => setDeal((n) => n + 1)}>
        ↻ Deal again
      </button>
      <p className={styles.specimenLabel}>Deal on opening · lift under the pointer</p>
    </div>
  );
}

function ImagesVisual({ dish, lemon }: { dish: VisualData["dish"]; lemon: IngredientPhotoLook }) {
  return (
    <div className={styles.images}>
      <Polaroid tilt={-2} still className={styles.imagePrint}>
        <span className={styles.printPhoto}>
          <Photo image={dish.image} width={480} noted />
        </span>
        <span className={styles.printName}>Noted: AI-generated</span>
      </Polaroid>
      <div className={styles.thumbs}>
        <span className={styles.thumb}>
          <IngredientPhoto ingredient={lemon} />
        </span>
        <p className={styles.specimenLabel}>A thumbnail goes without the note</p>
      </div>
    </div>
  );
}

const CHECKS = ["Both themes", "Every width, no sideways scroll", "Reduced motion", "Big enough to tap", "AI photos say so"];

/** The logo as a basket fills: a new Cook's empty tray, one Ingredient in, and three. */
function LogoVisual({ ingredients, handle }: { ingredients: IngredientPhotoLook[]; handle?: IngredientColour }) {
  return (
    <div className={styles.logos}>
      {[0, 1, 3].map((n) => (
        <Logo key={n} ingredients={ingredients.slice(0, n)} handle={handle} />
      ))}
    </div>
  );
}

function ShipVisual() {
  return (
    <ul className={styles.checks} aria-hidden="true">
      {CHECKS.map((check) => (
        <li key={check}>
          <span className={styles.tick}>✓</span>
          {check}
        </li>
      ))}
    </ul>
  );
}
