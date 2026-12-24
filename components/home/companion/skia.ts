// The app draws the companion with Skia. This is the small part of Skia that
// drawing uses, on a browser canvas, so `paint.ts` stays the app's own file.
type Rect = { x: number; y: number; w: number; h: number };
type Point = { x: number; y: number };
type Color = Float32Array;

const css = ([r, g, b, a]: Color, alpha = a) => `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)} / ${alpha.toFixed(4)})`;

export type SkShader = (draw: CanvasRenderingContext2D) => CanvasGradient;
const gradient = (make: (draw: CanvasRenderingContext2D) => CanvasGradient, colors: Color[], stops: number[]): SkShader => {
  let made: CanvasGradient | undefined;
  return (draw) => {
    if (!made) {
      made = make(draw);
      colors.forEach((color, i) => made!.addColorStop(stops[i], css(color)));
    }
    return made;
  };
};

export type SkPath = Path2D;
class PathBuilder {
  private path = new Path2D();
  moveTo(x: number, y: number) { this.path.moveTo(x, y); return this; }
  lineTo(x: number, y: number) { this.path.lineTo(x, y); return this; }
  quadTo(a: number, b: number, x: number, y: number) { this.path.quadraticCurveTo(a, b, x, y); return this; }
  cubicTo(a: number, b: number, c: number, d: number, x: number, y: number) { this.path.bezierCurveTo(a, b, c, d, x, y); return this; }
  addOval({ x, y, w, h }: Rect) { this.path.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); return this; }
  close() { this.path.closePath(); return this; }
  build() { return this.path; }
}

export enum PaintStyle { Fill, Stroke }
export enum StrokeCap { Butt, Round }
export enum StrokeJoin { Miter, Round }
export enum TileMode { Clamp }
export enum ClipOp { Difference, Intersect }
export enum BlendMode { SrcOver, Screen }

export class SkPaint {
  color: Color = Float32Array.of(0, 0, 0, 1);
  shader: SkShader | null = null;
  stroke = false;
  round = false;
  width = 1;
  blend: GlobalCompositeOperation = "source-over";
  setAntiAlias(on: boolean) { void on; }
  setStyle(style: PaintStyle) { this.stroke = style === PaintStyle.Stroke; }
  setStrokeCap(cap: StrokeCap) { this.round = cap === StrokeCap.Round; }
  setStrokeJoin(join: StrokeJoin) { void join; }
  setStrokeWidth(width: number) { this.width = width; }
  setShader(shader: SkShader | null) { this.shader = shader; }
  setColor(color: Color) { this.color = color; }
  setAlphaf(alpha: number) { this.color = Float32Array.of(this.color[0], this.color[1], this.color[2], alpha); }
  setBlendMode(mode: BlendMode) { this.blend = mode === BlendMode.Screen ? "screen" : "source-over"; }
}

export class SkCanvas {
  constructor(private draw: CanvasRenderingContext2D) {}
  save() { this.draw.save(); }
  restore() { this.draw.restore(); }
  translate(x: number, y: number) { this.draw.translate(x, y); }
  scale(x: number, y: number) { this.draw.scale(x, y); }
  rotate(degrees: number, x: number, y: number) { this.draw.translate(x, y); this.draw.rotate((degrees * Math.PI) / 180); this.draw.translate(-x, -y); }
  skew(x: number, y: number) { this.draw.transform(1, y, x, 1, 0, 0); }
  // Only ever asked to keep what is inside.
  clipPath(path: SkPath, op: ClipOp, smooth: boolean) {
    void smooth;
    if (op === ClipOp.Intersect) return this.draw.clip(path);
    // Everything but the path.
    const rest = new Path2D();
    rest.rect(-1e3, -1e3, 2e3, 2e3);
    rest.addPath(path);
    this.draw.clip(rest, "evenodd");
  }
  clipRect({ x, y, w, h }: Rect, op: ClipOp, smooth: boolean) { void op; void smooth; this.draw.beginPath(); this.draw.rect(x, y, w, h); this.draw.clip(); }
  drawCircle(x: number, y: number, r: number, paint: SkPaint) { const path = new Path2D(); path.arc(x, y, Math.max(0, r), 0, Math.PI * 2); this.drawPath(path, paint); }
  drawOval(rect: Rect, paint: SkPaint) { this.drawPath(new PathBuilder().addOval(rect).build(), paint); }
  drawArc({ x, y, w, h }: Rect, start: number, sweep: number, middle: boolean, paint: SkPaint) {
    const path = new Path2D();
    path.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, (start * Math.PI) / 180, ((start + sweep) * Math.PI) / 180);
    if (middle) path.lineTo(x + w / 2, y + h / 2);
    this.drawPath(path, paint);
  }
  drawLine(ax: number, ay: number, bx: number, by: number, paint: SkPaint) { this.drawPath(new PathBuilder().moveTo(ax, ay).lineTo(bx, by).build(), paint); }
  drawPath(path: SkPath, paint: SkPaint) {
    const { draw } = this;
    draw.globalCompositeOperation = paint.blend;
    draw.globalAlpha = Math.min(1, Math.max(0, paint.color[3]));
    const style = paint.shader ? paint.shader(draw) : css(paint.color, 1);
    if (paint.stroke) {
      draw.lineWidth = paint.width;
      draw.lineCap = paint.round ? "round" : "butt";
      draw.lineJoin = paint.round ? "round" : "miter";
      draw.strokeStyle = style;
      draw.stroke(path);
    } else {
      draw.fillStyle = style;
      draw.fill(path);
    }
  }
}

export const Skia = {
  Color: (hex: string): Color => Float32Array.of(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), 1),
  Paint: () => new SkPaint(),
  XYWHRect: (x: number, y: number, w: number, h: number): Rect => ({ x, y, w, h }),
  PathBuilder: { Make: () => new PathBuilder() },
  Shader: {
    MakeRadialGradient: ({ x, y }: Point, r: number, colors: Color[], stops: number[], mode: TileMode) => { void mode; return gradient((draw) => draw.createRadialGradient(x, y, 0, x, y, r), colors, stops); },
    MakeLinearGradient: (a: Point, b: Point, colors: Color[], stops: number[], mode: TileMode) => { void mode; return gradient((draw) => draw.createLinearGradient(a.x, a.y, b.x, b.y), colors, stops); },
  },
};
