import styles from "./SidebarLayout.module.css";

type Side = {
  /** The side's heading, such as a SectionHeading. */
  heading: React.ReactNode;
  body: React.ReactNode;
};

type Props = {
  /** Beside the main column on a wide screen, above it on a narrow one. */
  aside: Side & { labelledBy: string };
  main: Side;
  className?: string;
};

/**
 * Two columns whose headings share a row and whose bodies start level. On a wide screen both headings stay in view
 * at the top of the window as the page scrolls, and the sidebar's body stays in view beneath its own; what sticks in
 * the main column sits below them, at `--sticky-top`.
 */
export function SidebarLayout({ aside, main, className = "" }: Props) {
  return (
    <div className={`${styles.layout} ${className}`}>
      <aside className={styles.aside} aria-labelledby={aside.labelledBy}>
        <div className={styles.heading}>{aside.heading}</div>
        <div className={styles.stays}>{aside.body}</div>
      </aside>
      <div className={styles.main}>
        <div className={styles.heading}>{main.heading}</div>
        <div>{main.body}</div>
      </div>
    </div>
  );
}
