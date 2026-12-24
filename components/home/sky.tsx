"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, ease, hold, onFrame, pageTop } from "./engine";
import { FRAGMENT, VERTEX } from "./sky-shader";

// horizon, sun, day, glow, stars, narrow horizon: written by `skyAt`.
type Scene = [number, number, number, number, number, number];

let pulse = { x: 0, y: 0, at: -10 };
/** A ring of light from a point in the window, given in pixels. */
export function pulseSky(x: number, y: number) {
  pulse = { x: x - window.innerWidth / 2, y, at: performance.now() / 1000 };
}

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** The sky's color behind the menu bar, by the same sum as the end of the shader. */
function topOfSky(day: number, horizon: number) {
  const lit = ease(day * 2.05 - Math.abs(horizon - 0.04) * 1.05);
  const dusk = lit * (1 - lit) * 1.25;
  const mix = (night: number, paper: number, warm: number) => Math.round(Math.min(1, night + (paper - night) * lit + warm * dusk) * 255);
  return { lit, color: `rgb(${mix(0.035, 0.985, 0.5)} ${mix(0.035, 0.97, 0.27)} ${mix(0.038, 0.94, 0.05)})` };
}

/** One sky behind the whole page. Without WebGL each section keeps its own plain ground. */
export function Sky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Counts up when the browser gives back a lost context, which starts the sky again.
  const [life, setLife] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const root = document.documentElement;
    const restored = () => setLife((n) => n + 1);
    canvas.addEventListener("webglcontextrestored", restored);
    const forget = () => canvas.removeEventListener("webglcontextrestored", restored);
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    const program = gl && compile(gl);
    if (!gl || !program) return forget;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
    const uniform = Object.fromEntries(
      ["uSize", "uTall", "uTime", "uHorizon", "uSun", "uDay", "uGlow", "uStars", "uPointer", "uPulse", "uGround"].map((name) => [name, gl.getUniformLocation(program, name)]),
    );

    let marks: { top: number; scene: Scene }[] = [];
    let footer = Infinity;
    let sheet: { top: number; end: number; edge: number; ground: number[] } | null = null;
    let dark = false;
    let size = "", drawn = "", color = "";
    let last = -1;
    let ready = false;
    // Slower graphics get a coarser sky, which is soft enough not to show it.
    let quality = 1;
    let slow = 0;
    let before = 0;

    const lost = (event: Event) => { event.preventDefault(); root.classList.remove("sky-on"); };
    canvas.addEventListener("webglcontextlost", lost);

    const off = onFrame((frame) => {
      if (gl.isContextLost()) return;
      const took = frame.time - before;
      before = frame.time;
      slow = took > 0.024 && took < 0.25 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 30 && quality > 0.5) { slow = 0; quality *= 0.75; size = ""; }
      if (sheet && dark !== root.classList.contains("dark")) size = "";
      const pulsing = frame.time - pulse.at < 1.6;
      // While nothing moves, the stars only need a few frames a second.
      if (size && !frame.moved && !pulsing && (frame.still || frame.time - last < 1 / 15)) return;
      last = frame.time;

      const { width, height } = frame;
      const tall = canvas.offsetHeight;
      const shape = `${width} ${height} ${tall} ${document.body.scrollHeight} ${document.fonts.status}`;
      if (shape !== size) {
        size = shape;
        const scale = quality * Math.min(window.devicePixelRatio, width < 700 ? 1.5 : 1.25, 1800 / width);
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(tall * scale);
        gl.viewport(0, 0, canvas.width, canvas.height);
        const end = document.querySelector(".site-footer");
        footer = end ? pageTop(end) : document.body.scrollHeight;
        // On the other pages the words lie on the world itself, so its edge moves with them.
        const page = document.querySelector<HTMLElement>("[data-sheet]");
        dark = root.classList.contains("dark");
        sheet = page && {
          top: pageTop(page),
          end: pageTop(page) + page.offsetHeight,
          edge: Math.min((0.065 * width) / height, 0.1),
          ground: dark ? [0.039, 0.039, 0.039] : [0.98, 0.969, 0.949],
        };
        marks = [...document.querySelectorAll<HTMLElement>("[data-sky]")].map((element) => {
          const top = pageTop(element);
          const scene = element.dataset.sky!.split(" ").map(Number) as Scene;
          // The first horizon stays below the words by the button, where the window is short.
          const button = element.querySelector(".hero-get");
          const under = button ? Math.min(0.99, (pageTop(button) + button.clientHeight + 16 - top) / height) : 0;
          scene[0] = Math.max(scene[0], under);
          scene[5] = Math.max(scene[5], under);
          return { top, scene };
        });
      }

      const middle = frame.y + height / 2;
      const below = sheet !== null && middle > (sheet.top + sheet.end) / 2;
      const scene = [...marks[below ? marks.length - 1 : 0].scene] as Scene;
      for (const mark of sheet ? [] : marks.slice(1)) {
        const passed = ease((middle - mark.top) / (height * 0.6) + 0.5);
        if (passed === 0) break;
        mark.scene.forEach((value, i) => { scene[i] += (value - scene[i]) * passed; });
      }
      const [wide, risen, light, glow, stars, narrow] = scene;
      // The sun at the end of a page waits until the words above it have passed.
      const sun = below ? risen - 0.25 * (1 - ease((frame.y + height - footer) / (height * 0.4) + 0.45)) : risen;
      // The sky stands still until the world, or the footer, comes up from below. Then it goes with the page.
      const top = hold(canvas, frame.y, 0, Math.max(0, sheet && !below ? sheet.top + 2 - tall : footer - height));
      const horizon = sheet && !below ? (sheet.top - top) / height - sheet.edge : width > 860 || width > height ? wide : narrow;
      if (ready && size === drawn && (top > frame.y + frame.full || top + tall < frame.y)) return;
      // Dusk and dawn pass quickly: words are hardest to read halfway.
      const day = clamp((light - 0.5) * 1.8 + 0.5);
      // Light spreads from the middle, so a narrow window is bright sooner.
      root.dataset.tone = day > 0.16 + (0.08 * width) / height ? "day" : "night";

      // Dawn climbs from the horizon, so the top changes last. The menu bar takes the sky's color there.
      const bar = topOfSky(day, horizon + (top - frame.y) / height);
      const covered = sheet && frame.y + 44 > sheet.top - sheet.edge * height * 0.5 && frame.y + 44 < sheet.end;
      root.dataset.bar = covered ? "page" : bar.lit > 0.33 ? "day" : "night";
      if (bar.color !== color) root.style.setProperty("--sky-top", (color = bar.color));

      if (sheet && ready && frame.y > sheet.top && frame.y + frame.full < sheet.end) return;
      drawn = size;

      const age = (frame.time - pulse.at) / 1.6;
      gl.uniform2f(uniform.uSize, canvas.width, (canvas.height * height) / tall);
      gl.uniform1f(uniform.uTall, canvas.height);
      gl.uniform1f(uniform.uTime, frame.still ? 0 : frame.time % 1000);
      gl.uniform1f(uniform.uHorizon, horizon);
      gl.uniform1f(uniform.uSun, sun);
      gl.uniform1f(uniform.uDay, day);
      gl.uniform1f(uniform.uGlow, glow);
      gl.uniform1f(uniform.uStars, stars);
      gl.uniform3fv(uniform.uGround, sheet && !below ? sheet.ground : [0.031, 0.031, 0.031]);
      gl.uniform2f(uniform.uPointer, frame.pointer.x, frame.pointer.y);
      gl.uniform3f(uniform.uPulse, pulse.x / height, (pulse.y + frame.y - top) / height, frame.still || age > 1 ? -1 : clamp(age));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!ready) { ready = true; root.classList.add("sky-on"); }
    });

    return () => {
      forget();
      off();
      canvas.removeEventListener("webglcontextlost", lost);
      root.classList.remove("sky-on");
      delete root.dataset.tone;
      delete root.dataset.bar;
      root.style.removeProperty("--sky-top");
    };
  }, [life]);

  return <div className="behind behind-sky" aria-hidden="true"><canvas ref={canvasRef} className="sky" /></div>;
}
