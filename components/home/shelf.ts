// Keeps the screens that are open, and moves the ones that can be seen.
import type { createPhones, Picture } from "./phone-gl";
import { openScreen, travel, type Moment, type Point, type Screen } from "./screens";

type Open = Screen & { id: string; picture: Picture; seen: number; used: number; since: number; touched: boolean; run?: ReturnType<typeof travel>; settled: boolean };
/** A picture takes about eight megabytes on the graphics card, so only the latest few stay. */
const ROOM = 7;

export function createShelf(phones: NonNullable<ReturnType<typeof createPhones>>, onReady: () => void) {
  const open = new Map<string, Open>();
  const coming = new Map<string, Promise<void>>();
  /** Screens that didn't load, and when to ask again. */
  const failed = new Map<string, { times: number; until: number }>();

  const fetch = (id: string) => {
    const it = open.get(id);
    if (it) { it.used = performance.now(); return; }
    if (coming.has(id)) return coming.get(id);
    if (performance.now() < (failed.get(id)?.until ?? 0)) return;
    const wait = openScreen(id).then((screen) => {
      if (open.size >= ROOM) {
        const oldest = [...open.values()].sort((a, b) => a.used - b.used)[0];
        phones.drop(oldest.picture.screen);
        if (oldest.picture.page) phones.drop(oldest.picture.page.texture);
        open.delete(oldest.id);
      }
      const { base, page } = screen;
      open.set(id, {
        ...screen, id, seen: -1, used: performance.now(), since: 0, touched: false, settled: false,
        picture: { screen: phones.texture(base), page: page && { texture: phones.texture(page), width: page.naturalWidth, height: page.naturalHeight } },
      });
      failed.delete(id);
      onReady();
    }).catch(() => {
      const times = (failed.get(id)?.times ?? 0) + 1;
      failed.set(id, { times, until: performance.now() + 2000 * 2 ** Math.min(times, 6) });
    }).finally(() => { coming.delete(id); });
    coming.set(id, wait);
    return wait;
  };

  return {
    fetch,
    get: (id: string) => open.get(id),
    /** One frame of a screen that shows. */
    live(id: string, now: Omit<Moment, "age" | "alone" | "dt">, before?: string) {
      const it = open.get(id);
      if (!it) { fetch(id); return; }
      // Back after a while: it starts again.
      const fresh = it.seen < 0 || now.time - it.seen > 0.6;
      if (fresh) {
        it.since = now.time;
        it.touched = it.settled = false;
        it.begin();
        const [name, tone] = id.split("-");
        it.run = before && !now.still ? travel(name, before.split("-")[0], tone !== "light") : undefined;
      }
      const dt = fresh ? 0 : now.time - it.seen;
      it.seen = now.time;
      it.used = performance.now();
      const moment: Moment = { ...now, dt, age: now.time - it.since, alone: !it.touched };
      const changed = it.step(moment).map((i) => it.parts[i]);
      if (it.run) {
        const [x, y, w, h] = it.run.box.map((value) => value * 2);
        const canvas = document.createElement("canvas");
        [canvas.width, canvas.height] = [w, h];
        const draw = canvas.getContext("2d")!;
        const over = moment.age > 0.45;
        draw.drawImage(it.base, x, y, w, h, 0, 0, w, h);
        if (!over) { draw.setTransform(2, 0, 0, 2, -x, -y); it.run.paint(draw, moment); }
        changed.push({ x, y, canvas });
        if (over) it.run = undefined;
      }
      if (changed.length) phones.patch(it.picture.screen, it.base.height, changed);
    },
    /** What a tap there would do, for the pointer's shape. */
    tapAt: (id: string, at: Point) => open.get(id)?.tapAt(at),
    tap(id: string, at: Point, touch: boolean) {
      const it = open.get(id);
      const tap = it?.tapAt(at);
      if (!it || !tap) return;
      it.touched = true;
      tap.act?.(at, touch);
      return tap.go;
    },
    type: (id: string, key: string) => open.get(id)?.type?.(key) ?? false,
  };
}
