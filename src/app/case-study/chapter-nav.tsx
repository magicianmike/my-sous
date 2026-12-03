"use client";

import { useCallback, useState } from "react";
import { PageNav } from "@/components/PageNav";
import { CHAPTERS, type ChapterId } from "./chapters";
import { pageScroller, useOnScroll } from "./reading";

/**
 * The chapter being read: the last whose top has reached the sticky title, give or take a tenth of
 * the screen, or the last chapter once the page can scroll no further, since a short final chapter
 * may never reach the title.
 */
function chapterInView(): ChapterId {
  const scroller = pageScroller();
  if (scroller && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) return CHAPTERS.at(-1)!.id;
  const title = document.querySelector(".case-study-title")?.getBoundingClientRect().bottom ?? 0;
  const line = title + innerHeight * 0.1;
  let current: ChapterId = CHAPTERS[0].id;
  for (const { id } of CHAPTERS) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = id;
  }
  return current;
}

/** The Case Study's chapters, with the one being read marked as the current location, as a docs page marks its sections. */
export function ChapterNav() {
  const [current, setCurrent] = useState<ChapterId | null>(null);
  useOnScroll(useCallback(() => setCurrent(chapterInView()), []));

  return (
    <PageNav
      id="chapters"
      tabIndex={-1}
      label="Chapters"
      heading="Chapters"
      items={CHAPTERS.map(({ id, title }) => ({ href: `#${id}`, title }))}
      current={current && `#${current}`}
    />
  );
}
