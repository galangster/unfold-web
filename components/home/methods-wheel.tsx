"use client";

import { useEffect, useRef } from "react";
import { METHODS } from "@/content/methods";
import { clamp, onFrame, pageTop } from "./engine";

/** All 32 methods on a wheel that turns with the page. Without scripts, or with less motion, it is a plain list. */
export function MethodsWheel() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current!;
    const section = list.closest("section")!;
    const items = [...list.children] as HTMLElement[];
    let last = -1;

    const off = onFrame(({ moved, still, y, height }) => {
      list.classList.toggle("is-wheel", !still);
      section.classList.toggle("has-wheel", !still);
      if (still || !moved) return;
      const at = clamp((y - pageTop(section)) / (section.offsetHeight - height)) * (items.length - 1);
      if (at === last) return;
      last = at;
      items.forEach((item, i) => {
        // Each name rests for a moment before the next one takes its place.
        const raw = i - at;
        const away = Math.sign(raw) * (Math.abs(raw) < 0.5 ? 4 * Math.abs(raw) ** 3 : Math.abs(raw));
        const seen = Math.abs(away) < 7.5;
        item.style.visibility = seen ? "" : "hidden";
        if (!seen) return;
        const angle = away * 0.2;
        item.style.setProperty("--turn", `${(-angle * 57.3).toFixed(2)}deg`);
        item.style.setProperty("--drop", Math.sin(angle).toFixed(4));
        item.style.setProperty("--light", Math.pow(Math.max(0, Math.cos(angle)), 3).toFixed(3));
        item.style.setProperty("--now", clamp(1 - Math.abs(away) * 2.2).toFixed(3));
      });
    });
    return () => { off(); list.classList.remove("is-wheel"); section.classList.remove("has-wheel"); };
  }, []);

  return (
    <ol ref={ref} className="wheel">
      {METHODS.map(({ name, description }) => (
        <li key={name}><h3>{name}</h3><p>{description}</p></li>
      ))}
    </ol>
  );
}
