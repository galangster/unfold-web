"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clamp, onFrame, pageTop } from "./home/engine";

const ROW = 38;
/** How far each star sits from the edge, so the line reads as a constellation. */
const SWAY = [8, 22, 13, 27, 6, 18, 25, 11];
const sway = (i: number) => SWAY[i % SWAY.length];

type Part = { id: string; name: string };

/** The page's headings as stars beside the text. Each one lights when you reach it. */
export function PageRail() {
  const path = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [parts, setParts] = useState<Part[]>([]);

  useEffect(() => {
    const nav = ref.current!;
    const sheet = nav.parentElement!;
    const headings = [...sheet.querySelectorAll<HTMLElement>("h2")];
    headings.forEach((heading, i) => { heading.id ||= `part-${i + 1}`; });
    setParts(headings.map(({ id, textContent }) => ({ id, name: textContent!.trim() })));

    let tops: number[] = [];
    let shape = "";
    let last = -1;
    return onFrame(({ moved, y, width, height }) => {
      if (!moved || headings.length < 2) return;
      const now = `${width} ${height} ${document.body.scrollHeight}`;
      if (now !== shape) { shape = now; tops = headings.map(pageTop); }
      const line = y + height * 0.38;
      const end = pageTop(sheet) + sheet.offsetHeight;
      let at = -1;
      while (at + 1 < tops.length && tops[at + 1] <= line) at++;
      const next = tops[at + 1] ?? end;
      const reached = at < 0 ? 0 : at + clamp((line - tops[at]) / (next - tops[at]));
      nav.style.setProperty("--reached", (reached / (tops.length - 1)).toFixed(4));
      if (at === last) return;
      last = at;
      nav.querySelectorAll("li").forEach((item, i) => {
        item.classList.toggle("is-lit", i <= at);
        item.classList.toggle("is-here", i === at);
      });
      // In a short window the list is taller than its place, so it follows along.
      const list = nav.firstElementChild;
      if (list) list.scrollTop = (at + 0.5) * ROW - list.clientHeight / 2;
    });
  }, [path]);

  const lines = parts.slice(1).map((_, i) => ({ x1: sway(i), y1: (i + 0.5) * ROW, x2: sway(i + 1), y2: (i + 1.5) * ROW }));
  return (
    <nav ref={ref} className="rail" aria-label="On this page">
      {parts.length > 1 && (
        <div>
          <svg width={36} height={parts.length * ROW} aria-hidden="true">
            {lines.map((line, i) => <line key={i} {...line} />)}
            {lines.map((line, i) => <line key={`lit-${i}`} {...line} pathLength={1} className="lit" style={{ strokeDashoffset: `clamp(0, 1 - (var(--reached, 0) * ${lines.length} - ${i}), 1)` }} />)}
          </svg>
          <ol>
            {parts.map(({ id, name }, i) => <li key={id} style={{ "--sway": `${sway(i)}px` } as React.CSSProperties}><a href={`#${id}`}>{name}</a></li>)}
          </ol>
        </div>
      )}
    </nav>
  );
}
