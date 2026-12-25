import { Component } from "react";

/**
 * One study method as a working phone screen, 390 by 844. It is the app's own
 * design, drawn again for the web. A screen gives `start()`, its first state;
 * `view(state)`, what `draw(v)` puts on the page; and, if it moves by itself,
 * `demo(clock)`, a slow demonstration that runs until someone touches it, and
 * `live(clock, dt)`, which keeps going. Nothing runs while it is out of sight.
 */
export class MethodScreen extends Component {
  /** Values in `view` that hold words which change: the old ones fade out before the new ones fade in. */
  swaps = ["cue"];
  tw = [];
  slots = {};

  constructor(props) {
    super(props);
    this.state = { touched: false, plain: false, hint: null, ...this.start() };
  }

  clamp(x, a = 0, b = 1) { return Math.max(a, Math.min(b, x)); }
  mix(a, b, p) { return a + (b - a) * p; }
  sm(a, b, x) { const t = this.clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  out(t) { return 1 - Math.pow(1 - t, 3); }

  componentDidMount() {
    this.mq = matchMedia("(prefers-reduced-motion: reduce)");
    this.still = this.mq.matches;
    this.onMq = () => { this.still = this.mq.matches; this.kick(); };
    this.mq.addEventListener("change", this.onMq);
    this.seen = true;
    this.last = 0;
    this.clock = 0;
    this.alive = true;
    this.io = new IntersectionObserver((entries) => { this.seen = entries[entries.length - 1].isIntersecting; this.kick(); });
    this.io.observe(this.el);
    this.kick();
  }

  componentWillUnmount() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.io.disconnect();
    this.mq.removeEventListener("change", this.onMq);
  }

  kick() {
    if (this.raf || !this.alive) return;
    this.last = 0;
    this.raf = requestAnimationFrame((t) => this.loop(t));
  }

  loop(t) {
    this.raf = 0;
    if (!this.alive) return;
    if (!this.last) this.last = t;
    const dt = Math.min(250, t - this.last);
    const showing = !this.state.touched && !this.still && !!this.demo;
    const living = !!this.live && !this.still;
    if (dt >= 30 || this.tw.length || this.state.touched) {
      this.last = t;
      let patch = {};
      if (this.goal) {
        const k = 1 - Math.exp(-dt / 42);
        let far = false;
        for (const n in this.goal) {
          const a = this.state[n], b = this.goal[n], c = a + (b - a) * k;
          if (Math.abs(b - c) > 0.0008 * Math.max(1, Math.abs(b))) { patch[n] = c; far = true; } else patch[n] = b;
        }
        if (!far) this.goal = null;
      }
      if (this.tw.length) {
        const done = [];
        this.tw = this.tw.filter((w) => {
          w.e += dt;
          const k = this.clamp(w.e / w.ms);
          for (const n in w.to) patch[n] = w.from[n] + (w.to[n] - w.from[n]) * (w.soft ? this.sm(0, 1, k) : this.out(k));
          if (k >= 1 && w.then) done.push(w.then);
          return k < 1;
        });
        if (done.length) { this.setState(patch); done.forEach((then) => then()); }
      }
      if (this.seen && !this.state.plain) {
        this.clock += dt / 1000;
        if (showing) patch = { ...patch, ...this.demo(this.clock) };
        if (living) patch = { ...patch, ...this.live(this.clock, dt / 1000) };
      }
      if (Object.keys(patch).length) this.setState(patch);
    }
    if (!this.raf && (this.tw.length || this.goal || (this.seen && !this.state.plain && (showing || living)))) this.raf = requestAnimationFrame((x) => this.loop(x));
  }

  /** Moves values to where they should be, over `ms`. */
  go(to, ms = 600, then, soft) {
    if (this.goal) for (const n in to) delete this.goal[n];
    const from = {};
    for (const n in to) from[n] = this.state[n];
    if (this.still) { this.setState(to); then?.(); return; }
    this.tw = this.tw.filter((w) => !Object.keys(to).some((n) => n in w.to));
    this.tw.push({ from, to, ms, e: 0, then, soft });
    this.kick();
  }

  /** Follows a finger that landed somewhere else, without a jump. */
  chase(to) {
    if (this.still) { this.setState(to); return; }
    this.tw = this.tw.filter((w) => !Object.keys(to).some((n) => n in w.to));
    this.goal = { ...this.goal, ...to };
    this.kick();
  }

  /** Someone touched it, so the demonstration ends. */
  wake(patch) {
    if (!this.state.touched) this.tw = [];
    this.setState({ touched: true, ...patch });
    this.kick();
  }

  /** Where a pointer is on the 390 by 844 screen, whatever size it is shown at. */
  at(e) {
    const r = this.el.getBoundingClientRect(), k = r.width / 390;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  }

