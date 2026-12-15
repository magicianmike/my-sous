"use client";

/*
 * PROTOTYPE, throw away. Round 2: five popover layouts for the small "Pairs well" picker, hung from the place for one
 * more, over the page. Switch with `?variant=1`…`5` (`0` is round 1's popover) on a dish's page, best at 320px wide;
 * ← and → flip between them. Lives on the prototype/pairs-picker branch only. Round 1 (popover, row takeover,
 * header search, bottom sheet, side drawer) is commit bd4e8db; the popover won.
 */

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IngredientPhoto } from "@/components/Photo";
import { joinWithAnd, type Addition, type Ingredient } from "@/kitchen/kitchen";
import styles from "./pairs-picker.prototype.module.css";

export type PickerProps = {
  /** What pairs with the basket, best first, with why. */
  additions: Addition[];
  /** What matches what's typed, less what's in the basket. */
  find: (query: string) => Ingredient[];
  onAdd: (ingredient: Ingredient) => void;
  onCancel: () => void;
  renderBrowse: (className: string) => React.ReactNode;
};

type Variant = { key: string; name: string; Component: ((props: PickerProps) => React.ReactNode) | null };

const VARIANTS: Variant[] = [
  { key: "0", name: "Round 1 popover", Component: Popover },
  { key: "1", name: "Chip cloud", Component: ChipCloud },
  { key: "2", name: "Print grid", Component: PrintGrid },
  { key: "3", name: "Tabs", Component: Tabs },
  { key: "4", name: "Search in the place", Component: SearchInPlace },
  { key: "5", name: "One at a time", Component: OneAtATime },
];

const STORE = "pairs-picker-variant";

/** The variant chosen, from the URL, else this tab's last choice: adding to the basket rewrites the URL without it. */
export function usePickerVariant() {
  const fromUrl = useSearchParams().get("variant");
  const [stored, setStored] = useState<string | null>(null);
  useEffect(() => {
    try {
      if (fromUrl) sessionStorage.setItem(STORE, fromUrl);
      setStored(sessionStorage.getItem(STORE));
    } catch {}
  }, [fromUrl]);
  return VARIANTS.find(({ key }) => key === (fromUrl ?? stored));
}

export function PickerVariant(props: PickerProps) {
  const Component = usePickerVariant()?.Component;
  return Component ? <Component {...props} /> : null;
}

/** Where the picker hangs from: the basket panel, and the place for one more inside it, in the panel's coordinates. */
function useAnchor() {
  const marker = useRef<HTMLSpanElement>(null);
  const [anchor, setAnchor] = useState<{ host: HTMLElement; place: DOMRect; row: DOMRect; head: DOMRect } | null>(null);
  useLayoutEffect(() => {
    const id = marker.current!.parentElement!.id;
    const button = document.querySelector<HTMLElement>(`[aria-controls="${id}"]`)!;
    const host = button.closest("section")!;
    host.style.position = "relative";
    const measure = () => {
      const origin = host.getBoundingClientRect();
      const relative = (rect: DOMRect) => new DOMRect(rect.x - origin.x, rect.y - origin.y, rect.width, rect.height);
      setAnchor({
        host,
        place: relative(button.getBoundingClientRect()),
        row: relative(button.closest("[class*='table']")!.getBoundingClientRect()),
        head: relative(host.querySelector("header")!.getBoundingClientRect()),
      });
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);
  return { marker, anchor };
}

/** Closes on Escape, or a press outside `inside`. */
function useDismiss(inside: React.RefObject<HTMLElement | null>, onCancel: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onCancel();
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (!inside.current?.contains(target) && !target.closest("[aria-controls]")) onCancel();
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
    };
  }, [inside, onCancel]);
}

function SearchBox({ query, onQuery, autoFocus = true, className = "" }: { query: string; onQuery: (q: string) => void; autoFocus?: boolean; className?: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) input.current?.focus({ preventScroll: true });
  }, [autoFocus]);
  return (
    <input
      ref={input}
      className={`${styles.search} ${className}`}
      type="search"
      placeholder="Find an ingredient"
      aria-label="Find an ingredient"
      value={query}
      onChange={(event) => onQuery(event.target.value)}
    />
  );
}

