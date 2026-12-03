import styles from "./PhotoBanner.module.css";

type Props = {
  /** The photo behind, filling the banner; a Photo. */
  photo: React.ReactNode;
  /** A small label above the title, in capitals. Left out on a phone, where there's room for it or the tag. */
  eyebrow?: string;
  title: React.ReactNode;
  level?: 1 | 2;
  /** A line under the title. */
  deck?: React.ReactNode;
  /** In the top corner: what the photo shows, as a link the container provides, with `className`. */
  renderTag?: (className: string) => React.ReactNode;
};

/**
 * The top of a page as a short strip of photo, the heading set over it: enough to whet the appetite, with the
 * page below still in view. The photo settles in as the page opens.
 */
export function PhotoBanner({ photo, eyebrow, title, level = 1, deck, renderTag }: Props) {
  const Heading = `h${level}` as const;
  return (
    <header className={styles.banner}>
      <span className={styles.photo}>{photo}</span>
      <div className={styles.text}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <Heading className={styles.title}>{title}</Heading>
        {deck && <p className={styles.deck}>{deck}</p>}
      </div>
      {renderTag?.(styles.tag)}
    </header>
  );
}
