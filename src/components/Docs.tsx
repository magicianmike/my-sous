"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { linenClass } from "./BasketSpread";
import styles from "./Docs.module.css";
import { PageNav } from "./PageNav";
import { SeeAlso, type SeeAlsoLink } from "./SeeAlso";

type Entry = { id: string; title: string; number: number };

const Sections = createContext<{ entries: Entry[]; related: SeeAlsoLink[] }>({ entries: [], related: [] });

/** A section's number, as the page sets it: two digits. */
const numbered = (number: number) => String(number).padStart(2, "0");

/**
 * A page that reads as documentation, as the design system and its tokens do: its sections listed beside it
 * on a wide screen, marking the one being read, and under its intro on a narrow one, then where else to read
 * (`related`). The list is read from the DocsSections on the page, so each is named in one place. It takes a wider
 * page (see `.docs-page` in globals.css).
 */
export function Docs({ name, related = [], children }: { name: string; related?: SeeAlsoLink[]; children: React.ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [reading, setReading] = useState<string | null>(null);
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-docs-section]")];
    setEntries(sections.map((el, i) => ({ id: el.id, title: el.dataset.title!, number: i + 1 })));
    setReading(sections[0]?.id ?? null);
    // The section being read is the topmost one in the band a reader's eye rests on.
    const observer = new IntersectionObserver(
      (seen) => {
        const top = seen
          .filter(({ isIntersecting }) => isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setReading(top.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Sections value={{ entries, related }}>
      <div className={`docs-page ${styles.docs}`}>
        {entries.length > 0 && (
          <div className={styles.nav}>
            <PageNav
              label="Sections"
              heading={name}
              items={entries.map(({ id, title }) => ({ href: `#${id}`, title }))}
              current={reading && `#${reading}`}
            />
            <SeeAlso links={related} />
          </div>
        )}
        <div className={styles.flow}>{children}</div>
      </div>
    </Sections>
  );
}

/** The page's opening: its title and what it's for, then, on a narrow screen, its contents. */
export function DocsIntro({ children }: { children: React.ReactNode }) {
  const { entries, related } = useContext(Sections);
  return (
    <header className={styles.intro}>
      {children}
      {entries.length > 0 && (
        <div className={styles.contents}>
          <nav aria-label="Contents">
            <p className={styles.eyebrow}>Contents</p>
            <ol>
              {entries.map(({ id, title, number }) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span className={styles.number}>{numbered(number)}</span>
                    {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <SeeAlso links={related} />
        </div>
      )}
    </header>
  );
}

/**
 * A part of the page: its number, title and gist in a line, its words, and beside them a picture of it as it
 * renders, on linen. On a wide, tall screen the picture stays beside the words as they scroll. A picture that needs
 * a row of its own, being wide or tall, is `wide`: it sits under the words and scrolls with them.
 */
export function DocsSection({
  id,
  number,
  title,
  lead,
  visual,
  wide = false,
  children,
}: {
  id: string;
  number: number;
  title: string;
  lead: string;
  /** Left out where words say it all; the words then take the row. */
  visual?: React.ReactNode;
  wide?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-docs-section
      data-title={title}
      className={`${styles.section} ${wide || !visual ? styles.wide : ""}`}
      aria-labelledby={`${id}-title`}
    >
      {visual && <div className={`${styles.visual} ${linenClass()}`}>{visual}</div>}
      <div className={styles.words}>
        <p className={styles.number}>{numbered(number)}</p>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.lead}>{lead}</p>
        {children && <div className={styles.body}>{children}</div>}
      </div>
    </section>
  );
}