function useChoices({ additions, find }: Pick<PickerProps, "additions" | "find">, query: string): Addition[] {
  return query.trim() ? find(query).map((ingredient) => ({ ingredient, pairsWith: [], bringsIn: [] })) : additions;
}

/** A row to pick: small photo, name, and why it pairs, in a line. */
function Row({ addition: { ingredient, pairsWith }, onAdd }: { addition: Addition; onAdd: (ingredient: Ingredient) => void }) {
  return (
    <li>
      <button type="button" className={styles.row} onClick={() => onAdd(ingredient)}>
        <IngredientPhoto ingredient={ingredient} width={240} className={styles.rowPhoto} />
        <span className={styles.rowWords}>
          <span className="visually-hidden">Add </span>
          <strong>{ingredient.name}</strong>
          {pairsWith.length > 0 && <span className={styles.muted}>with {joinWithAnd(pairsWith.map(({ name }) => name.toLowerCase()))}</span>}
        </span>
        <span className={styles.plus} aria-hidden="true">
          +
        </span>
      </button>
    </li>
  );
}

/** A: a compact panel hung from the place for one more, over whatever's below; it scrolls inside rather than grow. */
function Popover(props: PickerProps) {
  const { marker, anchor } = useAnchor();
  const panel = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  useDismiss(panel, props.onCancel);
  const choices = useChoices(props, query);
  const left = anchor ? Math.max(8, Math.min(anchor.place.x + anchor.place.width / 2 - 136, anchor.host.clientWidth - 280)) : 0;
  return (
    <span ref={marker}>
      {anchor &&
        createPortal(
          <div
            ref={panel}
            className={styles.popover}
            style={{ top: anchor.place.bottom + 10, left, "--arrow": `${anchor.place.x + anchor.place.width / 2 - left}px` } as React.CSSProperties}
          >
            <SearchBox query={query} onQuery={setQuery} />
            <p className={styles.label}>{query.trim() ? "Matches" : "Pairs well"}</p>
            <ul className={styles.list}>
              {choices.slice(0, 8).map((addition) => (
                <Row key={addition.ingredient.id} addition={addition} onAdd={props.onAdd} />
              ))}
            </ul>
            <div className={styles.footer}>{props.renderBrowse(styles.browse)}</div>
          </div>,
          anchor.host,
        )}
    </span>
  );
}

/** Hangs `children` from the place for one more, `width` wide, with an arrow at the place; closes on Escape or a press outside. */
function PopoverFrame({
  onCancel,
  width = 268,
  gap = 10,
  className = "",
  children,
}: {
  onCancel: () => void;
  width?: number;
  gap?: number;
  className?: string;
  children: (anchor: NonNullable<ReturnType<typeof useAnchor>["anchor"]>) => React.ReactNode;
}) {
  const { marker, anchor } = useAnchor();
  const panel = useRef<HTMLDivElement>(null);
  useDismiss(panel, onCancel);
  const centre = anchor ? anchor.place.x + anchor.place.width / 2 : 0;
  const left = anchor ? Math.max(8, Math.min(centre - width / 2, anchor.host.clientWidth - width - 8)) : 0;
  return (
    <span ref={marker}>
      {anchor &&
        createPortal(
          <div
            ref={panel}
            className={`${styles.popover} ${className}`}
            style={{ top: anchor.place.bottom + gap, left, width, "--arrow": `${centre - left}px` } as React.CSSProperties}
          >
            {children(anchor)}
          </div>,
          anchor.host,
        )}
    </span>
  );
}

