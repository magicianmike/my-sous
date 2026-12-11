import styles from "./Polaroid.module.css";

type Props = {
  /** The element it is: an item of a list of prints, a card on its own, or part of a button. */
  as?: "div" | "li" | "article" | "span";
  /** Degrees it lies askew; `tiltOf` gives each thing its own. */
  tilt?: number;
  /** A strip of tape across its top edge, holding it down. */
  taped?: boolean;
  /** Paper behind what it holds: a white border round the photo. Off for a print whose faces bring their own. */
  paper?: boolean;
  /** Picked up: straight, raised, and the tape peeled off, as while it's turned over. */
  lifted?: boolean;
  /** Nothing to do with it, such as a photo that only shows: it keeps its tilt under the pointer and focus. */
  still?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "style" | "className" | "children">;

/**
 * A print, as a polaroid: on a table, askew and taped down; one that does something straightens and lifts
 * under the pointer or focus. What it holds sets its shape: a photo above a caption, usually.
 */
export function Polaroid({
  as: Element = "div",
  tilt = 0,
  taped = true,
  paper = true,
  lifted = false,
  still = false,
  className = "",
  style,
  children,
  ...rest
}: Props) {
  return (
    <Element
      {...rest}
      className={[styles.polaroid, taped && styles.taped, paper && styles.paper, still && styles.still, className].filter(Boolean).join(" ")}
      data-lifted={lifted || undefined}
      style={{ "--tilt": `${tilt}deg`, ...style } as React.CSSProperties}
    >
      {children}
    </Element>
  );
}
