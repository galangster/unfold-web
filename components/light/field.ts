import { clamp, coarseness, onFrame, type Frame } from "../home/engine";
import { compile } from "../home/sky-shader";
import { FRAGMENT } from "./field-shader";

const TAU = Math.PI * 2;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Leaves and arrives at rest. */
const calm = (x: number) => {
  const k = clamp(x);
  return k * k * k * (k * (k * 6 - 15) + 10);
};

type Moves = "alone" | "day" | "mine" | "field" | "words" | "foot";
type Move = { from: number; to: number; at: number; lasts: number };

export type Field = {
  /** The one light becomes the light of verse `nth`, and all the others come out around it. */
  open(nth: number): void;
  /** The chapter is being read, so the lights stand back. */
  rest(on: boolean): void;
  stop(): void;
};

/** Where the light stands and where the words are. They are measured, since the page can scroll and turn. */
export type Places = { light: () => Element | null; words: () => Element | null; foot: () => Element | null };

/** Seconds between two pictures: while something moves (60 to 90, whatever the screen can do), while the lights only twinkle, and behind the chapter. */
const MOVING = 1 / 95;
const TWINKLE = 1 / 24;
const BEHIND_WORDS = 1 / 10;
/** With less motion nothing twinkles, so it only looks now and then whether the words moved. */
const LOOK = 1;
const COMES = 3;
const OPENS = 8;

/**
 * Draws the light, or returns null where the browser can't. With `opened`, the
 * verse that was already open, it begins where the opening ends.
 */
export function createField(canvas: HTMLCanvasElement, places: Places, opened: number | null): Field | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  const program = gl && compile(gl, FRAGMENT);
  if (!gl || !program) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = Object.fromEntries(["u_size", "u_raw", "u_t", "u_at", "u_seat", "u_field", "u_mood", "u_quiet", "u_hush"]
    .map((name) => [name, gl.getUniformLocation(program, name)]));

  let nth = opened ?? 0;
  let t = 0;
  let last = 0;
  /** The visitor asked for less motion. */
  let still = false;
  /** When the day of the opening light begins to fade. */
  let dims = Infinity;
  let bright = 1;
  let brightTo = 1;
  /** Where the light stands down the whole page, so it follows a scroll at once and the words calmly. */
  let stands: number | null = null;
  /** The light has come, or the verse has opened, by then. */
  let settled = COMES;
  let drawn = "";
  let drawnAt = -1;
  /** The last picture was not the same as the one before. */
  let moving = true;
  const keepsUp = coarseness();
  const there = (to: number): Move => ({ from: 0, to: opened === null ? 0 : to, at: 0, lasts: 1.4 });
  const moves: Record<Moves, Move> = {
    alone: { from: 0, to: opened === null ? 0.8 : 0, at: 0.3, lasts: 2.4 },
    day: there(0.12),
    mine: there(1),
    field: there(1),
    words: there(1),
    foot: there(1),
  };
  const now = (name: Moves) => {
    const { from, to, at: begins, lasts } = moves[name];
    return mix(from, to, calm((t - begins) / lasts));
  };
  const go = (name: Moves, to: number, lasts: number, wait = 0) => {
    moves[name] = { from: now(name), to, at: t + (still ? 0 : wait), lasts: still ? 0.6 : lasts };
  };
  const box = (element: Element | null) => {
    const { left, top, width, height } = element?.getBoundingClientRect() ?? { left: 0, top: -999, width: 0, height: 0 };
    return [left + width / 2, top + height / 2, width / 2, height / 2];
  };

  const off = onFrame((frame: Frame) => {
    if (gl.isContextLost()) return;
    still = frame.still;
    const quality = keepsUp(frame.time);
    // A page that was away goes on from where it was.
    t += Math.min(0.05, frame.time - last);
    last = frame.time;
    const since = t - drawnAt;
    if (frame.moved) moving = true;
    if (since < (moving || t < settled ? MOVING : still ? LOOK : brightTo < 1 ? BEHIND_WORDS : TWINKLE)) return;

    if (t >= dims) {
      dims = Infinity;
      go("day", 0.12, 3.4);
    }
    const nears = (rate: number) => (still ? 1 : 1 - Math.exp(-rate * since));
    bright = mix(bright, brightTo, nears(3));
    const { clientWidth: width, clientHeight: height } = canvas;
    const sharp = quality * Math.min(2, window.devicePixelRatio || 1, 1800 / width);
    const [x, place] = box(places.light());
    const down = place + frame.y;
    stands = mix(stands ?? down, down, nears(2.8));
    const y = stands - frame.y;
    const [words, foot] = [box(places.words()), box(places.foot())];
    const seen = [width, height, sharp, x, y, ...words, ...foot, bright].map((n) => n.toFixed(2)).join();
    moving = seen !== drawn;
    drawn = seen;
    drawnAt = t;
    if (still && !moving && t >= settled) return;
    if (canvas.width !== Math.round(width * sharp) || canvas.height !== Math.round(height * sharp)) {
      canvas.width = Math.round(width * sharp);
      canvas.height = Math.round(height * sharp);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    const open = now("field");
    const beat = still ? 9 : t;
    const turn = 0.5 + beat * 0.012 + open * 0.25;
    const angle = (((Math.floor(nth / 256) * 0.2167011 + (nth % 256) * 0.6180339887) % 1) * TAU) + turn;
    const reach = Math.sqrt(nth);
    // A wide window sees the same sky from nearer.
    const near = Math.min(1.9, Math.max(1, Math.min(width, height) / 402));
    gl.uniform2f(at.u_size, width, height);
    gl.uniform1f(at.u_raw, 1 / sharp);
    gl.uniform1f(at.u_t, beat);
    gl.uniform2f(at.u_at, x, y);
    gl.uniform2f(at.u_seat, reach * Math.cos(angle), reach * Math.sin(angle));
    gl.uniform4f(at.u_field, mix(5.2, 3.1, open) * near, mix(0.2, 0.98, open), turn, open * 1.05);
    gl.uniform4f(at.u_mood, now("alone") * (1 + 0.05 * Math.sin(beat * 1.3)), now("day"), now("mine") * bright, open * 0.95 * bright);
    gl.uniform4fv(at.u_quiet, [...words, ...foot]);
    gl.uniform1fv(at.u_hush, [now("words") * 0.9, now("foot") * 0.95]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });

  return {
    open(verse) {
      nth = verse;
      settled = t + OPENS;
      go("day", 0.8, 2.3);
      go("alone", 0, 2.2, 0.5);
      go("mine", 1, 2, 0.3);
      go("words", 1, 3, 0.8);
      go("field", 1, 4.6, 2.3);
      go("foot", 1, 1.6, 5);
      dims = t + (still ? 0.6 : 2.6);
    },
    rest(on) {
      brightTo = on ? 0.35 : 1;
      moving = true;
    },
    stop: off,
  };
}
