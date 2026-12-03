"use client";

import type { Image } from "@/kitchen/kitchen";
import styles from "./DishTable.module.css";
import { FlipCard } from "./FlipCard";
import { Photo } from "./Photo";
import { Polaroid } from "./Polaroid";
import { tiltOf } from "./tilt";

/** What a DishTable needs to show a dish on its face. */
export type DishLook = {
  id: string;
  name: string;
  image?: Image;
  /** Short facts under its name, such as "40 min" and "needs 1 more", each with a key that `emphasis` can pick. */
  facts: { key: string; text: string }[];
};

type Props<T extends DishLook> = {
  /** Names the list for assistive technology. */
  label: string;
  dishes: T[];
  /** The id of the dish turned over, or null. */
  turned: string | null;
  onTurn: (id: string | null) => void;
  /** A dish's back, which says what it's made of: see CardBack. */
  renderBack: (dish: T) => React.ReactNode;
  /** The key of the fact the dishes are sorted by, set in ink on every face; the others stay muted. */
  emphasis?: string;
};

/**
 * Dishes as polaroids on a linen table, each turning over in place to say what it's made of. Escape on a card's back
 * turns it face up again, and puts focus back on its face.
 */
export function DishTable<T extends DishLook>({ label, dishes, turned, onTurn, renderBack, emphasis }: Props<T>) {
  const turnBack = (item: HTMLElement) => {
    onTurn(null);
    // Once the face is no longer inert.
    requestAnimationFrame(() => item.querySelector<HTMLButtonElement>("button")?.focus());
  };
  return (
    <ul className={styles.table} aria-label={label}>
      {dishes.map((dish) => (
        <Polaroid
          key={dish.id}
          as="li"
          paper={false}
          tilt={tiltOf(dish.id)}
          lifted={turned === dish.id}
          className={styles.place}
          onKeyDown={(event) => {
            if (event.key === "Escape" && turned === dish.id) turnBack(event.currentTarget);
          }}
        >
          <FlipCard
            turned={turned === dish.id}
            onTurn={(over) => onTurn(over ? dish.id : null)}
            front={
              <>
                <Photo image={dish.image} width={480} />
                <span className={styles.caption}>
                  <span className={styles.name}>{dish.name}</span>
                  {dish.facts.length > 0 && (
                    <span className={styles.facts}>
                      {dish.facts.map(({ key, text }, i) => (
                        <span key={key} data-emphasis={key === emphasis || undefined}>
                          {i > 0 && " · "}
                          {text}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="visually-hidden">, turn over for its parts</span>
                </span>
              </>
            }
            back={renderBack(dish)}
          />
        </Polaroid>
      ))}
    </ul>
  );
}
