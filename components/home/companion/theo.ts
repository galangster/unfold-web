// The companion on the phone's screen: the app's own movements and drawing,
// in one place, so newer versions of those two files can be dropped in.
import { FORM, MOOD, REACTION, createCompanionLife, react, stepCompanionLife, type CompanionMood, type CompanionReaction, type CompanionWish } from "./life";
import { createCompanionPaintKit, paintCompanion } from "./paint";
import { VIEWBOX } from "./parts";
import { SkCanvas } from "./skia";

export function createTheo(mood: CompanionMood) {
  const kit = createCompanionPaintKit();
  const life = createCompanionLife(FORM.pearl, MOOD[mood], false, 1 + Math.floor(Math.random() * 1e6));
  const wish: CompanionWish = { form: FORM.pearl, mood: MOOD[mood], thinking: false, talking: false, energy: 0, gazeX: null, gazeY: null, voice: 0 };
  return {
    be(next: CompanionMood) { wish.mood = MOOD[next]; },
    think(on: boolean) { wish.thinking = on; },
    react(name: CompanionReaction, from = 0) { react(life, REACTION[name], from); },
    /** x and y are from -1 to 1, or nothing to look about. */
    look(at: { x: number; y: number } | null) { wish.gazeX = at?.x ?? null; wish.gazeY = at?.y ?? null; },
    step(seconds: number) { for (let left = Math.min(seconds, 0.1); left > 0; left -= 1 / 60) stepCompanionLife(life, wish, Math.min(left, 1 / 60)); },
    /** x and y are the middle of its head, size the app's own size for it. */
    draw(draw: CanvasRenderingContext2D, x: number, y: number, size: number) {
      draw.save();
      draw.translate(x, y);
      draw.scale(size / VIEWBOX.h, size / VIEWBOX.h);
      paintCompanion(new SkCanvas(draw) as never, life, { tone: 0, halo: 0, talking: false, glow: 0 }, kit);
      draw.restore();
    },
  };
}
