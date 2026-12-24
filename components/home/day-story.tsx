"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clamp, ease, onFrame, pageTop } from "./engine";
import { Phone } from "./phone";

/**
 * One phone that stays while the day passes behind it. The words are ordinary
 * sections in `children`; this only moves the phone and swaps its screen.
 */
export function DayStory({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const phone = phoneRef.current!;
    const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
    const words = steps.map((step) => step.querySelector<HTMLElement>(".step-words")!);
    const screens = [...phone.querySelectorAll<HTMLElement>("[data-screen]")];
    const page = phone.querySelector<HTMLElement>(".phone-scroll")!;
    let places: { top: number; height: number }[] = [];
    let size = "";
    let shown = -1;

    return onFrame(({ moved, y, width, height, pointer, still }) => {
      if (!moved) return;
      const shape = `${width} ${height} ${root.offsetHeight}`;
      if (shape !== size) {
        size = shape;
        places = steps.map((step) => ({ top: pageTop(step), height: step.offsetHeight }));
      }
      const end = places[places.length - 1];
      if (y > end.top + end.height) return;

      // How far each step has taken over from the one before it, 0 to 1.
      const arrived = places.map(({ top }) => ease((y + height / 2 - top) / (height * 0.7) + 0.5));
      const at = arrived.reduce((sum, value) => sum + value, 0);
      const turn = at % 1;
      const swing = still ? 0 : Math.sin(turn * Math.PI);
      const side = Math.floor(at) % 2 ? 1 : -1;
      const rise = 1 - arrived[0];
      phone.style.setProperty("--rise", rise.toFixed(4));
      phone.style.setProperty("--tilt-x", `${(still ? 0 : rise * 22 - pointer.y * 3).toFixed(2)}deg`);
      phone.style.setProperty("--tilt-y", `${(at < 1 ? pointer.x * 4 : swing * 24 * side + pointer.x * 4).toFixed(2)}deg`);
      phone.style.setProperty("--gleam", (at < 1 ? rise : turn).toFixed(4));

      // The hero already holds the first screen, so screen 0 covers both.
      const screen = clamp(at - 1, 0, screens.length - 1);
      screens.forEach((element, i) => {
        element.style.opacity = i === 0 ? "1" : clamp((screen - i + 1) * 3 - 1).toFixed(3);
      });
      const now = Math.round(screen);
      if (now !== shown) {
        shown = now;
        phone.classList.toggle("on-paper", screens[now].classList.contains("is-paper"));
      }

      places.forEach(({ top, height: tall }, i) => {
        const through = clamp((y - top) / (tall - height));
        // Words leave before they reach the phone's edge or the next words.
        const past = y - top < 0 ? (top - y) / height : Math.max(0, y - top - tall + height) / height;
        words[i].style.opacity = (1 - ease(past * 2.6)).toFixed(3);
        if (i === 1) page.style.setProperty("--through", through.toFixed(4));
      });
    });
  }, []);

  return (
    <div ref={rootRef} className="day">
      <div className="day-track"><div className="day-stage"><Phone ref={phoneRef} /></div></div>
      {children}
    </div>
  );
}
