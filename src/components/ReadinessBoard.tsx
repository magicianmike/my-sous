import styles from "./ReadinessBoard.module.css";

export type BoardColumn<T> = {
  /** The column's id, so a link can jump to it. */
  id: string;
  title: string;
  /** What the column means, in a line. */
  hint: string;
  items: T[];
};

type Props<T> = {
  columns: BoardColumn<T>[];
  itemKey: (item: T) => string;
  renderItem: (item: T) => React.ReactNode;
};

/**
 * Things in columns by how close each is, side by side where they fit, scrolling across where they don't. Each
 * column's name stays in view as the page scrolls, below `--sticky-top`.
 */
export function ReadinessBoard<T>({ columns, itemKey, renderItem }: Props<T>) {
  return (
    <div className={styles.board}>
      {columns.map(({ id, title, hint, items }) => (
        <section key={id} id={id} className={styles.column} aria-labelledby={`${id}-title`}>
          <header className={styles.header}>
            <h3 id={`${id}-title`}>{title}</h3>
            <span className={styles.count}>{items.length}</span>
            <p>{hint}</p>
          </header>
          {items.length === 0 ? (
            <p className={styles.empty}>Nothing here yet.</p>
          ) : (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={itemKey(item)} className={styles.item}>
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
