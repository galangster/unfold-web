// The app inside the phone. Each screen is a picture of Unfold with a few
// parts that move and answer a tap the way they do in the app. Everything here
// is in the app's own points; a picture holds two pixels for each.
import { clamp, ease } from "./engine";
import { SHOTS } from "./shots";
import type { createTheo } from "./companion/theo";

const INK = "#1c1710", LIGHT = "#f5f0eb", NIGHT = "#0a0a0a", PAPER = "#faf7f2";
const SCALE = 2;
/** The part of the reading between its two bars, from top to bottom, as shares of the screen. */
export const WINDOW = [124 / 874, 787 / 874] as const;

type Draw = CanvasRenderingContext2D;
type Box = readonly [x: number, y: number, w: number, h: number];
export type Point = { x: number; y: number };
export type Moment = {
  /** Seconds since this screen came up. */
  age: number;
  dt: number;
  time: number;
  /** Where the visitor's pointer or finger is, in the screen's points. */
  look: Point | null;
  /** The visitor asked for less motion: draw how it ends. */
  still: boolean;
  /** Nobody has touched this screen yet, so it may go on by itself. */
  alone: boolean;
  /** For the lock screen: how far tomorrow's reminder has come. */
  arrive: number;
  go: (name: string) => void;
};
/** Returns false when nothing changed. */
type Part = { box: Box; paint: (draw: Draw, now: Moment) => boolean | void };
type Tap = { at: Box; go?: string; act?: (at: Point, touch: boolean) => void };
type Behavior = { parts: Part[]; taps?: Tap[]; type?: (key: string) => boolean; begin?: () => void };
type Theo = ReturnType<typeof createTheo>;

export type Screen = {
  base: HTMLCanvasElement;
  page?: HTMLImageElement;
  parts: { x: number; y: number; canvas: HTMLCanvasElement }[];
  /** Paints what moves and names the parts that changed. */
  step: (now: Moment) => number[];
  tapAt: (at: Point) => Tap | undefined;
  type?: (key: string) => boolean;
  begin: () => void;
};

const within = ([x, y, w, h]: Box, at: Point) => at.x >= x && at.x <= x + w && at.y >= y && at.y <= y + h;
const breath = (time: number, seconds: number) => 0.5 - 0.5 * Math.cos((time / seconds) * Math.PI * 2);
const out = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

const load = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** A soft pool of light, the one the app lays under whatever is alive. */
function pool(draw: Draw, x: number, y: number, rx: number, ry: number, strength: number, dark: boolean) {
  draw.save();
  draw.globalCompositeOperation = dark ? "lighter" : "multiply";
  draw.translate(x, y);
  draw.scale(rx, ry);
  const light = draw.createRadialGradient(0, 0, 0, 0, 0, 1);
  const tint = dark ? "200 165 92" : "224 184 106";
  for (const [at, amount] of [[0, 1], [0.12, 0.92], [0.25, 0.71], [0.38, 0.47], [0.52, 0.26], [0.66, 0.12], [0.82, 0.035], [1, 0]]) light.addColorStop(at, `rgb(${tint} / ${amount * strength})`);
  draw.fillStyle = light;
  draw.beginPath(); draw.arc(0, 0, 1, 0, Math.PI * 2); draw.fill();
  draw.restore();
}

// ---- Today: dust that twinkles, a dawn that breathes, and the ring where the next star goes ----
function sky({ box, arc: [middle, top, bend], ring, star, dark }: { box: Box; arc: [number, number, number]; ring: Point; star: Point; dark: boolean }): Part {
  const [x, y, w, h] = box;
  const dust = Array.from({ length: 22 }, (_, i) => ({ x: x + w * ((0.21 + i * 0.7548776662) % 1), y: y + h * 0.82 * ((0.33 + i * 0.5698402909) % 1), r: 0.5 + ((i * 0.37) % 1) * 0.7, at: (i * 1.7) % 7 }));
  return {
    box,
    paint: (draw, { time, still }) => {
      if (still) return false;
      draw.beginPath();
      draw.moveTo(x, y);
      draw.lineTo(x + w, y);
      for (let i = 0; i <= 24; i++) { const at = x + w - (w * i) / 24; draw.lineTo(at, top + (at - middle) ** 2 * bend); }
      draw.closePath();
      draw.clip();
      pool(draw, middle, top + 22, w * (0.52 + 0.06 * breath(time, 6.4)), h * 0.42, (dark ? 0.34 : 0.4) * breath(time, 6.4), dark);
      draw.fillStyle = dark ? LIGHT : "#78602b";
      for (const speck of dust) {
        draw.globalAlpha = 0.7 * Math.pow(breath(time + speck.at, 5.2 + speck.r), 2);
        draw.beginPath(); draw.arc(speck.x, speck.y, speck.r, 0, Math.PI * 2); draw.fill();
      }
      draw.globalAlpha = 1;
      pool(draw, star.x, star.y, 22, 22, 0.6 * breath(time, 3.4), dark);
      const wave = (time % 3.4) / 3.4;
      draw.strokeStyle = dark ? "#c8a55c" : "#78602b";
      draw.lineWidth = 1;
      draw.globalAlpha = 0.65 * (1 - wave) * clamp(wave * 6);
      draw.beginPath(); draw.arc(ring.x, ring.y, 5.4 + 10 * out(wave), 0, Math.PI * 2); draw.stroke();
    },
  };
}

