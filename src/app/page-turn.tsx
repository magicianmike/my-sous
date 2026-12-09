import { ViewTransition } from "react";

/**
 * Which way a page turns: forward, as onto the next dish, the page turning over from right to left; or
 * back, from left to right.
 */
export type Turn = "forward" | "back";

const TURNS: Turn[] = ["forward", "back"];

/** The transition type a link gives its navigation to turn the page, as `<Link transitionTypes>`. */
export function turns(turn: Turn): string[] {
  return [`page-turn-${turn}`];
}

/** For each turn, the class the leaving or arriving page takes (see "Page turn" in globals.css). */
function classes(kind: "page" | "spread", state: "old" | "new") {
  return {
    ...Object.fromEntries(TURNS.map((turn) => [`page-turn-${turn}`, `page-turn-${turn}-${kind}-${state}`])),
    default: "none",
  };
}

/**
 * A page that turns like a cookbook's when a link says to (see `turns`), about its left edge onto the
 * next. The page leaving and the one arriving must both be wrapped, at the top of the page: React looks
 * no deeper when Next shows a page. Any other navigation, the browser's own back and forward among
 * them, swaps the page as before.
 *
 * A `spread` is an open book, its blocks marked as `Leaf`s: on a wide screen the right page lifts at
 * the spine and turns over to show the next left page on its back, over the next right page beneath.
 * Where its pages stack, on a phone, it turns as one page.
 */
export function PageTurn({ spread = false, children }: { spread?: boolean; children: React.ReactNode }) {
  const kind = spread ? "spread" : "page";
  return (
    <ViewTransition enter={classes(kind, "new")} exit={classes(kind, "old")} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * A block of a spread's page: `verso` on the left, `recto` on the right. `name` tells it from the
 * spread's other blocks, and finds it again on the next page, the one it turns into.
 */
export function Leaf({
  side,
  name,
  className,
  children,
}: {
  side: "verso" | "recto";
  name: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={className}
      data-leaf={side}
      style={{ "--page-turn-leaf": `page-turn-${name}` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
