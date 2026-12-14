"use client";

import { useEffect } from "react";

/**
 * Marks the page `data-hydrated` once React has taken over its static HTML. Until then a press or a hover on
 * the page does nothing, which on a slow device can be seconds. End-to-end tests wait for the mark before
 * they press anything (e2e/test.ts).
 */
export function HydratedMark() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
  }, []);
  return null;
}