// ---- The Bible: light rests on a verse, and a tap marks it ----
const VERSES: [number, number, number][][] = [
  [[423, 32, 335], [460, 32, 116]],
  [[511, 32, 327], [548, 32, 347], [585, 32, 97]],
  [[636, 32, 355], [673, 32, 359], [710, 32, 191]],
];
function bible(dark: boolean): Behavior {
  let on = 0;
  let eased = { y: 455, h: 40 };
  let marks = [-1, -1, -1];
  const begin = () => { on = 0; eased = { y: 455, h: 40 }; marks = [-1, -1, -1]; };
  const middle = (i: number) => { const lines = VERSES[i]; return { y: (lines[0][0] + lines[lines.length - 1][0] + 26) / 2, h: (lines.length * 37) / 2 }; };
  return {
    begin,
    parts: [{
      box: [0, 90, 402, 654],
      paint: (draw, { age, dt, time, still, alone }) => {
        // By itself it reads on, a verse at a time, and marks the second.
        if (alone && !still) {
          on = Math.min(2, Math.floor(age / 3.4)) % 3;
          if (age > 4.6 && marks[1] < 0) marks[1] = 0;
        } else if (still && alone) marks[1] = 1;
        const goal = middle(on);
        const near = still ? 1 : 1 - Math.exp(-dt * 7);
        eased = { y: eased.y + (goal.y - eased.y) * near, h: eased.h + (goal.h - eased.h) * near };
        if (!still) pool(draw, 201, 190, 150, 105, 0.3 * breath(time, 6.4), dark);
        pool(draw, 201, eased.y, 330, eased.h * 1.9, (dark ? 0.24 : 0.3) * (still ? 1 : 0.8 + 0.2 * breath(time, 4.4)), dark);
        marks.forEach((mark, i) => {
          if (mark < 0) return;
          marks[i] = still ? 1 : Math.min(1, mark + dt / (0.24 * VERSES[i].length));
          draw.globalCompositeOperation = dark ? "lighter" : "multiply";
          draw.fillStyle = dark ? "rgb(112 88 14)" : "rgb(255 229 92 / .85)";
          VERSES[i].forEach(([y, from, to], line) => {
            const done = ease(marks[i] * VERSES[i].length - line);
            if (done > 0) { draw.beginPath(); draw.roundRect(from - 4, y - 1, (to - from + 8) * done, 28, 5); draw.fill(); }
          });
          draw.globalCompositeOperation = "source-over";
        });
      },
    }],
    taps: VERSES.map((lines, i) => ({ at: [20, lines[0][0] - 6, 362, lines.length * 37 + 6], act: () => { on = i; marks[i] = marks[i] < 0 ? 0 : -1; } })),
  };
}

