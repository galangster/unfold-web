"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MethodStage, useWindowMatch } from "@/components/methods/method-phone";
import { METHODS, methodAnchor } from "@/content/methods";
import { clamp, onFrame, pageTop } from "./engine";

/** All 32 methods on a wheel that turns with the page. Without scripts, or with less motion, it is a plain list. */
export function MethodsWheel() {
  const ref = useRef<HTMLOListElement>(null);
  /** Room for a phone beside the wheel. The same line is in home.css. */
  const roomy = useWindowMatch("(min-width: 1180px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
  const [here, setHere] = useState(0);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting));
    seen.observe(ref.current!.closest("section")!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const list = ref.current!;
    const section = list.closest("section")!;
    const items = [...list.children] as HTMLElement[];
    let last = -1;

    const off = onFrame(({ moved, still, y, height }) => {
      list.classList.toggle("is-wheel", !still);
      section.classList.toggle("has-wheel", !still);
      if (still) { if (last >= 0) items.forEach((item) => { item.style.visibility = ""; }); last = -1; return; }
      if (!moved) return;
      const at = clamp((y - pageTop(section)) / (section.offsetHeight - height)) * (items.length - 1);
      if (at === last) return;
      last = at;
      setHere(Math.round(at));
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
        // Halfway, two names share the light, and the lower one is crossing the gap.
        item.style.setProperty("--now", clamp(1.3 - Math.abs(away) * 1.5).toFixed(3));
        item.style.setProperty("--told", clamp(1.15 - Math.abs(away) * 7).toFixed(3));
        item.style.setProperty("--gap", clamp(away).toFixed(4));
      });
    });
    return () => { off(); list.classList.remove("is-wheel"); section.classList.remove("has-wheel"); };
  }, []);

  return (
    <>
      <ol ref={ref} className="wheel">
        {METHODS.map(({ id, name, description }) => (
          <li key={id}><h3><Link href={`/methods#${methodAnchor(id)}`}>{name}</Link></h3><p>{description}</p></li>
        ))}
      </ol>
      {roomy && <div className="wheel-phone"><MethodStage id={METHODS[here].id} live={near} /></div>}
    </>
  );
}