/** 1: search, then what pairs as chips that wrap: the most choices in the least height. */
function ChipCloud(props: PickerProps) {
  const [query, setQuery] = useState("");
  const choices = useChoices(props, query);
  return (
    <PopoverFrame onCancel={props.onCancel}>
      {() => (
        <>
          <SearchBox query={query} onQuery={setQuery} className={styles.slimSearch} />
          <p className={styles.label}>{query.trim() ? "Matches" : "Pairs well"}</p>
          <ul className={styles.cloud}>
            {choices.slice(0, 12).map(({ ingredient }) => (
              <li key={ingredient.id}>
                <button type="button" className={styles.cloudChip} onClick={() => props.onAdd(ingredient)}>
                  <IngredientPhoto ingredient={ingredient} width={240} className={styles.cloudPhoto} />
                  <span className="visually-hidden">Add </span>
                  {ingredient.name}
                </button>
              </li>
            ))}
          </ul>
          <div className={styles.footer}>{props.renderBrowse(styles.browse)}</div>
        </>
      )}
    </PopoverFrame>
  );
}

/** 2: what pairs as a grid of small prints, photo first; the search waits behind a magnifier. */
function PrintGrid(props: PickerProps) {
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const choices = useChoices(props, searching ? query : "");
  return (
    <PopoverFrame onCancel={props.onCancel}>
      {() => (
        <>
          <div className={styles.headRow}>
            {searching ? (
              <SearchBox query={query} onQuery={setQuery} className={styles.slimSearch} />
            ) : (
              <p className={styles.label}>Pairs well</p>
            )}
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => {
                setSearching(!searching);
                setQuery("");
              }}
              aria-label={searching ? "Back to what pairs" : "Find an ingredient"}
            >
              {searching ? "×" : "⌕"}
            </button>
          </div>
          <ul className={styles.tiles}>
            {choices.slice(0, 6).map(({ ingredient }) => (
              <li key={ingredient.id}>
                <button type="button" className={styles.tile} onClick={() => props.onAdd(ingredient)}>
                  <IngredientPhoto ingredient={ingredient} width={240} className={styles.tilePhoto} />
                  <span className={styles.tileName}>
                    <span className="visually-hidden">Add </span>
                    {ingredient.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </PopoverFrame>
  );
}

/** 3: two tabs, what pairs (with why, and what it opens up) and a search, so neither crowds the other. */
function Tabs(props: PickerProps) {
  const [tab, setTab] = useState<"pairs" | "find">("pairs");
  const [query, setQuery] = useState("");
  return (
    <PopoverFrame onCancel={props.onCancel}>
      {() => (
        <>
          <div className={styles.tabs} role="tablist">
            {(["pairs", "find"] as const).map((key) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} className={styles.tab} onClick={() => setTab(key)}>
                {key === "pairs" ? "Pairs well" : "Search"}
              </button>
            ))}
          </div>
          {tab === "find" && <SearchBox query={query} onQuery={setQuery} className={styles.slimSearch} />}
          <ul className={`${styles.list} ${styles.scroll}`}>
            {(tab === "pairs" ? props.additions : query.trim() ? useChoices(props, query) : []).slice(0, 6).map(({ ingredient, pairsWith, bringsIn }) => (
              <li key={ingredient.id}>
                <button type="button" className={styles.row} onClick={() => props.onAdd(ingredient)}>
                  <IngredientPhoto ingredient={ingredient} width={240} className={styles.rowPhoto} />
                  <span className={styles.rowWords}>
                    <span className="visually-hidden">Add </span>
                    <strong>{ingredient.name}</strong>
                    {pairsWith.length > 0 && (
                      <span className={styles.muted}>
                        with {joinWithAnd(pairsWith.map(({ name }) => name.toLowerCase()))}
                        {bringsIn.length > 0 && ` · +${bringsIn.length} ${bringsIn.length === 1 ? "dish" : "dishes"}`}
                      </span>
                    )}
                  </span>
                  <span className={styles.plus} aria-hidden="true">
                    +
                  </span>
                </button>
              </li>
            ))}
            {tab === "find" && !query.trim() && <li className={styles.muted}>Type a name to find it.</li>}
          </ul>
          <div className={styles.footer}>{props.renderBrowse(styles.browse)}</div>
        </>
      )}
    </PopoverFrame>
  );
}

/** 4: the place for one more becomes the search, where the Cook tapped; only the list hangs below. */
function SearchInPlace(props: PickerProps) {
  const [query, setQuery] = useState("");
  const choices = useChoices(props, query);
  return (
    <PopoverFrame onCancel={props.onCancel} width={232} gap={-1} className={styles.dropdownFrame}>
      {(anchor) => (
        <>
          <div
            className={styles.inPlace}
            style={{ top: anchor.place.y - anchor.place.bottom + 1, height: anchor.place.height, left: `calc(var(--arrow) - ${anchor.place.width / 2}px)`, width: anchor.place.width }}
          >
            <span className={styles.label}>Add</span>
            <SearchBox query={query} onQuery={setQuery} className={styles.placeSearch} />
          </div>
          <p className={styles.label}>{query.trim() ? "Matches" : "Pairs well"}</p>
          <ul className={`${styles.list} ${styles.scroll}`}>
            {choices.slice(0, 6).map((addition) => (
              <Row key={addition.ingredient.id} addition={addition} onAdd={props.onAdd} />
            ))}
          </ul>
        </>
      )}
    </PopoverFrame>
  );
}

/** 5: one suggestion at a time, big enough to see, with why; ‹ › for the next. The search is a line at the foot. */
function OneAtATime(props: PickerProps) {
  const [at, setAt] = useState(0);
  const [query, setQuery] = useState("");
  const typed = query.trim();
  const choices = useChoices(props, query);
  const shown = choices[Math.min(at, choices.length - 1)];
  const step = (by: number) => setAt((at + by + choices.length) % choices.length);
  return (
    <PopoverFrame onCancel={props.onCancel} width={248}>
      {() => (
        <>
          <p className={styles.label}>
            {typed ? "Matches" : "Pairs well"} · {choices.length ? Math.min(at, choices.length - 1) + 1 : 0} of {choices.length}
          </p>
          {shown ? (
            <div className={styles.feature}>
              <button type="button" className={styles.stepButton} onClick={() => step(-1)} aria-label="Previous">
                ‹
              </button>
              <div className={styles.featureCard}>
                <IngredientPhoto ingredient={shown.ingredient} width={480} className={styles.featurePhoto} />
                <strong className={styles.featureName}>{shown.ingredient.name}</strong>
                {shown.pairsWith.length > 0 && (
                  <span className={styles.muted}>with {joinWithAnd(shown.pairsWith.map(({ name }) => name.toLowerCase()))}</span>
                )}
                {shown.bringsIn.length > 0 && <span className={styles.muted}>Brings in {shown.bringsIn.map(({ name }) => name).join(", ")}</span>}
              </div>
              <button type="button" className={styles.stepButton} onClick={() => step(1)} aria-label="Next">
                ›
              </button>
            </div>
          ) : (
            <p className={styles.muted}>Nothing by that name.</p>
          )}
          {shown && (
            <button type="button" className={styles.addWide} onClick={() => props.onAdd(shown.ingredient)}>
              Add {shown.ingredient.name}
            </button>
          )}
          <SearchBox
            query={query}
            onQuery={(q) => {
              setQuery(q);
              setAt(0);
            }}
            autoFocus={false}
            className={styles.slimSearch}
          />
        </>
      )}
    </PopoverFrame>
  );
}

/** The floating bar that flips between variants: ← and → too, unless typing. Not in a production build. */
export function PickerVariantSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = usePickerVariant() ?? VARIANTS[0];
  const at = VARIANTS.indexOf(current);
  const go = (step: number) => {
    const next = VARIANTS[(at + step + VARIANTS.length) % VARIANTS.length];
    const query = new URLSearchParams(params);
    query.set("variant", next.key);
    router.replace(`${pathname}?${query}`, { scroll: false });
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className={styles.switcher}>
      <button type="button" onClick={() => go(-1)} aria-label="Previous variant">
        ←
      </button>
      <span>
        {current.key} · {current.name}
      </span>
      <button type="button" onClick={() => go(1)} aria-label="Next variant">
        →
      </button>
    </div>
  );
}
