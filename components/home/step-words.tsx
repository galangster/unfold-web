"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ease, onFrame, pageTop } from "./engine";

/** Holds a step's words in place while its section scrolls, and fades them where the next words begin. */
export function StepWords({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = ref.current!;
    const step = words.parentElement!;
    let shape = "";
    let [top, long] = [0, 0];
    return onFrame(({ moved, y, width, height }) => {
      if (!moved) return;
      const now = `${width} ${height} ${document.body.scrollHeight}`;
      if (now !== shape) { shape = now; top = pageTop(step); long = step.offsetHeight; }
      // On a phone the words sit right under the picture, so they go before they reach it.
      const leave = width <= 860 && height > width ? 12 : 4;
      const past = y < top ? ((top - y) / height) * 2.6 : Math.max(0, ((y - top - long + height) / height) * leave);
      words.style.setProperty("--here", (1 - ease(past)).toFixed(3));
    });
  }, []);

  return <div ref={ref} className="step-words">{children}</div>;
}
