// One clock for everything on the home page that follows the scroll. Parts
// subscribe, get the same frame, and nothing runs while the tab is hidden.
export type Frame = {
  time: number;
  y: number;
  width: number;
  height: number;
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
const frame: Frame = { time: 0, y: 0, width: 0, height: 0, pointer: { x: 0, y: 0 }, still: false, moved: true };
let raf = 0;
let resized = true;
let observer: ResizeObserver | undefined;
let motion: MediaQueryList | undefined;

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
  frame.moved = resized || pointing || y !== frame.y;
  if (resized) {
    frame.width = document.documentElement.clientWidth;
    frame.height = window.innerHeight;
  }
  frame.time = now / 1000;
  frame.y = y;
  resized = false;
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
  resized = true;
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
  observer.observe(document.body);
  raf = requestAnimationFrame(tick);
}

function stop() {
  cancelAnimationFrame(raf);
  motion?.removeEventListener("change", onMotion);
  window.removeEventListener("pointermove", onPointer);
  window.removeEventListener("resize", onResize);
  document.removeEventListener("visibilitychange", onVisibility);
  observer?.disconnect();
}

export function onFrame(listener: Listener) {
  if (listeners.size === 0) start();
  listeners.add(listener);
  resized = true;
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const ease = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
/** How far the footer has come into the window, in window heights. The last scene rises with it. */
export const footerRise = (y: number, height: number, footer: number) => Math.max(0, (y + height - footer) / height);
export const pageTop = (element: Element) => element.getBoundingClientRect().top + window.scrollY;
