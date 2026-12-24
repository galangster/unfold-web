"use client";

import { useEffect, useRef } from "react";
import { clamp, ease, footerRise, onFrame, pageTop } from "./engine";
import { createPhone, type Pose } from "./phone-gl";
import { LONG, loadScreens } from "./screens";

type Stop = Pose & {
  screen: number;
  /** Turns all the way round on the way in, so the screen changes while its back shows. */
  spin?: 1 | -1;
  /** Comes up with the page. Its reminder arrives with the sun. */
  rise?: true;
  /** Scrolls with its section. */
  pinned?: true;
  /** Moves here at once, while out of view. */
  cut?: true;
  day?: number;
  glow?: number;
};

const away: Stop = { x: -0.1, y: 1.3, size: 0.8, rx: 0.3, ry: 0.3, rz: -0.06, screen: 4 };
// Where the phone is when a section marked `data-phone` holds the window. x is a
// share of the window's width, y and size of its height, from the middle. `tall` is a phone held upright, `low` one on its side.
const STOPS: Record<string, { wide: Stop; tall: Partial<Stop>; low?: Partial<Stop> }> = {
  hero: { wide: { x: 0, y: -0.68, size: 0.98, rx: -0.62, ry: 0, rz: 0, screen: 0, glow: 1 }, tall: { y: -0.6, size: 0.74 }, low: { x: 0.25, y: -0.3, size: 1.15, rx: -0.5, ry: -0.3 } },
  today: { wide: { x: 0, y: -0.04, size: 0.82, rx: -0.04, ry: -0.3, rz: 0, screen: 0, glow: 1.1 }, tall: { y: 0.105, size: 0.58, ry: -0.24 } },
  reading: { wide: { x: 0.2, y: -0.05, size: 0.87, rx: 0.06, ry: -0.5, rz: -0.05, screen: 1, spin: 1, day: 1 }, tall: { x: 0, y: 0.105, size: 0.58, ry: -0.26, rz: 0 } },
  bible: { wide: { x: -0.2, y: -0.05, size: 0.87, rx: 0.06, ry: 0.5, rz: 0.05, screen: 2, day: 1 }, tall: { x: 0, y: 0.105, size: 0.58, ry: 0.26, rz: 0 } },
  companion: { wide: { x: 0.2, y: -0.05, size: 0.87, rx: -0.06, ry: -0.46, rz: 0.05, screen: 3, spin: -1, glow: 0.7 }, tall: { x: 0, y: 0.105, size: 0.58, ry: -0.26, rz: 0 } },
  journal: { wide: { x: -0.2, y: -0.05, size: 0.87, rx: -0.12, ry: 0.5, rz: -0.06, screen: 4, glow: 0.5 }, tall: { x: 0, y: 0.105, size: 0.58, ry: 0.26, rz: 0 } },
  away: { wide: away, tall: { x: 0 } },
  waiting: { wide: { x: 0, y: -1.3, size: 0.8, rx: -0.9, ry: 0, rz: 0, screen: 5, cut: true }, tall: {} },
  // The other pages: the phone stands beside the heading and leaves with it.
  devotional: { wide: { x: 0.25, y: -0.04, size: 0.84, rx: 0.02, ry: -0.42, rz: 0.03, screen: 1, glow: 1, pinned: true }, tall: { x: 0, y: -0.52, size: 0.66, ry: -0.24 }, low: { x: 0.27, y: -0.2, size: 1.1 } },
  journaling: { wide: { x: 0.25, y: -0.04, size: 0.84, rx: 0.02, ry: -0.42, rz: 0.03, screen: 4, glow: 1, pinned: true }, tall: { x: 0, y: -0.52, size: 0.66, ry: -0.24 }, low: { x: 0.27, y: -0.2, size: 1.1 } },
  dawn: { wide: { x: 0, y: -0.58, size: 1, rx: -0.3, ry: 0, rz: 0, screen: 5, glow: 1.4, rise: true }, tall: { y: -0.46, size: 0.76 }, low: { x: 0.25, y: -0.3, size: 1.15, rx: -0.3, ry: -0.3 } },
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** One phone for the whole page. Until it is ready, and without WebGL, each section shows its own picture. */
export function Phone() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const root = document.documentElement;
    let gone = false;
    let off = () => {};
    let letGo = () => {};
    const lost = (event: Event) => { event.preventDefault(); gone = true; off(); root.classList.remove("phone-on"); };
    canvas.addEventListener("webglcontextlost", lost);

    loadScreens().then(({ screens, page }) => {
      if (gone) return;
      const phone = createPhone(canvas, screens, page, LONG);
      if (!phone) return;
      const parts = [...document.querySelectorAll<HTMLElement>("[data-phone]")];
      let places: { top: number; height: number; stop: Stop }[] = [];
      let footer = Infinity;
      let shape = "";
      let born = -1;
      // Drag it with a mouse and it turns, then swings back to face you.
      let held: { x: number; at: number } | null = null;
      let twist = 0;
      let speed = 0;
      let shown = { left: 0, right: 0, top: 0, bottom: 0 };
      const over = ({ clientX: x, clientY: y, target }: PointerEvent) =>
        x > shown.left && x < shown.right && y > shown.top && y < shown.bottom && !(target as Element).closest?.("a, button, summary, .site-header");
      const grab = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || event.button !== 0 || !over(event)) return;
        event.preventDefault();
        held = { x: event.clientX, at: twist };
        root.classList.add("phone-held");
      };
      const pull = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        root.classList.toggle("phone-near", held !== null || over(event));
        if (!held) return;
        const next = held.at + (event.clientX - held.x) * 0.0085;
        speed = next - twist;
        twist = next;
      };
      const drop = () => { held = null; root.classList.remove("phone-held"); };
      window.addEventListener("pointerdown", grab);
      window.addEventListener("pointermove", pull);
      window.addEventListener("pointerup", drop);
      window.addEventListener("blur", drop);
      letGo = () => {
        window.removeEventListener("pointerdown", grab);
        window.removeEventListener("pointermove", pull);
        window.removeEventListener("pointerup", drop);
        window.removeEventListener("blur", drop);
        root.classList.remove("phone-near", "phone-held");
      };
      let hidden = false;

      off = onFrame(({ time, y, width, height, pointer, still, moved }) => {
        if (born < 0) born = time;
        const age = time - born;
        const now = `${width} ${height} ${document.body.scrollHeight}`;
        if (now !== shape) {
          shape = now;
          const scale = Math.min(window.devicePixelRatio, 2, 2600 / width);
          phone.resize(Math.round(width * scale), Math.round(height * scale));
          const tall = width <= 860 && height > width;
          const low = height <= 520 && width > height;
          const end = document.querySelector(".site-footer");
          footer = end ? pageTop(end) : Infinity;
          places = parts.map((part) => {
            const { wide, tall: upright, low: side } = STOPS[part.dataset.phone!];
            const stop = { ...wide, ...(tall ? upright : low ? side : {}) };
            const top = pageTop(part);
            // Held upright, the words come first and the phone stands right below them, however long they are.
            const words = part.querySelector(".opening-words");
            if (tall && stop.pinned && words) stop.y = 0.5 - stop.size / 2 - (pageTop(words) + words.clientHeight + 40 - top) / height;
            return { top, height: part.offsetHeight, stop };
          });
        }

        const pose: Stop = { ...places[0].stop };
        let [from, to, swap, scroll, turn] = [pose.screen, pose.screen, 0, 0, 0];
        let [day, glow] = [0, pose.glow ?? 0];
        for (const [i, { top, height: long, stop }] of places.entries()) {
          if (i > 0) {
            const raw = clamp((y + height / 2 - top) / (height * 0.95) + 0.5);
            if (raw === 0) break;
            const t = stop.cut ? 1 : ease(raw);
            const lean = stop.spin && !still ? stop.spin * Math.PI * 2 * t : 0;
            for (const key of ["x", "y", "size", "rx", "ry", "rz"] as const) pose[key] = mix(pose[key], stop[key], t);
            turn = t < 1 ? lean : 0;
            from = places[i - 1].stop.screen;
            to = stop.screen;
            swap = from === to ? 0 : stop.spin && !still ? Number(t > 0.5) : ease((t - 0.2) / 0.6);
            day = mix(day, stop.day ?? 0, clamp((t - 0.3) / 0.4));
            glow = mix(glow, stop.glow ?? 0.3, t);
            // The last one comes up with the page, so it stays below the words.
            if (stop.rise) {
              pose.y -= clamp((footer - height - y) / height);
              [from, to, swap] = [5, 6, ease((y + height - footer) / (height * 0.3) + 0.35)];
            }
            // It comes a little closer in the middle of a turn.
            if (stop.spin) pose.size *= 1 + 0.06 * Math.sin(t * Math.PI);
          }
          const through = clamp((y - top) / Math.max(1, long - height));
          if (stop.screen === LONG) scroll = stop.pinned ? clamp((y - top) / height) * 0.5 : ease(through);
          if (stop.pinned) pose.y += (y - top) / height;
          if (!still) pose.ry += (through - 0.5) * 0.16 * Number(i > 0) * clamp((y - top) / height + 1);
        }

        pose.y += footerRise(y, height, footer);
        const out = Math.abs(pose.y) > 0.5 + pose.size * 0.55;
        if (out) {
          shown = { left: 0, right: 0, top: 0, bottom: 0 };
          if (!hidden) { hidden = true; phone.clear(); }
          return;
        }
        if (!held && (twist !== 0 || speed !== 0)) {
          // A soft spring towards the nearest full turn.
          const rest = Math.round((twist + speed * 12) / (Math.PI * 2)) * Math.PI * 2;
          speed = (speed + (rest - twist) * 0.014) * 0.9;
          twist += speed;
          if (Math.abs(twist - rest) < 0.001 && Math.abs(speed) < 0.001) twist = speed = 0;
        }
        if (!moved && !hidden && still && twist === 0 && !held && age > 2) return;
        hidden = false;
        const arrive = still ? 1 : 1 - Math.pow(1 - clamp(age / 1.6), 4);
        const float = still ? 0 : 1;
        phone.draw(
          {
            ...pose,
            x: (pose.x * Math.min(width, 1500)) / height,
            y: pose.y - (1 - arrive) * 0.4 + Math.sin(time * 0.9) * 0.004 * float,
            rx: pose.rx + pointer.y * 0.07 + Math.sin(time * 0.7) * 0.012 * float,
            ry: pose.ry + turn + twist + pointer.x * 0.13 + Math.sin(time * 0.5) * 0.02 * float,
          },
          { from, to, swap, scroll, day, glow },
        );
        const middle = width / 2 + pose.x * Math.min(width, 1500);
        const half = pose.size * height * 0.24;
        shown = { left: middle - half, right: middle + half, top: height * (0.5 - pose.y - pose.size / 2), bottom: height * (0.5 - pose.y + pose.size / 2) };
        if (!root.classList.contains("phone-on")) root.classList.add("phone-on");
      });
    }).catch(() => {});

    return () => {
      gone = true;
      off();
      letGo();
      canvas.removeEventListener("webglcontextlost", lost);
      root.classList.remove("phone-on");
    };
  }, []);

  return <canvas ref={ref} className="phone" aria-hidden="true" />;
}
