"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./IngredientPrintPicker.module.css";
import { IngredientPhoto, type IngredientPhotoLook } from "./Photo";

/** How many prints show: two rows of three. */
const SHOWN = 6;

type Props<T extends IngredientPhotoLook> = {
  query: string;
  onQuery: (query: string) => void;
  /** What to pick from: what pairs with the basket, or, once something's typed, what matches. */
  choices: T[];
  /** What the choices are, as the label and the list's name: "Pairs well", "Matches". */
  label: string;
  /** A label in the kitchen's own words to show in place of `label`, as "Crème de la crème" for what pairs best; the list keeps `label`. */
  eyebrow?: string;
  /** Said when there are no choices, such as that nothing by that name is in MySous. */
  none: string;
  onPick: (ingredient: T) => void;
  /** A way to every Ingredient, as a link the container provides, with `linkClassName`. */
  renderBrowse: (linkClassName: string) => React.ReactNode;
};

/**
 * Add an Ingredient from a small popover: what pairs as a grid of small prints, photo first, one tap each; the search
 * waits behind its button, for one that isn't there. Escape in the search clears it, then goes back to what pairs;
 * the popover itself closes on Escape after that. Focus starts on the first print.
 */
export function IngredientPrintPicker<T extends IngredientPhotoLook>({
  query,
  onQuery,
  choices,
  label,
  eyebrow,
  none,
  onPick,
  renderBrowse,
}: Props<T>) {
  const [searching, setSearching] = useState(false);
  const grid = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const wasSearching = useRef(false);
  useEffect(() => {
    grid.current?.querySelector("button")?.focus({ preventScroll: true });
  }, []);
  // Into the search as it opens; back to its button as it closes, rather than to the page, which would close the popover.
  useEffect(() => {
    if (searching) input.current?.focus({ preventScroll: true });
    else if (wasSearching.current) toggle.current?.focus({ preventScroll: true });
    wasSearching.current = searching;
  }, [searching]);
  const stopSearching = () => {
    onQuery("");
    setSearching(false);
  };
  return (
    <div className={styles.picker}>
      <div className={styles.head}>
        {searching ? (
          <input
            ref={input}
            className={styles.search}
            type="search"
            placeholder="Find an ingredient"
            aria-label="Find an ingredient"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && choices[0]) onPick(choices[0]);
              if (event.key === "Escape") {
                // Stays in the popover: clears what's typed, then goes back to what pairs.
                event.preventDefault();
                event.stopPropagation();
                if (query) onQuery("");
                else stopSearching();
              }
            }}
          />
        ) : (
          <p className={styles.label}>{eyebrow ?? label}</p>
        )}
        <button
          ref={toggle}
          type="button"
          className={styles.searchButton}
          aria-label={searching ? `Back to ${label.toLowerCase()}` : "Find an ingredient"}
          onClick={() => (searching ? stopSearching() : setSearching(true))}
        >
          {searching ? <CloseIcon /> : <SearchIcon />}
        </button>
      </div>
      <ul ref={grid} className={styles.prints} aria-label={label}>
        {choices.slice(0, SHOWN).map((ingredient) => (
          <li key={ingredient.id}>
            <button type="button" className={styles.print} onClick={() => onPick(ingredient)}>
              <IngredientPhoto ingredient={ingredient} width={240} className={styles.photo} />
              <span className={styles.name}>
                <span className="visually-hidden">Add </span>
                {ingredient.name}
                <span className="visually-hidden"> to your basket</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {choices.length === 0 && <p className={styles.none}>{none}</p>}
      {searching && renderBrowse(styles.browse)}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
