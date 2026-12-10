"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { pageScroller } from "./case-study/reading";
import { CaseStudyLink, SiteLogo, SiteNav, useIsCaseStudy } from "./site-chrome";
import { ThemeSwitch, ThemeToggle } from "./theme-switch";

/** The Case Study's link and the theme: the switch where there's room for it, one button where there isn't. */
function HeaderEnd() {
  return (
    <div className="site-theme">
      <CaseStudyLink />
      <ThemeSwitch />
      <ThemeToggle className="theme-toggle" />
    </div>
  );
}

/**
 * A new screen opens at its top, with its masthead in view. Next.js brings only the new page's content into view, and
 * on a phone, where the page scrolls above the basket bar, that leaves the masthead above the screen. Going back or
 * forward keeps the browser's place, and a link to a part of the page goes to it.
 */
function useOpensAtTop() {
  const pathname = usePathname();
  const shown = useRef<string>(null);
  const traversing = useRef(false);

  useEffect(() => {
    // Back or Forward to another screen; a jump within the page (a `#` link) fires this too, and doesn't count.
    const onPop = () => {
      if (location.pathname !== shown.current) traversing.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const first = shown.current === null;
    shown.current = pathname;
    if (first) return;
    if (traversing.current || location.hash) {
      traversing.current = false;
      return;
    }
    // After Next.js has scrolled the content into view.
    const frame = requestAnimationFrame(() => pageScroller()?.scrollTo({ top: 0, behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
}

/**
 * The top of every screen: a menu's masthead, the logo centred over the three sections between two rules, which
 * scrolls away with the page. Once it has gone, a bar of one line takes its place at the top of the window: the logo,
 * the sections and the theme, so they're never far (journal 0035). The bar is there only then, so the page never
 * has two of each.
 */
export function SiteHeader() {
  const isCaseStudy = useIsCaseStudy();
  const masthead = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(false);
  useOpensAtTop();

  useEffect(() => {
    if (isCaseStudy || !masthead.current) return;
    // A busy page can hand over several entries at once, oldest first; the last is where the masthead is now.
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.at(-1)!;
      setGone(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(masthead.current);
    return () => observer.disconnect();
  }, [isCaseStudy]);

  // The Case Study's own title is its header; this keeps only the theme, which places itself.
  if (isCaseStudy)
    return (
      <header id="top" className="site-header">
        <HeaderEnd />
      </header>
    );

  return (
    <>
      {gone && (
        <div className="site-bar">
          <div className="site-bar-row">
            <SiteLogo className="site-bar-logo" nameClassName="site-bar-name" />
            <SiteNav />
            <HeaderEnd />
          </div>
        </div>
      )}
      <header ref={masthead} id="top" className="site-header site-masthead">
        <SiteLogo />
        <SiteNav />
        <HeaderEnd />
      </header>
    </>
  );
}