// ---- The companion ----
const gaze = (look: Point | null, x: number, y: number) => look && { x: clamp((look.x - x) / 190, -1, 1), y: clamp((look.y - y) / 260, -1, 1) };
/** Its place on the screen, its size there, and what it does when it is poked. */
function theoPart(theo: Theo, box: Box, x: number, y: number, size: number): Part {
  return {
    box,
    paint: (draw, { age, dt, look, still }) => {
      if (still) { if (age > 0.1) return false; }
      else { theo.look(gaze(look, x, y)); theo.step(dt); }
      theo.draw(draw, x, y, size);
    },
  };
}
function hello(theo: Theo): Behavior {
  const auto: Part = {
    box: [24, 568, 354, 52],
    paint: (draw, { age, alone, still, go }) => {
      if (still || !alone || age < 4.4) return false;
      // Nobody picked one, so it picks one: the row lights as it does under a finger.
      draw.fillStyle = `rgb(200 165 92 / ${0.24 * ease((age - 4.4) / 0.25)})`;
      draw.beginPath(); draw.roundRect(24, 568.5, 354, 51, 14); draw.fill();
      if (age > 5) go("chat");
    },
  };
  return {
    begin: () => { theo.be("welcome"); theo.think(false); theo.react("greet"); },
    parts: [theoPart(theo, [76, 118, 250, 206], 200.5, 265.5, 160), auto],
    taps: [
      { at: [137, 192, 128, 128], act: ({ x }) => theo.react("poke", (x - 200) / 64) },
      { at: [24, 437, 354, 70], go: "read" },
      { at: [24, 517, 354, 176], go: "chat" },
    ],
  };
}
/** The visitor's line is there, it thinks, then the answer comes down the page. */
function talk(theo: Theo, dark: boolean, mood: "tender" | "praying" | "encouraging", bubble: number, answer: number, taps: Tap[]): Behavior {
  const cover = dark ? "10 10 10" : "250 247 242";
  let done = false;
  return {
    begin: () => { done = false; theo.be("listening"); theo.think(false); },
    parts: [
      theoPart(theo, [140, 45, 122, 96], 200.8, 102.9, 80),
      {
        box: [0, bubble, 402, 706 - bubble],
        paint: (draw, { age, still }) => {
          if (done) return false;
          if (still) { done = true; return; }
          theo.think(age > 0.9 && age < 2.5);
          if (age > 2.5) theo.be(mood);
          if (age < 0.5) { draw.fillStyle = `rgb(${cover} / ${1 - ease(age / 0.5)})`; draw.fillRect(0, bubble, 402, answer - bubble); }
          const edge = answer - 40 + clamp((age - 2.6) / 4.6) * (706 - answer + 90);
          const veil = draw.createLinearGradient(0, edge, 0, edge + 46);
          veil.addColorStop(0, `rgb(${cover} / 0)`);
          veil.addColorStop(1, `rgb(${cover})`);
          draw.fillStyle = veil;
          const top = Math.max(answer, edge);
          draw.fillRect(0, top, 402, 706 - top);
          done = age > 7.4;
        },
      },
    ],
    taps: [{ at: [169, 66, 64, 64], act: ({ x }) => theo.react("poke", (x - 200) / 32) }, { at: [298, 70, 44, 54], go: "hello" }, ...taps],
  };
}

// ---- The journal: words land on the lines ----
const ENTRIES = [
  "My dad’s. He won’t say he’s scared, so I’ve been scared for both of us. Tonight I’ll give it back to God.",
  "Thank You for the morning, and for his voice on the phone. Keep him close.",
];
type Page = { x: number; first: number; gap: number; width: number; lines: number; size: number; box: Box; pool?: Point };
function writing(page: Page, dark: boolean, serif: string, note?: { fill: string; font: string }): Pick<Behavior, "parts" | "begin" | "type"> & { write: (at: Point, touch: boolean) => void } {
  let words = ENTRIES[0];
  let from = 1.4;
  let own = false;
  let pressed = false;
  const ink = dark ? LIGHT : INK;
  const break_ = (draw: Draw, text: string) => {
    const lines = [""];
    for (const word of text.split(/(?<= )/)) {
      if (draw.measureText((lines[lines.length - 1] + word).trimEnd()).width > page.width) lines.push("");
      lines[lines.length - 1] += word;
    }
    return lines;
  };
  return {
    begin: () => { words = ENTRIES[0]; from = 1.4; own = pressed = false; },
    parts: [{
      box: page.box,
      paint: (draw, { age, time, still }) => {
        if (pressed) { pressed = false; from = age + 0.25; }
        const typed = own ? words.length : still ? words.length : Math.max(0, Math.floor((age - from) * 15));
        const shown = words.slice(0, typed);
        if (page.pool && !still) pool(draw, page.pool.x, page.pool.y, page.width * 0.62, 150, 0.22 * breath(time, 5.6), dark);
        if (note && (shown || own)) { draw.fillStyle = note.fill; draw.fillRect(...page.box); }
        draw.font = note?.font ?? `400 ${page.size}px ${serif}`;
        draw.fillStyle = ink;
        const lines = break_(draw, shown).slice(-page.lines);
        lines.forEach((line, i) => draw.fillText(line, page.x, page.first + i * page.gap));
        if (still) return;
        const writing = own || (typed > 0 && typed < words.length);
        const last = lines[lines.length - 1];
        draw.globalAlpha = writing ? 1 : 0.15 + 0.85 * breath(time, 1.5);
        draw.fillStyle = dark ? "#c8a55c" : "#78602b";
        if (!note || shown || own) draw.fillRect(page.x + draw.measureText(last).width + 1.5, page.first + (lines.length - 1) * page.gap - page.size * 0.78, 1.8, page.size);
      },
    }],
    write: (_, touch) => {
      // With a keyboard the line is theirs. With a finger, another entry writes itself.
      own = !touch;
      words = touch ? (words === ENTRIES[0] ? ENTRIES[1] : ENTRIES[0]) : "";
      pressed = touch;
    },
    type: (key) => {
      if (!own) return false;
      if (key === "Escape") { own = false; return true; }
      if (key === "Backspace") words = words.slice(0, -1);
      else if (key === "Enter") words += " ";
      else if (key.length === 1 && words.length < 190) words += key;
      else return false;
      return true;
    },
  };
}

