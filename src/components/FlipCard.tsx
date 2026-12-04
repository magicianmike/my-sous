"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import styles from "./FlipCard.module.css";

type Props = {
  turned: boolean;
  /** Turns it over, or face up again. */
  onTurn: (turned: boolean) => void;
  /** The face, inside the button that turns it over. Give it words that say so for a screen reader. */
  front: React.ReactNode;
  /** The back: more about it, and what can be done. Inert while it's face up. */
  back: React.ReactNode;
  /** An empty place rather than a print: a dashed outline on the table until it's turned over. */
  place?: boolean;
  /**
   * For a card too small to hold its back: the id of the CardSheet that holds it instead. The card stays face up,
   * marked as open, and its face opens and closes the sheet.
   */
  opens?: string;
  frontClassName?: string;
  backClassName?: string;
};

/**
 * A card that turns over, in place, to say more: its face is a button; its back holds links and controls, and a
 * tap on the back away from them turns it face up again. It fills its box, sized by what holds it.
 */
export function FlipCard({ turned, onTurn, front, back, place = false, opens, frontClassName = "", backClassName = "" }: Props) {
  const face = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  // Once its sheet closes, focus comes back to the face that opened it, rather than dropping to the page.
  useEffect(() => {
    if (opens && wasOpen.current && !turned) face.current?.focus({ preventScroll: true });
    wasOpen.current = Boolean(opens) && turned;
  }, [opens, turned]);
  if (opens) {
    return (
      <div className={styles.frame}>
        <div className={styles.card}>
          <button
            ref={face}
            type="button"
            className={`${styles.face} ${place ? styles.place : styles.front} ${frontClassName}`}
            aria-expanded={turned}
            aria-controls={opens}
            data-open={turned || undefined}
            onClick={() => onTurn(!turned)}
          >
            {front}
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.frame}>
      <div className={styles.card} data-turned={turned || undefined}>
        <button
          ref={face}
          type="button"
          className={`${styles.face} ${place ? styles.place : styles.front} ${frontClassName}`}
          aria-expanded={turned}
          inert={turned}
          onClick={() => onTurn(true)}
        >
          {front}
        </button>
        <div
          className={`${styles.face} ${styles.back} ${backClassName}`}
          inert={!turned}
          onClick={(event) => !(event.target as HTMLElement).closest("a, button, input") && onTurn(false)}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

/**
 * A card's back, set out: a small label, its name, words that scroll if they must, and what can be done, at the
 * foot, where it always shows. "Turn back" is there for whoever doesn't think to tap the card itself.
 */
export function CardBack({
  label,
  title,
  children,
  action,
  onTurnBack,
}: {
  label: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  /** The main way on, such as a link to the thing's own page. */
  action?: React.ReactNode;
  onTurnBack: () => void;
}) {
  return (
    <>
      <span className={styles.label}>{label}</span>
      {title === undefined ? <span /> : <span className={styles.title}>{title}</span>}
      <div className={styles.body}>{children}</div>
      <span className={styles.actions}>
        {action}
        <button type="button" className={styles.turnBack} onClick={onTurnBack}>
          {useContext(InSheet) ? "Close" : "Turn back"}
        </button>
      </span>
    </>
  );
}

const InSheet = createContext(false);

/**
 * A card's back laid flat on a sheet of its own, for a card too small to hold it (see FlipCard's `opens`): the same
 * label, words and actions, with the room to set them out, and "Close" in place of "Turn back".
 */
export function CardSheet({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} className={styles.sheet}>
      <InSheet.Provider value={true}>{children}</InSheet.Provider>
    </div>
  );
}

/** A card's main link, set for its back: bold, and big enough to tap. */
export const cardActionClass = () => styles.action;
