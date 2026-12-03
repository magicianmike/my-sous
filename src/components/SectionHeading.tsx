import styles from "./SectionHeading.module.css";

type Props = {
  /** The heading's id, for what it names to point at. */
  id: string;
  /** A small label above, in capitals: the kind of thing this is, such as "Mise en place". */
  eyebrow: string;
  title: React.ReactNode;
  /** A sign before the title, such as BasketIcon; decorative, since the title says it in words. */
  Icon?: React.ComponentType<{ className?: string }>;
  /** A count, set large opposite the title. */
  count?: number;
  /** The most there can be, after the count. */
  limit?: number;
  /** The count, in words, for a screen reader: "2 of 6". */
  countLabel?: string;
  /** "spread" sets it large, to open a screen of its own; "section" to head part of a page. */
  size?: "spread" | "section";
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
  size = "section",
  level = 2,
  titleRef,
  className = "",
}: Props) {
  const Heading = `h${level}` as const;
  return (
    <header className={`${styles.header} ${styles[size]} ${className}`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <Heading ref={titleRef} id={id} className={styles.title} tabIndex={-1}>
        {Icon && <Icon className={styles.icon} />}
        {title}
      </Heading>
      {count !== undefined && (
        <p className={styles.count} aria-label={countLabel}>
          {count}
          {limit !== undefined && <span>/{limit}</span>}
        </p>
      )}
    </header>
  );
}
