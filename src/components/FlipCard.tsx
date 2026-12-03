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
  frontClassName?: string;
  backClassName?: string;
};

/**
 * A card that turns over, in place, to say more: its face is a button; its back holds links and controls, and a
 * tap on the back away from them turns it face up again. It fills its box, sized by what holds it.
 */
export function FlipCard({ turned, onTurn, front, back, place = false, frontClassName = "", backClassName = "" }: Props) {
  return (
    <div className={styles.frame}>
      <div className={styles.card} data-turned={turned || undefined}>
        <button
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
          Turn back
        </button>
      </span>
    </>
  );
}

/** A card's main link, set for its back: bold, and big enough to tap. */
export const cardActionClass = () => styles.action;
