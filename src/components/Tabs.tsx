"use client";

import { useId, useRef } from "react";
import styles from "./Tabs.module.css";

type Props<V extends string> = {
  /** Names the tabs for assistive technology. */
  label: string;
  /** Each tab, in order. */
  options: { value: V; label: string }[];
  value: V;
  onChange: (value: V) => void;
  /** The chosen tab's panel. */
  children: React.ReactNode;
};

/**
 * A few views of the same things, one at a time: a row of names in Fraunces italics, the chosen one in ink over an
 * ink rule, and its panel beneath. The arrow keys, Home and End move between them, choosing as they go.
 */
export function Tabs<V extends string>({ label, options, value, onChange, children }: Props<V>) {
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const chosen = options.findIndex((option) => option.value === value);
  const choose = (index: number) => {
    onChange(options[index].value);
    tabs.current[index]?.focus();
  };
  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label={label} className={styles.list}>
        {options.map((option, i) => (
          <button
            key={option.value}
            ref={(tab) => {
              tabs.current[i] = tab;
            }}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === chosen}
            aria-controls={`${id}-panel`}
            tabIndex={i === chosen ? 0 : -1}
            className={styles.tab}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => {
              const last = options.length - 1;
              const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              choose((next + options.length) % options.length);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${chosen}`} className={styles.panel}>
        {children}
      </div>
    </div>
  );
}