// ---- The lock screen, at eight tomorrow morning ----
function lockScreen(draw: Draw, sans: string) {
  const dawn = draw.createLinearGradient(0, 0, 0, 874);
  for (const [at, color] of [[0, "#1b1a26"], [0.2, "#4a3226"], [0.42, "#a8682f"], [0.6, "#f0b765"], [0.7, "#ffe6b0"]] as const) dawn.addColorStop(at, color);
  draw.fillStyle = dawn;
  draw.fillRect(0, 0, 402, 874);
  draw.fillStyle = "#17100a";
  draw.beginPath(); draw.ellipse(201, 1056, 562, 440, 0, 0, Math.PI * 2); draw.fill();
  draw.textAlign = "center";
  draw.fillStyle = LIGHT;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  draw.font = `600 20px ${sans}`;
  draw.fillText(tomorrow.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }), 201, 98);
  draw.font = `600 100px ${sans}`;
  draw.fillText("8:00", 201, 188);
  for (let i = 0; i < 4; i++) { draw.beginPath(); draw.roundRect(292 + i * 5, 36 - i * 2.5, 3.4, 4 + i * 2.5, 1); draw.fill(); }
  draw.beginPath(); draw.roundRect(339, 27.5, 25, 12.5, 4); draw.fill();
  draw.beginPath(); draw.roundRect(365.5, 31.5, 1.6, 4.6, 0.8); draw.fill();
  draw.strokeStyle = LIGHT;
  draw.lineWidth = 2;
  draw.lineCap = "round";
  for (const r of [3, 6.2, 9.4]) { draw.beginPath(); draw.arc(323, 38.6, r, -Math.PI * 0.75, -Math.PI * 0.25); draw.stroke(); }
  draw.beginPath(); draw.roundRect(129, 861, 144, 5, 2.5); draw.fill();
  draw.fillStyle = "#000";
  draw.beginPath(); draw.roundRect(155, 15, 92, 34, 17); draw.fill();
}
function reminder(icon: HTMLImageElement, sans: string): Behavior {
  let before = -1;
  return {
    begin: () => { before = -1; },
    parts: [{
      box: [0, 200, 402, 150],
      paint: (draw, { arrive }) => {
        if (arrive === before) return false;
        before = arrive;
        if (arrive <= 0) return;
        const size = 0.86 + 0.14 * out(arrive);
        draw.globalAlpha = clamp(arrive * 2.5);
        draw.translate(201, 268 - 34 * (1 - out(arrive)));
        draw.scale(size, size);
        draw.translate(-201, -268);
        draw.fillStyle = "rgb(250 247 242 / .95)";
        draw.beginPath(); draw.roundRect(14, 229, 374, 78, 25); draw.fill();
        draw.save();
        draw.beginPath(); draw.roundRect(27, 245, 46, 46, 11); draw.clip();
        draw.drawImage(icon, 27, 245, 46, 46);
        draw.restore();
        draw.fillStyle = INK;
        draw.font = `600 16.5px ${sans}`;
        draw.fillText("Mercy keeps its hours", 86, 263);
        draw.font = `400 15.5px ${sans}`;
        draw.fillText("Today’s reading: Lamentations 3:22–23", 86, 285);
        draw.textAlign = "right";
        draw.fillStyle = "rgb(28 23 16 / .55)";
        draw.font = `400 13.5px ${sans}`;
        draw.fillText("now", 374, 262);
      },
    }],
    taps: [{ at: [14, 229, 374, 78], go: "today" }],
  };
}

