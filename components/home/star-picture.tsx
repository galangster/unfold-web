"use client";

import { useEffect, useRef } from "react";
import { planSky } from "@/lib/sky-figure";
import { clamp, onFrame, pageTop } from "./engine";
import { pulseSky } from "./sky";

const DAYS = 14;
const { stars, lines } = planSky(DAYS);

/** Two weeks of finished days, one star each. Scrolling lights them; without scripts the picture is whole. */
export function StarPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const section = root.closest("section")!;
    const dots = [...root.querySelectorAll<SVGGElement>("[data-day]")];
    const paths = [...root.querySelectorAll<SVGLineElement>("[data-until]")];
    let lit = -1;

    const off = onFrame(({ moved, y, height }) => {
      if (!moved) return;
      const through = clamp((y - pageTop(section) + height * 0.25) / (section.offsetHeight - height * 1.05));
      const now = Math.min(DAYS, Math.floor(through * (DAYS + 1)));
      if (now === lit) return;
      const landed = lit >= 0 && now === lit + 1 ? dots[now - 1] : null;
      lit = now;
      dots.forEach((dot, i) => dot.classList.toggle("is-lit", i < now));
      paths.forEach((path) => path.classList.toggle("is-lit", Number(path.dataset.until) < now));
      section.classList.toggle("is-whole", now === DAYS);
      root.classList.add("is-live");
      countRef.current!.textContent = now === DAYS ? "Fourteen days. A harp, from Psalm 33:2." : now === 0 ? "Before day 1" : `Day ${now} of ${DAYS}`;
      if (landed) {
        const box = landed.getBoundingClientRect();
        pulseSky(box.x + box.width / 2, box.y + box.height / 2);
      }
    });
    return off;
  }, []);

  return (
    <div ref={ref} className="stars">
      <svg viewBox="0 -6 100 84" role="img" aria-label="Fourteen stars joined into the shape of a harp">
        <defs>
          <radialGradient id="star-light">
            <stop offset="0" stopColor="#ffe9b8" stopOpacity=".95" /><stop offset=".12" stopColor="#e6c67f" stopOpacity=".55" /><stop offset=".4" stopColor="#c8a55c" stopOpacity=".16" /><stop offset="1" stopColor="#c8a55c" stopOpacity="0" />
          </radialGradient>
        </defs>
        {lines.map(({ from, to }) => (
          <line key={`${from}-${to}`} data-until={to} pathLength={1} className="is-lit" x1={stars[from].x} y1={stars[from].y} x2={stars[to].x} y2={stars[to].y} />
        ))}
        {stars.map(({ x, y }, i) => (
          <g key={i} data-day={i + 1} className="is-lit" style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="6" fill="url(#star-light)" /><circle cx={x} cy={y} r=".75" fill="#fff3d6" />
          </g>
        ))}
      </svg>
      <p ref={countRef} className="stars-count">Fourteen days. A harp, from Psalm 33:2.</p>
    </div>
  );
}
