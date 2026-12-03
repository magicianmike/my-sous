import { NewTabIcon } from "./NewTabIcon";
import styles from "./SeeAlso.module.css";

/** Another page to read next. One that has no way back, such as Storybook or GitHub, opens in a new tab. */
export type SeeAlsoLink = { label: string; href: string; newTab?: boolean };

/** Where else to read about MySous, under a page's sections or chapters: a small label, then the links. */
export function SeeAlso({ links }: { links: SeeAlsoLink[] }) {
  if (links.length === 0) return null;
  return (
    <nav className={styles.seeAlso} aria-label="See also">
      <p className={styles.heading}>See also</p>
      <ul>
        {links.map(({ label, href, newTab }) => (
          <li key={href}>
            <a href={href} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
              {label}
              {newTab && (
                <>
                  <NewTabIcon />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
