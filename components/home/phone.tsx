"use client";

import { useEffect, useRef } from "react";
import { clamp, ease, hold, onFrame, pageTop } from "./engine";
import { createPhones, placeOn, type Pose } from "./phone-gl";
import { WINDOW } from "./screens";
import { createShelf } from "./shelf";
import { STOPS, type Stop } from "./stops";

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const PHONE = [402, 874] as const, DUO = [951, 669] as const;
const DUO_NAMES = ["today", "series", "read", "bible", "chat", "journal"];
const NOWHERE = { left: 0, right: 0, top: 0, bottom: 0 };

/** Changes the picture on one phone: with the page, by a tap, or by itself. */
type Showing = { stop: number; picked: string | null; now: string; before: string; at: number };
const showing = (): Showing => ({ stop: -1, picked: null, now: "", before: "", at: -9 });

/** One canvas for the whole page: an iPhone that follows the scroll, and an iPhone Duo in a section of its own. Until it is ready, and without WebGL, each section shows its own picture. */
export function Phone() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const root = document.documentElement;
    const quit = new AbortController();
    let off = () => {};
    const lost = (event: Event) => { event.preventDefault(); quit.abort(); off(); root.classList.remove("phone-on"); };
    canvas.addEventListener("webglcontextlost", lost);

    const phones = createPhones(canvas, WINDOW);
    let fresh = true;
    if (phones) {
      const shelf = createShelf(phones, () => { fresh = true; });
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const parts = [...document.querySelectorAll<HTMLElement>("[data-phone]")];
      let places: { name: string; top: number; height: number; stop: Stop }[] = [];
      let footer = 0;
      let shape = "";
      let born = -1;
      let clock = 0;
      let size = { width: 1, full: 1, top: 0 };
      const phone = showing(), duo = showing();

      // Where each device is, for the pointer: what it shows, and how it stands.
      let shown = NOWHERE;
      let stand: { pose: Pose; id: string; folding: boolean } | null = null;
      // Drag it with a mouse and it turns, then swings back to face you.
      let held: { x: number; y: number; at: number; turned: boolean } | null = null;
      let twist = 0;
      let speed = 0;
      let down: { x: number; y: number; time: number } | null = null;
      let last: { x: number; y: number; time: number; mouse: boolean } | null = null;
      let touch = { x: 0, y: 0, at: -9 };

      const over = ({ clientX: x, clientY: y, target }: PointerEvent) =>
        x > shown.left && x < shown.right && y > shown.top && y < shown.bottom && !(target as Element).closest?.("a, button, summary, input, .site-header");
      /** The place on the screen under the pointer, in the app's points. */
      const under = (at: { x: number; y: number }, bound: boolean) => {
        const place = stand && placeOn(stand.pose, { x: at.x, y: at.y + window.scrollY - size.top }, size.width, size.full, stand.folding);
        if (!place || (bound && (place.x < 0 || place.x > 1 || place.y < 0 || place.y > 1))) return null;
        const [w, h] = stand!.folding ? DUO : PHONE;
        return { x: place.x * w, y: place.y * h };
      };
      const pick = (of: Showing, id: string) => {
        of.picked = id;
        shelf.fetch(id);
      };
      const go = (name: string) => {
        if (!stand) return;
        if (stand.folding) { if (DUO_NAMES.includes(name)) pick(duo, `duo-${name}`); }
        else pick(phone, `${name}-${stand.id.endsWith("light") ? "light" : "dark"}`);
      };
      const listen = <K extends keyof WindowEventMap>(name: K, then: (event: WindowEventMap[K]) => void) => window.addEventListener(name, then, { signal: quit.signal });

      listen("pointerdown", (event) => {
        if (event.button !== 0 || !over(event)) return;
        down = { x: event.clientX, y: event.clientY, time: event.timeStamp };
        last = { x: event.clientX, y: event.clientY, time: clock, mouse: event.pointerType === "mouse" };
        if (event.pointerType !== "mouse") return;
        event.preventDefault();
        held = { x: event.clientX, y: event.clientY, at: twist, turned: false };
      });
      listen("pointermove", (event) => {
        last = { x: event.clientX, y: event.clientY, time: clock, mouse: event.pointerType === "mouse" };
        if (event.pointerType !== "mouse") return;
        const on = over(event);
        const place = on && !held?.turned ? under(last, true) : null;
        root.classList.toggle("phone-near", held !== null || on);
        root.classList.toggle("phone-tap", !!place && !!shelf.tapAt(stand!.id, place));
        if (!held) return;
        if (!held.turned && Math.abs(event.clientX - held.x) < 7) return;
        if (!held.turned) { held.turned = true; held.x = event.clientX; root.classList.add("phone-held"); }
        const next = held.at + (event.clientX - held.x) * 0.0085;
        speed = next - twist;
        twist = next;
      });
      const drop = () => { held = down = null; root.classList.remove("phone-held"); };
      listen("pointerup", (event) => {
        // A tap is short and stays where it began. Scrolling and turning are neither.
        const still = down && Math.hypot(event.clientX - down.x, event.clientY - down.y) < 9 && event.timeStamp - down.time < 600;
        drop();
        const at = still && stand ? under({ x: event.clientX, y: event.clientY }, true) : null;
        if (!at || !stand) return;
        const [w, h] = stand.folding ? DUO : PHONE;
        touch = { x: at.x / w, y: at.y / h, at: clock };
        fresh = true;
        // The keys belong to the phone now, not to the link that had them.
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        const to = shelf.tap(stand.id, at, event.pointerType !== "mouse");
        if (to) go(to);
      });
      listen("pointercancel", drop);
      listen("blur", drop);
      listen("keydown", (event) => {
        if (!stand || event.metaKey || event.ctrlKey || event.altKey || document.activeElement !== document.body) return;
        if (shelf.type(stand.id, event.key)) { event.preventDefault(); fresh = true; }
      });

      /** Which two pictures to show and how far one has turned into the other. */
      const settle = (of: Showing, stop: number, usual: string, time: number, still: boolean) => {
        if (of.stop !== stop) {
          of.stop = stop;
          of.picked = null;
          if (shelf.get(usual)) { of.now = usual; of.at = -9; }
        }
        const want = of.picked ?? usual;
        if (!of.now) of.now = want;
        if (want !== of.now && shelf.get(want)) { of.before = of.now; of.now = want; of.at = time; }
        const swap = still ? 1 : ease((time - of.at) / 0.34);
        return swap < 1 && shelf.get(of.before) ? { from: of.before, to: of.now, swap } : { from: of.now, to: of.now, swap: 0 };
      };

      let room = { x: 0, y: 0, height: 0.57, width: 1 };
      let hidden = false;
      let odd = false;
      off = onFrame(({ time, y, width, height, full, pointer, still, moved }) => {
        clock = time;
        const now = [width, height, full, document.body.scrollHeight, document.documentElement.classList.contains("phone-on"), document.fonts.status].join();
        if (now !== shape) {
          shape = now;
          const scale = Math.min(window.devicePixelRatio, 2, 2600 / width);
          phones.resize(Math.round(width * scale), Math.round(full * scale));
          const tall = width <= 860 && height > width;
          const low = height <= 520 && width > height;
          const end = document.querySelector(".site-footer");
          footer = end ? pageTop(end) : document.body.scrollHeight;
          places = parts.map((part) => {
            const { wide, tall: upright, low: side } = STOPS[part.dataset.phone!];
            const stop = { ...wide, ...(tall ? upright : low ? side : {}) };
            const top = pageTop(part);
            // Held upright, the words come first and the phone stands right below them, however long they are.
            const words = part.querySelector(".opening-words");
            if (tall && stop.pinned && words) stop.y = 0.5 - stop.size / 2 - (pageTop(words) + words.clientHeight + 40 - top) / height;
            // On the home page it rises from the bottom edge, or from below the button where the window is short.
            const button = part.querySelector(".hero-get");
            if (button && !low) stop.y = Math.min(stop.y, 0.5 - stop.size * 0.45 - (pageTop(button) + button.clientHeight + 20 - top) / height);
            // In a step it fits between the menu bar and the words.
            const title = part.querySelector<HTMLElement>(".step-words h2");
            if (tall && title && stop.size < 1 && part.dataset.phone !== "duo") {
              const [from, to] = [Math.max(0.105, 68 / height), title.offsetTop / height - 0.03];
              stop.size = Math.min(stop.size, to - from);
              stop.y = 0.5 - (from + to) / 2;
            }
            return { name: part.dataset.phone!, top, height: part.offsetHeight, stop };
          });
          // The Duo fits between its words, or beside them on a phone on its side.
          const sheet = document.querySelector<HTMLElement>("#duo .step-words");
          if (sheet) {
            const [title, text] = [sheet.querySelector("h2")!, sheet.querySelector("div")!];
            const [from, to] = low ? [64, height - 12] : [title.offsetTop + title.offsetHeight, text.offsetTop];
            room = { x: low ? 0.23 : 0, y: 0.5 - (from + to) / 2 / height, height: ((to - from) / height) * 0.88, width: ((low ? 0.5 : 0.92) * width) / height };
          }
          fresh = true;
        }

        const pose: Stop = { ...places[0].stop };
        let [here, from, swap, scroll, turn, arrive] = [0, 0, 0, 0, 0, 0];
        let [day, glow] = [0, pose.glow ?? 0];
        for (const [i, { top, height: long, stop }] of places.entries()) {
          if (i > 0) {
            const raw = clamp((y + height / 2 - top) / (height * 0.95) + 0.5);
            if (raw === 0) break;
            const t = stop.cut ? 1 : ease(raw);
            const lean = stop.spin && !still ? stop.spin * Math.PI * 2 * t : 0;
            for (const key of ["x", "y", "size", "rx", "ry", "rz"] as const) pose[key] = mix(pose[key], stop[key], t);
            turn = t < 1 ? lean : 0;
            from = i - 1;
            here = i;
            swap = stop.spin && !still ? Number(t > 0.5) : ease((t - 0.2) / 0.6);
            day = mix(day, stop.day ?? 0, clamp((t - 0.3) / 0.4));
            glow = mix(glow, stop.glow ?? 0.3, t);
            // The last one comes up with the page, so it stays below the words.
            if (stop.rise) {
              pose.y -= clamp((footer - height - y) / height);
              arrive = still ? 1 : clamp((y + height - footer) / (height * 0.3) + 0.45);
            }
            // It comes a little closer in the middle of a turn.
            if (stop.spin) pose.size *= 1 + 0.06 * Math.sin(t * Math.PI);
          }
          const through = clamp((y - top) / Math.max(1, long - height));
          if (stop.screen.startsWith("read")) scroll = stop.pinned ? clamp((y - top) / height) * 0.5 : ease(through);
          if (stop.pinned) pose.y += (y - top) / height;
          if (!still) pose.ry += (through - 0.5) * 0.16 * Number(i > 0) * clamp((y - top) / height + 1);
        }
        pose.y += Math.max(0, (y + height - footer) / height);

        // The Duo comes in closed, shows its back, faces you and opens.
        const own = places.findIndex(({ name }) => name === "duo");
        const { top = Infinity, height: long = 1 } = places[own] ?? {};
        const into = (y + height - top) / height, past = (y + height - top - long) / height;
        const duoIn = into > 0.12 && past < 1;
        // While a device goes with the page, the canvas does too, and it stands still on the canvas.
        const goal = places[here].stop;
        const along = goal.pinned ? places[here].top + (0.5 - goal.y) * height - full / 2 : goal.rise && y > footer - height * 2 ? footer - height : null;
        const canvasTop = along !== null ? hold(canvas, y, along) : hold(canvas, y, 0, Math.max(0, (duoIn ? top + long : footer) - height));
        size = { width, full, top: canvasTop };
        /** From a place in the window to the same place on the canvas. */
        const onCanvas = (it: Pose): Pose => ({ ...it, x: (it.x * height) / full, size: (it.size * height) / full, y: 0.5 - ((0.5 - it.y) * height + y - canvasTop) / full });
        const phoneIn = Math.abs(pose.y) <= 0.5 + pose.size * 0.55;
        if (!phoneIn && !duoIn) {
          shown = NOWHERE;
          stand = null;
          if (!hidden) { hidden = true; phones.clear(); }
          return;
        }
        const pressed = (time - touch.at) / 0.5;
        if (!held && (twist !== 0 || speed !== 0)) {
          // A soft spring towards the nearest full turn.
          const rest = Math.round((twist + speed * 12) / (Math.PI * 2)) * Math.PI * 2;
          speed = (speed + (rest - twist) * 0.014) * 0.9;
          twist += speed;
          if (Math.abs(twist - rest) < 0.001 && Math.abs(speed) < 0.001) twist = speed = 0;
          fresh = true;
        }
        if (still && !moved && !fresh && !hidden && !held && pressed > 1) return;
        // A finger's phone draws every other frame while nothing scrolls.
        odd = !odd;
        if (coarse && !moved && !fresh && odd) return;
        fresh = pressed <= 1;
        hidden = false;

        const float = still ? 0 : 1;
        const seconds = still ? 0 : time;
        const looking = last && (last.mouse ? time - last.time < 6 : time - last.time < 2.5) && !still ? last : null;
        const finger = (folding: boolean) => [touch.x, touch.y, stand && stand.folding === folding ? clamp((1 - pressed) * 2) * Number(!still) : 0] as const;
        const moment = (id: string) => ({ time, still, arrive, go, look: looking && stand?.id === id ? under(looking, false) : null });
        const middle = Math.min(width, 1500);
        let drawn = false;
        phones.clear();

        if (duoIn) {
          const through = clamp((y - top) / Math.max(1, long - height));
          const open = still ? 1 : ease((through - 0.06) / 0.44);
          const arriving = still ? 1 : ease((into - 0.22) / 0.9);
          const wide = Math.min(0.6, room.height, room.width / 1.4);
          const it: Pose = {
            x: (room.x * width) / height,
            y: room.y - (1 - arriving) * 0.75 + Math.max(0, past) + Math.sin(seconds * 0.9) * 0.004,
            // The half that swings toward you looks taller, so it steps back a little.
            size: mix(Math.min(wide * 1.5, 0.5, room.height * 0.93), wide, open) * (1 - 0.13 * Math.sin(open * Math.PI)),
            rx: 0.04 + (1 - arriving) * 0.5 - 0.16 * Math.sin(open * Math.PI) + pointer.y * 0.05 + Math.sin(seconds * 0.7) * 0.01 * float,
            ry: mix(-0.5, 0, open) - (1 - arriving) * 3.3 + twist + pointer.x * 0.1 * (1 - open * 0.4) + Math.sin(seconds * 0.5) * 0.016 * float,
            rz: 0.05 * (1 - open),
          };
          const view = settle(duo, 0, "duo-read", time, still);
          shelf.fetch("duo-out");
          for (const id of new Set([view.from, view.to])) shelf.live(id, moment(id));
          const [a, b, outside] = [view.from, view.to, "duo-out"].map((id) => shelf.get(id)?.picture);
          if (b && outside) {
            stand = open > 0.94 ? { pose: onCanvas(it), id: view.to, folding: true } : null;
            const half = it.size * height * mix(0.36, 0.7, open);
            shown = { left: width * (0.5 + it.x) - half, right: width * (0.5 + it.x) + half, top: height * (0.5 - it.y - it.size / 2), bottom: height * (0.5 - it.y + it.size / 2) };
            phones.draw(onCanvas(it), { from: a ?? b, to: b, swap: a ? view.swap : 0, soft: true, scroll: 0, day: 0, glow: 0.7, touch: finger(true), open, outside });
            drawn = true;
          }
        } else if (y + height * 2 > top) { shelf.fetch("duo-out"); shelf.fetch("duo-read"); }

        if (phoneIn) {
          // The screen the page asks for, or the one the visitor went to.
          const between = here !== from && swap > 0 && swap < 1;
          const stop = swap === 0 ? from : here;
          const screenOf = (i: number) => (phone.stop === i ? phone.now : places[i].stop.screen);
          const view = between ? { from: screenOf(from), to: screenOf(here), swap } : settle(phone, stop, places[stop].stop.screen, time, still);
          shelf.fetch(places[stop].stop.screen);
          const reading = view.to.startsWith("read") || view.from.startsWith("read");
          for (const id of new Set([view.from, view.to])) shelf.live(id, moment(id), id === view.to && !between && view.swap > 0 ? view.from : undefined);
          const [a, b] = [view.from, view.to].map((id) => shelf.get(id)?.picture);
          const next = b ?? a, first = a ?? b;
          // The next section's screen, before it is needed.
          if (next && places[here + 1]) shelf.fetch(places[here + 1].stop.screen);
          if (next && first) {
            if (born < 0) born = time;
            const arrival = still ? 1 : 1 - Math.pow(1 - clamp((time - born) / 1.6), 4);
            const age = time - phone.at;
            const it: Pose = {
              ...pose,
              x: (pose.x * middle) / height,
              y: pose.y - (1 - arrival) * 0.4 + Math.sin(seconds * 0.9) * 0.004,
              rx: pose.rx + pointer.y * 0.07 + Math.sin(seconds * 0.7) * 0.012,
              ry: pose.ry + turn + twist + pointer.x * 0.13 + Math.sin(seconds * 0.5) * 0.02,
            };
            if (!drawn) {
              const half = pose.size * height * 0.24;
              const center = width / 2 + pose.x * middle;
              shown = { left: center - half, right: center + half, top: height * (0.5 - pose.y - pose.size / 2), bottom: height * (0.5 - pose.y + pose.size / 2) };
              stand = turn === 0 || Math.abs(turn) > 6 ? { pose: onCanvas(it), id: between && swap < 0.5 ? view.from : view.to, folding: false } : null;
            }
            // It also reads on slowly by itself, and from the top after a tap opens it.
            const picked = phone.picked?.startsWith("read") && !between;
            const drift = still || !reading ? 0 : 0.05 * (1 - Math.exp(-Math.max(0, age) / 9));
            const at = picked ? drift * 3 : clamp(scroll * 0.95 + drift);
            phones.draw(onCanvas(it), { from: first, to: next, swap: a && b ? view.swap : 0, soft: !between, scroll: at, day, glow, touch: finger(false) });
            drawn = true;
          }
        }
        if (drawn && !root.classList.contains("phone-on")) root.classList.add("phone-on");
      });
    }

    return () => {
      quit.abort();
      off();
      canvas.removeEventListener("webglcontextlost", lost);
      root.classList.remove("phone-on", "phone-near", "phone-held", "phone-tap");
    };
  }, []);

  return <div className="behind" aria-hidden="true"><canvas ref={ref} /></div>;
}