// ---- Tabs ----
const TABS = ["today", "series", "bible", "hello", "journal"];
const phoneTabs: Tap[] = TABS.map((go, i) => ({ at: [8 + i * 77, 788, 77, 72], go }));
const DUO_TABS = [["today", 42], ["series", 166], ["bible", 290], ["chat", 557], ["journal", 681]] as const;
const duoTabs: Tap[] = DUO_TABS.map(([go, x]) => ({ at: [x, 597, 124, 58], go }));
const MARK: Record<string, number> = { today: 46.5, read: 46.5, series: 123.5, bible: 200.5, hello: 278.5, chat: 278.5, pray: 278.5, write: 278.5, journal: 355.5 };
/** The gold line over the tabs runs to the one that was picked: its front leaves first and its back follows. */
export function travel(name: string, before: string, dark: boolean): Part | undefined {
  const [from, to] = [MARK[before], MARK[name]];
  if (from === undefined || to === undefined || from === to) return;
  const [width, right] = [42.7, to > from];
  return {
    box: [0, 785, 402, 6],
    paint: (draw, { age }) => {
      draw.fillStyle = dark ? NIGHT : PAPER;
      draw.fillRect(0, 786, 402, 5);
      draw.fillStyle = dark ? "rgb(245 240 235 / .1)" : "rgb(28 23 16 / .1)";
      draw.fillRect(0, 788, 402, 0.7);
      const front = ease(age / 0.25), back = ease((age - 0.06) / 0.36);
      const a = from + (to - from) * front, b = from + (to - from) * back;
      const [left, end] = right ? [b, a] : [a, b];
      draw.fillStyle = dark ? "#c8a55c" : "#78602b";
      draw.beginPath(); draw.roundRect(left - width / 2, 788, end - left + width, 2, 1); draw.fill();
    },
  };
}

let theoReady: Promise<typeof createTheo> | undefined;
const getTheo = () => (theoReady ??= import("./companion/theo").then((it) => it.createTheo));

