import styles from "./SectionHeading.module.css";

type Props = {
  /** The heading's id, for what it names to point at. */
  id: string;
  /** A small label above, in capitals: the kind of thing this is, such as "Mise en place". None where the title says enough. */
  eyebrow?: string;
  title: React.ReactNode;
  /** A sign before the title, such as BasketIcon; decorative, since the title says it in words. */
  Icon?: React.ComponentType<{ className?: string }>;
  /** A count, set large opposite the title. */
  count?: number;
  /** The most there can be, after the count. */
  limit?: number;
  /** The count, in words, for a screen reader: "2 of 6". */
  countLabel?: string;
  /** On a page's heading, opposite the title: a line saying what the page holds. Under it, where there's no room. */
  aside?: React.ReactNode;
  /**
   * "page" heads a page of its own, as the Dishes, Ingredients and Cuisines pages: its sign in a ring, the label as a
   * subtitle under the title, in line with its words. "spread" sets it large, to open a screen of its own, as the
   * open basket; "section" heads part of a page.
   */
  size?: "page" | "spread" | "section";
  level?: 1 | 2 | 3;
  titleRef?: React.Ref<HTMLHeadingElement>;
  className?: string;
};

/**
 * A heading as a menu sets one: a small label above, the title in italics with its sign, and a count opposite.
 * The title takes focus from a script (as when a sheet opens), but not from Tab.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  Icon,
  count,
  limit,
  countLabel = limit === undefined ? `${count}` : `${count} of ${limit}`,
  aside,
  size = "section",
  level = 2,
  titleRef,
  className = "",
}: Props) {
  const Heading = `h${level}` as const;
  const counted = count !== undefined && (
    <p className={styles.count} aria-label={countLabel}>
      {count}
      {limit !== undefined && <span>/{limit}</span>}
    </p>
  );
  if (size === "page")
    return (
      <header className={`${styles.header} ${styles.page} ${className}`}>
        {Icon && (
          <span className={styles.ring}>
            <Icon className={styles.icon} />
          </span>
        )}
        <Heading ref={titleRef} id={id} className={styles.title} tabIndex={-1}>
          {title}
        </Heading>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        {counted}
        {aside && <p className={styles.aside}>{aside}</p>}
      </header>
    );
  return (
    <header className={`${styles.header} ${styles[size]} ${className}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Heading ref={titleRef} id={id} className={styles.title} tabIndex={-1}>
        {Icon && <Icon className={styles.icon} />}
        {title}
      </Heading>
      {counted}
    </header>
  );
}
