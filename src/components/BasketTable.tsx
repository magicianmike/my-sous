"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./BasketTable.module.css";
import { FlipCard } from "./FlipCard";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";
import { Polaroid } from "./Polaroid";
import { tiltOf } from "./tilt";

/** The place turned over to add one more, in `turned`. */
export const ADD_PLACE = "add";

type Props<T extends IngredientPhotoLook> = {
  ingredients: T[];
  limit: number;
  /**
   * "screen": every place in view at once, inside a BasketSpread, which says how much of the screen is left;
   * "column": sized by the column's width alone, for a page that scrolls;
   * "row": in one row of small prints across the page, scrolling sideways where they don't fit.
   */
  fit: "screen" | "column" | "row";
  /** The id of the card turned over, ADD_PLACE for the place to add one, or null. */
  turned: string | null;
  onTurn: (id: string | null) => void;
  onRemove: (ingredient: T) => void;
  /** A card's back, which says more about its Ingredient: see CardBack. */
  renderBack: (ingredient: T) => React.ReactNode;
  /**
   * A way to add one more without leaving, shown only while it's open: on the back of its place ("card"), or, where
   * the cards are too small for that, in a popover hung from it ("popover").
   */
  renderAdd: (layout: "card" | "popover") => React.ReactNode;
};

/**
 * The basket as polaroids on a linen table: a print per Ingredient, each turning over to say more; then a place
 * to add one more, turning over to find one; then the places still free, up to the limit.
 */
export function BasketTable<T extends IngredientPhotoLook>({
  ingredients,
  limit,
  fit,
  turned,
  onTurn,
  onRemove,
  renderBack,
  renderAdd,
}: Props<T>) {
  const free = Math.max(limit - ingredients.length, 0);
  const place = (i: number) => ({ "--i": i }) as React.CSSProperties;
  const places = useRef<HTMLDivElement>(null);
  const roomy = useRoomyPlaces(places, fit);
  const popoverId = useId();
  const adding = turned === ADD_PLACE;
  // Open only while what's on the place's back is in it: when the cards narrow mid-add, its contents move into the
  // popover, and it opens then too.
  const popover = useAddPopover(places, adding && !roomy, (open) => onTurn(open ? ADD_PLACE : null));
  return (
    <div className={`${styles.table} ${styles[fit]}`}>
      <div ref={places} className={styles.places}>
        <ul className={styles.prints} aria-label="In your basket">
          {ingredients.map((ingredient, i) => (
            <Polaroid
              key={ingredient.id}
              as="li"
              paper={false}
              tilt={tiltOf(ingredient.id)}
              lifted={turned === ingredient.id}
              className={styles.place}
              style={place(i)}
            >
              <FlipCard
                turned={turned === ingredient.id}
                onTurn={(over) => onTurn(over ? ingredient.id : null)}
                front={
                  <>
                    <IngredientPhoto ingredient={ingredient} />
                    <span className={styles.name}>{ingredient.name}</span>
                    <span className="visually-hidden">, turn over for more</span>
                  </>
                }
                back={renderBack(ingredient)}
              />
              <button type="button" className={styles.remove} onClick={() => onRemove(ingredient)}>
                <CloseIcon />
                <span className="visually-hidden">Remove {ingredient.name}</span>
              </button>
            </Polaroid>
          ))}
        </ul>
        {free > 0 && (
          <Polaroid
            paper={false}
            taped={turned === ADD_PLACE}
            lifted={turned === ADD_PLACE}
            className={styles.place}
            style={place(ingredients.length)}
          >
            <FlipCard
              place
              turned={adding}
              onTurn={(over) => onTurn(over ? ADD_PLACE : null)}
              opens={roomy ? undefined : popoverId}
              frontClassName={styles.add}
              front={
                <>
                  <span aria-hidden="true">+</span> Room for one more
                </>
              }
              back={roomy && adding && renderAdd("card")}
            />
          </Polaroid>
        )}
        {Array.from({ length: Math.max(free - 1, 0) }, (_, i) => (
          <span key={i} className={`${styles.place} ${styles.free}`} style={place(ingredients.length + 1 + i)} />
        ))}
      </div>
      {!roomy && free > 0 && (
        <div ref={popover} id={popoverId} popover="auto" className={styles.popover}>
          {adding && renderAdd("popover")}
        </div>
      )}
    </div>
  );
}

/** How wide a card must be to hold the place for one more's back: a search and a list of names to pick from. */
const ADD_BACK_WIDTH = 12;

/**
 * Whether the cards are wide enough to turn the place for one more over in place; if not, what's on its back opens
 * in a popover hung from it. On a screen of its own the table must fit the screen, so its cards always turn over.
 */
function useRoomyPlaces(places: React.RefObject<HTMLDivElement | null>, fit: Props<IngredientPhotoLook>["fit"]) {
  const [roomy, setRoomy] = useState(true);
  useEffect(() => {
    if (fit === "screen") return;
    const grid = places.current!;
    const observer = new ResizeObserver(() => {
      const card = parseFloat(getComputedStyle(grid).gridTemplateColumns);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      setRoomy(card >= ADD_BACK_WIDTH * rem);
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [places, fit]);
  return roomy;
}

/** Room kept between the popover and the place it hangs from, and the edge of the window, in pixels. */
const POPOVER_GAP = 12;

/**
 * The popover for one more, kept open while `open`, and telling `onToggle` when the browser closes it (a press
 * outside, Escape) or its place opens it. It hangs below its place, or above where there's no room below, its
 * arrow pointing at it, and follows it as the page scrolls.
 */
function useAddPopover(places: React.RefObject<HTMLDivElement | null>, open: boolean, onToggle: (open: boolean) => void) {
  const popover = useRef<HTMLDivElement>(null);
  const toggled = useRef(onToggle);
  useEffect(() => {
    toggled.current = onToggle;
  });

  useEffect(() => {
    const element = popover.current;
    if (!element) return;
    const listen = (event: Event) => toggled.current((event as ToggleEvent).newState === "open");
    element.addEventListener("toggle", listen);
    return () => element.removeEventListener("toggle", listen);
  });

  useLayoutEffect(() => {
    const element = popover.current;
    if (!element) return;
    if (open !== element.matches(":popover-open")) element.togglePopover(open);
    if (!open) return;
    const place = places.current!.querySelector(`[aria-controls="${element.id}"]`)!;
    const hang = () => {
      const at = place.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = element;
      const centre = at.left + at.width / 2;
      const left = Math.min(Math.max(centre - width / 2, POPOVER_GAP), innerWidth - width - POPOVER_GAP);
      const below = at.bottom + POPOVER_GAP + height <= innerHeight || at.top - POPOVER_GAP - height < 0;
      element.style.left = `${left}px`;
      element.style.top = `${below ? at.bottom + POPOVER_GAP : at.top - POPOVER_GAP - height}px`;
      element.style.setProperty("--arrow", `${centre - left}px`);
      element.dataset.side = below ? "below" : "above";
    };
    hang();
    // Its size changes as the Cook searches; the page, or the row of cards, scrolls under it.
    const resized = new ResizeObserver(hang);
    resized.observe(element);
    addEventListener("scroll", hang, true);
    addEventListener("resize", hang);
    return () => {
      resized.disconnect();
      removeEventListener("scroll", hang, true);
      removeEventListener("resize", hang);
    };
  }, [open, places]);

  return popover;
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
