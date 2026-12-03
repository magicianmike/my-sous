"use client";

import { useState } from "react";
import { AddChip } from "@/components/AddChip";
import { BasketIcon } from "@/components/BasketIcon";
import { linenClass } from "@/components/BasketSpread";
import { DishPolaroid } from "@/components/DishPolaroid";
import { CardBack, FlipCard } from "@/components/FlipCard";
import { IngredientPhoto, Photo, type IngredientPhotoLook } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { SectionHeading } from "@/components/SectionHeading";
import { tiltOf } from "@/components/tilt";
import type { Image } from "@/kitchen/kitchen";
import { PanIcon } from "../combination-tray";
import styles from "./visuals.module.css";

/*
 * Each section of the style guide shown as it renders: real components with real Ingredients, from props alone.
 * Some can be used (a card turns over, prints deal again), since how a thing behaves is part of the guide.
 */

/** What the pictures show: a few Ingredients, and a dish with its photo. */
export type VisualData = { ingredients: IngredientPhotoLook[]; dish: { id: string; name: string; image?: Image } };

export type VisualName = "idea" | "type" | "colour" | "components" | "layout" | "interaction" | "motion" | "images" | "ship";

/** One section's picture. */
export function ClientVisual({ of, data }: { of: VisualName; data: VisualData }) {
  const [lemon, garlic, basil] = data.ingredients;
  if (of === "idea") return <Prints ingredients={[lemon, garlic, basil]} />;
  if (of === "type") return <TypeVisual />;
  if (of === "colour") return <ColourVisual dish={data.dish} />;
  if (of === "components") return <ComponentsVisual lemon={lemon} dish={data.dish} />;
  if (of === "layout") return <LayoutVisual />;
  if (of === "interaction") return <InteractionVisual garlic={garlic} lemon={lemon} />;
  if (of === "motion") return <MotionVisual ingredients={[lemon, garlic, basil]} />;
  if (of === "images") return <ImagesVisual dish={data.dish} lemon={lemon} />;
  return <ShipVisual />;
}

function Prints({ ingredients }: { ingredients: IngredientPhotoLook[] }) {
  return (
    <div className={styles.prints}>
      {ingredients.map((ingredient) => (
        <Polaroid key={ingredient.id} tilt={tiltOf(ingredient.id)}>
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
        <span className={styles.specimenLabel}>Body</span>
        <span>Lemon&rsquo;s sharpness cuts through garlic cooked in oil.</span>
      </div>
      <div className={styles.specimenFaces} aria-hidden="true">
        <span className={styles.faceDisplay}>Aa</span>
        <span className={styles.faceText}>Aa</span>
      </div>
    </div>
  );
}

const SWATCHES = [
  ["bg", "The page"],
  ["surface", "Cards"],
  ["sunk", "Recessed"],
  ["floating", "Floats"],
  ["ink", "Ink"],
  ["danger", "Danger"],
] as const;

function ColourVisual({ dish }: { dish: VisualData["dish"] }) {
  return (
    <div className={styles.colours}>
      {SWATCHES.map(([token, label]) => (
        <div key={token} className={styles.swatch} style={{ background: `var(--${token})` }}>
          <span className={styles.swatchLabel}>
            {label}
            <code>--{token}</code>
          </span>
        </div>
      ))}
      <div className={`${styles.swatch} ${styles.swatchWide} ${linenClass()}`}>
        <span className={styles.paperSample}>
          Paper
          <code>--paper</code>
        </span>
        <span className={styles.swatchLabel}>
          Linen
          <code>linenClass()</code>
        </span>
      </div>
      <div className={`${styles.swatch} ${styles.swatchWide} ${styles.onPhoto}`}>
        <Photo image={dish.image} width={800} />
        <span className={styles.onPhotoText}>
          On a photo
          <code>--on-photo</code>
        </span>
      </div>
    </div>
  );
}

function ComponentsVisual({ lemon, dish }: { lemon: IngredientPhotoLook; dish: VisualData["dish"] }) {
  const tile = (name: string, children: React.ReactNode) => (
    <figure className={styles.tile}>
      <div className={styles.tileStage}>{children}</div>
      <figcaption>
        <code>{name}</code>
      </figcaption>
    </figure>
  );
  return (
    <div className={styles.tiles}>
      {tile(
        "SectionHeading",
        <SectionHeading id={`tile-heading-${dish.id}`} eyebrow="À la carte" title="Suggestions" Icon={PanIcon} count={5} level={3} />,
      )}
      {tile(
        "DishPolaroid",
        <div className={styles.tileDish}>
          <DishPolaroid
            id={dish.id}
            photo={<Photo image={dish.image} width={480} noted />}
            renderName={(className) => (
              <a href="#components" className={className}>
                {dish.name}
              </a>
            )}
          />
        </div>,
      )}
      {tile("AddChip", <AddChip ingredient={lemon} onAdd={() => {}} />)}
      {tile(
        "Polaroid",
        <div className={styles.tileDish}>
          <Polaroid tilt={-3}>
            <span className={styles.printPhoto}>
              <IngredientPhoto ingredient={lemon} />
            </span>
            <span className={styles.printName}>{lemon.name}</span>
          </Polaroid>
        </div>,
      )}
    </div>
  );
}

function LayoutVisual() {
  return (
    <div className={styles.wireframe} aria-hidden="true">
      <div className={styles.wireBanner}>PhotoBanner</div>
      <div className={styles.wireHead}>SectionHeading · stays in view</div>
      <div className={styles.wireHead}>SectionHeading · stays in view</div>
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
      <Polaroid tilt={-2} className={styles.imagePrint}>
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

const CHECKS = ["Tokens, not raw values", "Stories, tested with axe", "Both themes, 320 to 1440", "On the design system page"];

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