  drag(on, off) {
    const mine = (e) => this.dn && e.pointerId === this.pid;
    return {
      down: (e) => {
        if (e.button || e.isPrimary === false) return;
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the finger has already gone */ }
        this.pid = e.pointerId;
        this.goal = null;
        this.d0 = this.at(e);
        this.trail = [[e.timeStamp, this.d0]];
        this.dn = true;
        this.tw = [];
        this.wake();
        on(this.d0, this.d0, true);
      },
      move: (e) => {
        if (!mine(e)) return;
        const q = this.at(e);
        this.trail = this.trail.filter((x) => e.timeStamp - x[0] < 90).concat([[e.timeStamp, q]]);
        on(q, this.d0, false);
      },
      up: (e) => {
        if (!mine(e)) return;
        this.dn = false;
        const q = this.at(e), a = this.trail.find((x) => e.timeStamp - x[0] < 90), ms = a ? e.timeStamp - a[0] : 0;
        off?.(q, this.d0, ms > 8 ? { x: (q.x - a[1].x) / ms, y: (q.y - a[1].y) / ms } : { x: 0, y: 0 });
      },
    };
  }

  /** The step a swipe ends on: the nearest one, or the next one along when it was quick. */
  step(p, v, lo, hi) {
    const from = Math.round(this.p0), near = Math.round(p);
    return this.clamp(near === from && Math.abs(v) > 0.35 ? from + Math.sign(v) : near, lo, hi);
  }

  swap(n, t) {
    const c = this.slots[n] || (this.slots[n] = { on: 0, t: [t, ""] });
    if (c.t[c.on] !== t) { c.on = 1 - c.on; c.t[c.on] = t; }
    const r = {};
    [0, 1].forEach((i) => {
      const on = i === c.on;
      r[n + i] = c.t[i];
      r[`${n}O${i}`] = on ? 1 : 0;
      r[`${n}W${i}`] = on ? "170ms" : "0ms";
      r[`${n}H${i}`] = on ? "false" : "true";
    });
    return r;
  }

  boxRef = (el) => { this.el = el; };

  restart = () => {
    this.tw = [];
    this.goal = null;
    this.dn = false;
    this.clock = 0;
    this.setState({ touched: false, plain: false, ...this.start() });
    this.kick();
  };

  openPlain = () => {
    this.dn = false;
    this.setState({ plain: !this.state.plain, ...this.let?.() }, () => this.kick());
  };

  render() {
    const { plain } = this.state;
    const v = this.view(this.state);
    const words = {};
    for (const n of this.swaps) if (v[n] !== undefined) Object.assign(words, this.swap(n, v[n]));
    return this.draw({ boxRef: this.boxRef, sheet: this.sheet, plain, alive: !plain, restart: this.restart, openPlain: this.openPlain, ...v, ...words });
  }
}

const GOLD = [200 / 255, 165 / 255, 92 / 255];
const NIGHT = [10 / 255, 10 / 255, 10 / 255];

/** A screen whose light and land are a shader, which `src()` gives and `view().gl` sets. */
export class LightScreen extends MethodScreen {
  sheet = (canvas) => {
    if (!canvas) { this.gl = null; return; }
    canvas.width = 780;
    canvas.height = 1688;
    canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); this.gl = null; });
    canvas.addEventListener("webglcontextrestored", () => this.light(canvas));
    this.light(canvas);
  };

  componentDidUpdate() { this.paint(); }

  light(canvas) {
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, this.src()]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    this.places = {};
    this.program = program;
    this.gl = gl;
    this.paint();
  }

  paint() {
    const { gl, places, program } = this;
    if (!gl) return;
    const all = { u_size: [390, 844], u_px: 0.5, u_line: GOLD, u_light: GOLD, u_page: NIGHT, u_paper: 0, ...this.view(this.state).gl };
    for (const n in all) {
      const place = n in places ? places[n] : (places[n] = gl.getUniformLocation(program, n));
      const value = [all[n]].flat();
      if (place) gl[`uniform${value.length}f`](place, ...value);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}

/** The bar at the top of every screen: start again, its name, and the same words as a plain page. */
export function ScreenBar({ title, color, blend, v }) {
  return (
    <div className="screen-bar" style={{ color, mixBlendMode: blend && "difference" }}>
      <button type="button" aria-label="Start again" onClick={v.restart}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9" /><path d="M4 4v4.5h4.5" /></svg>
      </button>
      <p>{title}</p>
      <button type="button" aria-label={v.plain ? "Back to the experience" : "Read as a page"} aria-pressed={v.plain} onClick={v.openPlain}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M5 10.5h14M5 15h14M5 19.5h8" /></svg>
      </button>
    </div>
  );
}
