// One clock for everything that is drawn or follows the scroll. Parts
// subscribe, get the same frame, and nothing runs while the tab is hidden.
export type Frame = {
  time: number;
  y: number;
  width: number;
  /** The window with Safari's bars open, as `svh` has it, so nothing changes size when they close. */
  height: number;
  /** The window with the bars closed: `lvh`. */
  full: number;
  /** Where the pointer is, -1 to 1 on both axes, eased. */
  pointer: { x: number; y: number };
  /** The visitor asked for less motion. */
  still: boolean;
  /** Scroll or pointer moved, or the page changed size, since the last frame. */
  moved: boolean;
};

type Listener = (frame: Frame) => void;

const listeners = new Set<Listener>();
const target = { x: 0, y: 0 };
const frame: Frame = { time: 0, y: 0, width: 0, height: 0, full: 0, pointer: { x: 0, y: 0 }, still: false, moved: true };
let raf = 0;
let resized = true;
/** Someone new is listening, or the visitor changed the motion setting. */
let fresh = true;
let observer: ResizeObserver | undefined;
let motion: MediaQueryList | undefined;
let probes: HTMLElement[] = [];
let page = 0;

/** Reads the window and the page. Says whether anything is different. */
function measure() {
  const width = document.documentElement.clientWidth;
  const [height, full] = probes.map((probe) => probe.offsetHeight);
  const long = document.body.scrollHeight;
  const same = width === frame.width && height === frame.height && full === frame.full && long === page;
  Object.assign(frame, { width, height, full });
  page = long;
  return !same;
}

function tick(now: number) {
  raf = requestAnimationFrame(tick);
  const y = window.scrollY;
  const { pointer } = frame;
  const dx = target.x - pointer.x;
  const dy = target.y - pointer.y;
  const pointing = !frame.still && Math.abs(dx) + Math.abs(dy) > 0.002;
  if (pointing) {
    pointer.x += dx * 0.07;
    pointer.y += dy * 0.07;
  }
  const changed = resized && measure();
  frame.moved = changed || fresh || pointing || y !== frame.y;
  frame.time = now / 1000;
  frame.y = y;
  resized = fresh = false;
  listeners.forEach((listener) => listener(frame));
}

const onPointer = (event: PointerEvent) => {
  if (event.pointerType !== "mouse") return;
  target.x = (event.clientX / window.innerWidth) * 2 - 1;
  target.y = (event.clientY / window.innerHeight) * 2 - 1;
};
const onResize = () => { resized = true; };
const onMotion = () => {
  frame.still = motion!.matches;
  if (frame.still) frame.pointer.x = frame.pointer.y = 0;
  fresh = true;
};
const onVisibility = () => {
  cancelAnimationFrame(raf);
  if (!document.hidden) raf = requestAnimationFrame(tick);
};

function start() {
  motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  onMotion();
  motion.addEventListener("change", onMotion);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  observer = new ResizeObserver(onResize);
  probes = ["100svh", "100lvh"].map((height) => {
    const probe = document.createElement("div");
    probe.style.cssText = `position:fixed;top:0;visibility:hidden;pointer-events:none;height:${height}`;
    return document.body.appendChild(probe);
  });
  [document.body, ...probes].forEach((element) => observer!.observe(element));
  raf = requestAnimationFrame(tick);
}

function stop() {
  cancelAnimationFrame(raf);
  motion?.removeEventListener("change", onMotion);
  window.removeEventListener("pointermove", onPointer);
  window.removeEventListener("resize", onResize);
  document.removeEventListener("visibilitychange", onVisibility);
  observer?.disconnect();
  probes.forEach((probe) => probe.remove());
}

export function onFrame(listener: Listener) {
  if (listeners.size === 0) start();
  listeners.add(listener);
  resized = fresh = true;
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

/** Slower graphics get a coarser picture, down to half as sharp. Told the time of each frame, it says how sharp. */
export function coarseness() {
  let quality = 1;
  let slow = 0;
  let before = 0;
  return (time: number) => {
    const took = time - before;
    before = time;
    slow = took > 0.024 && took < 0.25 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 30 && quality > 0.5) { slow = 0; quality *= 0.75; }
    return quality;
  };
}

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const ease = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
/**
 * Holds a canvas in the window from page position `from` until `to`. Before and
 * after that the browser scrolls it with the page. A script can't do that: it
 * is always a little late, and the picture would slide against the words.
 * Returns where the top of the canvas is on the page.
 */
export function hold(canvas: HTMLElement, y: number, from: number, to = from) {
  const box = canvas.parentElement!;
  const [top, height] = [`${from}px`, `${Math.max(0, to - from) + canvas.offsetHeight}px`];
  if (box.style.top !== top) box.style.top = top;
  if (box.style.height !== height) box.style.height = height;
  return clamp(y, from, Math.max(from, to));
}
export const pageTop = (element: Element) => element.getBoundingClientRect().top + window.scrollY;