/** Opens one screen: `today-dark`, `duo-read`, or `lock`. */
export async function openScreen(id: string): Promise<Screen> {
  const style = getComputedStyle(document.documentElement);
  const [sans, serif] = ["--font-sans", "--font-serif"].map((name) => style.getPropertyValue(name) || "sans-serif");
  const duo = id.startsWith("duo-");
  const [name, tone] = duo ? [id.slice(4), "dark"] : id.split("-");
  const dark = tone !== "light";
  const reading = !duo && name === "read";
  const [image, page, makeTheo, icon] = await Promise.all([
    SHOTS[id] ? load(SHOTS[id].src) : undefined,
    reading ? load(SHOTS[`page-${tone}`].src) : undefined,
    /^(hello|chat|pray|write)$/.test(name) ? getTheo() : undefined,
    name === "lock" ? load("/app-icon-small.png") : undefined,
    ...[`600 34px ${sans}`, `400 25px ${serif}`].map((font) => document.fonts.load(font).catch(() => {})),
  ]);

  const base = document.createElement("canvas");
  [base.width, base.height] = image ? [image.naturalWidth, image.naturalHeight] : [804, 1748];
  const paper = base.getContext("2d")!;
  if (image) paper.drawImage(image, 0, 0);
  paper.scale(SCALE, SCALE);
  const ground = dark ? "10 10 10" : "250 247 242";
  if (name === "lock") lockScreen(paper, sans);
  if (reading) { paper.fillStyle = `rgb(${ground})`; paper.fillRect(0, 124, 402, 664); }
  // Words that go on below fade out instead of being cut: from where, how far, how wide.
  const fades: Record<string, Box> = { "duo-out": [0, 590, 372, 88] };
  if (fades[id]) {
    const [x, y, w, h] = fades[id];
    const fade = paper.createLinearGradient(0, y, 0, y + h * 0.42);
    fade.addColorStop(0, `rgb(${ground} / 0)`);
    fade.addColorStop(1, `rgb(${ground})`);
    paper.fillStyle = fade;
    paper.fillRect(x, y, w, h);
  }

  const theo = makeTheo?.(name === "hello" ? "welcome" : "tender");
  let it: Behavior = { parts: [] };
  if (duo) {
    const book = (page: Page, note?: { fill: string; font: string }, extra: Tap[] = []) => { const { write, ...rest } = writing(page, true, serif, note); return { ...rest, taps: [{ at: page.box, act: write }, ...extra] }; };
    if (name === "today") it = { parts: [sky({ box: [0, 110, 452, 262], arc: [227, 345.5, 5.6e-4], ring: { x: 230.6, y: 272.6 }, star: { x: 209, y: 272.6 }, dark })], taps: [{ at: [24, 499, 408, 52], go: "read" }] };
    if (name === "read") it = book({ x: 535.5, first: 290, gap: 24, width: 290, lines: 3, size: 17, box: [526, 266, 312, 84] }, { fill: "#151515", font: `400 17px ${sans}` }, [{ at: [16, 34, 44, 44], go: "today" }]);
    if (name === "series") it = { parts: [], taps: [{ at: [147, 48, 162, 227], go: "read" }, { at: [24, 471, 408, 52], go: "read" }, { at: [520, 344, 324, 74], go: "read" }] };
    if (name === "chat" && theo) it = { parts: [theoPart(theo, [620, 7, 122, 96], 681, 65, 80)], begin: () => theo.react("greet"), taps: [{ at: [649, 28, 64, 64], act: ({ x }) => theo.react("poke", (x - 681) / 32) }] };
    if (name === "journal") it = book({ x: 100, first: 283, gap: 36, width: 640, lines: 7, size: 25, box: [92, 256, 690, 262], pool: { x: 430, y: 330 } });
    it.taps = [...(it.taps ?? []), ...duoTabs];
  } else if (name === "lock" && icon) {
    it = reminder(icon, sans);
  } else {
    if (name === "today") it = { parts: [sky({ box: [0, 134, 402, 402], arc: [201, 507.4, 6.35e-4], ring: { x: 203.6, y: 357.8 }, star: { x: 177, y: 357 }, dark })], taps: [{ at: [24, 658, 354, 52], go: "read" }] };
    if (name === "series") it = { parts: [], taps: [{ at: [73, 142, 256, 358], go: "read" }, { at: [24, 696, 354, 52], go: "read" }] };
    if (name === "read") it = { parts: [], taps: [{ at: [10, 66, 56, 56], go: "today" }] };
    if (name === "bible") it = bible(dark);
    if (theo && name === "hello") it = hello(theo);
    if (theo && name === "chat") it = talk(theo, dark, "tender", 152, 296, [{ at: [20, 658, 166, 48], go: "write" }, { at: [194, 658, 116, 48], go: "pray" }]);
    if (theo && name === "pray") it = talk(theo, dark, "praying", 292, 400, [{ at: [20, 658, 136, 48], act: () => theo.react("hug") }]);
    if (theo && name === "write") it = talk(theo, dark, "encouraging", 270, 378, [{ at: [157, 658, 116, 48], go: "pray" }]);
    if (name === "journal") {
      const { write, ...rest } = writing({ x: 25, first: 358, gap: 36, width: 350, lines: 7, size: 25, box: [0, 330, 402, 258], pool: { x: 201, y: 400 } }, dark, serif);
      it = { ...rest, taps: [{ at: [0, 330, 402, 258], act: write }, { at: [290, 594, 112, 52], act: write }] };
    }
    it.taps = [...(it.taps ?? []), ...phoneTabs];
  }

  const parts = it.parts.map(({ box: [x, y, w, h], paint }) => {
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = [w * SCALE, h * SCALE];
    return { x: x * SCALE, y: y * SCALE, canvas, draw: canvas.getContext("2d")!, paint };
  });
  return {
    base, page, parts,
    begin: () => it.begin?.(),
    type: it.type,
    tapAt: (at) => it.taps?.find((tap) => within(tap.at, at)),
    step: (now) => parts.flatMap(({ x, y, canvas, draw, paint }, i) => {
      draw.setTransform(1, 0, 0, 1, 0, 0);
      draw.drawImage(base, x, y, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
      draw.setTransform(SCALE, 0, 0, SCALE, -x, -y);
      draw.save();
      const changed = paint(draw, now) !== false;
      draw.restore();
      return changed ? [i] : [];
    }),
  };
}
