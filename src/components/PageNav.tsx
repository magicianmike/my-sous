import styles from "./PageNav.module.css";

type Props = {
  /** What the list is, for a screen reader: "Sections", "Chapters". */
  label: string;
  /** The small label above the list: the page it belongs to. */
  heading: string;
  items: { href: string; title: string }[];
  /** The item being read, by its href: marked by the bar beside it and in words, never by colour alone. */
  current?: string | null;
  id?: string;
  /** -1, so a skip link can move focus to the list. */
  tabIndex?: number;
};

/**
 * A long page's parts, listed beside it, marking the one being read: the docs pages' sections and the Case Study's
 * chapters. A line runs down the list's edge, and the part being read takes the bar in the current colour.
 */
export function PageNav({ label, heading, items, current, id, tabIndex }: Props) {
  return (
    <nav id={id} className={styles.nav} aria-label={label} tabIndex={tabIndex}>
      <p className={styles.heading}>{heading}</p>
      <ol>
        {items.map(({ href, title }) => (
          <li key={href}>
            <a href={href} aria-current={current === href ? "location" : undefined}>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
