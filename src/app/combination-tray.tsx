"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BasketIcon } from "@/components/BasketIcon";
import { BasketSpread, linenClass, spreadActionClass } from "@/components/BasketSpread";
import { buttonClass } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { Toast } from "@/components/Toast";
import { TrayBar } from "@/components/TrayBar";
import { COMBINATION_LIMIT, type Ingredient } from "@/kitchen/kitchen";
import { KitchenBasketTable, KitchenStarterBaskets } from "./basket";
import { CombinationLink, useCombination, useKitchen, withSearchParams } from "./combination";
import { useIsCaseStudy } from "./site-chrome";

/**
 * The tray, fed from the Combination in the URL: a bar docked at the foot of the screen, at every
 * width, that opens the tray as a modal sheet. What to make and a dish's page show the Combination
 * themselves, so they have no tray. Every change is announced from a live region outside the tray, and shown as a toast.
 */
export const CombinationTray = withSearchParams(function CombinationTray() {
  const { status, statusKey } = useKitchen();
  const pathname = usePathname();
  // The Case Study is a document about MySous, not a place to cook, so it has no tray either.
  const showsBasket = pathname === "/suggestions" || pathname.startsWith("/formulas/");
  const showDock = !showsBasket && !useIsCaseStudy();
  return (
    <>
      {showDock && <TrayDock />}
      <p role="status" className="visually-hidden">
        {status}
      </p>
      {status && (
        <div className="toast-spot">
          <Toast key={statusKey} message={status} />
        </div>
      )}
    </>
  );
});

/**
 * The bar and its sheet: the basket on a screen of its own, as polaroids on linen. The open sheet has its own
 * live region, since a modal makes the page behind it, and its live region, inert.
 */
function TrayDock() {
  const { status, statusKey } = useKitchen();
  // The page's toast would sit behind the modal sheet, so the sheet shows its own for changes made since it opened.
  const [openedAt, setOpenedAt] = useState(Infinity);
  const { combination, remove } = useCombination();
  const pathname = usePathname();
  const sheetHeading = useRef<HTMLHeadingElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const empty = combination.ingredients.length === 0;

  const close = () => sheet.current?.close();
  // Focus is in the sheet, or was until the sheet hid and the browser dropped it to the page.
  const focusWasInSheet = () =>
    sheet.current!.contains(document.activeElement) || document.activeElement === document.body;

  // A link followed from the sheet leads to a new screen.
  useEffect(close, [pathname]);
  // Toasts, and the page's foot, sit clear of the docked bar.
  useEffect(() => {
    const root = document.documentElement;
    const observer = new ResizeObserver(([entry]) =>
      root.style.setProperty("--tray-dock-height", `${Math.ceil(entry.borderBoxSize[0].blockSize)}px`),
    );
    observer.observe(dock.current!);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--tray-dock-height");
    };
  }, []);
  return (
    <div ref={dock} className="tray-dock">
      <div className="tray-bar">
        <TrayBar
          ingredients={combination.ingredients}
          limit={COMBINATION_LIMIT}
          openerRef={opener}
          onOpen={() => {
            setOpenedAt(statusKey);
            sheet.current?.showModal();
            sheetHeading.current?.focus();
          }}
          action={seeWhatToMake()}
        />
      </div>
      <dialog
        ref={sheet}
        className={`tray-sheet ${linenClass()}`}
        aria-labelledby={SHEET_HEADING}
        onClose={() => {
          // Back to the bar, unless closing moved focus on already, as following a link does.
          if (focusWasInSheet()) {
            opener.current?.focus();
          }
        }}
        onKeyDown={containTab}
      >
        <BasketSpread
          heading={
            <SectionHeading
              id={SHEET_HEADING}
              eyebrow="Mise en place"
              title="Your basket"
              Icon={BasketIcon}
              count={combination.ingredients.length}
              limit={COMBINATION_LIMIT}
              size="spread"
              titleRef={sheetHeading}
            />
          }
          action={!empty && seeWhatToMake(`${buttonClass()} ${spreadActionClass()}`)}
        >
          {empty ? (
            <KitchenStarterBaskets />
          ) : (
            <KitchenBasketTable
              fit="screen"
              onRemove={(ingredient: Ingredient) => {
                remove(ingredient);
                sheetHeading.current?.focus();
              }}
            />
          )}
        </BasketSpread>
        <button type="button" className="tray-sheet-close" onClick={close}>
          <CloseIcon />
          <span className="visually-hidden">Close</span>
        </button>
        <p role="status" className="visually-hidden">
          {status && statusKey > openedAt ? status : ""}
        </p>
        {status && statusKey > openedAt && (
          <div className="toast-spot toast-spot-sheet">
            <Toast key={statusKey} message={status} />
          </div>
        )}
      </dialog>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** The sheet's heading, which names it. */
const SHEET_HEADING = "tray-sheet-heading";

/** What Tab can reach. */
const FOCUSABLE = [
  "a[href]:not([tabindex='-1'])",
  "button:not([disabled])",
  "input:not([disabled])",
  "summary",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

/** Keeps Tab and Shift+Tab cycling within a modal, rather than leaving for the browser's controls. */
function containTab(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return;
  const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)];
  const [first, last] = [focusable[0], focusable.at(-1)];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first?.focus();
  }
}

const seeWhatToMake = (className = buttonClass()) => (
  <CombinationLink href="/suggestions" className={className}>
    <PanIcon />
    See what to make
  </CombinationLink>
);

/** A pan with a wisp of steam: something to cook. The words beside it carry the meaning. */
export function PanIcon({ className = "button-icon" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12h14v1.5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5zM16.5 13h5M7.5 4.5c-1 1 1 2 0 3.5M11.5 4.5c-1 1 1 2 0 3.5" />
    </svg>
  );
}
