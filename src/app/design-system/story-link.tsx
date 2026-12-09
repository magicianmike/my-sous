import { NewTabIcon } from "@/components/NewTabIcon";
import styles from "./story-link.module.css";

/** A component's docs page in Storybook: its props and every state. A test checks each one exists. */
export const storyDocs = (component: string) => `/storybook?path=/docs/components-${component.toLowerCase()}--docs`;

/**
 * A component's name, as a link to its docs in Storybook. It opens in a new tab, as every link into Storybook
 * does, since Storybook has no way back.
 */
export function StoryLink({ of }: { of: string }) {
  return (
    <a href={storyDocs(of)} target="_blank" rel="noopener noreferrer" className={`new-tab-link ${styles.link}`}>
      {of}
      <NewTabIcon />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
