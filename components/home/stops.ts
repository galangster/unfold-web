import type { Pose } from "./phone-gl";

export type Stop = Pose & {
  screen: string;
  /** Turns all the way round on the way in, so the screen changes while its back shows. */
  spin?: 1 | -1;
  /** Comes up with the page. Its reminder arrives with the sun. */
  rise?: true;
  /** Scrolls with its section. */
  pinned?: true;
  /** Moves here at once, while out of view. */
  cut?: true;
  day?: number;
  glow?: number;
};

const away: Stop = { x: -0.1, y: 1.3, size: 0.8, rx: 0.3, ry: 0.3, rz: -0.06, screen: "journal-dark" };
const beside: Omit<Stop, "screen"> = { x: 0.25, y: -0.04, size: 0.84, rx: 0.02, ry: -0.42, rz: 0.03, glow: 1, pinned: true };
const below: Partial<Stop> = { x: 0, y: -0.52, size: 0.66, ry: -0.24 };

// Where the phone is when a section marked `data-phone` holds the window. x is a
// share of the window's width, y and size of its height, from the middle. `tall` is a phone held upright, `low` one on its side.
export const STOPS: Record<string, { wide: Stop; tall: Partial<Stop>; low?: Partial<Stop> }> = {
  hero: { wide: { x: 0, y: -0.68, size: 0.98, rx: -0.62, ry: 0, rz: 0, screen: "today-dark", glow: 1 }, tall: { y: -0.6, size: 0.74 }, low: { x: 0.25, y: -0.3, size: 1.15, rx: -0.5, ry: -0.3 } },
  today: { wide: { x: 0, y: -0.04, size: 0.84, rx: -0.04, ry: -0.3, rz: 0, screen: "today-dark", glow: 1.1 }, tall: { y: 0.105, size: 0.58, ry: -0.24 } },
  reading: { wide: { x: 0.2, y: -0.04, size: 0.87, rx: 0.05, ry: -0.44, rz: -0.04, screen: "read-light", spin: 1, day: 1 }, tall: { x: 0, y: 0.105, size: 0.58, ry: -0.26, rz: 0 } },
  bible: { wide: { x: -0.2, y: -0.04, size: 0.87, rx: 0.05, ry: 0.44, rz: 0.04, screen: "bible-light", day: 1 }, tall: { x: 0, y: 0.105, size: 0.58, ry: 0.26, rz: 0 } },
  companion: { wide: { x: 0.2, y: -0.04, size: 0.87, rx: -0.05, ry: -0.4, rz: 0.04, screen: "hello-dark", spin: -1, glow: 0.7 }, tall: { x: 0, y: 0.105, size: 0.58, ry: -0.26, rz: 0 } },
  journal: { wide: { x: -0.2, y: -0.04, size: 0.87, rx: -0.08, ry: 0.44, rz: -0.05, screen: "journal-dark", glow: 0.5 }, tall: { x: 0, y: 0.105, size: 0.58, ry: 0.26, rz: 0 } },
  // The Duo has this section to itself.
  duo: { wide: away, tall: { x: 0 } },
  away: { wide: away, tall: { x: 0 } },
  waiting: { wide: { x: 0, y: -1.3, size: 0.8, rx: -0.9, ry: 0, rz: 0, screen: "lock", cut: true }, tall: {} },
  // The other pages: the phone stands beside the heading and leaves with it.
  devotional: { wide: { ...beside, screen: "read-dark" }, tall: below, low: { x: 0.27, y: -0.2, size: 1.1 } },
  journaling: { wide: { ...beside, screen: "journal-dark" }, tall: below, low: { x: 0.27, y: -0.2, size: 1.1 } },
  dawn: { wide: { x: 0, y: -0.58, size: 1, rx: -0.3, ry: 0, rz: 0, screen: "lock", glow: 1.4, rise: true }, tall: { y: -0.46, size: 0.76 }, low: { x: 0.25, y: -0.3, size: 1.15, rx: -0.3, ry: -0.3 } },
};
